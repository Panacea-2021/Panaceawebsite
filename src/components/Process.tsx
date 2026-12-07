"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  { 
    id: "01", 
    title: "STRATEGY", 
    description: "Panacea IT services encourages innovation, out-of-the-box thinking & continual learning. We follow a systematic process to ensure excellence.", 
    imageSrc: "/bar1.webp", 
    position: "top" 
  },
  { 
    id: "02", 
    title: "DESIGN", 
    description: "After finalizing the strategy, our veteran designers create a high-fidelity prototype of your project as per specifications.", 
    imageSrc: "/bar2.webp", 
    position: "bottom" 
  },
  { 
    id: "03", 
    title: "DEVELOP", 
    description: "Once designs are approved, we move forward with robust mobile app development using the latest tech stacks.", 
    imageSrc: "/bar3.webp", 
    position: "top" 
  },
  { 
    id: "04", 
    title: "TESTING", 
    description: "Before rolling out, we ensure the quality of your web or mobile apps project with comprehensive Q&A testing.", 
    imageSrc: "/bar4.webp", 
    position: "bottom" 
  },
  { 
    id: "05", 
    title: "DELIVER", 
    description: "Our dedicated teams offer you high-quality projects designed to scale your business and drive growth.", 
    imageSrc: "/bar5.webp", 
    position: "top" 
  },
];

export default function NavyTechProcess() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const reduce = useReducedMotion() ?? false;
  const headingVisible = headingInView || reduce;

  return (
    <section
      className="w-full border-y border-sky-200/70 py-10 md:py-12 overflow-hidden font-sans relative isolate text-slate-900"
      style={{
        background:
          "radial-gradient(ellipse 70% 55% at 15% 15%, rgba(186, 230, 253, 0.72), transparent 65%), radial-gradient(ellipse 65% 55% at 88% 85%, rgba(199, 210, 254, 0.65), transparent 65%), linear-gradient(155deg, #dbeeff 0%, #e4f1ff 48%, #e4ebff 100%)",
      }}
    >
      {/* Continuous soft layered pastel waves (no stark white band) */}
      <svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="processWaveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#cfe6ff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#c7d2fe" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="processWaveMid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#ddd6fe" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H1440 V250 C1180 320 880 280 560 225 C310 182 140 205 0 265 Z"
          fill="url(#processWaveTop)"
        />
        <path
          d="M0 430 C320 355 680 410 1060 485 C1240 520 1360 522 1440 505 V760 H0 Z"
          fill="url(#processWaveMid)"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          ref={headingRef}
          className="text-center mb-10 lg:mb-12"
          initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={
            headingVisible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 18, filter: "blur(6px)" }
          }
          transition={{
            duration: headingInView ? 0.75 : 0.2,
            delay: headingInView && !reduce ? 0.12 : 0,
            ease: EASE,
          }}
        >
          <h2
            className={`mb-3.5 font-extrabold tracking-[-0.035em] leading-[1.12] text-[#3366ad] ${
              headingInView && !reduce ? "process-track-settle" : ""
            }`}
            style={{ fontSize: "clamp(1.75rem, 4.2vw, 2.85rem)" }}
          >
            Our{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, #437ec0 0%, #5ea1d7 55%, #3366ad 100%)",
              }}
            >
              Process
            </span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-blue-500 to-cyan-400 mx-auto mb-4 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.35)]"></div>
          <p className="text-slate-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Panacea IT services is a world-class <span className="text-sky-700 font-semibold">mobile app development company</span>. We follow a systematic process to ensure flawless project completion.
          </p>
        </motion.div>

        {/* Desktop View */}
        <div className="hidden lg:block relative">
          
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg viewBox="0 0 1200 450" fill="none" className="w-full h-full" preserveAspectRatio="none">
              <path
                d="M 120 85 L 360 365 L 600 85 L 840 365 L 1080 85"
                stroke="rgba(2, 132, 199, 0.35)" 
                strokeWidth="2.5"
                strokeDasharray="12 10"
                strokeLinecap="round"
                className="animate-lineSlide"
              />
            </svg>
          </div>

          <div className="flex justify-between items-start relative z-10 px-4">
            {steps.map((step, index) => (
              <div 
                key={step.id} 
                className="flex flex-col items-center w-64 opacity-0 animate-slideUp"
                style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
              >
                {step.position === "top" ? (
                  <>
                    <ImageCircle src={step.imageSrc} alt={step.title} />
                    <div className="h-14" /> 
                    <StepText title={step.title} desc={step.description} />
                  </>
                ) : (
                  <>
                    <StepText title={step.title} desc={step.description} />
                    <div className="h-14" /> 
                    <ImageCircle src={step.imageSrc} alt={step.title} />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden flex flex-col space-y-20">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className="flex flex-col items-center text-center px-6 opacity-0 animate-slideUp"
              style={{ animationDelay: `${index * 0.2}s`, animationFillMode: 'forwards' }}
            >
               <ImageCircle src={step.imageSrc} alt={step.title} />
               <div className="mt-10">
                 <StepText title={step.title} desc={step.description} />
               </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lineSlide { from { stroke-dashoffset: 200; } to { stroke-dashoffset: 0; } }
        @keyframes processTrackSettle { from { letter-spacing: 0.18em; } to { letter-spacing: -0.025em; } }
        .animate-fadeIn { animation: fadeIn 1.2s ease-out; }
        .animate-slideUp { animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .animate-lineSlide { animation: lineSlide 20s linear infinite; }
        .process-track-settle { animation: processTrackSettle 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both; }
      `}</style>
    </section>
  );
}

function ImageCircle({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative group shrink-0 transition-all duration-500">
      <div className="absolute inset-0 bg-sky-400/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />
      
      <div className="absolute -inset-5 border-2 border-dashed border-sky-400/45 rounded-full group-hover:rotate-180 transition-transform duration-[3000ms] group-hover:border-blue-500/75"></div>
      
      {/* Outer Container Clip */}
      <div className="w-40 h-40 rounded-full bg-white/95 border border-sky-200/90 flex items-center justify-center p-2 relative z-10 shadow-[0_14px_34px_-12px_rgba(15,37,84,0.16)] group-hover:border-sky-400/70 transition-all duration-500 overflow-hidden">
        {/* Inner Circle Image Container */}
        <div className="relative w-full h-full rounded-full overflow-hidden group-hover:scale-105 transition-transform duration-500 bg-white flex items-center justify-center p-3.5">
          <div className="relative w-full h-full">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="140px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StepText({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="text-center shrink-0 group">
      <div className="inline-block px-8 py-2 border-2 border-dashed border-sky-400/60 rounded-full text-sky-800 text-xs font-bold tracking-[0.2em] mb-5 bg-white/85 uppercase group-hover:border-blue-500/80 group-hover:text-blue-700 transition-all duration-300 shadow-sm">
        {title}
      </div>
      <p className="text-sm text-slate-600 leading-relaxed max-w-60 mx-auto group-hover:text-slate-800 transition-colors">
        {desc}
      </p>
    </div>
  );
}