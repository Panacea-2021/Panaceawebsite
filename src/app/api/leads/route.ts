import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import { listLeads, updateLeadStatus, type LeadStatus } from "@/lib/db/repositories/leadsRepo";

const VALID_STATUSES = new Set<LeadStatus>(["new", "contacted", "qualified", "closed"]);

export async function GET(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const statusParam = searchParams.get("status") as LeadStatus | null;
  const limit = Number(searchParams.get("limit") || 50);
  const offset = Number(searchParams.get("offset") || 0);

  if (statusParam && !VALID_STATUSES.has(statusParam)) {
    return NextResponse.json({ error: "Invalid lead status filter." }, { status: 400 });
  }

  try {
    const leads = await listLeads({
      status: statusParam ?? undefined,
      limit: Number.isFinite(limit) ? limit : 50,
      offset: Number.isFinite(offset) ? offset : 0,
    });
    return NextResponse.json({ ok: true, leads });
  } catch (err) {
    console.error("Failed to fetch leads:", err);
    return NextResponse.json({ error: "Failed to fetch leads." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let body: { id?: string; status?: LeadStatus };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.id || !body.status || !VALID_STATUSES.has(body.status)) {
    return NextResponse.json({ error: "Valid id and status are required." }, { status: 400 });
  }

  try {
    const updated = await updateLeadStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, lead: updated });
  } catch (err) {
    console.error("Failed to update lead:", err);
    return NextResponse.json({ error: "Failed to update lead." }, { status: 500 });
  }
}
