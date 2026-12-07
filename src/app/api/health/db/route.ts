import { NextResponse } from "next/server";
import { dbQuery, isDatabaseConfigured } from "@/lib/db/pool";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { ok: false, configured: false, error: "DATABASE_URL is not set." },
      { status: 503 },
    );
  }

  try {
    const timeRes = await dbQuery<{ now: string }>("SELECT NOW() AS now");
    const tablesRes = await dbQuery<{ table_name: string }>(
      `SELECT table_name
       FROM information_schema.tables
       WHERE table_schema = 'public'
         AND table_name IN ('contact_leads', 'blogs', 'career_applications', 'newsletter_subscribers')
       ORDER BY table_name`,
    );

    return NextResponse.json({
      ok: true,
      configured: true,
      serverTime: timeRes.rows[0]?.now ?? null,
      tables: tablesRes.rows.map((r) => r.table_name),
    });
  } catch (err) {
    console.error("Database health check failed:", err);
    return NextResponse.json(
      { ok: false, configured: true, error: "Database connection failed." },
      { status: 500 },
    );
  }
}
