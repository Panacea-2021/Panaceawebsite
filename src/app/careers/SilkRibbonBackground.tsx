"use client";

import React, { useEffect, useRef } from "react";

interface RibbonConfig {
    baseY: number;
    slopeY: number;
    strands: number;
    spread: number;
    amp: number;
    freq: number;
    speed: number;
    phase: number;
    twist: number;
    colorA: [number, number, number];
    colorB: [number, number, number];
    alpha: number;
}

interface Particle {
    x: number;
    y: number;
    r: number;
    vx: number;
    vy: number;
    alpha: number;
    hue: "blue" | "purple" | "cyan";
}

const RIBBONS: RibbonConfig[] = [
    // Primary sweeping icy-blue & pearl silk ribbon
    {
        baseY: 0.72,
        slopeY: -0.56,
        strands: 44,
        spread: 225,
        amp: 64,
        freq: 0.0021,
        speed: 0.00044,
        phase: 0.4,
        twist: 1.5,
        colorA: [96, 165, 250],
        colorB: [236, 246, 255],
        alpha: 0.22,
    },
    // Secondary soft lavender-periwinkle veil
    {
        baseY: 0.32,
        slopeY: 0.24,
        strands: 36,
        spread: 185,
        amp: 50,
        freq: 0.0018,
        speed: 0.00036,
        phase: 2.2,
        twist: 1.25,
        colorA: [139, 92, 246],
        colorB: [241, 245, 255],
        alpha: 0.15,
    },
    // Delicate luminous cyan-pearl silk crest
    {
        baseY: 0.86,
        slopeY: -0.3,
        strands: 32,
        spread: 150,
        amp: 44,
        freq: 0.0024,
        speed: 0.00052,
        phase: 4.1,
        twist: 1.75,
        colorA: [56, 189, 248],
        colorB: [255, 255, 255],
        alpha: 0.19,
    },
];

