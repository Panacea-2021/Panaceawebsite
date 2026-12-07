"use client";

import React, { useRef, useState } from "react";

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    maxTilt?: number;
}

export default function TiltCard({
    children,
    className = "",
    maxTilt = 7,
}: TiltCardProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [transform, setTransform] = useState(
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)"
    );
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "touch") return;
        const el = ref.current;
        if (!el) return;
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        const rotateY = (px - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - py) * (maxTilt * 2);

        setTransform(
            `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -8px, 0)`
        );
        setSpotlight({ x: px * 100, y: py * 100, active: true });
    };

    const handlePointerLeave = () => {
        setTransform(
            "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)"
        );
        setSpotlight((prev) => ({ ...prev, active: false }));
    };

    return (
        <div
            ref={ref}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className={className}
            style={{
                transform,
                transition: spotlight.active
                    ? "transform 0.14s ease-out, box-shadow 0.35s ease, border-color 0.35s ease"
                    : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
                transformStyle: "preserve-3d",
            }}
        >
            {/* Dynamic cursor-tracked specular glass highlight */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-[1]"
                style={{
                    opacity: spotlight.active ? 1 : 0,
                    background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 255, 255, 0.45), rgba(99, 102, 241, 0.08) 45%, transparent 72%)`,
                }}
            />
            {children}
        </div>
    );
}
