"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";

/**
 * Wraps a page section so off-screen CSS animations are paused and
 * off-screen layout/paint work is skipped via `content-visibility: auto`.
 */
export default function ViewportSection({
  children,
  className = "",
  minHeight = 720,
}: {
  children: ReactNode;
  className?: string;
  /** Approximate rendered height in px used by `contain-intrinsic-size` to prevent scroll jumping. */
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "180px 0px" });

  return (
    <div
      ref={ref}
      className={`viewport-section ${className}`.trim()}
      data-inview={inView ? "true" : "false"}
      style={{ containIntrinsicSize: `auto ${minHeight}px` }}
    >
      {children}
    </div>
  );
}
