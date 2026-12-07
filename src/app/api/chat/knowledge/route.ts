import { NextRequest, NextResponse } from "next/server";
import {
  buildCareerLookup,
  detectIntent,
  getKnowledgeStats,
  searchKnowledge,
} from "@/lib/chatbot/knowledge";
import { getRagStatus, searchRag } from "@/lib/chatbot/rag";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Knowledge-base audit endpoint.
 *
 * GET /api/chat/knowledge
 *   → document counts, indexed pages, version and generated timestamp.
 *
 * GET /api/chat/knowledge?q=are%20you%20hiring%20designers
 *   → intent, ranked documents (without full body) and job-role matching.
 *
 * GET /api/chat/knowledge?refresh=1
 *   → rebuilds the in-memory index from the current source modules.
 *
 * Useful for verifying that content changes on the website have reached the
 * assistant. In production the same rebuild happens automatically on deploy.
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const query = (url.searchParams.get("q") ?? "").trim().slice(0, 500);
  const refresh = url.searchParams.get("refresh") === "1";

  const stats = getKnowledgeStats(refresh);

  const results = query
    ? searchKnowledge(query, 8).map((doc) => ({
        id: doc.id,
        type: doc.type,
        title: doc.title,
        url: doc.url,
        score: Number(doc.score.toFixed(3)),
      }))
    : undefined;

  const [ragStatus, ragHits] = await Promise.all([
    getRagStatus().catch((err) => ({
      backend: "none" as const,
      chunkCount: 0,
      knowledgeVersion: null,
      dimensions: 0,
      model: "",
      updatedAt: null,
      databaseConfigured: Boolean(process.env.DATABASE_URL),
      indexFile: "",
      error: err instanceof Error ? err.message : String(err),
    })),
    query ? searchRag(query, 5).catch(() => []) : Promise.resolve([]),
  ]);

  const intent = query ? detectIntent(query) : undefined;
  const careerLookup =
    query && intent === "jobs"
      ? (() => {
          const lookup = buildCareerLookup(query);
          return {
            requestedRole: lookup.requestedRole,
            match: lookup.match?.title ?? null,
            missingRole: lookup.missingRole,
            openings: lookup.openings.map((job) => job.title),
          };
        })()
      : undefined;

  return NextResponse.json(
    {
      ok: true,
      ...stats,
      rag: {
        ...ragStatus,
        queryHits: ragHits.map((hit) => ({
          docId: hit.docId,
          title: hit.title,
          url: hit.url,
          score: Number(hit.similarity.toFixed(3)),
          excerpt: hit.content.slice(0, 180),
        })),
      },
      ...(query ? { query, intent, results, careerLookup } : {}),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
