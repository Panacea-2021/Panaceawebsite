import { dbQuery } from "@/lib/db/pool";

export type CustomerEnquiryStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CLOSED";

export type CustomerEnquiryRow = {
  id: string;
  idempotency_key: string;
  customer_name: string;
  phone_number: string;
  email: string;
  service_name: string;
  project_requirements: string;
  conversation_summary: string;
  enquiry_status: CustomerEnquiryStatus;
  created_at: string;
  updated_at: string;
};

export type CreateCustomerEnquiryInput = Pick<
  CustomerEnquiryRow,
  | "idempotency_key"
  | "customer_name"
  | "phone_number"
  | "email"
  | "service_name"
  | "project_requirements"
  | "conversation_summary"
>;

export async function createCustomerEnquiry(input: CreateCustomerEnquiryInput) {
  const inserted = await dbQuery<CustomerEnquiryRow>(
    `INSERT INTO customer_enquiries (
       idempotency_key, customer_name, phone_number, email, service_name,
       project_requirements, conversation_summary
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (idempotency_key) DO NOTHING
     RETURNING *`,
    [
      input.idempotency_key,
      input.customer_name,
      input.phone_number,
      input.email,
      input.service_name,
      input.project_requirements,
      input.conversation_summary,
    ],
  );

  if (inserted.rows[0]) {
    return { enquiry: inserted.rows[0], duplicate: false };
  }

  const existing = await dbQuery<CustomerEnquiryRow>(
    "SELECT * FROM customer_enquiries WHERE idempotency_key = $1",
    [input.idempotency_key],
  );
  if (!existing.rows[0]) {
    throw new Error("Could not retrieve the enquiry after an idempotent submission.");
  }
  return { enquiry: existing.rows[0], duplicate: true };
}

export async function listCustomerEnquiries(options?: {
  status?: CustomerEnquiryStatus;
  limit?: number;
  offset?: number;
}): Promise<CustomerEnquiryRow[]> {
  const limit = Math.min(Math.max(options?.limit ?? 100, 1), 200);
  const offset = Math.max(options?.offset ?? 0, 0);

  if (options?.status) {
    const result = await dbQuery<CustomerEnquiryRow>(
      `SELECT * FROM customer_enquiries
       WHERE enquiry_status = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [options.status, limit, offset],
    );
    return result.rows;
  }

  const result = await dbQuery<CustomerEnquiryRow>(
    `SELECT * FROM customer_enquiries
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset],
  );
  return result.rows;
}

export async function updateCustomerEnquiryStatus(
  id: string,
  status: CustomerEnquiryStatus,
): Promise<CustomerEnquiryRow | null> {
  const result = await dbQuery<CustomerEnquiryRow>(
    `UPDATE customer_enquiries
     SET enquiry_status = $2
     WHERE id = $1
     RETURNING *`,
    [id, status],
  );
  return result.rows[0] ?? null;
}
