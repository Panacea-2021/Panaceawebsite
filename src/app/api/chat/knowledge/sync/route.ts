import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import { safeEqual } from "@/lib/adminAuth";
import { syncRagIndex } from "@/lib/chatbot/rag";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * Rebuilds the chatbot vector index from the current website content.
 *
 * Auth (any one):
 *  - an active admin session cookie, or
 *  - `x-rag-sync-token` header matching RAG_SYNC_TOKEN, or
 *  - non-production environment (local development convenience).
 *
 * POST /api/chat/knowledge/sync
 * POST /api/chat/knowledge/sync?force=1
 */
export async function POST(req: NextRequest) {
  const syncToken = process.env.RAG_SYNC_TOKEN?.trim();
  const providedToken = req.headers.get("x-rag-sync-token")?.trim() ?? "";
  const tokenValid = Boolean(
    syncToken && providedToken && safeEqual(providedToken, syncToken)
  );
  const admin = await isAdminRequest();
  const devOpen = process.env.NODE_ENV !== "production";

  if (!admin && !tokenValid && !devOpen) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const force = new URL(req.url).searchParams.get("force") === "1";

  try {
    const result = await syncRagIndex({ force });
    return NextResponse.json(result, { status: result.ok ? 200 : 500 });
  } catch (err) {
    console.error("[api/chat/knowledge/sync] Sync failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "RAG sync failed.",
      },
      { status: 500 }
    );
  }
}
