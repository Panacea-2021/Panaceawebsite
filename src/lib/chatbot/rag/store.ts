import { promises as fs } from "node:fs";
import path from "node:path";
import { dbQuery, getPool, isDatabaseConfigured } from "@/lib/db/pool";
import type { KnowledgeChunk } from "./chunker";
import {
  EMBEDDING_DIMENSIONS,
  EMBEDDING_MODEL,
  cosineSimilarity,
} from "./embeddings";

export type VectorRecord = KnowledgeChunk & {
  embedding: number[];
  knowledgeVersion: string;
};

export type VectorIndexSnapshot = {
  version: string;
  model: string;
  dimensions: number;
  generatedAt: string;
  records: VectorRecord[];
};

export type VectorBackend = "pgvector" | "postgres-json" | "file" | "none";

export type VectorSearchHit = VectorRecord & {
  similarity: number;
};

export type VectorStoreStatus = {
  backend: VectorBackend;
  chunkCount: number;
  knowledgeVersion: string | null;
  dimensions: number;
  model: string;
  updatedAt: string | null;
  databaseConfigured: boolean;
  indexFile: string;
};

const TABLE = "chatbot_knowledge_chunks";

export function getRagNamespace() {
  return process.env.RAG_NAMESPACE?.trim() || "panacea-website";
}

export function getIndexFilePath() {
  return (
    process.env.RAG_INDEX_PATH?.trim() ||
    path.join(process.cwd(), ".rag", "vector-index.json")
  );
}

/* -------------------------------------------------------------------------- */
/*  Resumable embedding checkpoint                                             */
/* -------------------------------------------------------------------------- */

export type EmbeddingCheckpoint = {
  version: string;
  model: string;
  dimensions: number;
  total: number;
  batchSize: number;
  nextIndex: number;
  vectors: number[][];
};

export function getCheckpointFilePath() {
  return path.join(path.dirname(getIndexFilePath()), "embedding-progress.json");
}

export async function readEmbeddingCheckpoint(): Promise<EmbeddingCheckpoint | null> {
  const filePath = getCheckpointFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as EmbeddingCheckpoint;
    if (!parsed || !Array.isArray(parsed.vectors)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function writeEmbeddingCheckpoint(
  checkpoint: EmbeddingCheckpoint
): Promise<void> {
  const filePath = getCheckpointFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(checkpoint), "utf8");
  await fs.rename(tempPath, filePath);
}

export async function clearEmbeddingCheckpoint(): Promise<void> {
  await fs.rm(getCheckpointFilePath(), { force: true }).catch(() => undefined);
}

/* -------------------------------------------------------------------------- */
/*  Local JSON snapshot (works without PostgreSQL; useful in development)      */
/* -------------------------------------------------------------------------- */

let fileCache: { mtimeMs: number; snapshot: VectorIndexSnapshot } | null = null;

async function readIndexFile(): Promise<VectorIndexSnapshot | null> {
  const filePath = getIndexFilePath();
  try {
    const stat = await fs.stat(filePath);
    if (fileCache && fileCache.mtimeMs === stat.mtimeMs) {
      return fileCache.snapshot;
    }
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as VectorIndexSnapshot;
    if (!parsed || !Array.isArray(parsed.records)) return null;
    fileCache = { mtimeMs: stat.mtimeMs, snapshot: parsed };
    return parsed;
  } catch {
    return null;
  }
}

export async function writeIndexFile(snapshot: VectorIndexSnapshot): Promise<string> {
  const filePath = getIndexFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(snapshot), "utf8");
  await fs.rename(tempPath, filePath);
  fileCache = null;
  return filePath;
}

/* -------------------------------------------------------------------------- */
/*  PostgreSQL store (pgvector when available, JSONB otherwise)                */
/* -------------------------------------------------------------------------- */

type PgMode = "pgvector" | "postgres-json";

let pgModePromise: Promise<PgMode | null> | null = null;

