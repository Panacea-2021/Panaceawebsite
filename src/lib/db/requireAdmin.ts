import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidAdminSession } from "@/lib/adminAuth";

export async function isAdminRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  return isValidAdminSession(token);
}
