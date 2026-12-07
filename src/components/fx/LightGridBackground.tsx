"use client";

import React from "react";

/**
 * Clean white editorial background with subtle architectural square grid,
 * soft sky-blue top-left radial glow, and warm cream whisper accent
 * matching the reference aesthetic.
 */
export default function LightGridBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white"
    >
      {/* Top-left soft sky-blue radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 46% 52% at 6% 4%, rgba(147, 197, 253, 0.36) 0%, rgba(191, 219, 254, 0.16) 44%, transparent 74%)",
            "radial-gradient(ellipse 36% 40% at 94% 6%, rgba(219, 234, 254, 0.22) 0%, transparent 70%)",
            "radial-gradient(ellipse 40% 34% at 50% 60%, rgba(254, 240, 215, 0.42) 0%, rgba(253, 230, 196, 0.14) 55%, transparent 80%)",
          ].join(", "),
        }}
      />

      {/* Subtle architectural square grid fading smoothly toward edges and bottom */}
      <div
        className="absolute inset-x-0 top-0 h-[82vh]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 28%, #000 35%, rgba(0,0,0,0.45) 70%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 28%, #000 35%, rgba(0,0,0,0.45) 70%, transparent 100%)",
        }}
      />

      {/* Crisp bottom fade into pure white */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)",
        }}
      />
    </div>
  );
}
