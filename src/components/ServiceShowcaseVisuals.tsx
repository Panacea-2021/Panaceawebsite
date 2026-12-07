"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Database,
  Sparkles,
  Zap,
  Globe,
  Smartphone,
  Bell,
  Layers,
  Cloud,
  Server,
  ShieldCheck,
  TrendingUp,
  Terminal,
  GitBranch,
  Check,
  MousePointer2,
  Users,
  Activity,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export type ShowcaseVisualId =
  | "ai"
  | "web"
  | "app"
  | "uiux"
  | "cloud"
  | "marketing"
  | "software";

function AiAutomationVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#f0f7ff] via-white to-[#eef4ff] border border-blue-200/70 shadow-lg shadow-blue-900/5 p-5 flex flex-col justify-between overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[11px] font-bold text-blue-700">
            <Sparkles size={12} /> AI Workflow Engine
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Pipeline
          </span>
        </div>

        {/* SVG Connection Paths + Traveling Data Pulses */}
        <div className="relative flex-1 flex items-center justify-between my-3">
          <svg
            viewBox="0 0 360 150"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
          >
            <motion.path
              d="M64 38 C 120 38, 124 75, 180 75"
              stroke="#93c5fd"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease }}
            />
            <motion.path
              d="M64 112 C 120 112, 124 75, 180 75"
              stroke="#93c5fd"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease }}
            />
            <motion.path
              d="M180 75 L302 75"
              stroke="#2563eb"
              strokeWidth="2.5"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
            />

            {/* Animated data packets flowing along paths */}
            {!reduced && (
              <>
                <motion.circle
                  r="4"
                  fill="#2563eb"
                  initial={{ cx: 64, cy: 38, opacity: 0 }}
                  animate={{
                    cx: [64, 122, 180],
                    cy: [38, 56, 75],
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  r="4"
                  fill="#4f46e5"
                  initial={{ cx: 64, cy: 112, opacity: 0 }}
                  animate={{
                    cx: [64, 122, 180],
                    cy: [112, 94, 75],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: 0.65,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  r="4.5"
                  fill="#06b6d4"
                  initial={{ cx: 185, cy: 75, opacity: 0 }}
                  animate={{
                    cx: [185, 245, 300],
                    cy: [75, 75, 75],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </>
            )}
          </svg>

          {/* Input nodes */}
          <div className="relative z-10 flex flex-col gap-5">
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-blue-100 shadow-sm"
            >
              <Database size={15} className="text-blue-600" />
              <span className="text-[11px] font-semibold text-slate-700">Data</span>
            </motion.div>
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-indigo-100 shadow-sm"
            >
              <Zap size={15} className="text-indigo-600" />
              <span className="text-[11px] font-semibold text-slate-700">Triggers</span>
            </motion.div>
          </div>

          {/* Center AI Core with breathing pulse ring */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="relative z-10 flex items-center justify-center"
          >
            {!reduced && (
              <motion.span
                className="absolute inset-0 rounded-2xl bg-blue-400/35"
                animate={{ scale: [1, 1.32, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/35 flex flex-col items-center justify-center">
              <Cpu size={24} />
              <span className="text-[9px] font-bold tracking-wider mt-0.5">LLM</span>
            </div>
          </motion.div>

          {/* Output node */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease }}
            className="relative z-10 px-3 py-2.5 rounded-xl bg-white border border-cyan-200 shadow-md flex flex-col items-center gap-1"
          >
            <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Check size={13} strokeWidth={2.5} />
            </span>
            <span className="text-[10px] font-bold text-slate-800">Automated</span>
          </motion.div>
        </div>

        {/* Footer metric bar */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease }}
          className="grid grid-cols-3 gap-2 pt-3 border-t border-blue-100/80"
        >
          {[
            { label: "Latency", val: "140ms" },
            { label: "Accuracy", val: "99.2%" },
            { label: "Time Saved", val: "18h/wk" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-lg bg-white/95 px-2.5 py-1.5 text-center border border-blue-100/70 shadow-xs"
            >
              <div className="text-xs font-extrabold text-[#0b1536]">{m.val}</div>
              <div className="text-[10px] text-slate-500">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function WebDevVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-white border border-blue-200/70 shadow-xl shadow-blue-900/8 overflow-hidden flex flex-col">
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-50 border-b border-slate-100">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
          </div>
          <div className="flex-1 mx-2 px-3 py-1 rounded-full bg-white border border-slate-200/80 text-[10px] font-medium text-slate-500 flex items-center gap-1.5">
            <Globe size={10} className="text-blue-500" />
            panaceaitservices.com
          </div>
        </div>

        {/* Loading Progress */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500 origin-left"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, ease }}
        />

        {/* Website Content Appearing */}
        <div className="relative flex-1 p-4 flex flex-col gap-3 bg-gradient-to-b from-[#f8fbff] to-white">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease }}
            className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] p-3.5 text-white flex items-center justify-between"
          >
            {!reduced && (
              <motion.div
                className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
                animate={{ x: ["-120%", "420%"] }}
                transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
              />
            )}
            <div className="space-y-1.5 relative z-10">
              <div className="h-2.5 w-28 rounded-full bg-white/90" />
              <div className="h-2 w-40 rounded-full bg-white/55" />
            </div>
            <motion.span
              animate={reduced ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 px-2.5 py-1 rounded-full bg-white/20 text-[10px] font-bold backdrop-blur-xs"
            >
              99 Perf
            </motion.span>
          </motion.div>

          <div className="grid grid-cols-3 gap-2.5 flex-1">
            {[0, 1, 2].map((idx) => (
              <motion.div
                key={idx}
                initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.2 + idx * 0.09, ease }}
                className="rounded-xl bg-white border border-blue-100/90 p-2.5 shadow-sm flex flex-col justify-between"
              >
                <div
                  className={`w-7 h-7 rounded-lg border ${
                    idx === 1
                      ? "bg-blue-600/10 border-blue-300"
                      : "bg-blue-50 border-blue-100"
                  }`}
                />
                <div className="space-y-1.5 mt-2">
                  <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                  <div className="h-1.5 w-3/5 rounded-full bg-slate-100" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Animated floating pointer interacting with cards */}
          {!reduced && (
            <motion.div
              className="pointer-events-none absolute z-20 text-blue-700 drop-shadow-md"
              animate={{
                x: [68, 188, 285, 188, 68],
                y: [110, 132, 118, 56, 110],
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <MousePointer2 size={18} fill="#2563eb" color="#ffffff" strokeWidth={1.75} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function AppDevVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative flex items-center justify-center w-full max-w-[430px] aspect-[4/3]">
        <div className="absolute w-56 h-56 rounded-full bg-blue-200/45 blur-2xl" />

        {/* Phone Mockup with subtle levitation */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18, scale: 0.94 }}
          animate={
            reduced
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 1, y: [0, -6, 0], scale: 1 }
          }
          transition={
            reduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.45, ease },
                  scale: { duration: 0.45, ease },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="relative z-10 w-[178px] h-[282px] rounded-[30px] bg-[#0b1536] p-2 shadow-2xl shadow-blue-950/25 border-2 border-slate-700/60"
        >
          <div className="w-full h-full rounded-[22px] bg-[#f8fbff] overflow-hidden flex flex-col p-3">
            <div className="w-14 h-2.5 rounded-full bg-slate-900/90 mx-auto mb-3" />

            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="h-2 w-12 rounded-full bg-slate-300 mb-1" />
                <div className="h-2.5 w-20 rounded-full bg-[#0b1536]" />
              </div>
              <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Smartphone size={13} />
              </span>
            </div>

            {/* Interactive App Banner */}
            <motion.div
              initial={reduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease }}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 p-2.5 text-white mb-2.5 shadow-sm"
            >
              <div className="text-[9px] uppercase tracking-wider opacity-85">iOS & Android</div>
              <div className="text-xs font-extrabold mt-0.5">60 FPS Native</div>
            </motion.div>

            <div className="space-y-2 flex-1">
              {[0, 1].map((row) => (
                <motion.div
                  key={row}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.22 + row * 0.1, ease }}
                  className="rounded-lg bg-white border border-blue-100 p-2 flex items-center gap-2 shadow-2xs"
                >
                  <span className="w-6 h-6 rounded-md bg-blue-50 shrink-0" />
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
                    <div className="h-1.5 w-1/2 rounded-full bg-slate-100" />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex justify-around">
              <span className="w-4 h-1.5 rounded-full bg-blue-600" />
              <span className="w-4 h-1.5 rounded-full bg-slate-200" />
              <span className="w-4 h-1.5 rounded-full bg-slate-200" />
            </div>
          </div>
        </motion.div>

        {/* Left Floating Active Users Pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -20 }}
          animate={reduced ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, 5, 0] }}
          transition={
            reduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.45, delay: 0.24 },
                  x: { duration: 0.45, delay: 0.24, ease },
                  y: { duration: 3.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="hidden sm:flex absolute left-3 bottom-9 z-20 items-center gap-2 px-3 py-2 rounded-xl bg-white border border-blue-100 shadow-lg shadow-blue-900/10"
        >
          <span className="w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <Users size={12} />
          </span>
          <div>
            <div className="text-[10px] font-bold text-[#0b1536]">1M+ Users</div>
            <div className="text-[9px] text-slate-500">99.9% Crash-Free</div>
          </div>
        </motion.div>

        {/* Right Floating Notification Pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: 20 }}
          animate={reduced ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, -5, 0] }}
          transition={
            reduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.45, delay: 0.3 },
                  x: { duration: 0.45, delay: 0.3, ease },
                  y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="hidden sm:flex absolute right-3 top-8 z-20 items-center gap-2 px-3 py-2 rounded-xl bg-white border border-blue-100 shadow-lg shadow-blue-900/10"
        >
          <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Bell size={12} />
          </span>
          <div>
            <div className="text-[10px] font-bold text-[#0b1536]">Push Ready</div>
            <div className="text-[9px] text-slate-500">4.9★ Store Rating</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function UiUxVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#f8fbff] to-white border border-blue-200/70 p-5 flex items-center justify-center overflow-hidden shadow-lg shadow-blue-900/5">
        {/* Background wireframe layer */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease }}
          className="absolute left-5 top-6 w-[56%] h-[72%] rounded-xl border border-dashed border-blue-300/90 bg-blue-50/45 p-3 flex flex-col gap-2"
        >
          <span className="text-[9px] font-bold uppercase tracking-widest text-blue-500">
            Wireframe
          </span>
          <div className="h-3 w-3/4 rounded bg-blue-200/50" />
          <div className="h-2 w-full rounded bg-blue-200/40" />
          <div className="grid grid-cols-2 gap-2 mt-1 flex-1">
            <div className="rounded-lg border border-dashed border-blue-300/70" />
            <div className="rounded-lg border border-dashed border-blue-300/70" />
          </div>
        </motion.div>

        {/* Polished UI Card with Figma-style selection border */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: 24, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.14, ease }}
          className="relative z-10 ml-auto mt-6 w-[66%] rounded-2xl bg-white border-2 border-blue-500/40 shadow-xl shadow-blue-900/10 p-4"
        >
          {/* Corner handles */}
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-blue-500" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-blue-500" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-blue-500" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-blue-500" />

          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
              <Layers size={11} /> Design System
            </span>
            <div className="flex gap-1.5">
              {["#0b1536", "#2563eb", "#06b6d4"].map((hex, i) => (
                <motion.span
                  key={hex}
                  initial={reduced ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.32 + i * 0.08, ease }}
                  className="w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-xs"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          <div className="text-sm font-extrabold text-[#0b1536] mb-1">Polished Interface</div>
          <div className="text-[11px] text-slate-500 leading-relaxed mb-3">
            Accessible typography, spacing tokens, and fluid micro-interactions.
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
            <span className="text-[10px] font-semibold text-slate-500">WCAG AA</span>
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-bold">
              Prototype
            </span>
          </div>
        </motion.div>

        {/* Animated collaborative designer cursor */}
        {!reduced && (
          <motion.div
            className="pointer-events-none absolute z-20 flex items-center gap-1"
            animate={{
              x: [-90, 42, 74, -20, -90],
              y: [-38, 12, 54, -12, -38],
            }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <MousePointer2 size={16} fill="#0284c7" color="#ffffff" strokeWidth={1.75} />
            <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-bold shadow-sm">
              UI Designer
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CloudDevOpsVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#eff6ff] via-white to-[#f0f9ff] border border-blue-200/70 p-5 flex flex-col items-center justify-between overflow-hidden shadow-lg shadow-blue-900/5">
        {/* Cloud Hub */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease }}
          className="relative z-10 flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] text-white shadow-lg shadow-blue-600/25"
        >
          <Cloud size={22} />
          <div>
            <div className="text-xs font-extrabold">Cloud Infrastructure</div>
            <div className="text-[10px] text-blue-100">AWS · Azure · Kubernetes</div>
          </div>
        </motion.div>

        {/* Connecting lines + animated deployment packets */}
        <svg viewBox="0 0 320 56" className="w-full max-w-[300px] h-12" fill="none">
          <motion.path
            d="M160 4 L160 52"
            stroke="#3b82f6"
            strokeWidth="2"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
          />
          <motion.path
            d="M160 4 C 160 28, 52 24, 52 52"
            stroke="#93c5fd"
            strokeWidth="2"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
          />
          <motion.path
            d="M160 4 C 160 28, 268 24, 268 52"
            stroke="#93c5fd"
            strokeWidth="2"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
          />
          {!reduced && (
            <>
              <motion.circle
                r="3.5"
                fill="#06b6d4"
                animate={{ cy: [6, 50], opacity: [0, 1, 0] }}
                cx="160"
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                fill="#2563eb"
                animate={{ cx: [160, 106, 52], cy: [6, 26, 50], opacity: [0, 1, 0] }}
                transition={{ duration: 1.7, delay: 0.45, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                r="3.5"
                fill="#2563eb"
                animate={{ cx: [160, 214, 268], cy: [6, 26, 50], opacity: [0, 1, 0] }}
                transition={{ duration: 1.7, delay: 0.85, repeat: Infinity, ease: "easeInOut" }}
              />
            </>
          )}
        </svg>

        {/* Deployment Nodes */}
        <div className="grid grid-cols-3 gap-2.5 w-full">
          {[
            { label: "CI / CD", sub: "Auto Deploy", Icon: GitBranch },
            { label: "Clusters", sub: "Auto Scale", Icon: Server },
            { label: "Security", sub: "99.99% SLA", Icon: ShieldCheck },
          ].map(({ label, sub, Icon }, idx) => (
            <motion.div
              key={label}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 + idx * 0.08, ease }}
              className="relative rounded-xl bg-white border border-blue-100 p-2.5 text-center shadow-sm"
            >
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="w-7 h-7 mx-auto mb-1.5 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Icon size={14} />
              </span>
              <div className="text-[11px] font-bold text-[#0b1536]">{label}</div>
              <div className="text-[9px] text-slate-500">{sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MarketingVisual({ reduced }: { reduced: boolean }) {
  const bars = [32, 46, 42, 64, 78, 95];

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-white border border-blue-200/70 shadow-xl shadow-blue-900/5 p-5 flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Activity size={11} className="text-blue-500" /> Campaign Growth
            </div>
            <div className="text-lg font-extrabold text-[#0b1536]">+240% Qualified Leads</div>
          </div>
          <motion.span
            animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-[11px] font-bold"
          >
            <TrendingUp size={13} /> 3.8x ROI
          </motion.span>
        </div>

        {/* Animated Bar Chart + Growth Trend Curve */}
        <div className="relative h-32 pt-4 px-2">
          <svg
            viewBox="0 0 320 110"
            className="pointer-events-none absolute inset-x-2 top-2 h-[88%] w-[calc(100%-1rem)] z-10"
            fill="none"
          >
            <motion.path
              d="M22 80 L76 62 L130 68 L184 44 L238 28 L292 10"
              stroke="#0284c7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease }}
            />
            {[
              [22, 80],
              [76, 62],
              [130, 68],
              [184, 44],
              [238, 28],
              [292, 10],
            ].map(([cx, cy], i) => (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="3.5"
                fill="#ffffff"
                stroke="#1d4ed8"
                strokeWidth="2"
                initial={reduced ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.35 + i * 0.08, ease }}
              />
            ))}
          </svg>

          <div className="flex items-end justify-between gap-2.5 h-full">
            {bars.map((height, idx) => (
              <div key={idx} className="flex-1 h-full flex flex-col justify-end items-center gap-1.5">
                <motion.div
                  initial={reduced ? false : { scaleY: 0, opacity: 0.4 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.07 * idx, ease }}
                  style={{ height: `${height}%`, transformOrigin: "bottom" }}
                  className={`w-full rounded-t-lg ${
                    idx === bars.length - 1
                      ? "bg-gradient-to-t from-blue-600 to-cyan-400 shadow-md shadow-blue-500/20"
                      : "bg-blue-100/90"
                  }`}
                />
                <span className="text-[9px] font-semibold text-slate-400">M{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Channels */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] font-semibold text-slate-600">
          <span>SEO & AI Search</span>
          <span>Google & Meta Ads</span>
          <span>Analytics</span>
        </div>
      </div>
    </div>
  );
}

function SoftwareDevVisual({ reduced }: { reduced: boolean }) {
  const lines = [
    { num: "01", kw: "export async", rest: " function deployService() {" },
    { num: "02", kw: "  const", rest: " api = await buildArchitecture();" },
    { num: "03", kw: "  await", rest: " runSecurityTests(api);" },
    { num: "04", kw: "  return", rest: " ship({ zeroDowntime: true });" },
    { num: "05", kw: "}", rest: "" },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-[430px] aspect-[4/3] rounded-2xl bg-[#0b1536] border border-blue-900/60 shadow-xl shadow-blue-950/25 overflow-hidden flex flex-col">
        {/* Editor Top Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f1d48] border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          </div>
          <span className="text-[10px] font-mono text-blue-200/80">enterprise-core.ts</span>
          <Terminal size={12} className="text-cyan-400" />
        </div>

        {/* Code Lines */}
        <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed space-y-2">
          {lines.map((line, idx) => (
            <motion.div
              key={line.num}
              initial={reduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.08 * idx, ease }}
              className="flex gap-3 items-center"
            >
              <span className="text-slate-500 select-none">{line.num}</span>
              <span className="truncate">
                <span className="text-cyan-300 font-semibold">{line.kw}</span>
                <span className="text-blue-100">{line.rest}</span>
                {idx === 3 && !reduced && (
                  <motion.span
                    className="inline-block w-1.5 h-3.5 ml-1 bg-cyan-400 align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                )}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Animated CI Progress Bar + Build Passed Footer */}
        <div className="bg-[#09122e] border-t border-white/10">
          <motion.div
            className="h-0.5 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 origin-left"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease }}
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.42, ease }}
            className="px-4 py-2.5 flex items-center justify-between text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Check size={13} strokeWidth={2.5} /> Build & Tests Passed
            </span>
            <span className="text-cyan-300 font-mono text-[10px]">v2.4.0 · Ready</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceShowcaseVisual({
  id,
  reduced,
}: {
  id: ShowcaseVisualId;
  reduced: boolean;
}) {
  switch (id) {
    case "ai":
      return <AiAutomationVisual reduced={reduced} />;
    case "web":
      return <WebDevVisual reduced={reduced} />;
    case "app":
      return <AppDevVisual reduced={reduced} />;
    case "uiux":
      return <UiUxVisual reduced={reduced} />;
    case "cloud":
      return <CloudDevOpsVisual reduced={reduced} />;
    case "marketing":
      return <MarketingVisual reduced={reduced} />;
    case "software":
      return <SoftwareDevVisual reduced={reduced} />;
  }
}
