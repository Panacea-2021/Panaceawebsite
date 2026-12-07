import {
  getKnowledgeDocs,
  getKnowledgeVersion,
} from "../knowledge";
import { chunkKnowledgeDocs } from "./chunker";
import {
  EMBED_BATCH_SIZE,
  EMBEDDING_DIMENSIONS,
  EMBEDDING_MODEL,
  BATCH_DELAY_MS,
  embedQuery,
  embedTextsBatch,
  isEmbeddingConfigured,
} from "./embeddings";
import {
  clearEmbeddingCheckpoint,
  getVectorStoreStatus,
  readEmbeddingCheckpoint,
  searchVectorStore,
  writeEmbeddingCheckpoint,
  writeIndexFile,
  writePostgresIndex,
  type VectorRecord,
  type VectorSearchHit,
  type VectorStoreStatus,
} from "./store";

export type RagSyncResult = {
  ok: boolean;
  skipped: boolean;
  version: string;
  documents: number;
  chunks: number;
  embedded: number;
  backend: string;
  databaseWritten: boolean;
  indexFile: string | null;
  durationMs: number;
  error?: string;
};

export type RagMatch = VectorSearchHit;

const MIN_SIMILARITY = Number(process.env.RAG_MIN_SIMILARITY ?? 0.45);
const QUERY_RESULT_LIMIT = Number(process.env.RAG_TOP_K ?? 5);

let syncInFlight: Promise<RagSyncResult> | null = null;

// Cached readiness check so chat requests do not hit the database or read the
// index file on every turn.
let indexStatusCache: {
  version: string;
  checkedAt: number;
  ready: boolean;
} | null = null;
const INDEX_STATUS_TTL_MS = 30_000;

async function isIndexReady(version: string): Promise<boolean> {
  const now = Date.now();
  if (
    indexStatusCache &&
    indexStatusCache.version === version &&
    now - indexStatusCache.checkedAt < INDEX_STATUS_TTL_MS
  ) {
    return indexStatusCache.ready;
  }

  const status = await getVectorStoreStatus(version).catch(() => null);
  const ready = Boolean(
    status &&
      status.knowledgeVersion === version &&
      status.chunkCount > 0
  );
  indexStatusCache = { version, checkedAt: now, ready };
  return ready;
}

/**
 * Rebuilds the vector index from the current website content.
 *
 * - Chunks all knowledge documents extracted from the site's data modules.
 * - Embeds them with Gemini.
 * - Writes a local `.rag/vector-index.json` snapshot (works without a DB).
 * - Upserts into PostgreSQL/pgvector when DATABASE_URL is configured.
 */
export async function syncRagIndex(
  options: { force?: boolean } = {}
): Promise<RagSyncResult> {
  if (syncInFlight) return syncInFlight;

  syncInFlight = (async (): Promise<RagSyncResult> => {
    const startedAt = Date.now();
    const version = getKnowledgeVersion();
    const docs = getKnowledgeDocs();
    const chunks = chunkKnowledgeDocs(docs);

    if (!options.force) {
      const status = await getVectorStoreStatus(version);
      if (
        status.knowledgeVersion === version &&
        status.chunkCount === chunks.length
      ) {
        return {
          ok: true,
          skipped: true,
          version,
          documents: docs.length,
          chunks: chunks.length,
          embedded: 0,
          backend: status.backend,
          databaseWritten: status.backend.startsWith("postgres") || status.backend === "pgvector",
          indexFile: status.backend === "file" ? status.indexFile : null,
          durationMs: Date.now() - startedAt,
        };
      }
    }

    if (!isEmbeddingConfigured()) {
      throw new Error(
        "GEMINI_API_KEY is not configured, so embeddings cannot be generated."
      );
    }

    console.log(
      `[rag] Embedding ${chunks.length} chunks from ${docs.length} documents (version ${version})…`
    );

    const texts = chunks.map((chunk) => chunk.embeddingText);

    // Resume a previously interrupted sync when the content version, model and
    // dimensions still match. This matters on free API tiers, where embedding
    // hundreds of chunks can be throttled across several minutes.
    let checkpoint = await readEmbeddingCheckpoint();
    if (
      checkpoint &&
      (checkpoint.version !== version ||
        checkpoint.model !== EMBEDDING_MODEL ||
        checkpoint.dimensions !== EMBEDDING_DIMENSIONS ||
        checkpoint.total !== texts.length)
    ) {
      checkpoint = null;
    }

    const vectors: number[][] = checkpoint
      ? checkpoint.vectors.slice(0, checkpoint.nextIndex)
      : [];

    if (vectors.length > 0) {
      console.log(
        `[rag] Resuming from checkpoint: ${vectors.length}/${texts.length} chunks already embedded.`
      );
    }

    for (let index = vectors.length; index < texts.length; index += EMBED_BATCH_SIZE) {
      const batchTexts = texts.slice(index, index + EMBED_BATCH_SIZE);
      const batchVectors = await embedTextsBatch(
        batchTexts,
        "RETRIEVAL_DOCUMENT"
      );
      vectors.push(...batchVectors);

      await writeEmbeddingCheckpoint({
        version,
        model: EMBEDDING_MODEL,
        dimensions: EMBEDDING_DIMENSIONS,
        total: texts.length,
        batchSize: EMBED_BATCH_SIZE,
        nextIndex: vectors.length,
        vectors,
      });

      console.log(`[rag] Embedded ${vectors.length}/${texts.length} chunks…`);

      if (BATCH_DELAY_MS > 0 && index + EMBED_BATCH_SIZE < texts.length) {
        await new Promise((resolve) => setTimeout(resolve, BATCH_DELAY_MS));
      }
    }

    if (vectors.length !== texts.length) {
      throw new Error(
        `Embedding incomplete: ${vectors.length}/${texts.length} vectors generated. Re-run the sync to resume.`
      );
    }

    const records: VectorRecord[] = chunks.map((chunk, index) => ({
      ...chunk,
      embedding: vectors[index],
      knowledgeVersion: version,
    }));

    const generatedAt = new Date().toISOString();
    const indexFile = await writeIndexFile({
      version,
      model: EMBEDDING_MODEL,
      dimensions: EMBEDDING_DIMENSIONS,
      generatedAt,
      records,
    });

    let databaseWritten = false;
    let databaseError: string | undefined;
    try {
      databaseWritten = await writePostgresIndex(version, records);
    } catch (err) {
      databaseError = err instanceof Error ? err.message : String(err);
      console.error("[rag] Could not write PostgreSQL vector index:", databaseError);
    }

    const status = await getVectorStoreStatus(version);
    const backend = status.backend;

    await clearEmbeddingCheckpoint();
    indexStatusCache = null;
    syncFailureCooldownUntil = 0;

    console.log(
      `[rag] Synced ${records.length} chunks in ${Date.now() - startedAt}ms (backend: ${backend}).`
    );

    return {
      ok: true,
      skipped: false,
      version,
      documents: docs.length,
      chunks: chunks.length,
      embedded: records.length,
      backend,
      databaseWritten,
      indexFile,
      durationMs: Date.now() - startedAt,
      ...(databaseError ? { error: `PostgreSQL write failed: ${databaseError}` } : {}),
    };
  })().finally(() => {
    syncInFlight = null;
  });

  return syncInFlight;
}

