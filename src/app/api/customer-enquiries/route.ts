import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import {
  createCustomerEnquiry,
  listCustomerEnquiries,
  updateCustomerEnquiryStatus,
  type CustomerEnquiryStatus,
} from "@/lib/db/repositories/customerEnquiriesRepo";
import { companyProfile } from "@/data/companyProfile";
import { clip, isValidEmail, isValidPhoneNumber } from "@/lib/validation";

export const runtime = "nodejs";

const STATUSES = new Set<CustomerEnquiryStatus>([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CLOSED",
]);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Expected an enquiry object." }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;

  const fieldLimits: Array<[string, number]> = [
    ["customerName", 120],
    ["phoneNumber", 40],
    ["email", 254],
    ["serviceName", 160],
    ["projectRequirements", 5_000],
    ["conversationSummary", 8_000],
    ["idempotencyKey", 36],
  ];
  if (
    fieldLimits.some(([key, limit]) => {
      const value = body[key];
      return typeof value === "string" && value.trim().length > limit;
    })
  ) {
    return NextResponse.json({ error: "One or more enquiry fields exceed the allowed length." }, { status: 400 });
  }

  const customerName = clip(typeof body.customerName === "string" ? body.customerName : undefined, 120);
  const phoneNumber = clip(typeof body.phoneNumber === "string" ? body.phoneNumber : undefined, 40);
  const email = clip(typeof body.email === "string" ? body.email : undefined, 254);
  const serviceName = clip(typeof body.serviceName === "string" ? body.serviceName : undefined, 160);
  const projectRequirements = clip(
    typeof body.projectRequirements === "string" ? body.projectRequirements : undefined,
    5_000,
  );
  const conversationSummary = clip(
    typeof body.conversationSummary === "string" ? body.conversationSummary : undefined,
    8_000,
  );
  const idempotencyKey = clip(
    typeof body.idempotencyKey === "string" ? body.idempotencyKey : undefined,
    36,
  );

  if (
    !customerName ||
    !phoneNumber ||
    !email ||
    !serviceName ||
    !projectRequirements ||
    !conversationSummary ||
    !UUID_PATTERN.test(idempotencyKey)
  ) {
    return NextResponse.json(
      { error: "Name, phone, email, service, project requirements, conversation summary, and a valid submission key are required." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!isValidPhoneNumber(phoneNumber)) {
    return NextResponse.json(
      { error: "Enter a phone number containing 7 to 15 digits." },
      { status: 400 },
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Enquiries cannot be saved right now. Please try again later or use the Contact page." },
      { status: 503 },
    );
  }

  try {
    const result = await createCustomerEnquiry({
      idempotency_key: idempotencyKey,
      customer_name: customerName,
      phone_number: phoneNumber,
      email,
      service_name: serviceName,
      project_requirements: projectRequirements,
      conversation_summary: conversationSummary,
    });

    let notificationSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !result.duplicate) {
      try {
        const resend = new Resend(resendKey);
        const { error } = await resend.emails.send({
          from: process.env.CONTACT_FROM_EMAIL || "Panacea Website <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL || companyProfile.email],
          replyTo: email,
          subject: `[Chatbot enquiry] ${serviceName} — ${customerName}`,
          text: [
            `Name: ${customerName}`,
            `Email: ${email}`,
            `Phone: ${phoneNumber}`,
            `Service: ${serviceName}`,
            "",
            "Project requirements:",
            projectRequirements,
            "",
            "Conversation summary:",
            conversationSummary,
          ].join("\n"),
        });
        notificationSent = !error;
        if (error) console.error("Resend rejected customer enquiry notification:", error.message);
      } catch (error) {
        console.error("Customer enquiry notification failed:", error);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        enquiryId: result.enquiry.id,
        duplicate: result.duplicate,
        notificationSent,
      },
      { status: result.duplicate ? 200 : 201 },
    );
  } catch (error) {
    console.error("Failed to save customer enquiry:", error);
    return NextResponse.json(
      { error: "Could not save your enquiry. Please try again." },
      { status: 503 },
    );
  }
}

export async function GET(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const statusParam = searchParams.get("status");
  if (statusParam && !STATUSES.has(statusParam as CustomerEnquiryStatus)) {
    return NextResponse.json({ error: "Invalid enquiry status filter." }, { status: 400 });
  }
  const limit = Number(searchParams.get("limit") || 100);
  const offset = Number(searchParams.get("offset") || 0);

  try {
    const enquiries = await listCustomerEnquiries({
      status: (statusParam as CustomerEnquiryStatus | null) ?? undefined,
      limit: Number.isFinite(limit) ? limit : 100,
      offset: Number.isFinite(offset) ? offset : 0,
    });
    return NextResponse.json({ ok: true, enquiries });
  } catch (error) {
    console.error("Failed to fetch customer enquiries:", error);
    return NextResponse.json({ error: "Failed to fetch customer enquiries." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Expected an enquiry update object." }, { status: 400 });
  }
  const body = parsed as { id?: string; enquiryStatus?: CustomerEnquiryStatus };
  if (!body.id || !body.enquiryStatus || !STATUSES.has(body.enquiryStatus)) {
    return NextResponse.json({ error: "Valid id and enquiry status are required." }, { status: 400 });
  }

  try {
    const enquiry = await updateCustomerEnquiryStatus(body.id, body.enquiryStatus);
    if (!enquiry) {
      return NextResponse.json({ error: "Customer enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, enquiry });
  } catch (error) {
    console.error("Failed to update customer enquiry status:", error);
    return NextResponse.json({ error: "Failed to update customer enquiry." }, { status: 500 });
  }
}
