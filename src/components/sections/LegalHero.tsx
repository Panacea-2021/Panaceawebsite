"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, FileText, Lock, Scale } from "lucide-react";

interface LegalHeroProps {
  breadcrumb: string;
  title: string;
  description: string;
  lastUpdated: string;
  variant: "privacy" | "terms";
}

function PrivacyIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] legal-float">
      {/* Background glow */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.25),transparent_60%)] blur-2xl legal-pulse"
      />
      {/* Abstract circular security rings */}
      <svg
        viewBox="0 0 420 420"
        className="absolute inset-0 h-full w-full legal-orbit"
        aria-hidden
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="195" fill="none" stroke="url(#ringGrad)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="210" cy="210" r="160" fill="none" stroke="url(#ringGrad)" strokeWidth="1.2" strokeDasharray="8 10" />
        <circle cx="210" cy="210" r="125" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" />
        {/* Floating dots */}
        <circle cx="95" cy="120" r="4" fill="#22d3ee" opacity="0.8" />
        <circle cx="330" cy="95" r="3" fill="#3b82f6" opacity="0.7" />
        <circle cx="350" cy="290" r="5" fill="#22d3ee" opacity="0.6" />
        <circle cx="70" cy="300" r="3" fill="#60a5fa" opacity="0.7" />
        <circle cx="210" cy="40" r="4" fill="#34d399" opacity="0.7" />
      </svg>

      {/* Shield */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 flex h-[230px] w-[200px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-[40%_40%_45%_45%] bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-transparent blur-xl" />
        <svg viewBox="0 0 200 230" className="relative h-full w-full drop-shadow-[0_20px_40px_rgba(34,211,238,0.35)]" aria-hidden>
          <defs>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="shieldInner" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M100 8 L182 42 L182 118 C182 168 145 205 100 222 C55 205 18 168 18 118 L18 42 Z"
            fill="url(#shieldGrad)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <path
            d="M100 22 L170 50 L170 116 C170 158 138 190 100 206 C62 190 30 158 30 116 L30 50 Z"
            fill="url(#shieldInner)"
          />
        </svg>
        {/* Lock */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[35%]">
          <div className="flex flex-col items-center">
            <div className="mb-1 h-7 w-12 rounded-t-xl border-2 border-cyan-300/80" />
            <div className="flex h-14 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/40">
              <Lock className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>
          </div>
        </div>
        {/* Check badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 18 }}
          className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-lg shadow-emerald-500/40"
        >
          <ShieldCheck className="h-6 w-6 text-white" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function TermsIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] legal-float">
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_60%)] blur-2xl legal-pulse"
      />
      <svg
        viewBox="0 0 420 420"
        className="absolute inset-0 h-full w-full legal-orbit"
        aria-hidden
      >
        <defs>
          <linearGradient id="termsRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="195" fill="none" stroke="url(#termsRing)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="210" cy="210" r="160" fill="none" stroke="url(#termsRing)" strokeWidth="1.2" strokeDasharray="8 10" />
        <circle cx="210" cy="210" r="125" fill="none" stroke="url(#termsRing)" strokeWidth="1.5" />
        <circle cx="95" cy="120" r="4" fill="#3b82f6" opacity="0.8" />
        <circle cx="330" cy="95" r="3" fill="#22d3ee" opacity="0.7" />
        <circle cx="350" cy="290" r="5" fill="#3b82f6" opacity="0.6" />
        <circle cx="70" cy="300" r="3" fill="#60a5fa" opacity="0.7" />
        <circle cx="210" cy="40" r="4" fill="#34d399" opacity="0.7" />
      </svg>

      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        {/* Document card */}
        <div className="relative h-[260px] w-[200px] rounded-2xl border border-white/20 bg-gradient-to-br from-slate-900/90 to-blue-900/90 p-5 shadow-[0_25px_60px_rgba(37,99,235,0.35)] backdrop-blur-md">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/20" />
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-5/6 rounded-full bg-white/15" />
            <div className="h-2 w-4/6 rounded-full bg-white/15" />
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-3/4 rounded-full bg-white/15" />
            <div className="h-2 w-5/6 rounded-full bg-white/15" />
            <div className="h-2 w-2/3 rounded-full bg-white/15" />
          </div>
          <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-lg shadow-emerald-500/40">
            <Scale className="h-5 w-5 text-white" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function LegalHero({
  breadcrumb,
  title,
  description,
  lastUpdated,
  variant,
}: LegalHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#07133a] pt-28 pb-14 md:pt-36 md:pb-20">
      <style>{`
        @keyframes legal-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes legal-pulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.04); }
        }
        @keyframes legal-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .legal-float { animation: legal-float 6s ease-in-out infinite; }
        .legal-pulse { animation: legal-pulse 5s ease-in-out infinite; }
        .legal-orbit { animation: legal-orbit 24s linear infinite; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) {
          .legal-float, .legal-pulse, .legal-orbit { animation: none !important; }
        }
      `}</style>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.18),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Left: text */}
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-slate-300"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span className="text-slate-500">/</span>
              <span className="text-cyan-300">{breadcrumb}</span>
            </nav>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-200 md:text-lg"
            >
              {description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Last updated: {lastUpdated}
            </motion.div>
          </div>

          {/* Right: illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="flex items-center justify-center"
          >
            {variant === "privacy" ? <PrivacyIllustration /> : <TermsIllustration />}
          </motion.div>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white"
      />
    </section>
  );
}
