import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import {
  createCareerApplication,
  listCareerApplications,
  updateCareerStatus,
  type CareerStatus,
} from "@/lib/db/repositories/careersRepo";
import { clip, isHttpUrl, isValidEmail } from "@/lib/validation";

const STATUSES = new Set<CareerStatus>(["received", "reviewing", "shortlisted", "rejected"]);

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  try {
    const applications = await listCareerApplications();
    return NextResponse.json({ ok: true, applications });
  } catch (err) {
    console.error("Failed to fetch applications:", err);
    return NextResponse.json({ error: "Failed to fetch applications." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Applications cannot be saved right now." },
      { status: 503 },
    );
  }

  let body: {
    fullName?: string;
    email?: string;
    phone?: string;
    roleTitle?: string;
    experienceYears?: string;
    portfolioUrl?: string;
    resumeUrl?: string;
    coverNote?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const fullName = clip(body.fullName, 120);
  const email = clip(body.email, 254);
  const roleTitle = clip(body.roleTitle, 160);
  const phone = clip(body.phone, 40);
  const experienceYears = clip(body.experienceYears, 40);
  const portfolioUrl = clip(body.portfolioUrl, 500);
  const resumeUrl = clip(body.resumeUrl, 500);
  const coverNote = clip(body.coverNote, 4000);

  if (!fullName || !email || !roleTitle) {
    return NextResponse.json(
      { error: "Full name, email, and role title are required." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (portfolioUrl && !isHttpUrl(portfolioUrl)) {
    return NextResponse.json(
      { error: "Portfolio must be an http or https link, not a file upload." },
      { status: 400 },
    );
  }
  if (resumeUrl && !isHttpUrl(resumeUrl)) {
    return NextResponse.json(
      { error: "Resume must be an http or https link, not a file upload." },
      { status: 400 },
    );
  }

  try {
    const application = await createCareerApplication({
      fullName,
      email,
      phone: phone || undefined,
      roleTitle,
      experienceYears: experienceYears || undefined,
      portfolioUrl: portfolioUrl || undefined,
      resumeUrl: resumeUrl || undefined,
      coverNote: coverNote || undefined,
    });
    return NextResponse.json({ ok: true, id: application.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save application:", err);
    return NextResponse.json({ error: "Could not save your application." }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let body: { id?: string; status?: CareerStatus };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.id || !body.status || !STATUSES.has(body.status)) {
    return NextResponse.json({ error: "Valid id and status are required." }, { status: 400 });
  }

  try {
    const updated = await updateCareerStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Application not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, application: updated });
  } catch (err) {
    console.error("Failed to update application:", err);
    return NextResponse.json({ error: "Failed to update application." }, { status: 500 });
  }
}
