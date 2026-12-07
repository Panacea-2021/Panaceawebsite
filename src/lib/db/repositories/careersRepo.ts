import { dbQuery } from "@/lib/db/pool";

export type CareerStatus = "received" | "reviewing" | "shortlisted" | "rejected";

export type CareerApplicationRow = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role_title: string;
  experience_years: string | null;
  portfolio_url: string | null;
  resume_url: string | null;
  cover_note: string | null;
  status: CareerStatus;
  created_at: string;
  updated_at: string;
};

export type CreateCareerApplicationInput = {
  fullName: string;
  email: string;
  phone?: string;
  roleTitle: string;
  experienceYears?: string;
  portfolioUrl?: string;
  resumeUrl?: string;
  coverNote?: string;
};

export async function createCareerApplication(
  input: CreateCareerApplicationInput,
): Promise<CareerApplicationRow> {
  const result = await dbQuery<CareerApplicationRow>(
    `INSERT INTO career_applications (
       full_name, email, phone, role_title, experience_years,
       portfolio_url, resume_url, cover_note
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      input.fullName,
      input.email,
      input.phone || null,
      input.roleTitle,
      input.experienceYears || null,
      input.portfolioUrl || null,
      input.resumeUrl || null,
      input.coverNote || null,
    ],
  );
  return result.rows[0];
}

export async function updateCareerStatus(
  id: string,
  status: CareerStatus,
): Promise<CareerApplicationRow | null> {
  const result = await dbQuery<CareerApplicationRow>(
    `UPDATE career_applications
     SET status = $2
     WHERE id = $1
     RETURNING *`,
    [id, status],
  );
  return result.rows[0] ?? null;
}

export async function listCareerApplications(limit = 50): Promise<CareerApplicationRow[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 200);
  const result = await dbQuery<CareerApplicationRow>(
    `SELECT * FROM career_applications ORDER BY created_at DESC LIMIT $1`,
    [safeLimit],
  );
  return result.rows;
}
