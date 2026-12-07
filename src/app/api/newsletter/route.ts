import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { subscribeNewsletter } from "@/lib/db/repositories/newsletterRepo";
import { clip, isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let body: { email?: string; source?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = clip(body.email, 254).toLowerCase();
  const source = clip(body.source, 80) || "Website";
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const result = await subscribeNewsletter(email, source);
    return NextResponse.json({ ok: true, alreadySubscribed: result.alreadySubscribed });
  } catch (err) {
    console.error("Failed to save newsletter subscriber:", err);
    return NextResponse.json({ error: "Could not save this subscription." }, { status: 503 });
  }
}
