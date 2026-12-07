import type { Metadata } from "next";
import AdminLeadsClient from "@/components/admin/AdminLeadsClient";

export const metadata: Metadata = {
  title: "Leads | Panacea Admin",
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage() {
  return <AdminLeadsClient />;
}
