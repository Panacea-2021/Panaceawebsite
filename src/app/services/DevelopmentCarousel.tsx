"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Layers,
  Users,
  Database,
  Cloud,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export interface DevServiceItem {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  iconKey: "monitor" | "smartphone" | "layers" | "users" | "database" | "cloud";
  gradient: string;
  iconBg: string;
  accent: string;
}

const ICONS = {
  monitor: Monitor,
  smartphone: Smartphone,
  layers: Layers,
  users: Users,
  database: Database,
  cloud: Cloud,
};

export const DEVELOPMENT_CAROUSEL_ITEMS: DevServiceItem[] = [
  {
    num: "01",
    title: "Web Application Development",
    desc: "Scalable, secure, and performance-driven web applications — custom web apps, enterprise platforms, API integrations, and PWAs.",
    tags: ["React", "Next.js", "Node.js", "PWA"],
    iconKey: "monitor",
    gradient: "linear-gradient(145deg, #f8fbff 0%, #ffffff 55%, #f5f9ff 100%)",
    iconBg: "from-blue-400 to-sky-400",
    accent: "#60a5fa",
  },
  {
    num: "02",
    title: "Mobile App Development",
    desc: "Robust mobile applications across iOS, Android, and cross-platform frameworks for enterprise mobility and consumer experiences.",
    tags: ["iOS", "Android", "React Native", "Flutter"],
    iconKey: "smartphone",
    gradient: "linear-gradient(145deg, #faf8ff 0%, #ffffff 55%, #f7f9ff 100%)",
    iconBg: "from-indigo-400 to-violet-400",
    accent: "#a78bfa",
  },
  {
    num: "03",
    title: "Custom Software Development",
    desc: "Tailored enterprise applications, business process automation, workflow management systems, and legacy modernization.",
    tags: ["Enterprise", "Automation", "Workflows", "APIs"],
    iconKey: "layers",
    gradient: "linear-gradient(145deg, #f6fdfb 0%, #ffffff 55%, #f5fbff 100%)",
    iconBg: "from-teal-400 to-sky-400",
    accent: "#2dd4bf",
  },
  {
    num: "04",
    title: "SaaS Platform Development",
    desc: "Scalable SaaS platforms built on multi-tenant architecture with subscription billing, cloud-native infra, and API ecosystems.",
    tags: ["Multi-Tenant", "AWS", "Azure", "Billing"],
    iconKey: "users",
    gradient: "linear-gradient(145deg, #f7f9ff 0%, #ffffff 55%, #f9f7ff 100%)",
    iconBg: "from-blue-400 to-indigo-400",
    accent: "#818cf8",
  },
  {
    num: "05",
    title: "Salesforce Consulting",
    desc: "Expert Salesforce implementation, CRM customization, workflow automation, and Sales & Service Cloud integration.",
    tags: ["Salesforce", "CRM", "Automation", "Cloud"],
    iconKey: "database",
    gradient: "linear-gradient(145deg, #fff9fb 0%, #ffffff 55%, #faf7ff 100%)",
    iconBg: "from-pink-400 to-violet-400",
    accent: "#f472b6",
  },
  {
    num: "06",
    title: "Cloud & DevOps",
    desc: "Secure cloud architecture, migration & modernization, CI/CD pipelines, infrastructure automation, and DevOps consulting.",
    tags: ["CI/CD", "Docker", "Kubernetes", "Terraform"],
    iconKey: "cloud",
    gradient: "linear-gradient(145deg, #f6fcff 0%, #ffffff 55%, #f6f9ff 100%)",
    iconBg: "from-sky-400 to-blue-400",
    accent: "#38bdf8",
  },
];

const AUTO_MS = 2800;

