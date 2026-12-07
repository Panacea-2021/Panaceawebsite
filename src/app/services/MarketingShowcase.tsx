"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Search,
  MapPin,
  Sparkles,
  Target,
  Megaphone,
  Share2,
  FileText,
  Video,
  Palette,
  Zap,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  marketingContactHref,
  marketingGroups,
  marketingServices,
  type MarketingGroupId,
} from "@/data/digitalMarketing";

const AUTO_ADVANCE_MS = 4200;

const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  seo: Search,
  "local-seo": MapPin,
  "ai-search": Sparkles,
  "google-ads": Target,
  "meta-ads": Megaphone,
  "social-media": Share2,
  "content-marketing": FileText,
  "video-reels": Video,
  branding: Palette,
  "marketing-automation": Zap,
};

const GROUP_ICONS: Record<MarketingGroupId, React.ComponentType<{ size?: number }>> = {
  search: Search,
  advertising: Target,
  brand: Palette,
  automation: Zap,
};

const CARD_ACCENTS = [
  {
    topBar: "linear-gradient(90deg, #2563eb, #38bdf8)",
    iconBg: "#eff6ff",
    iconColor: "#2563eb",
    checkColor: "#2563eb",
    hoverBorder: "hover:border-blue-300/90",
  },
  {
    topBar: "linear-gradient(90deg, #7c3aed, #60a5fa)",
    iconBg: "#f5f3ff",
    iconColor: "#7c3aed",
    checkColor: "#7c3aed",
    hoverBorder: "hover:border-violet-300/90",
  },
  {
    topBar: "linear-gradient(90deg, #0d9488, #38bdf8)",
    iconBg: "#f0fdfa",
    iconColor: "#0d9488",
    checkColor: "#0d9488",
    hoverBorder: "hover:border-teal-300/90",
  },
  {
    topBar: "linear-gradient(90deg, #3b82f6, #6366f1)",
    iconBg: "#eef2ff",
    iconColor: "#4f46e5",
    checkColor: "#4f46e5",
    hoverBorder: "hover:border-indigo-300/90",
  },
];

