"use client";

import { useCallback, useEffect, useState } from "react";
import AdminSectionNav from "@/components/admin/AdminSectionNav";
import type { ContactLeadRow, LeadStatus } from "@/lib/db/repositories/leadsRepo";
import type {
  CustomerEnquiryRow,
  CustomerEnquiryStatus,
} from "@/lib/db/repositories/customerEnquiriesRepo";

const STATUSES: Array<LeadStatus | "all"> = ["all", "new", "contacted", "qualified", "closed"];
const ENQUIRY_STATUSES: Array<CustomerEnquiryStatus | "all"> = [
  "all",
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CLOSED",
];

export default function AdminLeadsClient() {
  const [leads, setLeads] = useState<ContactLeadRow[]>([]);
  const [status, setStatus] = useState<LeadStatus | "all">("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [enquiries, setEnquiries] = useState<CustomerEnquiryRow[]>([]);
  const [enquiryStatus, setEnquiryStatus] = useState<CustomerEnquiryStatus | "all">("all");
  const [enquiryError, setEnquiryError] = useState("");
  const [enquiriesLoading, setEnquiriesLoading] = useState(true);

  const load = useCallback(async (nextStatus: LeadStatus | "all") => {
    setLoading(true);
    setError("");
    const query = nextStatus === "all" ? "" : `?status=${nextStatus}`;
    const res = await fetch(`/api/leads${query}`, { cache: "no-store" });
    if (res.status === 401) {
      window.location.href = "/admin/login?next=/admin/leads";
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Could not load leads.");
      setLeads([]);
    } else {
      setLeads(Array.isArray(data.leads) ? data.leads : []);
    }
    setLoading(false);
  }, []);

  const loadEnquiries = useCallback(async (nextStatus: CustomerEnquiryStatus | "all") => {
    setEnquiriesLoading(true);
    setEnquiryError("");
    const query = nextStatus === "all" ? "" : `?status=${nextStatus}`;
    try {
      const res = await fetch(`/api/customer-enquiries${query}`, { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/admin/login?next=/admin/leads";
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setEnquiryError(data.error || "Could not load chatbot enquiries.");
        setEnquiries([]);
      } else {
        setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      }
    } catch {
      setEnquiryError("Could not load chatbot enquiries.");
      setEnquiries([]);
    } finally {
      setEnquiriesLoading(false);
    }
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      void load(status);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [load, status]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      void loadEnquiries(enquiryStatus);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [enquiryStatus, loadEnquiries]);

  async function changeStatus(id: string, next: LeadStatus) {
    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Could not update this lead.");
      return;
    }
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status: next } : lead)),
    );
  }

  async function changeEnquiryStatus(id: string, next: CustomerEnquiryStatus) {
    const res = await fetch("/api/customer-enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, enquiryStatus: next }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setEnquiryError(data.error || "Could not update this chatbot enquiry.");
      return;
    }
    setEnquiries((current) =>
      current.map((enquiry) =>
        enquiry.id === id ? { ...enquiry, enquiry_status: next } : enquiry,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] px-4 pb-10 pt-6 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-screen-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#111]">Contact leads</h1>
            <p className="mt-1 text-sm text-slate-500">Newest first. Status can be updated. Leads are not deleted.</p>
          </div>
          <AdminSectionNav current="/admin/leads" />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <label className="text-sm font-semibold text-slate-700">
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as LeadStatus | "all")}
              className="ml-3 rounded-lg border border-slate-300 px-3 py-2"
            >
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3">When</th>
                  <th className="px-3 py-3">Name</th>
                  <th className="px-3 py-3">Contact</th>
                  <th className="px-3 py-3">Source</th>
                  <th className="px-3 py-3">Message</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-10 text-center text-slate-500">
                      Loading leads…
                    </td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-10 text-center text-slate-500">
                      No leads in this view.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id} className="border-t border-slate-100 align-top">
                      <td className="px-3 py-3 whitespace-nowrap text-slate-600">
                        {new Date(lead.created_at).toLocaleString()}
                      </td>
                      <td className="px-3 py-3 font-semibold text-slate-900">{lead.name}</td>
                      <td className="px-3 py-3 text-slate-600">
                        <div>{lead.email}</div>
                        <div>{[lead.country, lead.phone].filter(Boolean).join(" ")}</div>
                        {lead.interest ? <div>{lead.interest}</div> : null}
                      </td>
                      <td className="px-3 py-3 text-slate-600">{lead.source}</td>
                      <td className="max-w-sm px-3 py-3 text-slate-700">{lead.message}</td>
                      <td className="px-3 py-3">
                        <select
                          value={lead.status}
                          onChange={(event) => void changeStatus(lead.id, event.target.value as LeadStatus)}
                          className="rounded-lg border border-slate-300 px-2 py-1"
                        >
                          {STATUSES.filter((item) => item !== "all").map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#111]">AI chatbot enquiries</h2>
              <p className="mt-1 text-sm text-slate-500">
                Project details and conversation summaries submitted through the chatbot.
              </p>
            </div>
            <label className="text-sm font-semibold text-slate-700">
              Status
              <select
                value={enquiryStatus}
                onChange={(event) =>
                  setEnquiryStatus(event.target.value as CustomerEnquiryStatus | "all")
                }
                className="ml-3 rounded-lg border border-slate-300 px-3 py-2"
              >
                {ENQUIRY_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {enquiryError ? (
            <p className="mt-3 text-sm font-medium text-red-600">{enquiryError}</p>
          ) : null}
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3">When</th>
                  <th className="px-3 py-3">Name</th>
                  <th className="px-3 py-3">Contact</th>
                  <th className="px-3 py-3">Service</th>
                  <th className="px-3 py-3">Project requirements</th>
                  <th className="px-3 py-3">Conversation</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiriesLoading ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-10 text-center text-slate-500">
                      Loading chatbot enquiries…
                    </td>
                  </tr>
                ) : enquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-10 text-center text-slate-500">
                      No chatbot enquiries in this view.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="border-t border-slate-100 align-top">
                      <td className="whitespace-nowrap px-3 py-3 text-slate-600">
                        {new Date(enquiry.created_at).toLocaleString()}
                      </td>
                      <td className="px-3 py-3 font-semibold text-slate-900">
                        {enquiry.customer_name}
                      </td>
                      <td className="px-3 py-3 text-slate-600">
                        <a className="block hover:text-blue-700" href={`mailto:${enquiry.email}`}>
                          {enquiry.email}
                        </a>
                        <a
                          className="block hover:text-blue-700"
                          href={`tel:${enquiry.phone_number.replace(/[^\d+]/g, "")}`}
                        >
                          {enquiry.phone_number}
                        </a>
                      </td>
                      <td className="px-3 py-3 text-slate-700">{enquiry.service_name}</td>
                      <td className="max-w-sm whitespace-pre-wrap px-3 py-3 text-slate-700">
                        {enquiry.project_requirements}
                      </td>
                      <td className="max-w-sm px-3 py-3 text-slate-700">
                        <details>
                          <summary className="cursor-pointer font-semibold text-blue-700">
                            View summary
                          </summary>
                          <p className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap text-xs">
                            {enquiry.conversation_summary}
                          </p>
                        </details>
                      </td>
                      <td className="px-3 py-3">
                        <select
                          value={enquiry.enquiry_status}
                          onChange={(event) =>
                            void changeEnquiryStatus(
                              enquiry.id,
                              event.target.value as CustomerEnquiryStatus,
                            )
                          }
                          className="rounded-lg border border-slate-300 px-2 py-1"
                        >
                          {ENQUIRY_STATUSES.filter((item) => item !== "all").map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
