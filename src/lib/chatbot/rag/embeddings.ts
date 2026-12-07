import { GoogleGenAI } from "@google/genai";

export const EMBEDDING_DIMENSIONS = Number(
  process.env.RAG_EMBEDDING_DIMENSIONS ?? 768
);

export const EMBEDDING_MODEL =
  process.env.GEMINI_EMBEDDING_MODEL?.trim() || "gemini-embedding-001";

/**
 * Optional comma-separated fallback list, used only when the primary model is
 * unavailable on the configured API (404 / NOT_FOUND). The Gemini Developer
 * API only exposes `gemini-embedding-001`, so no fallback is listed by default.
 */
const FALLBACK_MODELS = [
  EMBEDDING_MODEL,
  ...(process.env.GEMINI_EMBEDDING_FALLBACKS ?? "")
    .split(",")
    .map((model) => model.trim())
    .filter(Boolean),
].filter((model, index, models) => models.indexOf(model) === index);

export const EMBED_BATCH_SIZE = Number(
  process.env.RAG_EMBED_BATCH_SIZE ?? 24
);
export const BATCH_DELAY_MS = Number(
  process.env.RAG_EMBED_BATCH_DELAY_MS ?? 1500
);
const MAX_RETRIES = Number(process.env.RAG_EMBED_MAX_RETRIES ?? 6);

export type EmbeddingTaskType = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";

export function isEmbeddingConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function normalizeVector(values: number[]): number[] {
  let norm = 0;
  for (const value of values) norm += value * value;
  if (norm === 0) return values;
  const length = Math.sqrt(norm);
  return values.map((value) => value / length);
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRateLimitError(message: string) {
  return /429|RESOURCE_EXHAUSTED|quota|rate limit|too many requests/i.test(
    message
  );
}

function isMissingModelError(message: string) {
  return /404|NOT_FOUND|not found|does not support|unsupported/i.test(message);
}

function isTransientError(message: string) {
  return /timeout|timed out|fetch failed|network|ECONNRESET|ECONNREFUSED|EAI_AGAIN|ENOTFOUND|ETIMEDOUT|UND_ERR|socket hang up|503|UNAVAILABLE|overloaded|500|502|504|internal/i.test(
    message
  );
}

/** Extracts a `retryDelay` hint (e.g. "17s") from Gemini error details. */
function getRetryDelayMs(message: string): number | null {
  const match = message.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
  if (match) return Math.ceil(Number(match[1]) * 1000);
  const seconds = message.match(/retry in (\d+(?:\.\d+)?)s/i);
  if (seconds) return Math.ceil(Number(seconds[1]) * 1000);
  return null;
}

/**
 * Embeds a single batch of texts with retry/backoff. Throws after exhausting
 * retries so callers can checkpoint progress and resume later.
 */
export async function embedTextsBatch(
  texts: string[],
  taskType: EmbeddingTaskType,
  options: { timeoutMs?: number; maxRetries?: number } = {}
): Promise<number[][]> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured.");

  const ai = new GoogleGenAI({ apiKey });
  const maxRetries = options.maxRetries ?? MAX_RETRIES;
  const timeoutMs = options.timeoutMs;
  let lastError: unknown = null;

  for (let modelIndex = 0; modelIndex < FALLBACK_MODELS.length; modelIndex += 1) {
    const model = FALLBACK_MODELS[modelIndex];

    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      try {
        const response = await ai.models.embedContent({
          model,
          contents: texts,
          config: {
            taskType,
            outputDimensionality: EMBEDDING_DIMENSIONS,
            ...(timeoutMs ? { abortSignal: AbortSignal.timeout(timeoutMs) } : {}),
          },
        });

        const vectors = (response.embeddings ?? []).map(
          (embedding) => embedding.values ?? []
        );

        if (
          vectors.length !== texts.length ||
          vectors.some((vector) => vector.length === 0)
        ) {
          throw new Error(
            `Embedding response mismatch: expected ${texts.length} vectors, received ${vectors.length}.`
          );
        }

        return vectors.map(normalizeVector);
      } catch (err) {
        lastError = err;
        const message = err instanceof Error ? err.message : String(err);

        // A missing model cannot be fixed by retrying — try the next fallback.
        if (isMissingModelError(message)) {
          console.warn(
            `[rag] Embedding model "${model}" is unavailable: ${message.slice(0, 200)}`
          );
          break;
        }

        const retryable =
          isRateLimitError(message) || isTransientError(message);
        if (!retryable || attempt === maxRetries) {
          throw new Error(
            `Embedding request failed on model "${model}" after ${attempt + 1} attempt(s): ${message}`
          );
        }

        // Respect the server-provided retry delay, otherwise back off
        // exponentially (4s, 8s, 16s, 30s…) to stay under free-tier quotas.
        const hintedDelay = getRetryDelayMs(message);

        // A very large retry hint means the daily quota is exhausted, not a
        // short per-minute throttle. Stop and keep the checkpoint for later
        // instead of sleeping for hours.
        if (hintedDelay && hintedDelay > 5 * 60_000) {
          throw new Error(
            `Embedding quota appears exhausted (server asked to wait ${Math.round(hintedDelay / 60_000)} minutes). Progress is checkpointed; re-run the sync later or use a paid Gemini plan. Details: ${message.slice(0, 300)}`
          );
        }

        const backoff = Math.min(30_000, 4_000 * 2 ** attempt);
        const waitMs = Math.min(hintedDelay ?? backoff, 90_000);
        console.warn(
          `[rag] Embedding request throttled or interrupted (attempt ${attempt + 1}/${maxRetries + 1}); retrying in ${Math.round(waitMs / 1000)}s. Reason: ${message.slice(0, 160)}`
        );
        await delay(waitMs);
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Embedding request failed.");
}

/**
 * Embeds document chunks in batches. Vectors are L2-normalised so cosine
 * similarity can be computed with a plain dot product.
 */
export async function embedDocuments(
  texts: string[],
  onProgress?: (done: number, total: number) => void
): Promise<number[][]> {
  const results: number[][] = [];

  for (let index = 0; index < texts.length; index += EMBED_BATCH_SIZE) {
    const batch = texts.slice(index, index + EMBED_BATCH_SIZE);
    const vectors = await embedTextsBatch(batch, "RETRIEVAL_DOCUMENT");
    results.push(...vectors);
    onProgress?.(results.length, texts.length);

    // Small pacing delay between batches to avoid tripping per-minute quotas.
    if (BATCH_DELAY_MS > 0 && index + EMBED_BATCH_SIZE < texts.length) {
      await delay(BATCH_DELAY_MS);
    }
  }

  return results;
}

export async function embedQuery(
  text: string,
  timeoutMs = Number(process.env.RAG_QUERY_TIMEOUT_MS ?? 6_000)
): Promise<number[]> {
  const [vector] = await embedTextsBatch([text], "RETRIEVAL_QUERY", {
    timeoutMs,
    maxRetries: 0,
  });
  if (!vector) throw new Error("Query embedding was empty.");
  return vector;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let index = 0; index < a.length; index += 1) {
    dot += a[index] * b[index];
    normA += a[index] * a[index];
    normB += b[index] * b[index];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
