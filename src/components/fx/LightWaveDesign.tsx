"use client";

import { useId } from "react";

type Props = {
  variant?: "a" | "b";
  className?: string;
};

/**
 * Clean white architectural wave backdrop matching the subtle ice-blue
 * and pale-lavender layered curves, hairline arcs, and micro-dot grid.
 */
export default function LightWaveDesign({ variant = "a", className = "" }: Props) {
  const uid = useId().replace(/:/g, "");
  const skyGradId = `lightWaveSky-${uid}`;
  const lavGradId = `lightWaveLav-${uid}`;
  const baseGradId = `lightWaveBase-${uid}`;
  const flipped = variant === "b";

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Clean white-to-ice-white wash */}
      <div
        className="absolute inset-0"
        style={{
          background: flipped
            ? "radial-gradient(ellipse 68% 52% at 18% 12%, rgba(224, 242, 254, 0.55), transparent 65%), radial-gradient(ellipse 58% 48% at 86% 85%, rgba(224, 231, 255, 0.48), transparent 65%), linear-gradient(180deg, #ffffff 0%, #f8fbff 55%, #ffffff 100%)"
            : "radial-gradient(ellipse 68% 52% at 84% 12%, rgba(224, 242, 254, 0.55), transparent 65%), radial-gradient(ellipse 58% 48% at 14% 86%, rgba(224, 231, 255, 0.48), transparent 65%), linear-gradient(180deg, #ffffff 0%, #f7faff 52%, #ffffff 100%)",
        }}
      />

      {/* Micro-dot texture */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(56, 189, 248, 0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 84% 72% at 50% 50%, #000 18%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 72% at 50% 50%, #000 18%, transparent 82%)",
        }}
      />

      {/* Layered soft sky-blue & pale-periwinkle sweeping waves + crisp arc */}
      <svg
        className={`absolute inset-0 h-full w-full ${flipped ? "-scale-x-100" : ""}`}
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eff8ff" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#eef2ff" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={skyGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id={lavGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c7d2fe" stopOpacity="0.44" />
            <stop offset="55%" stopColor="#ddd6fe" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Soft ice-blue upper wash wave */}
        <path
          d="M0 320 C 340 245, 720 275, 1120 355 C 1260 383, 1365 395, 1440 392 L1440 760 L0 760 Z"
          fill={`url(#${baseGradId})`}
        />

        {/* Translucent sky-blue middle wave */}
        <path
          d="M0 405 C 310 340, 680 395, 1060 475 C 1220 508, 1350 515, 1440 500 L1440 760 L0 760 Z"
          fill={`url(#${skyGradId})`}
        />

        {/* Translucent periwinkle-lavender lower wave */}
        <path
          d="M0 545 C 380 485, 790 525, 1160 578 C 1285 595, 1375 598, 1440 592 L1440 760 L0 760 Z"
          fill={`url(#${lavGradId})`}
        />

        {/* Subtle lower hairline arc */}
        <path
          d="M-40 665 C 360 620, 860 625, 1480 685"
          fill="none"
          stroke="rgba(129, 140, 248, 0.24)"
          strokeWidth="1.15"
        />

        {/* Subtle minimalist accent dot */}
        <circle cx="1180" cy="110" r="3" fill="rgba(56, 189, 248, 0.35)" />
        <circle cx="1180" cy="110" r="8" fill="none" stroke="rgba(125, 211, 252, 0.32)" strokeWidth="1" />
      </svg>
    </div>
  );
}
