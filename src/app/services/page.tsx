"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  AppWindow,
  MousePointerClick,
  PenTool,
  Smartphone,
  Globe,
  Sparkles,
} from "lucide-react";
import LightGridBackground from "@/components/fx/LightGridBackground";
import TiltCard from "@/app/careers/TiltCard";
import careersStyles from "@/app/careers/Careers.module.css";
import detailStyles from "@/components/services-detail/ServiceDetail.module.css";
import DevelopmentCarousel from "./DevelopmentCarousel";
import MarketingShowcase from "./MarketingShowcase";
import ProcessAccordion from "./ProcessAccordion";

function AnimatedCount({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) raf = window.requestAnimationFrame(step);
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const TRACK_RECORD = [
  {
    target: 1500,
    label: "Mobile Apps Developed",
    sub: "iOS, Android & Flutter",
    Icon: Smartphone,
    iconBg: "from-[#2563eb] to-[#38bdf8]",
    tone: detailStyles.cardCream,
    span: "sm:col-span-2",
  },
  {
    target: 820,
    label: "Websites Developed",
    sub: "High-speed SaaS & Portals",
    Icon: Globe,
    iconBg: "from-[#7c3aed] to-[#60a5fa]",
    tone: detailStyles.cardLavender,
    span: "",
  },
  {
    target: 700,
    label: "Unique Features Built",
    sub: "Custom APIs & Workflows",
    Icon: Sparkles,
    iconBg: "from-[#0d9488] to-[#38bdf8]",
    tone: detailStyles.cardLime,
    span: "",
  },
];

const DESIGN_ITEMS = [
  {
    title: "Mobile App Design",
    desc: "Designing intuitive, high-performance mobile app interfaces for iOS and Android.",
    Icon: AppWindow,
    iconWrap: "from-pink-500 to-rose-500 text-white shadow-pink-500/25",
    tone: detailStyles.cardCream,
  },
  {
    title: "UX/UI Design",
    desc: "User-centered UX/UI designs focused on clarity, usability, and conversion optimization.",
    Icon: MousePointerClick,
    iconWrap: "from-blue-600 to-sky-500 text-white shadow-blue-500/25",
    tone: detailStyles.cardLavender,
  },
  {
    title: "Branding",
    desc: "Creating strong, memorable brand identities that resonate with your target audience.",
    Icon: PenTool,
    iconWrap: "from-cyan-500 to-teal-500 text-white shadow-cyan-500/25",
    tone: detailStyles.cardLime,
  },
];

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white font-sans text-slate-800 selection:bg-blue-500/30">
      {/* Clean white editorial background with subtle grid & soft glow */}
      <LightGridBackground />

      {/* 1. HERO SECTION (2-Column Split + Compact First-Screen Metrics Bar) */}
      <section className="relative z-10 overflow-hidden pt-32 pb-8 px-6 md:pt-36 md:pb-10">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] xl:gap-12">
            {/* Left — Copy & CTA */}
            <div className="max-w-2xl text-left">
              <motion.h1
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-[#3366AD] leading-[1.12] py-1 tracking-tight"
                initial={{ y: 20, opacity: 0, filter: "blur(5px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                End-to-End{" "}
                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                  Software <br className="hidden sm:block" /> Development
                </span>{" "}
                Services
              </motion.h1>

              <motion.p
                className="mt-3.5 text-slate-600 text-sm md:text-base max-w-xl font-medium leading-relaxed"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.12 }}
              >
                Comprehensive software development services designed to help startups, growing businesses, and enterprise organizations build scalable, secure, and high-performance digital systems.
              </motion.p>

              <motion.div
                className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <a
                  href="#development-services"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-blue-200/90 bg-white/95 text-sm text-slate-800 font-bold flex items-center justify-center hover:border-blue-300 hover:bg-blue-50/70 hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  Explore Services
                </a>
              </motion.div>
            </div>

            {/* Right — Compact Floating Laptop + Smartphone Dual-Device Mockup */}
            <motion.div
              className="relative mx-auto w-full max-w-[500px] select-none"
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative pb-5 pr-4 sm:pr-8"
              >
              {/* Soft circular glow behind devices */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-6 h-64 w-64 rounded-full bg-gradient-to-br from-indigo-300/35 via-sky-200/30 to-transparent blur-2xl"
              />

              {/* Laptop Frame */}
              <div className="relative z-10 w-[92%] rounded-[20px] border-[6px] border-[#1e293b] bg-[#0f172a] shadow-[0_28px_64px_rgba(15,23,42,0.22)] overflow-hidden">
                <div className="flex bg-[#f8fbff] min-h-[245px] sm:min-h-[285px]">
                  {/* Dark Navy App Sidebar */}
                  <div className="hidden sm:flex w-[88px] flex-col gap-2.5 bg-[#122652] p-3 text-white">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                      <span className="text-[9px] font-extrabold tracking-wide">Panacea</span>
                    </div>
                    {["Overview", "Web Apps", "Mobile", "Cloud", "Analytics"].map((nav, i) => (
                      <div
                        key={nav}
                        className={`rounded-md px-2 py-1 text-[8px] font-semibold ${
                          i === 0 ? "bg-blue-500/35 text-white" : "text-slate-300/80"
                        }`}
                      >
                        {nav}
                      </div>
                    ))}
                  </div>

                  {/* Dashboard Main Area */}
                  <div className="flex-1 p-3.5 sm:p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-extrabold text-slate-800">Engineering Suite</span>
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[9px] font-bold text-blue-700">
                        Live Systems
                      </span>
                    </div>

                    {/* Top KPI Row */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                        <p className="text-[8px] font-semibold text-slate-400">Apps Live</p>
                        <p className="text-xs font-black text-slate-900">1,500+</p>
                      </div>
                      <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                        <p className="text-[8px] font-semibold text-slate-400">Uptime SLA</p>
                        <p className="text-xs font-black text-blue-600">99.98%</p>
                      </div>
                      <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                        <p className="text-[8px] font-semibold text-slate-400">Velocity</p>
                        <p className="text-xs font-black text-emerald-600">+42%</p>
                      </div>
                    </div>

                    {/* Chart + Donut Row */}
                    <div className="grid grid-cols-[1.4fr_0.9fr] gap-2.5">
                      <div className="rounded-xl border border-slate-100 bg-white p-2.5 shadow-2xs">
                        <p className="text-[8px] font-bold text-slate-500 mb-1">Release Performance</p>
                        <svg viewBox="0 0 180 64" className="w-full h-14" fill="none">
                          <path
                            d="M4 54 C 34 48, 52 30, 84 34 C 114 38, 136 16, 174 10"
                            stroke="#2563eb"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M4 54 C 34 48, 52 30, 84 34 C 114 38, 136 16, 174 10 L 174 62 L 4 62 Z"
                            fill="url(#svcHeroChartGrad)"
                          />
                          <defs>
                            <linearGradient id="svcHeroChartGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>

                      <div className="rounded-xl border border-slate-100 bg-white p-2.5 shadow-2xs flex flex-col items-center justify-center">
                        <svg viewBox="0 0 64 64" className="w-12 h-12">
                          <circle cx="32" cy="32" r="22" fill="none" stroke="#e2e8f0" strokeWidth="7" />
                          <circle
                            cx="32"
                            cy="32"
                            r="22"
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="7"
                            strokeDasharray="96 140"
                            strokeLinecap="round"
                            transform="rotate(-90 32 32)"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r="22"
                            fill="none"
                            stroke="#06b6d4"
                            strokeWidth="7"
                            strokeDasharray="34 140"
                            strokeDashoffset="-96"
                            strokeLinecap="round"
                            transform="rotate(-90 32 32)"
                          />
                        </svg>
                        <span className="mt-1 text-[8px] font-bold text-slate-600">Cloud &amp; SaaS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop Silver Base */}
              <div className="relative z-10 -ml-2 w-[96%] h-3 rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-lg" />

              {/* Overlapping Smartphone Mockup on Right */}
              <div className="absolute right-0 bottom-0 z-20 w-[124px] sm:w-[144px] rounded-[24px] border-[5px] border-[#0f172a] bg-white p-2.5 shadow-[0_24px_48px_rgba(15,23,42,0.28)]">
                <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-[#0f172a]" />
                <div className="rounded-xl bg-gradient-to-br from-[#2563eb] via-[#6366f1] to-[#0ea5e9] p-2.5 text-white">
                  <p className="text-[7px] font-bold uppercase tracking-wider opacity-85">Mobile App</p>
                  <p className="mt-0.5 text-[10px] font-extrabold leading-tight">
                    Native iOS &amp; Android
                  </p>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-blue-50 p-1.5 text-center">
                    <p className="text-[9px] font-black text-blue-700">60fps</p>
                    <p className="text-[7px] font-semibold text-slate-500">Smooth</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-1.5 text-center">
                    <p className="text-[9px] font-black text-emerald-700">4.9★</p>
                    <p className="text-[7px] font-semibold text-slate-500">Rated</p>
                  </div>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-full rounded-full bg-slate-100" />
                  <div className="h-2 w-3/4 rounded-full bg-blue-100" />
                </div>
              </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Compact First-Screen Global Delivery & Metrics Strip (fits inside first screen like /products) */}
          <div className="mt-6 pt-4 border-t border-blue-200/60">
            <div className="mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TRACK_RECORD.map(({ target, label, sub, Icon, iconBg, tone }, i) => (
                <motion.div
                  key={label}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.48, delay: 0.22 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard
                    maxTilt={4}
                    className={`${detailStyles.solutionCard} ${tone} h-full px-3.5 py-2.5 !rounded-xl group`}
                  >
                    <div className="relative z-10 flex items-center justify-between gap-2.5">
                      <div>
                        <p className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-transparent leading-none">
                          <AnimatedCount target={target} />
                        </p>
                        <h2 className="mt-1 text-xs font-extrabold text-slate-900 leading-tight">
                          {label}
                        </h2>
                        <p className="mt-0.5 text-[10px] font-semibold text-slate-500">
                          {sub}
                        </p>
                      </div>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${iconBg} text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                      >
                        <Icon size={15} />
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 py-1">
        <div className={careersStyles.sectionDivider} />
      </div>

      {/* 3. DESIGN SERVICES */}
      <section className="relative z-10 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Design
              </span>{" "}
              Services
            </h2>
            <div className={careersStyles.headingUnderline} />
            <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto">
              We create <span className="font-bold text-slate-800">customer-centric</span> designs for web and mobile applications focused on clarity, usability, and conversion optimization.
            </p>
          </motion.div>

          <div className="grid mx-auto lg:grid-cols-2 gap-8 items-center">
            <motion.div
              className="relative rounded-[2.2rem] overflow-hidden shadow-[0_24px_56px_rgba(37,99,235,0.14)] min-h-[380px] bg-slate-200 border-[4px] border-white/90"
              initial={{ y: 26, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/services/design-services.webp"
                alt="Design Services"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            <div className="space-y-4">
              {DESIGN_ITEMS.map(({ title, desc, Icon, iconWrap, tone }, i) => (
                <motion.div
                  key={title}
                  initial={{ y: 26, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard
                    maxTilt={5}
                    className={`${detailStyles.solutionCard} ${tone} p-5 !rounded-[1.6rem] group`}
                  >
                    <div className="relative z-10 flex gap-4 items-start">
                      <div
                        className={`${careersStyles.floatingIcon} w-12 h-12 rounded-2xl bg-gradient-to-br ${iconWrap} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                        style={{ animationDelay: `${i * 1.1}s` }}
                      >
                        <Icon size={22} />
                      </div>
                      <div>
                        <h4 className="text-xl font-extrabold text-slate-900 mb-1 group-hover:text-[#3366ad] transition-colors">
                          {title}
                        </h4>
                        <p className="text-slate-600 text-sm font-medium leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 py-1">
        <div className={careersStyles.sectionDivider} />
      </div>

      {/* 4. DEVELOPMENT SERVICES (INTERACTIVE COVERFLOW CAROUSEL) */}
      <section id="development-services" className="relative z-10 py-12 px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-8"
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Development
              </span>{" "}
              Services
            </h2>
            <div className={careersStyles.headingUnderline} />
            <p className="mt-4 text-slate-600 text-lg max-w-3xl mx-auto">
              We deliver result-driven, customized web application development, mobile app development, custom software engineering, and SaaS platform services.
            </p>
          </motion.div>

          <DevelopmentCarousel />
        </div>
      </section>

      <div className="relative z-10 py-1">
        <div className={careersStyles.sectionDivider} />
      </div>

      {/* 5. MARKETING SERVICES */}
      <section className="relative z-10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Marketing Services
              </span>{" "}
              That Drive Growth
            </h2>
            <div className={careersStyles.headingUnderline} />
            <p className="mt-4 text-slate-600 text-lg max-w-3xl mx-auto">
              Boost your online presence with comprehensive digital marketing solutions designed to attract, engage, and convert your audience into loyal customers.
            </p>
          </motion.div>

          <MarketingShowcase />
        </div>
      </section>

      <div className="relative z-10 py-1">
        <div className={careersStyles.sectionDivider} />
      </div>

      {/* 6. SOFTWARE DEVELOPMENT PROCESS (INTERACTIVE KINETIC EXPANDING STRIPS) */}
      <section className="relative z-10 py-14 px-6 overflow-hidden text-center">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ y: 24, opacity: 0, filter: "blur(4px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-3">
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Software Development
              </span>{" "}
              Process We Follow
            </h2>
            <div className={careersStyles.headingUnderline} />
            <p className="mt-4 text-slate-600 text-lg max-w-3xl mx-auto mb-10">
              Our software development team follows an agile methodology to ensure a successful, on-time launch of your application to market.
            </p>
          </motion.div>

          <ProcessAccordion />
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="relative z-10 py-8 pb-12 px-6 text-center">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className={`${careersStyles.formCard} max-w-3xl mx-auto rounded-3xl px-6 py-7 md:px-10 md:py-8`}
        >
          <div className={careersStyles.formTopAccent} aria-hidden="true" />
          <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-transparent tracking-tight mb-2.5">
            Have a Project in Mind?
          </h2>
          <p className="text-slate-600 text-sm md:text-base mb-6 max-w-xl mx-auto font-medium">
            Let&apos;s connect, discuss your ideas, and turn them into impactful, user-focused solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact" className="w-full sm:w-auto">
              <button className={`${careersStyles.heroCta} w-full px-7 py-3 rounded-full text-sm text-white font-bold flex items-center justify-center gap-2 cursor-pointer`}>
                Contact Us &rarr;
              </button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <button className="w-full px-7 py-3 rounded-full bg-[#22C55E] text-sm text-white font-bold flex items-center justify-center gap-2 hover:bg-[#16A34A] hover:-translate-y-0.5 transition-all shadow-md cursor-pointer">
                WhatsApp &rarr;
              </button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
