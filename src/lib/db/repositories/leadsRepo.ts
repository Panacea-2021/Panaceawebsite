import { dbQuery } from "@/lib/db/pool";

export type LeadStatus = "new" | "contacted" | "qualified" | "closed";

export type ContactLeadRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  interest: string | null;
  message: string;
  source: string;
  status: LeadStatus;
  created_at: string;
  updated_at: string;
};

export type CreateLeadInput = {
  name: string;
  email: string;
  phone?: string;
  country?: string;
  interest?: string;
  message: string;
  source?: string;
};

export async function createLead(input: CreateLeadInput): Promise<ContactLeadRow> {
  const result = await dbQuery<ContactLeadRow>(
    `INSERT INTO contact_leads (name, email, phone, country, interest, message, source)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [
      input.name,
      input.email,
      input.phone || null,
      input.country || null,
      input.interest || null,
      input.message,
      input.source || "Website",
    ],
  );
  return result.rows[0];
}

export async function listLeads(options?: {
  status?: LeadStatus;
  limit?: number;
  offset?: number;
}): Promise<ContactLeadRow[]> {
  const limit = Math.min(Math.max(options?.limit ?? 50, 1), 200);
  const offset = Math.max(options?.offset ?? 0, 0);

  if (options?.status) {
    const result = await dbQuery<ContactLeadRow>(
      `SELECT * FROM contact_leads
       WHERE status = $1
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [options.status, limit, offset],
    );
    return result.rows;
  }

  const result = await dbQuery<ContactLeadRow>(
    `SELECT * FROM contact_leads
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset],
  );
  return result.rows;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<ContactLeadRow | null> {
  const result = await dbQuery<ContactLeadRow>(
    `UPDATE contact_leads
     SET status = $2
     WHERE id = $1
     RETURNING *`,
    [id, status],
  );
  return result.rows[0] ?? null;
}
