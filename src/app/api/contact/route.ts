import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { createLead } from "@/lib/db/repositories/leadsRepo";
import { clip, isValidEmail, normalizeLeadSource } from "@/lib/validation";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  interest?: string;
  message?: string;
  source?: string;
};

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = clip(body.name, 120);
  const email = clip(body.email, 254);
  const message = clip(body.message, 5000);
  const phone = clip(body.phone, 40);
  const country = clip(body.country, 80);
  const interest = clip(body.interest, 160);
  const source = normalizeLeadSource(body.source);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Messages cannot be saved right now. Please email contact@panaceaitservices.com." },
      { status: 503 },
    );
  }

  let savedLeadId: string;
  try {
    const lead = await createLead({
      name,
      email,
      phone: phone || undefined,
      country: country || undefined,
      interest: interest || undefined,
      message,
      source,
    });
    savedLeadId = lead.id;
  } catch (err) {
    console.error("Failed to persist contact lead in PostgreSQL:", err);
    return NextResponse.json(
      { error: "Could not save your message. Please try again." },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || "contact@panaceaitservices.com";
  const subject = `[${source}] Inquiry from ${name}${interest ? ` — ${interest}` : ""}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${country ? `${country} ` : ""}${phone}` : null,
    interest ? `Interest: ${interest}` : null,
    "",
    message,
  ].filter(Boolean) as string[];
  const textBody = lines.join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL || "Panacea Website <onboarding@resend.dev>";
  let emailSent = false;

  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: email,
        subject,
        text: textBody,
      });
      emailSent = !error;
      if (error) console.error("Resend rejected contact email:", error.message);
    } catch (err) {
      console.error("Contact email send failed:", err);
    }
  }

  return NextResponse.json({
    ok: true,
    delivery: "database",
    leadId: savedLeadId,
    emailSent,
  });
}