async function createTable(mode: PgMode) {
  const embeddingType =
    mode === "pgvector"
      ? `vector(${EMBEDDING_DIMENSIONS})`
      : "JSONB";

  await dbQuery(`
    CREATE TABLE IF NOT EXISTS ${TABLE} (
      id                TEXT PRIMARY KEY,
      namespace         TEXT NOT NULL DEFAULT 'panacea-website',
      doc_id            TEXT NOT NULL,
      doc_type          TEXT NOT NULL,
      title             TEXT NOT NULL,
      url               TEXT NOT NULL,
      chunk_index       INTEGER NOT NULL,
      content           TEXT NOT NULL,
      embedding         ${embeddingType} NOT NULL,
      knowledge_version TEXT NOT NULL,
      updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await dbQuery(`
    CREATE INDEX IF NOT EXISTS idx_chatbot_chunks_version
      ON ${TABLE} (namespace, knowledge_version)
  `);

  if (mode === "pgvector") {
    // HNSW is ideal for fast cosine search. If the installed pgvector version
    // does not support it, the sequential scan still works for this corpus.
    await dbQuery(`
      CREATE INDEX IF NOT EXISTS idx_chatbot_chunks_embedding
        ON ${TABLE} USING hnsw (embedding vector_cosine_ops)
    `).catch((err) => {
      console.warn("[rag] Could not create HNSW index:", (err as Error).message);
    });
  }
}

async function detectPgMode(): Promise<PgMode | null> {
  if (!isDatabaseConfigured()) return null;

  if (!pgModePromise) {
    pgModePromise = (async (): Promise<PgMode | null> => {
      let mode: PgMode = "postgres-json";

      try {
        await dbQuery(`CREATE EXTENSION IF NOT EXISTS vector`);
        mode = "pgvector";
      } catch {
        // pgvector is not installed. JSONB + in-app cosine is used instead.
      }

      await createTable(mode);

      // The table may already exist with a different embedding column type.
      const result = await dbQuery<{ udt_name: string }>(
        `SELECT udt_name FROM information_schema.columns
         WHERE table_name = $1 AND column_name = 'embedding'`,
        [TABLE]
      );
      const udt = result.rows[0]?.udt_name;
      if (udt === "vector") mode = "pgvector";
      else if (udt) mode = "postgres-json";

      return mode;
    })().catch((err) => {
      console.error("[rag] PostgreSQL RAG table setup failed:", (err as Error).message);
      pgModePromise = null;
      return null;
    });
  }

  return pgModePromise;
}

function toVectorLiteral(embedding: number[]) {
  return `[${embedding.join(",")}]`;
}

function parseEmbedding(value: unknown): number[] {
  if (Array.isArray(value)) return value as number[];
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed as number[];
    } catch {
      const trimmed = value.replace(/^\[|\]$/g, "").split(",");
      return trimmed.map((item) => Number(item)).filter((item) => Number.isFinite(item));
    }
  }
  return [];
}

type ChunkRow = {
  id: string;
  doc_id: string;
  doc_type: string;
  title: string;
  url: string;
  chunk_index: number;
  content: string;
  embedding?: unknown;
  knowledge_version: string;
  updated_at?: string;
  similarity?: number;
};

function rowToRecord(row: ChunkRow): VectorRecord {
  return {
    id: row.id,
    docId: row.doc_id,
    docType: row.doc_type,
    title: row.title,
    url: row.url,
    chunkIndex: row.chunk_index,
    content: row.content,
    embeddingText: `${row.title}\n${row.content}`,
    embedding: parseEmbedding(row.embedding),
    knowledgeVersion: row.knowledge_version,
  };
}

export async function writePostgresIndex(
  version: string,
  records: VectorRecord[]
): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  const mode = await detectPgMode();
  if (!mode) return false;

  const namespace = getRagNamespace();
  const pool = getPool();
  const client = await pool.connect();
  const insertBatchSize = 100;

  try {
    await client.query("BEGIN");
    await client.query(`DELETE FROM ${TABLE} WHERE namespace = $1`, [namespace]);

    for (let offset = 0; offset < records.length; offset += insertBatchSize) {
      const batch = records.slice(offset, offset + insertBatchSize);
      const params: unknown[] = [];
      const values: string[] = [];
      let cursor = 1;

      for (const record of batch) {
        const placeholders: string[] = [];
        const push = (value: unknown) => {
          params.push(value);
          placeholders.push(`$${cursor++}`);
        };

        push(record.id);
        push(namespace);
        push(record.docId);
        push(record.docType);
        push(record.title);
        push(record.url);
        push(record.chunkIndex);
        push(record.content);

        if (mode === "pgvector") {
          params.push(toVectorLiteral(record.embedding));
          placeholders.push(`$${cursor++}::vector`);
        } else {
          params.push(JSON.stringify(record.embedding));
          placeholders.push(`$${cursor++}::jsonb`);
        }

        push(version);
        values.push(`(${placeholders.join(", ")})`);
      }

      await client.query(
        `INSERT INTO ${TABLE}
          (id, namespace, doc_id, doc_type, title, url, chunk_index, content, embedding, knowledge_version)
         VALUES ${values.join(", ")}`,
        params
      );
    }

    await client.query("COMMIT");
    return true;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function searchPostgres(
  embedding: number[],
  options: { limit: number; knowledgeVersion: string }
): Promise<VectorSearchHit[] | null> {
  if (!isDatabaseConfigured()) return null;
  const mode = await detectPgMode();
  if (!mode) return null;

  const namespace = getRagNamespace();

  try {
    if (mode === "pgvector") {
      const result = await dbQuery<ChunkRow>(
        `SELECT id, doc_id, doc_type, title, url, chunk_index, content, knowledge_version,
                1 - (embedding <=> $1::vector) AS similarity
         FROM ${TABLE}
         WHERE namespace = $2 AND knowledge_version = $3
         ORDER BY embedding <=> $1::vector
         LIMIT $4`,
        [toVectorLiteral(embedding), namespace, options.knowledgeVersion, options.limit]
      );

      return result.rows.map((row) => ({
        ...rowToRecord(row),
        similarity: Number(row.similarity ?? 0),
      }));
    }

    const result = await dbQuery<ChunkRow>(
      `SELECT id, doc_id, doc_type, title, url, chunk_index, content, embedding, knowledge_version
       FROM ${TABLE}
       WHERE namespace = $1 AND knowledge_version = $2`,
      [namespace, options.knowledgeVersion]
    );

    return result.rows
      .map((row) => {
        const record = rowToRecord(row);
        return {
          ...record,
          similarity: cosineSimilarity(embedding, record.embedding),
        };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, options.limit);
  } catch (err) {
    console.error("[rag] PostgreSQL vector search failed:", (err as Error).message);
    return null;
  }
}

export async function searchFileIndex(
  embedding: number[],
  options: { limit: number; knowledgeVersion: string }
): Promise<VectorSearchHit[] | null> {
  const snapshot = await readIndexFile();
  if (!snapshot || snapshot.version !== options.knowledgeVersion) return null;

  return snapshot.records
    .map((record) => ({
      ...record,
      similarity: cosineSimilarity(embedding, record.embedding),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, options.limit);
}

export async function searchVectorStore(
  embedding: number[],
  options: { limit: number; knowledgeVersion: string }
): Promise<VectorSearchHit[] | null> {
  const postgresHits = await searchPostgres(embedding, options);
  if (postgresHits && postgresHits.length > 0) return postgresHits;

  const fileHits = await searchFileIndex(embedding, options);
  if (fileHits && fileHits.length > 0) return fileHits;

  return postgresHits ?? fileHits;
}

/* -------------------------------------------------------------------------- */
/*  Status                                                                     */
/* -------------------------------------------------------------------------- */

export async function getVectorStoreStatus(
  knowledgeVersion: string
): Promise<VectorStoreStatus> {
  const databaseConfigured = isDatabaseConfigured();
  let backend: VectorBackend = "none";
  let chunkCount = 0;
  let version: string | null = null;
  let updatedAt: string | null = null;

  if (databaseConfigured) {
    const mode = await detectPgMode();
    if (mode) {
      try {
        const result = await dbQuery<{ count: number; updated_at: string | null }>(
          `SELECT COUNT(*)::int AS count, MAX(updated_at) AS updated_at
           FROM ${TABLE}
           WHERE namespace = $1 AND knowledge_version = $2`,
          [getRagNamespace(), knowledgeVersion]
        );
        const row = result.rows[0];
        if (row && Number(row.count) > 0) {
          backend = mode;
          chunkCount = Number(row.count);
          version = knowledgeVersion;
          updatedAt = row.updated_at ? new Date(row.updated_at).toISOString() : null;
        }
      } catch (err) {
        console.error("[rag] PostgreSQL status check failed:", (err as Error).message);
      }
    }
  }

  if (chunkCount === 0) {
    const snapshot = await readIndexFile();
    if (snapshot && snapshot.version === knowledgeVersion) {
      backend = "file";
      chunkCount = snapshot.records.length;
      version = snapshot.version;
      updatedAt = snapshot.generatedAt;
    }
  }

  return {
    backend,
    chunkCount,
    knowledgeVersion: version,
    dimensions: EMBEDDING_DIMENSIONS,
    model: EMBEDDING_MODEL,
    updatedAt,
    databaseConfigured,
    indexFile: getIndexFilePath(),
  };
}