export default function MarketingShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const totalGroups = marketingGroups.length;

  useEffect(() => {
    if (paused || reduceMotion || totalGroups <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % totalGroups);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIdx, paused, reduceMotion, totalGroups]);

  const activeGroup = marketingGroups[activeIdx] ?? marketingGroups[0];
  const groupServices = marketingServices.filter((s) => s.group === activeGroup.id);

  const gridCols =
    groupServices.length === 1
      ? "max-w-md mx-auto grid-cols-1"
      : groupServices.length === 2
      ? "max-w-3xl mx-auto grid-cols-1 md:grid-cols-2"
      : groupServices.length === 3
      ? "grid-cols-1 md:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="mx-auto max-w-5xl">
      {/* Interactive Auto-Advancing Category Pill Tabs */}
      <div
        role="tablist"
        aria-label="Marketing service categories"
        className="mb-4 flex flex-wrap items-center justify-center gap-2.5"
      >
        {marketingGroups.map((group, idx) => {
          const isActive = idx === activeIdx;
          const GroupIcon = GROUP_ICONS[group.id];
          const count = marketingServices.filter((s) => s.group === group.id).length;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => {
                setActiveIdx(idx);
                setPaused(true);
              }}
              onMouseLeave={() => setPaused(false)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#0ea5e9] text-white shadow-[0_10px_26px_rgba(37,99,235,0.28)] scale-[1.02]"
                  : "border border-blue-200/80 bg-white/85 text-slate-700 hover:border-blue-400/70 hover:bg-white hover:text-[#2563eb]"
              }`}
            >
              <GroupIcon size={15} />
              <span>{group.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  isActive ? "bg-white/20 text-white" : "bg-blue-50 text-blue-700"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Segmented Auto-Advance Progress Track + Counter */}
      <div className="mx-auto mb-6 flex max-w-3xl items-center gap-3 px-2">
        <div className="flex flex-1 gap-2">
          {marketingGroups.map((group, idx) => (
            <button
              key={group.id}
              type="button"
              aria-label={`Show ${group.label}`}
              onClick={() => setActiveIdx(idx)}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-blue-200/75 cursor-pointer"
            >
              {idx < activeIdx && (
                <span className="absolute inset-0 rounded-full bg-[#2563eb]/45" />
              )}
              {idx === activeIdx && (
                <motion.span
                  key={`mkt-bar-${activeIdx}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused || reduceMotion ? 0.5 : 1 }}
                  transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left center" }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#0ea5e9]"
                />
              )}
            </button>
          ))}
        </div>
        <span className="text-xs font-extrabold tracking-wider text-slate-500">
          <strong className="text-slate-900">{String(activeIdx + 1).padStart(2, "0")}</strong>/
          {String(totalGroups).padStart(2, "0")}
        </span>
      </div>

      {/* Clean Luminous White Editorial Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGroup.id}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className={`grid gap-4 items-stretch ${gridCols}`}
        >
          {groupServices.map((service, idx) => {
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
            const Icon = SERVICE_ICONS[service.slug] ?? Sparkles;

            return (
              <div
                key={service.slug}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-blue-100/90 bg-white/92 backdrop-blur-md shadow-[0_14px_34px_-18px_rgba(37,99,235,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(37,99,235,0.24)] ${accent.hoverBorder}`}
              >
                {/* Crisp Top Accent Hairline */}
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-full shrink-0"
                  style={{ background: accent.topBar }}
                />

                <div className="flex flex-1 flex-col p-5">
                  {/* Top Row: Soft Tinted Icon + Quick Arrow */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-108"
                      style={{
                        background: accent.iconBg,
                        color: accent.iconColor,
                      }}
                    >
                      <Icon size={19} />
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`${service.title} overview`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-slate-50/80 text-slate-500 transition-all duration-200 hover:border-blue-200 hover:bg-[#eff6ff] hover:text-[#2563eb]"
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  {/* Title & Subtitle */}
                  <h4 className="text-[17px] font-black tracking-tight text-slate-900 leading-snug transition-colors group-hover:text-[#3366ad]">
                    {service.title}
                  </h4>
                  <p className="mt-1 mb-4 text-[13px] font-medium leading-relaxed text-slate-500">
                    {service.promise}
                  </p>

                  {/* Structured Deliverable Checklist Tray */}
                  <ul className="mt-auto mb-4 flex flex-col gap-1.5 rounded-2xl border border-blue-50 bg-[#f8fbff]/90 p-3">
                    {service.offerings.map((offering) => (
                      <li
                        key={offering}
                        className="flex items-center gap-2 text-[12px] font-semibold text-slate-700"
                      >
                        <CheckCircle2
                          size={13}
                          className="shrink-0"
                          style={{ color: accent.checkColor }}
                        />
                        <span className="truncate">{offering}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Clean Action Footer */}
                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs font-bold">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#2563eb]"
                    >
                      <span>Overview</span>
                      <ArrowUpRight size={13} />
                    </Link>
                    <Link
                      href={marketingContactHref(service.slug)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-3 py-1 text-[#2563eb] transition-all duration-200 hover:bg-[#2563eb] hover:text-white"
                    >
                      <span>{service.discussLabel}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Compact Active Category Footer Strip (Below Cards) */}
      <div className="mx-auto mt-5 flex max-w-3xl flex-col gap-2.5 rounded-xl border border-blue-200/60 bg-white/80 px-5 py-3 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#3366ad] leading-tight">
            {activeGroup.label}
          </h3>
          <p className="text-xs font-medium text-slate-600 leading-snug mt-0.5">
            {activeGroup.description}
          </p>
        </div>
        <Link
          href={`/services/digital-marketing#${activeGroup.id}`}
          className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#eff6ff] border border-blue-200/80 px-3.5 py-1.5 text-xs font-extrabold text-[#2563eb] transition-colors hover:bg-[#2563eb] hover:text-white"
        >
          <span>View {activeGroup.label}</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
