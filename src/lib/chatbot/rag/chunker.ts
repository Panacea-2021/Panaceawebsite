import type { KnowledgeDoc } from "../knowledge";

export type KnowledgeChunk = {
  id: string;
  docId: string;
  docType: string;
  title: string;
  url: string;
  chunkIndex: number;
  /** Chunk body without the document heading. */
  content: string;
  /** Text sent to the embedding model (document title + chunk body). */
  embeddingText: string;
};

const CHUNK_MAX_CHARS = 1_000;
const CHUNK_OVERLAP_CHARS = 160;

function splitLongBlock(block: string): string[] {
  if (block.length <= CHUNK_MAX_CHARS) return [block];

  const words = block.split(/\s+/);
  const parts: string[] = [];
  let current = "";

  for (const word of words) {
    if (current.length === 0) {
      current = word;
    } else if (current.length + word.length + 1 <= CHUNK_MAX_CHARS) {
      current += ` ${word}`;
    } else {
      parts.push(current);
      current = word;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function chunkDocument(doc: KnowledgeDoc): KnowledgeChunk[] {
  const blocks = doc.content
    .split(/\n\s*\n|\n(?=- )/)
    .map((block) => block.trim())
    .filter(Boolean)
    .flatMap(splitLongBlock);

  const chunks: string[] = [];
  let buffer = "";

  const flush = () => {
    const value = buffer.trim();
    if (value) chunks.push(value);
    buffer = value.length > CHUNK_OVERLAP_CHARS
      ? value.slice(-CHUNK_OVERLAP_CHARS).trim()
      : "";
  };

  for (const block of blocks) {
    const candidate = buffer ? `${buffer}\n${block}` : block;
    if (candidate.length <= CHUNK_MAX_CHARS) {
      buffer = candidate;
    } else {
      flush();
      buffer = buffer ? `${buffer}\n${block}` : block;
      if (buffer.length > CHUNK_MAX_CHARS) {
        // Overlap + a very long block can still overflow; split again.
        const overflow = splitLongBlock(buffer);
        chunks.push(...overflow.slice(0, -1));
        buffer = overflow[overflow.length - 1] ?? "";
      }
    }
  }
  flush();

  return chunks.map((content, index) => ({
    id: `${doc.id}#${index}`,
    docId: doc.id,
    docType: doc.type,
    title: doc.title,
    url: doc.url,
    chunkIndex: index,
    content,
    embeddingText: `${doc.title}\n${content}`,
  }));
}

export function chunkKnowledgeDocs(docs: KnowledgeDoc[]): KnowledgeChunk[] {
  return docs.flatMap(chunkDocument);
}
