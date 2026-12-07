import { dbQuery } from "@/lib/db/pool";
import { isUniqueViolation } from "@/lib/validation";

export async function subscribeNewsletter(email: string, source = "Website") {
  try {
    const result = await dbQuery<{ id: string }>(
      `INSERT INTO newsletter_subscribers (email, source)
       VALUES ($1, $2)
       RETURNING id`,
      [email, source],
    );
    return { alreadySubscribed: false, id: result.rows[0]?.id ?? null };
  } catch (err) {
    if (isUniqueViolation(err)) return { alreadySubscribed: true, id: null };
    throw err;
  }
}
