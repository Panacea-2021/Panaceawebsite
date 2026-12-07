"use client";

import { useCallback, useEffect, useState } from "react";
import AdminSectionNav from "@/components/admin/AdminSectionNav";
import type { CareerApplicationRow, CareerStatus } from "@/lib/db/repositories/careersRepo";

const STATUSES: CareerStatus[] = ["received", "reviewing", "shortlisted", "rejected"];

export default function AdminCareersClient() {
  const [applications, setApplications] = useState<CareerApplicationRow[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/careers", { cache: "no-store" });
    if (res.status === 401) {
      window.location.href = "/admin/login?next=/admin/careers";
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Could not load applications.");
      setApplications([]);
    } else {
      setApplications(Array.isArray(data.applications) ? data.applications : []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      void load();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [load]);

  async function changeStatus(id: string, status: CareerStatus) {
    const res = await fetch("/api/careers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Could not update this application.");
      return;
    }
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] px-4 pb-10 pt-6 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-screen-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#111]">Career applications</h1>
            <p className="mt-1 text-sm text-slate-500">Resume and portfolio are stored as links only.</p>
          </div>
          <AdminSectionNav current="/admin/careers" />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {error ? <p className="mb-3 text-sm font-medium text-red-600">{error}</p> : null}
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3">When</th>
                  <th className="px-3 py-3">Candidate</th>
                  <th className="px-3 py-3">Role</th>
                  <th className="px-3 py-3">Links</th>
                  <th className="px-3 py-3">Note</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-10 text-center text-slate-500">
                      Loading applications…
                    </td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-10 text-center text-slate-500">
                      No applications yet.
                    </td>
                  </tr>
                ) : (
                  applications.map((item) => (
                    <tr key={item.id} className="border-t border-slate-100 align-top">
                      <td className="px-3 py-3 whitespace-nowrap text-slate-600">
                        {new Date(item.created_at).toLocaleString()}
                      </td>
                      <td className="px-3 py-3 text-slate-700">
                        <div className="font-semibold text-slate-900">{item.full_name}</div>
                        <div>{item.email}</div>
                        <div>{item.phone}</div>
                      </td>
                      <td className="px-3 py-3 text-slate-700">
                        <div>{item.role_title}</div>
                        <div className="text-slate-500">{item.experience_years}</div>
                      </td>
                      <td className="px-3 py-3 text-[#0B4F8A]">
                        {item.portfolio_url ? (
                          <a href={item.portfolio_url} className="block underline" target="_blank" rel="noreferrer">
                            Portfolio
                          </a>
                        ) : null}
                        {item.resume_url ? (
                          <a href={item.resume_url} className="block underline" target="_blank" rel="noreferrer">
                            Resume
                          </a>
                        ) : null}
                      </td>
                      <td className="max-w-xs px-3 py-3 text-slate-700">{item.cover_note}</td>
                      <td className="px-3 py-3">
                        <select
                          value={item.status}
                          onChange={(event) => void changeStatus(item.id, event.target.value as CareerStatus)}
                          className="rounded-lg border border-slate-300 px-2 py-1"
                        >
                          {STATUSES.map((value) => (
                            <option key={value} value={value}>
                              {value}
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
