import type { Metadata } from "next";
import AdminCareersClient from "@/components/admin/AdminCareersClient";

export const metadata: Metadata = {
  title: "Careers | Panacea Admin",
  robots: { index: false, follow: false },
};

export default function AdminCareersPage() {
  return <AdminCareersClient />;
}
