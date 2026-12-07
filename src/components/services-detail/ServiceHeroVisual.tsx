"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Server,
  ShieldCheck,
  Palette,
  Cpu,
  BarChart3,
  Zap,
  Layers,
  Globe,
} from "lucide-react";
import type { ServiceThemeConfig } from "./serviceThemes";
import styles from "./ServiceDetail.module.css";

interface ServiceHeroVisualProps {
  theme: ServiceThemeConfig;
  title: string;
}

export function ServiceHeroVisual({ theme, title }: ServiceHeroVisualProps) {
  const reduceMotion = useReducedMotion();

  const floatA = reduceMotion
    ? {}
    : {
        y: [0, -10, 0],
        transition: { duration: 4.8, repeat: Infinity, ease: "easeInOut" as const },
      };

  const floatB = reduceMotion
    ? {}
    : {
        y: [0, 9, 0],
        transition: { duration: 5.4, repeat: Infinity, ease: "easeInOut" as const, delay: 0.6 },
      };

  return (
    <div className="relative mx-auto w-full max-w-[540px] py-6 select-none">
      {/* Soft organic backdrop geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-2 h-56 w-56 rounded-[44px] rotate-12 opacity-75"
        style={{ background: "linear-gradient(135deg, #DCCFFF 0%, #F3EEFF 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 left-2 h-44 w-44 rounded-full opacity-75"
        style={{ background: "linear-gradient(135deg, #B8E986 0%, #E7F9D2 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full blur-3xl opacity-35"
        style={{ background: "#38BDF8" }}
      />

      {/* Main 3D Perspective Stage */}
      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex items-center justify-center"
      >
        {theme.archetype === "mobile" && <MobileStage title={title} />}
        {theme.archetype === "web" && <WebStage title={title} />}
        {theme.archetype === "cloud" && <CloudStage />}
        {theme.archetype === "ai" && <AiStage />}
        {theme.archetype === "salesforce" && <SalesforceStage />}
        {theme.archetype === "design" && <DesignStage />}
        {theme.archetype === "marketing" && <MarketingStage />}
      </motion.div>

      {/* Floating Metric Bubble — Top Right */}
      <motion.div
        animate={floatA}
        className="absolute -right-1 sm:right-2 top-3 z-20 flex items-center gap-3 rounded-2xl border border-[#242424]/10 bg-[#FFFDF9]/95 px-4 py-3 shadow-[0_18px_40px_rgba(36,36,36,0.11)] backdrop-blur-md"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#38BDF8] text-white shadow-sm">
          <Sparkles size={18} />
        </span>
        <div>
          <p className={`${styles.displayFont} text-lg font-extrabold leading-none text-[#242424]`}>
            {theme.heroMetric.value}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-[#57534E]">
            {theme.heroMetric.label}
          </p>
        </div>
      </motion.div>

      {/* Floating Secondary Pill — Bottom Left */}
      <motion.div
        animate={floatB}
        className="absolute -left-1 sm:left-0 bottom-2 z-20 flex items-center gap-2.5 rounded-2xl border border-[#242424]/10 bg-[#FFFDF9]/95 px-4 py-2.5 shadow-[0_16px_36px_rgba(36,36,36,0.1)] backdrop-blur-md"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B8E986] text-[#242424]">
          <CheckCircle2 size={16} />
        </span>
        <div>
          <p className="text-xs font-extrabold text-[#242424] leading-tight">
            {theme.secondaryMetric.value}
          </p>
          <p className="text-[11px] font-medium text-[#57534E]">
            {theme.secondaryMetric.label}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── 1. MOBILE APP STAGE (3D Smartphone + Notification Bubble) ─── */
function MobileStage({ title }: { title: string }) {
  return (
    <div className="relative flex items-center justify-center py-4">
      <div
        className="relative w-[256px] rounded-[40px] border-[7px] border-[#242424] bg-[#FFFDF9] p-3.5 shadow-[0_32px_68px_rgba(36,36,36,0.2)]"
        style={{ transform: "perspective(1100px) rotateY(-10deg) rotateX(4deg)" }}
      >
        {/* Dynamic island */}
        <div className="mx-auto mb-3.5 h-4 w-20 rounded-full bg-[#242424]" />
        {/* App header card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#60A5FA] to-[#38BDF8] p-4 text-white">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider opacity-90">
            <span>Live App</span>
            <Bell size={12} />
          </div>
          <p className="mt-1.5 text-sm font-extrabold leading-snug line-clamp-2">{title}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-bold">iOS</span>
            <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-bold">Android</span>
          </div>
        </div>
        {/* Mini activity cards */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[#F3EEFF] p-3">
            <p className="text-[10px] font-bold text-[#432B7A]">Active Users</p>
            <p className="mt-1 text-base font-black text-[#242424]">28.4k</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCCFFF]">
              <div className="h-full w-4/5 rounded-full bg-[#7C3AED]" />
            </div>
          </div>
          <div className="rounded-2xl bg-[#EDF9DE] p-3">
            <p className="text-[10px] font-bold text-[#2D4A18]">Speed Score</p>
            <p className="mt-1 text-base font-black text-[#242424]">60 fps</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#D2F2B0]">
              <div className="h-full w-11/12 rounded-full bg-[#4D7C0F]" />
            </div>
          </div>
        </div>
        {/* Bottom mini list */}
        <div className="mt-3 space-y-2 rounded-2xl bg-[#F8F6F0] p-3">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#242424]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" /> Push Sync
            </span>
            <span className="text-[10px] text-[#57534E]">12ms</span>
          </div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#242424]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#84CC16]" /> Offline Mode
            </span>
            <span className="text-[10px] text-[#57534E]">Active</span>
          </div>
        </div>
      </div>

      {/* Floating Notification Bubble */}
      <div className="absolute -right-8 bottom-16 hidden sm:flex items-center gap-2.5 rounded-2xl border border-[#242424]/10 bg-[#FFFDF9] px-3.5 py-2.5 shadow-xl">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DCCFFF] text-[#432B7A]">
          <Bell size={15} />
        </span>
        <div>
          <p className="text-[11px] font-bold text-[#242424]">Release v2.4 Live</p>
          <p className="text-[10px] text-[#57534E]">Zero crashes detected</p>
        </div>
      </div>
    </div>
  );
}

/* ─── 2. WEB & SOFTWARE STAGE (3D Browser + Analytics Dashboard) ─── */
function WebStage({ title }: { title: string }) {
  return (
    <div
      className="w-full max-w-[440px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}
    >
      <div className="mb-4 flex items-center justify-between border-b border-[#242424]/8 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#B8E986]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DCCFFF]" />
        </div>
        <span className="rounded-full bg-[#F8F6F0] px-3 py-1 text-[10px] font-bold text-[#57534E]">
          app.panaceaitservices.com
        </span>
        <Globe size={14} className="text-[#57534E]" />
      </div>

      <div className="rounded-2xl bg-[#F8F6F0] p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
          Production Build
        </p>
        <p className="mt-1 text-base font-extrabold text-[#242424]">{title}</p>
        <div className="mt-4 flex items-end gap-2.5 h-24">
          {[42, 64, 52, 78, 68, 94, 86].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-xl transition-all"
                style={{
                  height: `${h}%`,
                  background:
                    i === 5
                      ? "#38BDF8"
                      : i % 2 === 0
                      ? "#DCCFFF"
                      : "#B8E986",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-center">
          <p className="text-xs font-black text-[#242424]">24ms</p>
          <p className="text-[10px] font-semibold text-[#57534E]">API Edge</p>
        </div>
        <div className="rounded-xl bg-[#F3EEFF] p-2.5 text-center">
          <p className="text-xs font-black text-[#242424]">SSR</p>
          <p className="text-[10px] font-semibold text-[#57534E]">Next.js 16</p>
        </div>
        <div className="rounded-xl bg-[#EDF9DE] p-2.5 text-center">
          <p className="text-xs font-black text-[#242424]">100%</p>
          <p className="text-[10px] font-semibold text-[#57534E]">Type-Safe</p>
        </div>
      </div>
    </div>
  );
}

/* ─── 3. CLOUD & DEVOPS STAGE (Cluster Topology + Pipeline) ─── */
function CloudStage() {
  return (
    <div
      className="w-full max-w-[430px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-6deg) rotateX(4deg)" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EDF9DE] px-3 py-1 text-[11px] font-bold text-[#2D4A18]">
          <span className="h-2 w-2 rounded-full bg-[#65A30D]" /> Multi-Region Active
        </span>
        <Server size={16} className="text-[#38BDF8]" />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "US-East", load: "24%", bg: "#F3EEFF" },
          { label: "EU-West", load: "31%", bg: "#EFF6FF" },
          { label: "AP-South", load: "19%", bg: "#EDF9DE" },
        ].map((node) => (
          <div key={node.label} className="rounded-2xl p-3 text-center" style={{ background: node.bg }}>
            <Server size={18} className="mx-auto text-[#242424]" />
            <p className="mt-2 text-xs font-extrabold text-[#242424]">{node.label}</p>
            <p className="text-[10px] font-semibold text-[#57534E]">Load {node.load}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-2.5 rounded-2xl bg-[#F8F6F0] p-4">
        <div className="flex items-center justify-between text-xs font-bold text-[#242424]">
          <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-[#38BDF8]" /> Zero-Downtime CI/CD</span>
          <span className="rounded-full bg-[#B8E986] px-2.5 py-0.5 text-[10px] font-extrabold text-[#242424]">Passed</span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#E7E2D6] overflow-hidden">
          <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A855F7] to-[#84CC16]" />
        </div>
        <div className="flex justify-between text-[10px] font-semibold text-[#57534E]">
          <span>Build → Test → Canary</span>
          <span>1m 18s</span>
        </div>
      </div>
    </div>
  );
}

/* ─── 4. AI & DATA STAGE (LLM Prompt & Vector Intelligence) ─── */
function AiStage() {
  return (
    <div
      className="w-full max-w-[430px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-bold text-[#432B7A]">
          <Cpu size={13} /> Neural Inference Engine
        </span>
        <span className="text-[11px] font-bold text-[#38BDF8]">RAG Ready</span>
      </div>
      <div className="rounded-2xl bg-[#F8F6F0] p-4">
        <p className="text-xs font-semibold text-[#57534E]">Enterprise Knowledge Query</p>
        <p className="mt-1 text-sm font-bold text-[#242424]">
          &ldquo;Forecast Q4 demand &amp; flag anomalies across regions&rdquo;
        </p>
        <div className="mt-3.5 space-y-2">
          {[
            { name: "Semantic Retrieval", pct: "96%", color: "#38BDF8" },
            { name: "Confidence Score", pct: "98.4%", color: "#8B5CF6" },
            { name: "Guardrail Check", pct: "100%", color: "#65A30D" },
          ].map((row) => (
            <div key={row.name}>
              <div className="flex justify-between text-[11px] font-bold text-[#242424]">
                <span>{row.name}</span>
                <span>{row.pct}</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-[#E7E2D6]">
                <div className="h-full rounded-full" style={{ width: row.pct, background: row.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 5. SALESFORCE & CRM STAGE (Pipeline & Automation) ─── */
function SalesforceStage() {
  return (
    <div
      className="w-full max-w-[430px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0284C7]">
          <Layers size={13} /> Unified CRM Workspace
        </span>
        <Zap size={15} className="text-[#38BDF8]" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#F3EEFF] p-3.5">
          <p className="text-[11px] font-bold text-[#432B7A]">Qualified Deals</p>
          <p className="mt-1 text-2xl font-black text-[#242424]">$1.42M</p>
          <p className="mt-1 text-[10px] font-bold text-[#65A30D]">↑ 38% this quarter</p>
        </div>
        <div className="rounded-2xl bg-[#EDF9DE] p-3.5">
          <p className="text-[11px] font-bold text-[#2D4A18]">Auto-Flows</p>
          <p className="mt-1 text-2xl font-black text-[#242424]">142</p>
          <p className="mt-1 text-[10px] font-bold text-[#57534E]">Zero manual handoffs</p>
        </div>
      </div>
      <div className="mt-3.5 rounded-2xl bg-[#F8F6F0] p-3.5 flex items-center justify-between">
        <span className="text-xs font-bold text-[#242424]">Customer 360° Sync</span>
        <span className="rounded-full bg-[#38BDF8] px-3 py-1 text-[10px] font-bold text-white">Real-Time</span>
      </div>
    </div>
  );
}

/* ─── 6. DESIGN & EXPERIENCE STAGE (Interactive Artboard & Swatches) ─── */
function DesignStage() {
  return (
    <div
      className="w-full max-w-[430px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-bold text-[#432B7A]">
          <Palette size={13} /> Design System Tokens
        </span>
        <span className="text-[11px] font-bold text-[#57534E]">Figma → Code</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-[#38BDF8] p-3 text-white">
          <p className="text-[10px] font-bold opacity-85">Cobalt</p>
          <p className="mt-4 text-xs font-extrabold">#38BDF8</p>
        </div>
        <div className="rounded-2xl bg-[#B8E986] p-3 text-[#242424]">
          <p className="text-[10px] font-bold opacity-75">Lime</p>
          <p className="mt-4 text-xs font-extrabold">#B8E986</p>
        </div>
        <div className="rounded-2xl bg-[#DCCFFF] p-3 text-[#242424]">
          <p className="text-[10px] font-bold opacity-75">Lavender</p>
          <p className="mt-4 text-xs font-extrabold">#DCCFFF</p>
        </div>
      </div>
      <div className="mt-3.5 rounded-2xl bg-[#F8F6F0] p-4 flex items-center justify-between">
        <div>
          <p className="text-lg font-black tracking-tight text-[#242424]">Aa Bb Cc</p>
          <p className="text-[11px] font-medium text-[#57534E]">Sora + Plus Jakarta Sans</p>
        </div>
        <span className="rounded-full bg-[#242424] px-3 py-1 text-[10px] font-bold text-[#FFFDF9]">
          WCAG AA+
        </span>
      </div>
    </div>
  );
}

/* ─── 7. DIGITAL MARKETING STAGE (Growth Curve & ROAS) ─── */
function MarketingStage() {
  return (
    <div
      className="w-full max-w-[430px] rounded-[28px] border border-[#242424]/12 bg-[#FFFDF9] p-5 shadow-[0_30px_65px_rgba(36,36,36,0.14)]"
      style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EDF9DE] px-3 py-1 text-[11px] font-bold text-[#2D4A18]">
          <TrendingUp size={13} /> Growth Attribution
        </span>
        <BarChart3 size={16} className="text-[#38BDF8]" />
      </div>
      <div className="rounded-2xl bg-[#F8F6F0] p-4">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-[11px] font-semibold text-[#57534E]">Qualified Conversions</p>
            <p className="text-2xl font-black text-[#242424]">+185%</p>
          </div>
          <span className="rounded-full bg-[#38BDF8] px-2.5 py-0.5 text-[10px] font-bold text-white">
            4.8× ROAS
          </span>
        </div>
        <svg viewBox="0 0 320 90" className="mt-3 h-20 w-full" fill="none">
          <path
            d="M8 78 C 60 70, 95 45, 150 48 C 205 50, 245 20, 312 10"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="312" cy="10" r="5" fill="#38BDF8" />
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["SEO & AI Search", "Paid Media", "Creative Reels"].map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-bold text-[#432B7A]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── WHY CHOOSE US RIGHT-SIDE VISUAL MOCKUP ─── */
export function WhyChooseVisual({ theme }: { theme: ServiceThemeConfig }) {
  return (
    <div className="relative mx-auto w-full max-w-[490px] py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -right-4 h-44 w-44 rounded-[36px] rotate-12 bg-[#DCCFFF]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -left-4 h-40 w-40 rounded-full bg-[#B8E986]/70"
      />

      <div className={`${styles.solutionCard} ${styles.cardCream} relative z-10 !rounded-[30px] p-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1.5`}>
        <div className="flex items-center justify-between border-b border-sky-200/70 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0284C7]">
              Panacea Delivery Benchmark
            </p>
            <h4 className={`${styles.displayFont} mt-1 text-lg font-extrabold text-slate-900`}>
              {theme.categoryLabel}
            </h4>
          </div>
          <span className={`${styles.bobSlow} flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#6366F1] text-white shadow-md`}>
            <ShieldCheck size={20} />
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl border border-sky-200/60 bg-white/75 p-4 shadow-xs">
            <p className={`${styles.displayFont} text-2xl font-extrabold text-[#2563EB]`}>
              {theme.heroMetric.value}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              {theme.heroMetric.label}
            </p>
          </div>
          <div className="rounded-2xl border border-violet-200/60 bg-white/75 p-4 shadow-xs">
            <p className={`${styles.displayFont} text-2xl font-extrabold text-[#7C3AED]`}>
              {theme.secondaryMetric.value}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              {theme.secondaryMetric.label}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 rounded-2xl border border-white/80 bg-white/70 p-4 backdrop-blur-sm">
          {theme.floatingTags.map((tag, idx) => (
            <div key={tag} className="flex items-center justify-between">
              <span className="flex items-center gap-2.5 text-xs font-bold text-slate-800">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background: idx === 0 ? "#38BDF8" : idx === 1 ? "#8B5CF6" : "#14B8A6",
                  }}
                />
                {tag}
              </span>
              <span className="rounded-full bg-sky-100/80 px-2.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                Verified
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
