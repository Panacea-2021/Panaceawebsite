"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Code2,
  Compass,
  LifeBuoy,
  Palette,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Phase = {
  step: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  Icon: LucideIcon;
  accent: string;
  softTint: string;
  gradient: string;
};

const PHASES: Phase[] = [
  {
    step: "01",
    name: "Requirement Gathering",
    shortName: "Discover",
    tagline: "Aligning vision, scope & user goals",
    summary:
      "We map your business objectives, target user personas, technical constraints, and KPIs into a clear, actionable product blueprint before writing a single line of code.",
    deliverables: [
      "Stakeholder Discovery Workshops",
      "Feature & Scope Specification",
      "User Personas & Journey Maps",
      "Technical Feasibility & Risk Plan",
    ],
    Icon: ClipboardList,
    accent: "#2563EB",
    softTint: "rgba(37, 99, 235, 0.08)",
    gradient: "linear-gradient(135deg, #2563EB, #38BDF8)",
  },
  {
    step: "02",
    name: "Strategy & Architecture",
    shortName: "Strategy",
    tagline: "Scalable foundations & sprint roadmap",
    summary:
      "Our solution architects define the optimal tech stack, cloud topology, database schema, and agile sprint milestones so delivery stays fast and predictable.",
    deliverables: [
      "Cloud & System Architecture",
      "Tech Stack & Security Blueprint",
      "Database & API Contract Design",
      "Agile Sprint & Release Roadmap",
    ],
    Icon: Compass,
    accent: "#6366F1",
    softTint: "rgba(99, 102, 241, 0.08)",
    gradient: "linear-gradient(135deg, #6366F1, #8B5CF6)",
  },
  {
    step: "03",
    name: "UI/UX Design",
    shortName: "Design",
    tagline: "Intuitive interfaces validated early",
    summary:
      "We design interactive wireframes, high-fidelity screens, and reusable component libraries focused on clarity, accessibility, and seamless user conversion.",
    deliverables: [
      "Interactive Figma Prototypes",
      "Scalable Design System",
      "Responsive Web & Mobile Flows",
      "Usability & Accessibility Review",
    ],
    Icon: Palette,
    accent: "#0D9488",
    softTint: "rgba(13, 148, 136, 0.08)",
    gradient: "linear-gradient(135deg, #0D9488, #06B6D4)",
  },
  {
    step: "04",
    name: "Agile Development",
    shortName: "Develop",
    tagline: "Clean, modular engineering in sprints",
    summary:
      "Full-stack engineers build your frontend, mobile apps, and backend services in transparent two-week sprints with code reviews, CI/CD, and regular live demos.",
    deliverables: [
      "Frontend & Native/Cross-Platform Apps",
      "High-Performance APIs & Microservices",
      "Automated CI/CD Build Pipelines",
      "Bi-Weekly Sprint Demos & Reports",
    ],
    Icon: Code2,
    accent: "#2563EB",
    softTint: "rgba(37, 99, 235, 0.08)",
    gradient: "linear-gradient(135deg, #2563EB, #6366F1)",
  },
  {
    step: "05",
    name: "Quality Assurance",
    shortName: "QA Test",
    tagline: "Zero-compromise reliability & security",
    summary:
      "Every release undergoes automated regression suites, cross-device verification, load benchmarking, and vulnerability checks so nothing ships with surprises.",
    deliverables: [
      "Automated E2E & Unit Test Suites",
      "Cross-Browser & Device Testing",
      "Performance & Load Benchmarks",
      "Security & Compliance Audits",
    ],
    Icon: ShieldCheck,
    accent: "#0284C7",
    softTint: "rgba(2, 132, 199, 0.08)",
    gradient: "linear-gradient(135deg, #0284C7, #38BDF8)",
  },
  {
    step: "06",
    name: "Cloud Deployment",
    shortName: "Deploy",
    tagline: "Smooth zero-downtime production launch",
    summary:
      "We orchestrate containerized cloud rollouts, App Store & Play Store submissions, CDN edge caching, and real-time telemetry for a seamless go-live.",
    deliverables: [
      "Zero-Downtime Production Rollout",
      "App Store & Play Store Publishing",
      "SSL, CDN & Auto-Scaling Setup",
      "Real-Time Monitoring & Alerts",
    ],
    Icon: Rocket,
    accent: "#7C3AED",
    softTint: "rgba(124, 58, 237, 0.08)",
    gradient: "linear-gradient(135deg, #7C3AED, #3B82F6)",
  },
  {
    step: "07",
    name: "Support & Maintenance",
    shortName: "Support",
    tagline: "Continuous optimization & growth",
    summary:
      "Post-launch SLA monitoring, proactive security updates, OS upgrades, and iterative feature enhancements keep your digital product fast and future-ready.",
    deliverables: [
      "24/7 Uptime & Performance SLAs",
      "Proactive Security & OS Patches",
      "Analytics-Driven Optimization",
      "Ongoing Feature Enhancements",
    ],
    Icon: LifeBuoy,
    accent: "#0D9488",
    softTint: "rgba(13, 148, 136, 0.08)",
    gradient: "linear-gradient(135deg, #14B8A6, #2563EB)",
  },
];