/**
 * Semantic search over the vector index. Returns [] when embeddings are not
 * configured, the index is missing/stale, or retrieval times out, so callers
 * can fall back to lexical retrieval without slowing the conversation.
 */
export async function searchRag(
  query: string,
  limit = QUERY_RESULT_LIMIT
): Promise<RagMatch[]> {
  if (!isEmbeddingConfigured()) return [];

  const version = getKnowledgeVersion();

  // Never embed a query when there is no index for the current content
  // version. This keeps chat requests fast while a background sync is pending.
  const ready = await isIndexReady(version);
  if (!ready) {
    scheduleRagSync();
    return [];
  }

  try {
    const embedding = await embedQuery(query);
    const hits = await searchVectorStore(embedding, {
      limit,
      knowledgeVersion: version,
    });

    if (!hits || hits.length === 0) {
      scheduleRagSync();
      return [];
    }

    return hits
      .filter((hit) => hit.similarity >= MIN_SIMILARITY)
      .slice(0, limit);
  } catch (err) {
    console.error("[rag] Semantic retrieval failed:", (err as Error).message);
    scheduleRagSync();
    return [];
  }
}

export async function getRagStatus(): Promise<VectorStoreStatus> {
  return getVectorStoreStatus(getKnowledgeVersion());
}

/* -------------------------------------------------------------------------- */
/*  Automatic refresh                                                          */
/* -------------------------------------------------------------------------- */

let autoSyncPromise: Promise<void> | null = null;
let lastStatusCheck = 0;
let syncFailureCooldownUntil = 0;
const STATUS_RECHECK_MS = 60_000;
const SYNC_FAILURE_COOLDOWN_MS = 15 * 60_000;

/**
 * Kicks off a background sync when the index is missing or its version does
 * not match the current website content. The current request still receives
 * lexical results; subsequent requests use the refreshed vector index.
 */
export function scheduleRagSync() {
  if (process.env.RAG_AUTO_SYNC === "false") return;
  if (!isEmbeddingConfigured()) return;
  if (autoSyncPromise) return;

  const now = Date.now();
  if (now < syncFailureCooldownUntil) return;
  if (now - lastStatusCheck < STATUS_RECHECK_MS) return;
  lastStatusCheck = now;

  autoSyncPromise = (async () => {
    const version = getKnowledgeVersion();
    const status = await getVectorStoreStatus(version);
    if (status.knowledgeVersion === version && status.chunkCount > 0) return;

    console.log("[rag] Vector index is missing or stale. Starting background sync…");
    await syncRagIndex();
  })()
    .catch((err) => {
      // Back off so a missing quota does not retry on every request.
      syncFailureCooldownUntil = Date.now() + SYNC_FAILURE_COOLDOWN_MS;
      console.error("[rag] Background sync failed:", (err as Error).message);
    })
    .finally(() => {
      autoSyncPromise = null;
    });
}

export function isRagConfigured() {
  return isEmbeddingConfigured();
}