export default function DevelopmentCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = DEVELOPMENT_CAROUSEL_ITEMS.length;

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, total]);

  const getRelativeOffset = (index: number) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);
  const goNext = () => setActive((prev) => (prev + 1) % total);

  return (
    <div className="relative mx-auto w-full max-w-6xl select-none">
      {/* Overlapping Stacked Coverflow Stage */}
      <div
        className="relative mx-auto flex h-[395px] sm:h-[425px] w-full items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {DEVELOPMENT_CAROUSEL_ITEMS.map((item, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const visible = abs <= 2;

          // Position, 3D tilt, scale, opacity, and layering for clearly visible motion
          const xPercent =
            offset === 0
              ? 0
              : offset === -1
              ? -66
              : offset === 1
              ? 66
              : offset === -2
              ? -118
              : offset === 2
              ? 118
              : offset < 0
              ? -145
              : 145;

          const scale = isCenter ? 1.02 : abs === 1 ? 0.83 : abs === 2 ? 0.68 : 0.58;
          const yOffset = isCenter ? -6 : abs === 1 ? 8 : 16;
          const rotateY = offset === 0 ? 0 : offset < 0 ? 12 : -12;
          const opacity = isCenter ? 1 : abs === 1 ? 0.88 : abs === 2 ? 0.65 : 0;
          const zIndex = isCenter ? 30 : abs === 1 ? 20 : abs === 2 ? 10 : 0;

          const Icon = ICONS[item.iconKey];

          return (
            <motion.div
              key={item.title}
              animate={{
                x: `${xPercent}%`,
                y: yOffset,
                scale,
                rotateY,
                opacity,
                zIndex,
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 24, mass: 0.9 }
              }
              onMouseEnter={() => {
                if (isCenter) setPaused(true);
              }}
              onMouseLeave={() => {
                if (isCenter) setPaused(false);
              }}
              onClick={() => {
                if (!isCenter) setActive(idx);
              }}
              className={`absolute w-[290px] sm:w-[340px] md:w-[375px] h-[340px] sm:h-[368px] rounded-[32px] overflow-hidden ${
                isCenter
                  ? "border-[5px] border-white shadow-[0_30px_72px_rgba(37,99,235,0.24),0_10px_24px_rgba(15,23,42,0.1)]"
                  : "border-[3px] border-white/85 shadow-[0_14px_34px_rgba(37,99,235,0.12)] cursor-pointer hover:brightness-[1.03]"
              }`}
              style={{
                background: item.gradient,
                pointerEvents: visible ? "auto" : "none",
              }}
            >
              {/* Soft decorative ambient arcs inside card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-[0.12] blur-2xl"
                style={{ background: item.accent }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-12 h-44 w-44 rounded-full bg-white/60 blur-2xl"
              />

              {/* Centered Editorial Content (matches Precision + Discover reference) */}
              <div className="relative z-10 flex h-full flex-col items-center justify-between p-7 text-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.iconBg} text-white shadow-lg`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-[13.5px] font-medium leading-relaxed text-slate-600 line-clamp-3">
                    {item.desc}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 my-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/85 border border-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700 shadow-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Crisp White Center Pill Button (matching reference Discover button) */}
                <Link
                  href="/contact"
                  onClick={(e) => {
                    if (!isCenter) {
                      e.preventDefault();
                      setActive(idx);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-extrabold text-slate-900 shadow-md transition-all duration-250 hover:bg-[#2563eb] hover:text-white hover:scale-105"
                >
                  <span>Discover</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          );
        })}

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous development service"
          className="absolute left-2 sm:left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/90 bg-white/85 text-slate-800 shadow-lg backdrop-blur-md transition-all hover:bg-[#2563eb] hover:text-white hover:scale-105 cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next development service"
          className="absolute right-2 sm:right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/90 bg-white/85 text-slate-800 shadow-lg backdrop-blur-md transition-all hover:bg-[#2563eb] hover:text-white hover:scale-105 cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Live Progress Pagination Dots + Counter */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          {DEVELOPMENT_CAROUSEL_ITEMS.map((item, idx) => {
            const isCurrent = idx === active;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show ${item.title}`}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "w-10 bg-blue-200/90"
                    : "w-2.5 bg-slate-400/50 hover:bg-slate-500/80"
                }`}
              >
                {isCurrent && (
                  <motion.span
                    key={`progress-${active}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused || reduceMotion ? 0.5 : 1 }}
                    transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left center" }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#0ea5e9]"
                  />
                )}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-extrabold tracking-wider text-slate-600">
          <strong className="text-[#3366ad]">{String(active + 1).padStart(2, "0")}</strong> /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
