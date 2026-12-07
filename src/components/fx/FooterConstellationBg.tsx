"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  glow: boolean;
};

/**
 * Smooth, automatically moving constellation / geometric plexus background
 * for the footer. Pauses automatically when off-screen or tab is hidden.
 */
export default function FooterConstellationBg({
  reduced = false,
}: {
  reduced?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let inView = false;
    let lastFrame = 0;
    let tick = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };

    const seed = () => {
      const isSmall = w < 640;
      const count = isSmall
        ? Math.min(30, Math.max(18, Math.floor((w * h) / 18000)))
        : Math.min(68, Math.max(44, Math.floor((w * h) / 15000)));

      particles = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.35 + Math.random() * 0.45;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
          glow: i % 2 === 0,
        };
      });
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(false);
    };

    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);

      if (step) {
        tick += 0.025;
        for (const p of particles) {
          p.x += p.vx + Math.sin(tick + p.phase) * 0.12;
          p.y += p.vy + Math.cos(tick + p.phase) * 0.12;
          if (p.x < -16) p.x = w + 16;
          else if (p.x > w + 16) p.x = -16;
          if (p.y < -16) p.y = h + 16;
          else if (p.y > h + 16) p.y = -16;
        }
      }

      const maxDist = w < 640 ? 135 : 190;
      const maxDistSq = maxDist * maxDist;
      const triDistSq = (maxDist * 0.72) * (maxDist * 0.72);

      // Connecting constellation lines + subtle geometric facet triangles
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const neighbors: Particle[] = [];

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxDistSq) {
            const ratio = 1 - Math.sqrt(d2) / maxDist;
            const alpha = ratio * 0.36;
            ctx.strokeStyle = `rgba(196, 224, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (d2 < triDistSq && neighbors.length < 3) {
              neighbors.push(b);
            }
          }
        }

        // Soft geometric triangle tint for depth
        if (neighbors.length >= 2) {
          const b = neighbors[0];
          const c = neighbors[1];
          const bdx = b.x - c.x;
          const bdy = b.y - c.y;
          if (bdx * bdx + bdy * bdy < triDistSq) {
            ctx.fillStyle = "rgba(56, 189, 248, 0.032)";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineTo(c.x, c.y);
            ctx.closePath();
            ctx.fill();
          }
        }

        // Interactive cursor links on desktop hover
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          const cursorMax = 175;
          if (d2 < cursorMax * cursorMax) {
            const alpha = (1 - Math.sqrt(d2) / cursorMax) * 0.45;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Luminous pulsing constellation nodes
      for (const p of particles) {
        const pulse = 0.72 + 0.28 * Math.sin(tick * 1.6 + p.phase);

        if (p.glow) {
          const haloR = p.r * 5.2;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
          g.addColorStop(0, `rgba(224, 242, 254, ${(0.52 * pulse).toFixed(3)})`);
          g.addColorStop(0.45, `rgba(125, 211, 252, ${(0.18 * pulse).toFixed(3)})`);
          g.addColorStop(1, "rgba(125, 211, 252, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = p.glow
          ? `rgba(240, 249, 255, ${(0.92 * pulse).toFixed(3)})`
          : `rgba(203, 224, 255, ${(0.65 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!inView || document.hidden || reduced) {
        rafId = 0;
        return;
      }
      if (now - lastFrame >= 20) {
        lastFrame = now;
        draw(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!rafId && inView && !document.hidden && !reduced) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !inView) return;
      const rect = wrap.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= w && pointer.y >= 0 && pointer.y <= h;
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
        else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(wrap);

    resize();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ro.disconnect();
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 3,
        pointerEvents: "none",
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