export default function SilkRibbonBackground({
    transparent = false,
    hideParticleInCenterGap = false,
}: {
    transparent?: boolean;
    hideParticleInCenterGap?: boolean;
}) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const glowRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 0;
        let height = 0;
        let rafId = 0;
        let startTime = performance.now();
        let particles: Particle[] = [];

        const initParticles = (w: number, h: number) => {
            const count = Math.min(26, Math.max(14, Math.floor(w / 70)));
            const hues: Array<"blue" | "purple" | "cyan"> = ["blue", "purple", "cyan"];
            particles = Array.from({ length: count }, (_, idx) => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 1.4 + Math.random() * 2.1,
                vx: (Math.random() - 0.5) * 0.18,
                vy: -0.08 - Math.random() * 0.16,
                alpha: 0.18 + Math.random() * 0.25,
                hue: hues[idx % hues.length],
            }));
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initParticles(width, height);
        };

        resize();
        window.addEventListener("resize", resize);

        // Smooth cursor-responsive ambient glow (lightweight rAF lerp)
        let targetX = width * 0.5;
        let targetY = height * 0.35;
        let currentX = targetX;
        let currentY = targetY;

        const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            targetX = e.clientX;
            targetY = e.clientY;
        };

        if (!prefersReduced) {
            window.addEventListener("pointermove", onPointerMove, { passive: true });
        }

        const drawRibbon = (ribbon: RibbonConfig, elapsed: number) => {
            const t = elapsed * ribbon.speed + ribbon.phase;
            const steps = Math.max(44, Math.floor(width / 28));
            const stepX = (width + 160) / steps;

            const midGradient = ctx.createLinearGradient(0, 0, width, height);
            midGradient.addColorStop(
                0,
                `rgba(${ribbon.colorA[0]}, ${ribbon.colorA[1]}, ${ribbon.colorA[2]}, 0.03)`
            );
            midGradient.addColorStop(
                0.5,
                `rgba(${ribbon.colorB[0]}, ${ribbon.colorB[1]}, ${ribbon.colorB[2]}, 0.14)`
            );
            midGradient.addColorStop(
                1,
                `rgba(${ribbon.colorA[0]}, ${ribbon.colorA[1]}, ${ribbon.colorA[2]}, 0.06)`
            );

            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            for (let s = 0; s < ribbon.strands; s++) {
                const u = s / (ribbon.strands - 1);
                const centered = u - 0.5;
                const edgeFade = Math.sin(u * Math.PI);
                const sheen = Math.pow(edgeFade, 0.78);

                const r = Math.round(
                    ribbon.colorA[0] + (ribbon.colorB[0] - ribbon.colorA[0]) * sheen
                );
                const g = Math.round(
                    ribbon.colorA[1] + (ribbon.colorB[1] - ribbon.colorA[1]) * sheen
                );
                const b = Math.round(
                    ribbon.colorA[2] + (ribbon.colorB[2] - ribbon.colorA[2]) * sheen
                );

                const striation = 0.64 + 0.36 * Math.sin(s * 1.42 + t * 1.15);
                const opacity = ribbon.alpha * (0.26 + 0.74 * edgeFade) * striation;

                ctx.beginPath();
                for (let i = 0; i <= steps; i++) {
                    const x = -80 + i * stepX;
                    const progress = x / Math.max(width, 1);

                    const primaryWave =
                        Math.sin(x * ribbon.freq + t + centered * ribbon.twist) *
                        ribbon.amp;
                    const secondaryWave =
                        Math.cos(x * ribbon.freq * 0.62 - t * 0.8 + centered * 2.1) *
                        (ribbon.amp * 0.45);

                    const localSpread =
                        ribbon.spread *
                        (0.46 + 0.54 * Math.sin(progress * Math.PI * 1.35 + t * 0.68));

                    const y =
                        height * (ribbon.baseY + ribbon.slopeY * progress) +
                        primaryWave +
                        secondaryWave +
                        centered * localSpread;

                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }

                ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`;
                ctx.lineWidth = 1.1 + edgeFade * 0.7;
                ctx.stroke();
            }

            ctx.beginPath();
            for (let i = 0; i <= steps; i++) {
                const x = -80 + i * stepX;
                const progress = x / Math.max(width, 1);
                const y =
                    height * (ribbon.baseY + ribbon.slopeY * progress) +
                    Math.sin(x * ribbon.freq + t) * ribbon.amp +
                    Math.cos(x * ribbon.freq * 0.62 - t * 0.8) * (ribbon.amp * 0.45);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = midGradient;
            ctx.lineWidth = ribbon.spread * 0.4;
            ctx.stroke();
        };

        const drawParticles = () => {
            for (const p of particles) {
                if (!prefersReduced) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.y < -10) {
                        p.y = height + 10;
                        p.x = Math.random() * width;
                    }
                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;
                }

                // Keep the Portfolio hero's middle gutter clear while other particles continue animating.
                if (
                    hideParticleInCenterGap &&
                    p.x >= width * 0.53 &&
                    p.x <= width * 0.57 &&
                    p.y >= height * 0.4 &&
                    p.y <= height * 0.48
                ) {
                    continue;
                }

                const fill =
                    p.hue === "purple"
                        ? `rgba(124, 58, 237, ${p.alpha})`
                        : p.hue === "cyan"
                        ? `rgba(14, 165, 233, ${p.alpha})`
                        : `rgba(59, 130, 246, ${p.alpha})`;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = fill;
                ctx.fill();
            }
        };

        const render = (now: number) => {
            const elapsed = prefersReduced ? 4000 : now - startTime;

            if (transparent) {
                ctx.clearRect(0, 0, width, height);
            } else {
                // Soft icy-blue, pearl-white, and pale-lavender atmospheric gradient
                const bgGrad = ctx.createLinearGradient(0, 0, width, height);
                bgGrad.addColorStop(0, "#dfeeff");
                bgGrad.addColorStop(0.36, "#eef6ff");
                bgGrad.addColorStop(0.7, "#eef1ff");
                bgGrad.addColorStop(1, "#e1f0fc");
                ctx.fillStyle = bgGrad;
                ctx.fillRect(0, 0, width, height);

                // Soft luminous ambient washes
                const glowA = ctx.createRadialGradient(
                    width * 0.82,
                    height * 0.22,
                    20,
                    width * 0.82,
                    height * 0.22,
                    Math.max(width, height) * 0.56
                );
                glowA.addColorStop(0, "rgba(139, 92, 246, 0.16)");
                glowA.addColorStop(0.5, "rgba(96, 165, 250, 0.10)");
                glowA.addColorStop(1, "rgba(255, 255, 255, 0)");
                ctx.fillStyle = glowA;
                ctx.fillRect(0, 0, width, height);

                const glowB = ctx.createRadialGradient(
                    width * 0.16,
                    height * 0.78,
                    20,
                    width * 0.16,
                    height * 0.78,
                    Math.max(width, height) * 0.52
                );
                glowB.addColorStop(0, "rgba(255, 255, 255, 0.65)");
                glowB.addColorStop(0.55, "rgba(186, 230, 253, 0.20)");
                glowB.addColorStop(1, "rgba(255, 255, 255, 0)");
                ctx.fillStyle = glowB;
                ctx.fillRect(0, 0, width, height);
            }

            for (const ribbon of RIBBONS) {
                drawRibbon(ribbon, elapsed);
            }

            drawParticles();

            // Lerp cursor-responsive glow overlay
            if (glowRef.current && !prefersReduced) {
                currentX += (targetX - currentX) * 0.08;
                currentY += (targetY - currentY) * 0.08;
                glowRef.current.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
            }

            if (!prefersReduced) {
                rafId = window.requestAnimationFrame(render);
            }
        };

        const handleVisibility = () => {
            if (document.hidden) {
                window.cancelAnimationFrame(rafId);
            } else if (!prefersReduced) {
                startTime = performance.now();
                rafId = window.requestAnimationFrame(render);
            }
        };

        document.addEventListener("visibilitychange", handleVisibility);
        rafId = window.requestAnimationFrame(render);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("visibilitychange", handleVisibility);
        };
    }, [transparent, hideParticleInCenterGap]);

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        >
            <canvas ref={canvasRef} className="block w-full h-full" />

            {/* Fine subtle architectural grid overlay */}
            <div
                className="absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(59, 130, 246, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.06) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 25%, #000 15%, transparent 100%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 25%, #000 15%, transparent 100%)",
                }}
            />

            {/* Soft blurred blue & purple ambient orbs */}
            <div
                className="absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full blur-[95px] opacity-50"
                style={{
                    background:
                        "radial-gradient(circle, rgba(56, 189, 248, 0.34), rgba(59, 130, 246, 0.12) 55%, transparent 75%)",
                }}
            />
            <div
                className="absolute top-[20%] -right-28 w-[480px] h-[480px] rounded-full blur-[100px] opacity-45"
                style={{
                    background:
                        "radial-gradient(circle, rgba(139, 92, 246, 0.28), rgba(99, 102, 241, 0.1) 55%, transparent 75%)",
                }}
            />

            {/* Subtle cursor-responsive ambient light */}
            <div
                ref={glowRef}
                className="hidden md:block absolute top-0 left-0 w-[560px] h-[560px] rounded-full will-change-transform opacity-60"
                style={{
                    background:
                        "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(56, 189, 248, 0.08) 38%, transparent 70%)",
                }}
            />
        </div>
    );
}
