"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Layout,
  Lock,
  Megaphone,
  Palette,
  Plus,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Video,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetailData, ServiceIconKey } from "@/data/services/types";
import { portfolioProjects } from "@/data/portfolioProjects";
import LightGridBackground from "@/components/fx/LightGridBackground";
import TiltCard from "@/app/careers/TiltCard";
import { resolveServiceTheme } from "./serviceThemes";
import { ServiceHeroVisual } from "./ServiceHeroVisual";
import styles from "./ServiceDetail.module.css";

interface ServiceDetailViewProps {
  service: ServiceDetailData;
}

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  smartphone: Smartphone,
  globe: Globe,
  code: Code2,
  layers: Layers,
  cloud: Cloud,
  cpu: Cpu,
  shield: ShieldCheck,
  zap: Zap,
  database: Database,
  palette: Palette,
  search: Search,
  megaphone: Megaphone,
  barChart: BarChart3,
  workflow: Workflow,
  rocket: Rocket,
  wrench: Wrench,
  checkCircle: CheckCircle2,
  sparkles: Sparkles,
  users: Users,
  lock: Lock,
  video: Video,
  compass: Compass,
  server: Server,
  layout: Layout,
};

const OFFERING_ACCENTS = [
  {
    bar: "linear-gradient(90deg, #2563EB, #38BDF8)",
    iconBg: "linear-gradient(135deg, #2563EB, #38BDF8)",
    orb: "#38BDF8",
    tintClass: styles.tintSky,
    numColor: "#2563EB",
  },
  {
    bar: "linear-gradient(90deg, #7C3AED, #60A5FA)",
    iconBg: "linear-gradient(135deg, #7C3AED, #60A5FA)",
    orb: "#818CF8",
    tintClass: styles.tintViolet,
    numColor: "#7C3AED",
  },
  {
    bar: "linear-gradient(90deg, #0D9488, #38BDF8)",
    iconBg: "linear-gradient(135deg, #0D9488, #38BDF8)",
    orb: "#2DD4BF",
    tintClass: styles.tintMint,
    numColor: "#0D9488",
  },
  {
    bar: "linear-gradient(90deg, #3B82F6, #6366F1)",
    iconBg: "linear-gradient(135deg, #3B82F6, #6366F1)",
    orb: "#60A5FA",
    tintClass: styles.tintIndigo,
    numColor: "#4F46E5",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const CAP_AUTO_MS = 5000;

function getThreeColEntrance(idx: number, total: number, reduceMotion: boolean) {
  if (reduceMotion) return { opacity: 1 };
  const isTwoCol = total === 4;
  if (isTwoCol) {
    return idx % 2 === 0
      ? { opacity: 0, x: -42, rotateZ: -1.2 }
      : { opacity: 0, x: 42, rotateZ: 1.2 };
  }
  const col = idx % 3;
  if (col === 0) return { opacity: 0, x: -44, rotateZ: -1.4 };
  if (col === 2) return { opacity: 0, x: 44, rotateZ: 1.4 };
  return { opacity: 0, y: 38, scale: 0.92 };
}

export default function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const theme = useMemo(() => resolveServiceTheme(service.slug), [service.slug]);

  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [capPaused, setCapPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (capPaused || reduceMotion || service.capabilities.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveCapIdx((prev) => (prev + 1) % service.capabilities.length);
    }, CAP_AUTO_MS);
    return () => window.clearInterval(timer);
  }, [capPaused, reduceMotion, service.capabilities.length]);

  const relatedProjects = useMemo(() => {
    if (!service.relatedProjectSlugs?.length) return [];
    return service.relatedProjectSlugs
      .map((slug) => portfolioProjects.find((p) => p.slug === slug))
      .filter((p): p is (typeof portfolioProjects)[number] => Boolean(p));
  }, [service.relatedProjectSlugs]);

  const titleWords = service.title.trim().split(/\s+/);
  const highlightIndex = titleWords.length > 1 ? titleWords.length - 1 : 0;

  const activeCapability =
    service.capabilities[activeCapIdx] ?? service.capabilities[0];

  const headingReveal = reduceMotion
    ? { initial: { opacity: 1 }, whileInView: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 22, filter: "blur(4px)" },
        whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
      };

  return (
    <div className={styles.root}>
      {/* Clean white editorial background with subtle grid & soft glow */}
      <LightGridBackground />

      {/* ═══════════════════════ SECTION 1: HERO ═══════════════════════ */}
      <section className="relative z-10 overflow-hidden px-6 pt-36 pb-14 lg:pt-40 lg:pb-16">
        <div className="relative z-10 mx-auto max-w-7xl grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          {/* Left Column */}
          <div>
            <h1
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] leading-[1.12] text-[#3366AD] flex flex-wrap gap-x-[0.26em] gap-y-1`}
              style={{ fontSize: "clamp(1.95rem, 3.3vw, 3.05rem)" }}
            >
              {titleWords.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  className={
                    idx === highlightIndex
                      ? `${styles.coralHighlight} inline-block`
                      : "inline-block"
                  }
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.5, delay: 0.04 + idx * 0.05, ease: EASE }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="mt-4 max-w-xl text-base font-bold leading-snug text-slate-800 sm:text-lg"
            >
              {service.subtitle}
            </motion.p>

            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
              className="mt-3 max-w-xl text-[15px] font-medium leading-[1.75] text-slate-600 sm:text-base"
            >
              {service.heroDescription}
            </motion.p>

            {/* Service-Specific Capability Tags */}
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: EASE }}
              className="mt-5 flex flex-wrap gap-2"
            >
              {service.heroHighlights.map((tag, idx) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200/75 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background:
                        idx === 0 ? "#2563EB" : idx === 1 ? "#7C3AED" : "#0D9488",
                    }}
                  />
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href={service.cta.primaryHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0EA5E9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-8px_rgba(37,99,235,0.55)]"
              >
                <span>Get Started</span>
                <ArrowUpRight size={17} />
              </Link>

              <a
                href="#what-we-offer"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white/90 px-6 py-3.5 text-sm font-bold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Service-Specific Interactive Visual with Gentle Float */}
          <div className={`relative ${styles.heroFloat}`}>
            <ServiceHeroVisual theme={theme} title={service.title} />
          </div>
        </div>
      </section>

      <div className="relative z-10 py-1">
        <div className={styles.sectionDivider} />
      </div>

      {/* ═══════════════════════ SECTION 2: SERVICE OVERVIEW (SPLIT LEFT / RIGHT SLIDE-IN) ═══════════════════════ */}
      <section id="overview" className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Card — Glides in from Left */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -46, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-6"
          >
            <TiltCard
              maxTilt={3.5}
              className={`${styles.offerCard} ${styles.tintSky} h-full flex flex-col justify-between p-6 sm:p-8`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-[0.14] blur-2xl"
                style={{ background: "#38BDF8" }}
              />
              <div className="relative z-10">
                <h2
                  className={`${styles.displayFont} font-extrabold tracking-[-0.025em] text-[#3366AD]`}
                  style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.05rem)" }}
                >
                  Service{" "}
                  <span className={styles.coralHighlight}>Overview</span>
                </h2>
                <p className="mt-3 text-[15px] font-medium leading-[1.78] text-slate-600">
                  {service.overview.whatItIs}
                </p>
              </div>

              <div className="relative z-10 mt-6 border-t border-blue-200/60 pt-5">
                <h3 className={`${styles.displayFont} text-base font-extrabold text-slate-900`}>
                  Why Businesses Need It
                </h3>
                <p className="mt-2 text-[14.5px] font-medium leading-[1.78] text-slate-600">
                  {service.overview.whyNeeded}
                </p>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Cards — Glide in from Right with Stagger */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 46, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.18 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            >
              <TiltCard
                maxTilt={3.5}
                className={`${styles.offerCard} ${styles.tintViolet} p-6 sm:p-7`}
              >
                <h3 className={`${styles.displayFont} relative z-10 text-base font-extrabold text-slate-900 mb-3.5`}>
                  Key Problems It Solves
                </h3>
                <ul className="relative z-10 space-y-2.5">
                  {service.overview.problemsSolved.map((problem) => (
                    <li
                      key={problem}
                      className="flex items-start gap-2.5 text-[14px] font-medium leading-relaxed text-slate-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#2563EB]"
                      />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 46, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.18 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            >
              <TiltCard
                maxTilt={3.5}
                className={`${styles.offerCard} ${styles.tintMint} p-6 sm:p-7`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full opacity-[0.16] blur-2xl"
                  style={{ background: "#2DD4BF" }}
                />
                <h3 className={`${styles.displayFont} relative z-10 text-base font-extrabold text-[#3366AD]`}>
                  How Panacea Delivers the Solution
                </h3>
                <p className="relative z-10 mt-2 text-[14.5px] font-medium leading-[1.78] text-slate-700">
                  {service.overview.howPanaceaHelps}
                </p>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ SECTION 3: WHAT WE OFFER (3D TILT + PASTEL SHEEN + LEFT/CENTER/RIGHT ENTRANCES) ═══════════════════════ */}
      <section
        id="what-we-offer"
        className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
      >
        <motion.div
          {...headingReveal}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <h2
            className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
            style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
          >
            {service.offeringsTitle ?? "What We"}{" "}
            <span className={styles.coralHighlight}>
              {service.offeringsTitle ? "" : "Offer"}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            {service.offeringsSubtitle ??
              `Structured ${service.title.toLowerCase()} capabilities tailored around practical business outcomes.`}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {service.offerings.map((item, idx) => {
            const IconComp = ICON_MAP[item.icon] ?? Layers;
            const accent = OFFERING_ACCENTS[idx % OFFERING_ACCENTS.length];
            const widthClass =
              service.offerings.length === 4
                ? "w-full md:w-[calc(50%-0.75rem)]"
                : "w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]";

            return (
              <motion.div
                key={item.title}
                initial={getThreeColEntrance(idx, service.offerings.length, reduceMotion)}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateZ: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.58, delay: (idx % 3) * 0.08, ease: EASE }}
                className={widthClass}
              >
                <TiltCard
                  maxTilt={6}
                  className={`${styles.offerCard} ${accent.tintClass} group h-full flex flex-col`}
                >
                  {/* Top Gradient Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="block h-[3.5px] w-full shrink-0"
                    style={{ background: accent.bar }}
                  />

                  {/* Soft Corner Ambient Orb */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-[0.14] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.26]"
                    style={{ background: accent.orb }}
                  />

                  {/* Subtle Watermark Index */}
                  <span
                    aria-hidden="true"
                    className={`${styles.displayFont} pointer-events-none absolute right-5 top-4 select-none text-4xl font-black leading-none opacity-[0.07] transition-transform duration-300 group-hover:scale-110`}
                    style={{ color: accent.numColor }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="relative z-10 flex flex-1 flex-col items-center p-6 sm:p-7 text-center">
                    <span
                      className="mb-4 flex h-13 w-13 items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.4)] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6"
                      style={{ background: accent.iconBg }}
                    >
                      <IconComp size={22} />
                    </span>

                    <h3
                      className={`${styles.displayFont} mb-2 text-lg font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#3366AD]`}
                    >
                      {item.title}
                    </h3>

                    <p className="text-[13.5px] font-medium leading-[1.72] text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════ SECTION 4: KEY FEATURES & CAPABILITIES (OPPOSITE SLIDE + ROTATING RIM) ═══════════════════════ */}
      {service.capabilities.length > 0 && (
        <section
          id="capabilities"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Key Features &amp;{" "}
              <span className={styles.coralHighlight}>Capabilities</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Built-in engineering, quality, and operational standards that make every delivery dependable.
            </p>
          </motion.div>

          <div
            onMouseEnter={() => setCapPaused(true)}
            onMouseLeave={() => setCapPaused(false)}
            className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-stretch rounded-[28px] border border-[#94b0e0]/60 p-5 sm:p-7 shadow-[0_20px_52px_-24px_rgba(74,108,172,0.28)] backdrop-blur-md"
            style={{
              background:
                "linear-gradient(180deg, rgba(212, 225, 246, 0.85) 0%, rgba(232, 240, 252, 0.9) 55%, rgba(214, 226, 246, 0.86) 100%)",
            }}
          >
            {/* Left Selector — Glides in from Left */}
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -38 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="flex flex-col gap-2.5"
              role="tablist"
              aria-label="Key capabilities"
            >
              {service.capabilities.map((cap, idx) => {
                const isActive = idx === activeCapIdx;
                return (
                  <button
                    key={cap.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCapIdx(idx)}
                    onMouseEnter={() => setActiveCapIdx(idx)}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-250 cursor-pointer ${
                      isActive
                        ? "border-blue-300 bg-gradient-to-r from-[#EFF6FF] to-[#F5F3FF] shadow-sm translate-x-1"
                        : "border-blue-100/60 bg-white/80 hover:border-blue-200 hover:bg-white hover:translate-x-1"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-xs"
                            : "bg-blue-50 text-slate-500 group-hover:text-[#2563EB]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`truncate text-sm font-bold ${
                          isActive ? "text-[#1D4ED8]" : "text-slate-800"
                        }`}
                      >
                        {cap.title}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-slate-500 border border-blue-100">
                      {cap.tag}
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* Right Spotlight Panel — Glides in from Right with Animated Rotating Border */}
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 38 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className={styles.spotlightRim}
            >
              <span className={styles.spotlightRimSpin} aria-hidden="true" />
              <div
                className="relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-6 sm:p-8"
                style={{
                  background:
                    "linear-gradient(180deg, #cedcf3 0%, #e2ebfa 38%, #ecf2fc 72%, #d4e1f6 100%)",
                }}
              >
                <AnimatePresence mode="wait">
                  {activeCapability && (
                    <motion.div
                      key={activeCapability.title}
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="flex h-full flex-col justify-between"
                    >
                      <div>
                        <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2563EB] border border-blue-200/70">
                          {activeCapability.tag}
                        </span>
                        <h3
                          className={`${styles.displayFont} mt-4 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900`}
                        >
                          {activeCapability.title}
                        </h3>
                        <p className="mt-3 text-[15px] font-medium leading-[1.82] text-slate-600">
                          {activeCapability.desc}
                        </p>
                      </div>

                      <div className="mt-6">
                        {/* Live Auto-Advance Progress Line */}
                        <div className="mb-3 h-[3px] w-full overflow-hidden rounded-full bg-blue-100">
                          <motion.div
                            key={`cap-prog-${activeCapIdx}-${capPaused ? "p" : "r"}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: capPaused || reduceMotion ? 0.5 : 1 }}
                            transition={{
                              duration: capPaused ? 0.2 : CAP_AUTO_MS / 1000,
                              ease: "linear",
                            }}
                            style={{ transformOrigin: "left center" }}
                            className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#0EA5E9]"
                          />
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                          <span>
                            Capability {String(activeCapIdx + 1).padStart(2, "0")} of{" "}
                            {String(service.capabilities.length).padStart(2, "0")}
                          </span>
                          <Link
                            href={service.cta.primaryHref}
                            className="inline-flex items-center gap-1 text-[#3366AD] hover:text-[#27518c]"
                          >
                            <span>Discuss this capability</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 5: INDUSTRIES & USE CASES (3D PERSPECTIVE FLIP-UP + EXPANDING ACCENT BAR) ═══════════════════════ */}
      {service.industries.length > 0 && (
        <section
          id="industries"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Industries &amp;{" "}
              <span className={styles.coralHighlight}>Use Cases</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Practical ways organizations apply {service.title.toLowerCase()} to streamline operations and serve customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.industries.map((item, idx) => (
              <motion.div
                key={item.industry}
                initial={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 34, rotateX: 16, scale: 0.95 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className={`${styles.industryCard} group flex flex-col p-5 sm:p-6`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-[0.14] blur-xl transition-opacity duration-300 group-hover:opacity-[0.28]"
                  style={{
                    background:
                      idx % 2 === 0 ? "#38BDF8" : "#818CF8",
                  }}
                />
                <div className="relative z-10 mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#E0F2FE] text-[#2563EB] shadow-2xs transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Building2 size={18} />
                  </span>
                  <h3 className={`${styles.displayFont} text-[15px] font-extrabold text-slate-900 leading-snug group-hover:text-[#3366AD] transition-colors`}>
                    {item.industry}
                  </h3>
                </div>
                <p className="relative z-10 text-[13.5px] font-medium leading-relaxed text-slate-600">
                  {item.useCase}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 6: TECHNOLOGIES & TOOLS (DIRECTIONAL ENTRANCE + ELASTIC PILLS) ═══════════════════════ */}
      {service.technologies.length > 0 && (
        <section
          id="technologies"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Technologies &amp;{" "}
              <span className={styles.coralHighlight}>Tools</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Modern, proven platforms and frameworks selected specifically for {service.title.toLowerCase()}.
            </p>
          </motion.div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              service.technologies.length === 2
                ? "md:grid-cols-2 max-w-4xl mx-auto"
                : service.technologies.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {service.technologies.map((group, idx) => {
              const accent = OFFERING_ACCENTS[idx % OFFERING_ACCENTS.length];
              return (
                <motion.div
                  key={group.category}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : idx % 2 === 0
                      ? { opacity: 0, x: -34, scale: 0.96 }
                      : { opacity: 0, x: 34, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.18 }}
                  transition={{ duration: 0.52, delay: idx * 0.08, ease: EASE }}
                  className={`${styles.offerCard} ${accent.tintClass} p-5 sm:p-6`}
                >
                  <p className="relative z-10 mb-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#3366AD]">
                    {group.category}
                  </p>
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {group.items.map((tech, tIdx) => (
                      <motion.span
                        key={tech}
                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.86 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{
                          duration: 0.32,
                          delay: 0.1 + tIdx * 0.04,
                          ease: EASE,
                        }}
                        className="rounded-full border border-blue-200/75 bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:shadow-sm"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 7: OUR WORKING PROCESS (SELF-DRAWING LINE + PULSING NODES) ═══════════════════════ */}
      {service.process.length > 0 && (
        <section
          id="process"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Our{" "}
              <span className={styles.coralHighlight}>Working Process</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              A clear, structured workflow keeping every milestone transparent from discovery to launch.
            </p>
          </motion.div>

          <div className="relative">
            {/* Self-Drawing Horizontal Connecting Line on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute left-10 right-10 top-6 h-[3px] overflow-hidden rounded-full bg-blue-100"
            >
              <motion.div
                initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1.05, ease: EASE }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#0EA5E9]"
              />
            </div>

            <div
              className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                service.process.length <= 5 ? "lg:grid-cols-5" : "lg:grid-cols-6"
              }`}
            >
              {service.process.map((step, idx) => {
                const accent = OFFERING_ACCENTS[idx % OFFERING_ACCENTS.length];
                return (
                  <motion.div
                    key={step.name}
                    initial={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 30, scale: 0.94 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                    className="group relative flex flex-col items-start lg:items-center lg:text-center"
                  >
                    <div
                      className={`${styles.processNode} relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#0EA5E9] text-sm font-black text-white shadow-[0_8px_22px_rgba(37,99,235,0.32)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110`}
                    >
                      {String(step.step).padStart(2, "0")}
                    </div>
                    <div
                      className={`${styles.offerCard} ${accent.tintClass} w-full flex-1 p-4 sm:p-5`}
                    >
                      <h3 className={`${styles.displayFont} relative z-10 text-[15px] font-extrabold text-slate-900 leading-snug group-hover:text-[#3366AD] transition-colors`}>
                        {step.name}
                      </h3>
                      <p className="relative z-10 mt-1.5 text-[13px] font-medium leading-relaxed text-slate-600">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 8: WHY CHOOSE PANACEA (ALTERNATING LEFT / RIGHT TILT CARDS) ═══════════════════════ */}
      {service.whyChoose.length > 0 && (
        <section
          id="why-panacea"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Why Choose{" "}
              <span className={styles.coralHighlight}>Panacea</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Built on engineering discipline, transparent delivery, and practical business alignment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.whyChoose.map((reason, idx) => {
              const accent = OFFERING_ACCENTS[idx % OFFERING_ACCENTS.length];
              const fromLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={reason.title}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: fromLeft ? -44 : 44 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.18 }}
                  transition={{ duration: 0.55, delay: Math.floor(idx / 2) * 0.1, ease: EASE }}
                >
                  <TiltCard
                    maxTilt={4.5}
                    className={`${styles.offerCard} ${accent.tintClass} group flex h-full items-start gap-4 p-6`}
                  >
                    <span
                      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                      style={{ background: accent.iconBg }}
                    >
                      <Check size={19} strokeWidth={2.7} />
                    </span>
                    <div className="relative z-10">
                      <h3 className={`${styles.displayFont} text-base font-extrabold text-slate-900 group-hover:text-[#3366AD] transition-colors`}>
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] font-medium leading-relaxed text-slate-600">
                        {reason.desc}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 9: RELATED PROJECTS (OPTIONAL — REAL DATA ONLY) ═══════════════════════ */}
      {relatedProjects.length > 0 && (
        <section
          id="projects"
          className="relative z-10 mx-auto max-w-7xl px-6 py-14 scroll-mt-24"
        >
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Related{" "}
              <span className={styles.coralHighlight}>Projects</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Explore selected work delivered by Panacea IT Services in this domain.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6">
            {relatedProjects.map((project, idx) => {
              const accent = OFFERING_ACCENTS[idx % OFFERING_ACCENTS.length];
              return (
                <motion.div
                  key={project.slug}
                  initial={getThreeColEntrance(idx, relatedProjects.length, reduceMotion)}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateZ: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <Link href={`/portfolio/${project.slug}`} className="block h-full">
                    <TiltCard
                      maxTilt={5.5}
                      className={`${styles.offerCard} ${accent.tintClass} group flex h-full flex-col`}
                    >
                      <span
                        aria-hidden="true"
                        className="block h-[3.5px] w-full shrink-0"
                        style={{ background: accent.bar }}
                      />
                      <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="mb-3 flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-white/95 border border-blue-100 px-3 py-1 text-[11px] font-bold text-[#3366AD] shadow-2xs">
                              {project.category}
                            </span>
                            {project.industry && (
                              <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                                {project.industry}
                              </span>
                            )}
                          </div>
                          <h3 className={`${styles.displayFont} text-lg font-extrabold text-slate-900 group-hover:text-[#3366AD] transition-colors`}>
                            {project.name}
                          </h3>
                          {project.overview && (
                            <p className="mt-2 line-clamp-3 text-[13.5px] font-medium leading-relaxed text-slate-600">
                              {project.overview}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#3366AD]">
                          <span>View Project Details</span>
                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </div>
                    </TiltCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 10: FAQS (STAGGERED CASCADE) ═══════════════════════ */}
      {service.faqs.length > 0 && (
        <section id="faqs" className="relative z-10 mx-auto max-w-4xl px-6 py-14 scroll-mt-24">
          <motion.div
            {...headingReveal}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mb-9 text-center"
          >
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.03em] text-[#3366AD]`}
              style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.55rem)" }}
            >
              Frequently Asked{" "}
              <span className={styles.coralHighlight}>Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={faq.q}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE }}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left cursor-pointer"
                  >
                    <span className={`${styles.displayFont} text-[15.5px] font-bold text-slate-900 sm:text-base`}>
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#2563EB] text-white shadow-sm"
                          : "bg-[#EFF6FF] text-[#2563EB]"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm font-medium leading-[1.75] text-slate-600 sm:text-[15px]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════ SECTION 11: FINAL CTA (COMPACT SCALE-UP REVEAL) ═══════════════════════ */}
      <section className="relative z-10 mx-auto max-w-3xl px-6 pt-2 pb-12">
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className={`${styles.ctaShell} !rounded-3xl px-5 py-5 text-center sm:px-8 sm:py-6`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-[#38BDF8]/20 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-6 h-32 w-32 rounded-full bg-[#818CF8]/20 blur-2xl"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <h2
              className={`${styles.displayFont} font-extrabold tracking-[-0.025em] leading-[1.2] ${styles.coralHighlight}`}
              style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)" }}
            >
              {service.cta.title}
            </h2>

            <p className="mx-auto mt-1.5 max-w-lg text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
              {service.cta.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href={service.cta.primaryHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0EA5E9] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(37,99,235,0.5)]"
              >
                <span>{service.cta.primaryLabel}</span>
                <ArrowUpRight size={15} />
              </Link>

              <Link
                href={service.cta.secondaryHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-white/90 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition-colors hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                <span>{service.cta.secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
