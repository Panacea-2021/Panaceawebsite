"use client";

import React from "react";

type Screen = {
  label: string;
  device: "laptop" | "phone";
  content: React.ReactNode;
};

const stoxScreens: Screen[] = [
  {
    label: "Homepage — Market Overview",
    device: "laptop",
    content: (
      <div className="h-full w-full bg-[#0f172a] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black text-cyan-300">STOX 11</span>
          <div className="flex gap-2">
            <span className="h-2 w-8 rounded bg-slate-700" />
            <span className="h-2 w-8 rounded bg-slate-700" />
            <span className="h-2 w-8 rounded bg-cyan-500" />
          </div>
        </div>
        <div className="mb-3 rounded-lg bg-slate-800 p-3">
          <p className="text-xs font-bold text-white">Trade Smarter. Invest Better.</p>
          <p className="mt-1 text-[10px] text-slate-400">Real-time market data & analytics</p>
          <div className="mt-2 h-6 w-24 rounded bg-cyan-500" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["NIFTY 50", "SENSEX", "BANK NIFTY"].map((n, i) => (
            <div key={n} className="rounded-lg bg-slate-800 p-2">
              <p className="text-[9px] text-slate-400">{n}</p>
              <p className="text-sm font-bold text-white">{["22,450", "73,890", "47,120"][i]}</p>
              <p className={`text-[9px] ${i === 2 ? "text-red-400" : "text-emerald-400"}`}>
                {i === 2 ? "-0.12%" : "+0.85%"}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-slate-800 p-3">
          <div className="h-24 rounded bg-slate-900" />
        </div>
      </div>
    ),
  },
  {
    label: "Dashboard — Portfolio Summary",
    device: "laptop",
    content: (
      <div className="h-full w-full bg-[#0f172a] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black text-cyan-300">Dashboard</span>
          <span className="text-[10px] text-slate-400">Welcome back, User</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { l: "Portfolio", v: "$248,500", c: "text-cyan-300" },
            { l: "Today's P&L", v: "+$3,240", c: "text-emerald-400" },
            { l: "Positions", v: "12", c: "text-amber-400" },
            { l: "Win Rate", v: "68%", c: "text-pink-400" },
          ].map((k) => (
            <div key={k.l} className="rounded-lg bg-slate-800 p-2">
              <p className="text-[9px] text-slate-400">{k.l}</p>
              <p className={`text-sm font-bold ${k.c}`}>{k.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg bg-slate-800 p-3">
            <p className="mb-2 text-[10px] font-bold text-white">Performance Chart</p>
            <div className="h-32 rounded bg-slate-900" />
          </div>
          <div className="rounded-lg bg-slate-800 p-3">
            <p className="mb-2 text-[10px] font-bold text-white">Watchlist</p>
            <div className="space-y-2">
              {["AAPL", "TSLA", "INFY", "RELIANCE"].map((s) => (
                <div key={s} className="flex justify-between text-[9px] text-slate-300">
                  <span>{s}</span>
                  <span className="text-emerald-400">+1.2%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    label: "Stock Details Page",
    device: "laptop",
    content: (
      <div className="h-full w-full bg-[#0f172a] p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xs font-black text-cyan-300">STOX 11</span>
          <span className="text-[10px] text-slate-500">/ stock / AAPL</span>
        </div>
        <div className="rounded-lg bg-slate-800 p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-white">Apple Inc. (AAPL)</p>
              <p className="text-[10px] text-slate-400">NASDAQ • Technology</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-white">$189.45</p>
              <p className="text-[10px] text-emerald-400">+2.34 (1.25%)</p>
            </div>
          </div>
          <div className="mt-3 h-40 rounded bg-slate-900" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-slate-800 p-3">
            <p className="text-[10px] font-bold text-white">Key Stats</p>
            <div className="mt-2 space-y-1 text-[9px] text-slate-300">
              <div className="flex justify-between"><span>Open</span><span>187.10</span></div>
              <div className="flex justify-between"><span>High</span><span>190.20</span></div>
              <div className="flex justify-between"><span>Low</span><span>186.80</span></div>
              <div className="flex justify-between"><span>Volume</span><span>45.2M</span></div>
            </div>
          </div>
          <div className="rounded-lg bg-slate-800 p-3">
            <p className="text-[10px] font-bold text-white">About</p>
            <p className="mt-2 text-[9px] leading-relaxed text-slate-400">
              Apple Inc. designs, manufactures, and markets smartphones, personal computers,
              tablets, wearables, and accessories worldwide.
            </p>
            <div className="mt-3 h-8 rounded bg-cyan-500" />
          </div>
        </div>
      </div>
    ),
  },
];

const genericWebScreens = (name: string, color: string): Screen[] => [
  {
    label: `${name} — Homepage`,
    device: "laptop",
    content: (
      <div className="h-full w-full bg-slate-900 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black" style={{ color }}>{name}</span>
          <div className="flex gap-2">
            <span className="h-2 w-8 rounded bg-slate-700" />
            <span className="h-2 w-8 rounded bg-slate-700" />
            <span className="h-2 w-8 rounded" style={{ backgroundColor: color }} />
          </div>
        </div>
        <div className="mb-3 rounded-lg p-4" style={{ background: `linear-gradient(135deg, ${color}33, ${color}11)` }}>
          <p className="text-sm font-bold text-white">Welcome to {name}</p>
          <p className="mt-1 text-[10px] text-slate-300">A professional digital solution</p>
          <div className="mt-2 h-6 w-28 rounded" style={{ backgroundColor: color }} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg bg-slate-800 p-2">
              <div className="mb-2 h-12 rounded" style={{ backgroundColor: `${color}44` }} />
              <p className="text-[9px] text-slate-300">Feature {i}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-slate-800 p-3">
          <div className="h-20 rounded bg-slate-900" />
        </div>
      </div>
    ),
  },
  {
    label: `${name} — Dashboard`,
    device: "laptop",
    content: (
      <div className="h-full w-full bg-slate-900 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black" style={{ color }}>{name}</span>
          <span className="text-[10px] text-slate-400">Dashboard</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {["Metric A", "Metric B", "Metric C", "Metric D"].map((m, i) => (
            <div key={m} className="rounded-lg bg-slate-800 p-2">
              <p className="text-[9px] text-slate-400">{m}</p>
              <p className="text-sm font-bold text-white">{["1,240", "8,420", "3,180", "99.9%"][i]}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg bg-slate-800 p-3">
            <p className="mb-2 text-[10px] font-bold text-white">Activity Chart</p>
            <div className="h-32 rounded bg-slate-900" />
          </div>
          <div className="rounded-lg bg-slate-800 p-3">
            <p className="mb-2 text-[10px] font-bold text-white">Recent</p>
            <div className="space-y-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-2 rounded bg-slate-700" />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    label: `${name} — Listing Page`,
    device: "laptop",
    content: (
      <div className="h-full w-full bg-slate-900 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black" style={{ color }}>{name}</span>
          <span className="text-[10px] text-slate-400">Listing</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-lg bg-slate-800 p-2">
              <div className="mb-2 h-14 rounded" style={{ backgroundColor: `${color}44` }} />
              <p className="text-[9px] text-slate-300">Item {i}</p>
              <p className="text-[9px] font-bold" style={{ color }}>
                $99
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const genericMobileScreens = (name: string, color: string): Screen[] => [
  {
    label: `${name} — Splash / Login`,
    device: "phone",
    content: (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-4">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl" style={{ backgroundColor: color }}>
          <span className="text-2xl font-black text-white">{name.charAt(0)}</span>
        </div>
        <p className="text-sm font-bold text-white">{name}</p>
        <p className="mt-1 text-[10px] text-slate-400">Welcome back</p>
        <div className="mt-6 w-full space-y-3">
          <div className="h-10 rounded-lg bg-slate-800" />
          <div className="h-10 rounded-lg bg-slate-800" />
          <div className="h-10 rounded-lg" style={{ backgroundColor: color }} />
        </div>
      </div>
    ),
  },
  {
    label: `${name} — Home Screen`,
    device: "phone",
    content: (
      <div className="h-full w-full bg-slate-900 p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black" style={{ color }}>{name}</span>
          <div className="h-6 w-6 rounded-full bg-slate-700" />
        </div>
        <div className="rounded-lg p-3" style={{ background: `linear-gradient(135deg, ${color}44, ${color}11)` }}>
          <p className="text-[10px] text-slate-300">Welcome</p>
          <p className="text-sm font-bold text-white">Hello, User</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["Item 1", "Item 2", "Item 3", "Item 4"].map((t) => (
            <div key={t} className="rounded-lg bg-slate-800 p-2">
              <div className="mb-1 h-8 rounded" style={{ backgroundColor: `${color}44` }} />
              <p className="text-[8px] text-slate-300">{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-lg bg-slate-800 p-2">
              <div className="h-2 rounded bg-slate-700" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    label: `${name} — Details Screen`,
    device: "phone",
    content: (
      <div className="h-full w-full bg-slate-900 p-3">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[10px] text-slate-400">← Back</span>
          <span className="text-xs font-black" style={{ color }}>{name}</span>
        </div>
        <div className="rounded-lg bg-slate-800 p-3">
          <div className="mb-2 h-24 rounded" style={{ backgroundColor: `${color}44` }} />
          <p className="text-sm font-bold text-white">Detail Title</p>
          <p className="mt-1 text-[9px] text-slate-400">Description of this item goes here.</p>
          <div className="mt-3 h-8 rounded" style={{ backgroundColor: color }} />
        </div>
        <div className="mt-3 rounded-lg bg-slate-800 p-3">
          <p className="text-[10px] font-bold text-white">Related</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[1, 2].map((i) => (
              <div key={i} className="h-16 rounded bg-slate-700" />
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

const evergreenMixedScreens: Screen[] = [
  {
    label: "Website — Homepage",
    device: "laptop",
    content: (
      <div className="h-full w-full bg-[#f0fdf4] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black text-emerald-700">Evergreen</span>
          <div className="flex gap-2">
            <span className="h-2 w-8 rounded bg-emerald-200" />
            <span className="h-2 w-8 rounded bg-emerald-200" />
            <span className="h-2 w-8 rounded bg-emerald-500" />
          </div>
        </div>
        <div className="mb-3 rounded-lg bg-emerald-700 p-4">
          <p className="text-sm font-bold text-white">Manage Properties & Maintenance</p>
          <p className="mt-1 text-[10px] text-emerald-100">Track service requests and facility operations</p>
          <div className="mt-2 h-6 w-28 rounded bg-cyan-400" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Properties", "Open Requests", "Completed"].map((n, i) => (
            <div key={n} className="rounded-lg bg-white p-2 shadow-sm">
              <p className="text-[9px] text-emerald-700">{n}</p>
              <p className="text-sm font-bold text-emerald-900">{["24", "18", "47"][i]}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-white p-3 shadow-sm">
          <div className="h-24 rounded bg-emerald-50" />
        </div>
      </div>
    ),
  },
  {
    label: "Website — Property Details",
    device: "laptop",
    content: (
      <div className="h-full w-full bg-[#f0fdf4] p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xs font-black text-emerald-700">Evergreen</span>
          <span className="text-[10px] text-emerald-600">/ property / sunrise-block-a</span>
        </div>
        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="text-sm font-bold text-emerald-900">Sunrise Apartments — Block A</p>
          <p className="text-[10px] text-emerald-600">12 units • 3 open requests</p>
          <div className="mt-2 h-28 rounded bg-emerald-50" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white p-3 shadow-sm">
            <p className="text-[10px] font-bold text-emerald-700">Maintenance Status</p>
            <p className="mt-1 text-lg font-bold text-emerald-900">85%</p>
          </div>
          <div className="rounded-lg bg-white p-3 shadow-sm">
            <p className="text-[10px] font-bold text-emerald-700">Pending Requests</p>
            <p className="mt-1 text-lg font-bold text-amber-600">3</p>
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-white p-3 shadow-sm">
          <p className="text-[10px] font-bold text-emerald-700">Recent Activity</p>
          <div className="mt-2 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-2 rounded bg-emerald-100" />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    label: "Mobile — Login",
    device: "phone",
    content: (
      <div className="flex h-full w-full flex-col items-center justify-center bg-emerald-900 p-4">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500">
          <span className="text-2xl font-black text-white">E</span>
        </div>
        <p className="text-sm font-bold text-white">Evergreen</p>
        <p className="mt-1 text-[10px] text-emerald-200">Facility Management</p>
        <div className="mt-6 w-full space-y-3">
          <div className="h-10 rounded-lg bg-emerald-800" />
          <div className="h-10 rounded-lg bg-emerald-800" />
          <div className="h-10 rounded-lg bg-emerald-400" />
        </div>
        <p className="mt-4 text-[10px] text-emerald-200">New user? Register</p>
      </div>
    ),
  },
  {
    label: "Mobile — Dashboard",
    device: "phone",
    content: (
      <div className="h-full w-full bg-emerald-900 p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black text-emerald-300">Evergreen</span>
          <div className="h-6 w-6 rounded-full bg-emerald-700" />
        </div>
        <div className="rounded-lg bg-emerald-800 p-3">
          <p className="text-[10px] text-emerald-200">Total Properties</p>
          <p className="text-xl font-bold text-white">24</p>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-emerald-800 p-2">
            <p className="text-[9px] text-emerald-200">Open Requests</p>
            <p className="text-sm font-bold text-amber-400">18</p>
          </div>
          <div className="rounded-lg bg-emerald-800 p-2">
            <p className="text-[9px] text-emerald-200">Completed</p>
            <p className="text-sm font-bold text-emerald-300">47</p>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg bg-emerald-800 p-2">
              <div className="h-2 rounded bg-emerald-700" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    label: "Mobile — Request Details",
    device: "phone",
    content: (
      <div className="h-full w-full bg-emerald-900 p-3">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[10px] text-emerald-200">← Back</span>
          <span className="text-xs font-black text-emerald-300">Evergreen</span>
        </div>
        <div className="rounded-lg bg-emerald-800 p-3">
          <p className="text-sm font-bold text-white">Sunrise Apartments</p>
          <p className="text-[9px] text-emerald-200">Plumbing Repair • High Priority</p>
          <div className="mt-2 h-6 rounded bg-amber-500" />
          <p className="mt-2 text-[9px] text-emerald-200">Assigned: Ramesh Kumar</p>
        </div>
        <div className="mt-3 rounded-lg bg-emerald-800 p-3">
          <p className="text-[10px] font-bold text-emerald-200">Timeline</p>
          <div className="mt-2 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <div className="h-2 flex-1 rounded bg-emerald-700" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 h-10 rounded-lg bg-emerald-400" />
      </div>
    ),
  },
];

const screensByProject: Record<string, Screen[]> = {
  "stox-11": stoxScreens,
  "hyderabad-party-rentals": genericWebScreens("Hyderabad Party Rentals", "#a855f7"),
  "bov": genericWebScreens("BOV", "#3b82f6"),
  "mutual-funds": genericWebScreens("Mutual Funds", "#059669"),
  "omr-sheet": genericWebScreens("OMR Sheet", "#64748b"),
  "child-care-management": genericWebScreens("Child Care Management", "#ec4899"),
  "brain-buzz": genericWebScreens("Brain Buzz", "#7c3aed"),
  "digi-akshara": genericMobileScreens("Digi Akshara", "#0891b2"),
  "baba-car-wash": genericMobileScreens("Baba Car Wash", "#0284c7"),
  "evergreen": evergreenMixedScreens,
};

export default function ProjectScreens({ slug }: { slug: string }) {
  const screens = (screensByProject[slug] ?? []).filter((screen) => screen.device === "phone");
  if (screens.length === 0) return null;

  return (
    <div className="space-y-8">
      {screens.length > 0 && slug === "evergreen" && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Mobile App Showcase
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
              Explore the Evergreen Mobile Experience
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
              A preview of the Evergreen mobile application screens, including authentication,
              dashboard, and service request tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-center gap-6 md:gap-8">
            {screens.map((screen, idx) => {
              const isCenter = idx === 1;
              const width = isCenter ? "w-[190px] md:w-[220px]" : "w-[160px] md:w-[190px]";
              return (
                <div
                  key={screen.label}
                  className={`flex flex-col items-center transition-transform duration-300 hover:-translate-y-2 ${
                    isCenter ? "z-10" : "z-0"
                  }`}
                >
                  <div
                    className={`overflow-hidden rounded-[2.2rem] border-[5px] border-slate-800 bg-slate-800 shadow-[0_18px_45px_rgba(15,23,42,0.22)] ${
                      isCenter ? "shadow-[0_22px_55px_rgba(15,23,42,0.28)]" : ""
                    }`}
                  >
                    <div className="mb-1 flex justify-center">
                      <div className="h-4 w-16 rounded-b-xl bg-slate-900" />
                    </div>
                    <div className="overflow-hidden rounded-[1.6rem] bg-slate-900">
                      <div className={`aspect-[9/19] ${width} overflow-hidden`}>{screen.content}</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-xs font-bold text-slate-700">
                      {String(idx + 1).padStart(2, "0")} — {screen.label.replace("Mobile — ", "")}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">Illustrative UI concept</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {screens.length > 0 && slug !== "evergreen" && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 via-blue-50/50 to-cyan-50/40 p-6 md:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/12 blur-3xl md:h-[360px] md:w-[760px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-2xl md:h-[280px] md:w-[620px]"
          />

          <p className="relative mb-6 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Mobile app screens
          </p>

          <div className="relative flex flex-wrap items-end justify-center gap-6 md:gap-8">
            {screens.map((screen) => (
              <div
                key={screen.label}
                className="flex flex-col items-center transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="overflow-hidden rounded-[2.4rem] border-[6px] border-slate-800 bg-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.25)]">
                  <div className="mb-1 flex justify-center">
                    <div className="h-5 w-20 rounded-b-xl bg-slate-900" />
                  </div>
                  <div className="overflow-hidden rounded-[1.8rem] bg-slate-900">
                    <div className="aspect-[9/19] w-[170px] overflow-hidden md:w-[200px]">
                      {screen.content}
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs font-medium text-slate-600">{screen.label}</p>
                  <p className="mt-1 text-[10px] text-slate-400">Illustrative UI concept</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