const AUTO_MS = 4500;
const RING_SIZE = 390;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 142;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ProcessAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const paused = selectedIndex !== null;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PHASES.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const activePhase = PHASES[activeIndex];
  const ActiveIcon = activePhase.Icon;

  const handleToggleSelect = (idx: number) => {
    if (selectedIndex === idx) {
      setSelectedIndex(null);
    } else {
      setSelectedIndex(idx);
      setActiveIndex(idx);
    }
  };

  const goPrev = () => {
    const nextIdx = (activeIndex - 1 + PHASES.length) % PHASES.length;
    setActiveIndex(nextIdx);
    if (selectedIndex !== null) setSelectedIndex(nextIdx);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % PHASES.length;
    setActiveIndex(nextIdx);
    if (selectedIndex !== null) setSelectedIndex(nextIdx);
  };

  // Start exactly at Discover (top, 0%) and smoothly draw clockwise to the next phase
  const startFraction = activeIndex / PHASES.length;
  const endFraction = (activeIndex + 1) / PHASES.length;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[410px_minmax(0,1fr)] items-center gap-8 lg:gap-12 rounded-[28px] border border-blue-100/90 bg-white/75 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.16)]">
        {/* LEFT: Interactive 7-Phase Agile Lifecycle Wheel */}
        <div className="relative mx-auto flex h-[340px] w-[340px] sm:h-[390px] sm:w-[390px] items-center justify-center select-none">
          {/* SVG Circular Track + Auto-Animating Progress Arc starting from Discover */}
          <svg
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="agileWheelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>

            {/* Outer subtle halo */}
            <circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS + 24}
              fill="none"
              stroke="rgba(147, 197, 253, 0.24)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Base ring track */}
            <circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(219, 234, 254, 0.95)"
              strokeWidth="5"
            />

            {/* Animated blue progress arc starting at Discover (12 o'clock) */}
            <motion.circle
              key={`arc-${activeIndex}-${paused ? "p" : "a"}`}
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="url(#agileWheelGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              initial={{
                strokeDashoffset: RING_CIRCUMFERENCE * (1 - startFraction),
              }}
              animate={{
                strokeDashoffset: paused
                  ? RING_CIRCUMFERENCE * (1 - startFraction)
                  : RING_CIRCUMFERENCE * (1 - endFraction),
              }}
              transition={{
                duration: paused ? 0.35 : AUTO_MS / 1000,
                ease: paused ? [0.22, 1, 0.36, 1] : "linear",
              }}
              transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
            />
          </svg>

          {/* Center Live Phase Hub */}
          <div className="relative z-10 flex h-[148px] w-[148px] sm:h-[164px] sm:w-[164px] flex-col items-center justify-center rounded-full border border-blue-100 bg-white/95 p-4 text-center shadow-[0_14px_34px_-12px_rgba(37,99,235,0.2)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center"
              >
                <span
                  className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md"
                  style={{ background: activePhase.gradient }}
                >
                  <ActiveIcon size={20} />
                </span>
                <span className="text-sm font-black text-slate-900 leading-tight">
                  {activePhase.shortName}
                </span>
                <span className="mt-1 text-[10px] font-semibold text-slate-400 leading-tight px-1">
                  Agile Phase
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 7 Interactive Named Orbital Nodes */}
          {PHASES.map((phase, idx) => {
            const angleDeg = -90 + (360 / PHASES.length) * idx;
            const angleRad = (angleDeg * Math.PI) / 180;
            const leftPct = 50 + (Math.cos(angleRad) * RING_RADIUS * 100) / RING_SIZE;
            const topPct = 50 + (Math.sin(angleRad) * RING_RADIUS * 100) / RING_SIZE;
            const isActive = idx === activeIndex;
            const NodeIcon = phase.Icon;

            return (
              <button
                key={phase.name}
                type="button"
                onClick={() => handleToggleSelect(idx)}
                aria-label={
                  selectedIndex === idx
                    ? `Unselect ${phase.name} and resume auto flow`
                    : `Select ${phase.name}`
                }
                aria-pressed={selectedIndex === idx}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-2xl border-2 px-2.5 py-1.5 min-w-[66px] sm:min-w-[74px] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "scale-110 border-white text-white shadow-[0_10px_24px_rgba(37,99,235,0.34)]"
                    : "border-blue-100 bg-white/95 text-slate-600 shadow-sm hover:scale-105 hover:border-blue-300 hover:text-[#2563EB]"
                }`}
              >
                <span
                  className="absolute inset-0 rounded-[14px]"
                  style={isActive ? { background: phase.gradient } : undefined}
                  aria-hidden="true"
                />
                <NodeIcon size={15} className="relative z-10 shrink-0" />
                <span className="relative z-10 mt-0.5 text-[10px] sm:text-[10.5px] font-bold leading-none whitespace-nowrap">
                  {phase.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* RIGHT: Editorial Phase Detail Stage */}
        <div className="flex flex-col text-left">
          {/* Top Bar: Phase Tag + Prev/Next */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-blue-100/90">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{
                  background: activePhase.softTint,
                  color: activePhase.accent,
                }}
              >
                {activePhase.shortName}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-slate-400">
                {activePhase.tagline}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {selectedIndex !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="mr-1 rounded-full border border-blue-200 bg-[#eff6ff] px-3 py-1 text-[11px] font-bold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white cursor-pointer"
                >
                  Resume Auto
                </button>
              )}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous phase"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200/80 bg-white text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-[#2563EB] cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next phase"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-200/80 bg-white text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-[#2563EB] cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Animated Phase Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pt-5"
            >
              <h3 className="text-2xl sm:text-[1.75rem] font-black tracking-tight text-slate-900">
                {activePhase.name}
              </h3>

              <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-slate-600">
                {activePhase.summary}
              </p>

              {/* Deliverables 2-Column Clean List */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePhase.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-blue-100/80 bg-[#f8fbff]/90 px-3.5 py-2.5"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0"
                      style={{ color: activePhase.accent }}
                    />
                    <span className="text-[13px] font-semibold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Interactive Step Selector Strip */}
          <div className="mt-6 pt-4 border-t border-blue-100/80 flex flex-wrap items-center gap-1.5">
            {PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`pill-${phase.name}`}
                  type="button"
                  onClick={() => handleToggleSelect(idx)}
                  aria-pressed={selectedIndex === idx}
                  className={`relative overflow-hidden rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#eff6ff] text-[#2563EB] ring-1 ring-blue-300/80"
                      : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800"
                  }`}
                >
                  {phase.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
