"use client";

import React from "react";

export type PerkArtworkKey = "innovation" | "harmony" | "impact";
export type JobArtworkKey = "fullstack" | "design" | "cloud" | "marketing";

export function PerkCardArtwork({ kind, className }: { kind: PerkArtworkKey; className?: string }) {
    if (kind === "innovation") {
        // Frosted chart tile + circuit callout lines & rising bars
        return (
            <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
                {/* Soft circular backdrop */}
                <circle cx="164" cy="76" r="54" fill="rgba(59, 130, 246, 0.06)" />
                <circle cx="164" cy="76" r="36" stroke="rgba(59, 130, 246, 0.14)" strokeWidth="1.2" strokeDasharray="4 4" />
                {/* Callout connector lines */}
                <path d="M52 38 H108 L122 52" stroke="rgba(59, 130, 246, 0.24)" strokeWidth="1.2" />
                <circle cx="124" cy="54" r="3" fill="rgba(59, 130, 246, 0.35)" />
                <rect x="44" y="28" width="22" height="3.5" rx="1.75" fill="rgba(59, 130, 246, 0.22)" />
                <rect x="44" y="35" width="14" height="3" rx="1.5" fill="rgba(148, 163, 184, 0.28)" />
                {/* Floating frosted analytics tile */}
                <rect x="112" y="26" width="84" height="66" rx="14" fill="rgba(255, 255, 255, 0.72)" stroke="rgba(147, 197, 253, 0.45)" strokeWidth="1.2" />
                <rect x="128" y="60" width="10" height="20" rx="3.5" fill="rgba(96, 165, 250, 0.32)" />
                <rect x="145" y="46" width="10" height="34" rx="3.5" fill="rgba(59, 130, 246, 0.44)" />
                <rect x="162" y="52" width="10" height="28" rx="3.5" fill="rgba(129, 140, 248, 0.36)" />
                <rect x="179" y="38" width="10" height="42" rx="3.5" fill="rgba(37, 99, 235, 0.48)" />
                {/* Bottom subtle line */}
                <line x1="126" y1="84" x2="188" y2="84" stroke="rgba(148, 163, 184, 0.3)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        );
    }

    if (kind === "harmony") {
        // Minimal frosted clock dial + mini bar card (inspired by Smart Scheduling)
        return (
            <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
                {/* Soft clock circle */}
                <circle cx="164" cy="86" r="46" fill="rgba(14, 165, 233, 0.07)" stroke="rgba(56, 189, 248, 0.22)" strokeWidth="1.2" />
                <circle cx="164" cy="86" r="34" fill="rgba(255, 255, 255, 0.55)" />
                {/* Clock hands */}
                <path d="M164 66 V86 L178 94" stroke="rgba(14, 165, 233, 0.42)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="164" cy="86" r="3.2" fill="rgba(2, 132, 199, 0.5)" />
                {/* Floating schedule card */}
                <rect x="92" y="24" width="76" height="58" rx="14" fill="rgba(255, 255, 255, 0.78)" stroke="rgba(125, 211, 252, 0.45)" strokeWidth="1.2" />
                <rect x="108" y="48" width="10" height="20" rx="3" fill="rgba(56, 189, 248, 0.35)" />
                <rect x="125" y="38" width="10" height="30" rx="3" fill="rgba(14, 165, 233, 0.48)" />
                <rect x="142" y="43" width="10" height="25" rx="3" fill="rgba(99, 102, 241, 0.32)" />
                <line x1="104" y1="73" x2="156" y2="73" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        );
    }

    // impact: Route path + location pins + precision gear & bars (inspired by Control Systems)
    return (
        <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
            {/* Subtle route grid */}
            <path d="M40 116 L96 116 L128 84 L178 84 L198 58" stroke="rgba(99, 102, 241, 0.22)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M72 134 L120 86 L152 86" stroke="rgba(148, 163, 184, 0.22)" strokeWidth="1.2" strokeDasharray="4 4" />
            {/* Pin 1 */}
            <path d="M98 62 C98 54 110 54 110 62 C110 69 104 76 104 76 C104 76 98 69 98 62 Z" fill="rgba(99, 102, 241, 0.38)" />
            <circle cx="104" cy="62" r="2.6" fill="white" />
            {/* Pin 2 */}
            <path d="M168 30 C168 20 184 20 184 30 C184 39 176 48 176 48 C176 48 168 39 168 30 Z" fill="rgba(59, 130, 246, 0.5)" />
            <circle cx="176" cy="30" r="3.2" fill="white" />
            {/* Precision badge with bars */}
            <circle cx="168" cy="104" r="30" fill="rgba(255, 255, 255, 0.72)" stroke="rgba(165, 180, 252, 0.5)" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="168" cy="104" r="22" fill="rgba(99, 102, 241, 0.08)" />
            <rect x="157" y="102" width="5.5" height="12" rx="2" fill="rgba(99, 102, 241, 0.42)" />
            <rect x="165.5" y="95" width="5.5" height="19" rx="2" fill="rgba(59, 130, 246, 0.5)" />
            <rect x="174" y="99" width="5.5" height="15" rx="2" fill="rgba(14, 165, 233, 0.42)" />
        </svg>
    );
}

export function JobCardArtwork({ kind, className }: { kind: JobArtworkKey; className?: string }) {
    if (kind === "fullstack") {
        // Layered data/code frame + callout connectors & rising vertical bars (inspired by Data Management)
        return (
            <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
                {/* Callout lines on left of graphic */}
                <rect x="34" y="34" width="24" height="3.5" rx="1.75" fill="rgba(59, 130, 246, 0.3)" />
                <rect x="34" y="42" width="16" height="3" rx="1.5" fill="rgba(148, 163, 184, 0.35)" />
                <path d="M64 40 H126 L142 56" stroke="rgba(59, 130, 246, 0.28)" strokeWidth="1.2" />
                <circle cx="144" cy="58" r="3" fill="rgba(59, 130, 246, 0.42)" />

                <rect x="18" y="88" width="22" height="3.5" rx="1.75" fill="rgba(99, 102, 241, 0.28)" />
                <rect x="18" y="96" width="30" height="3" rx="1.5" fill="rgba(148, 163, 184, 0.32)" />
                <path d="M54 94 H116 L130 108" stroke="rgba(99, 102, 241, 0.24)" strokeWidth="1.2" />
                <circle cx="132" cy="110" r="3" fill="rgba(99, 102, 241, 0.38)" />

                {/* Frosted panel with rising bars */}
                <rect x="148" y="20" width="136" height="114" rx="20" fill="rgba(255, 255, 255, 0.62)" stroke="rgba(147, 197, 253, 0.45)" strokeWidth="1.2" />
                <rect x="168" y="76" width="14" height="44" rx="5" fill="rgba(147, 197, 253, 0.45)" />
                <rect x="192" y="54" width="14" height="66" rx="5" fill="rgba(96, 165, 250, 0.48)" />
                <rect x="216" y="66" width="14" height="54" rx="5" fill="rgba(129, 140, 248, 0.42)" />
                <rect x="240" y="38" width="14" height="82" rx="5" fill="rgba(59, 130, 246, 0.52)" />
            </svg>
        );
    }

    if (kind === "design") {
        // Frosted UI artboard + bezier curve handles & soft swatch frames
        return (
            <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
                {/* Artboard frame */}
                <rect x="134" y="18" width="146" height="112" rx="18" fill="rgba(255, 255, 255, 0.62)" stroke="rgba(196, 181, 253, 0.5)" strokeWidth="1.2" />
                {/* Subtle grid inside artboard */}
                <line x1="182" y1="18" x2="182" y2="130" stroke="rgba(139, 92, 246, 0.12)" strokeWidth="1" />
                <line x1="230" y1="18" x2="230" y2="130" stroke="rgba(139, 92, 246, 0.12)" strokeWidth="1" />
                <line x1="134" y1="74" x2="280" y2="74" stroke="rgba(139, 92, 246, 0.12)" strokeWidth="1" />
                {/* Flowing bezier curve */}
                <path d="M148 108 C176 38, 224 114, 266 44" stroke="rgba(124, 58, 237, 0.42)" strokeWidth="2.2" strokeLinecap="round" />
                {/* Tangent handles */}
                <line x1="176" y1="42" x2="224" y2="42" stroke="rgba(139, 92, 246, 0.28)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="148" cy="108" r="4" fill="white" stroke="rgba(124, 58, 237, 0.55)" strokeWidth="2" />
                <circle cx="206" cy="76" r="4.5" fill="rgba(139, 92, 246, 0.45)" />
                <circle cx="266" cy="44" r="4" fill="white" stroke="rgba(59, 130, 246, 0.55)" strokeWidth="2" />
                {/* Floating color chip card */}
                <rect x="74" y="44" width="76" height="46" rx="12" fill="rgba(255, 255, 255, 0.78)" stroke="rgba(196, 181, 253, 0.45)" strokeWidth="1.2" />
                <circle cx="94" cy="67" r="9" fill="rgba(139, 92, 246, 0.35)" />
                <circle cx="112" cy="67" r="9" fill="rgba(59, 130, 246, 0.35)" />
                <circle cx="130" cy="67" r="9" fill="rgba(56, 189, 248, 0.38)" />
            </svg>
        );
    }

    if (kind === "cloud") {
        // Stacked translucent database/cloud cylinders + pie badge (inspired by Warehouse Management)
        return (
            <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
                {/* Bottom cylinder */}
                <ellipse cx="206" cy="116" rx="64" ry="18" fill="rgba(56, 189, 248, 0.16)" stroke="rgba(14, 165, 233, 0.28)" strokeWidth="1.2" />
                <path d="M142 94 V116 C142 126 171 134 206 134 C241 134 270 126 270 116 V94" fill="rgba(14, 165, 233, 0.1)" stroke="rgba(14, 165, 233, 0.24)" strokeWidth="1.2" />
                {/* Middle cylinder */}
                <ellipse cx="206" cy="92" rx="64" ry="18" fill="rgba(186, 230, 253, 0.34)" stroke="rgba(56, 189, 248, 0.34)" strokeWidth="1.2" />
                <path d="M142 68 V92 C142 102 171 110 206 110 C241 110 270 102 270 92 V68" fill="rgba(59, 130, 246, 0.1)" stroke="rgba(56, 189, 248, 0.28)" strokeWidth="1.2" />
                {/* Top cylinder */}
                <ellipse cx="206" cy="66" rx="64" ry="18" fill="rgba(224, 242, 254, 0.65)" stroke="rgba(56, 189, 248, 0.42)" strokeWidth="1.2" />
                <path d="M142 44 V66 C142 76 171 84 206 84 C241 84 270 76 270 66 V44" fill="rgba(125, 211, 252, 0.16)" stroke="rgba(56, 189, 248, 0.32)" strokeWidth="1.2" />
                <ellipse cx="206" cy="44" rx="64" ry="18" fill="rgba(255, 255, 255, 0.72)" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1.2" />
                {/* Floating pie / uptime badge */}
                <circle cx="264" cy="40" r="24" fill="rgba(255, 255, 255, 0.84)" stroke="rgba(56, 189, 248, 0.42)" strokeWidth="1.3" />
                <path d="M264 40 L264 20 A20 20 0 0 1 282 48 Z" fill="rgba(14, 165, 233, 0.38)" />
                {/* Left connector dots */}
                <path d="M72 68 H128" stroke="rgba(56, 189, 248, 0.32)" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="72" cy="68" r="3.5" fill="rgba(14, 165, 233, 0.42)" />
            </svg>
        );
    }

    // marketing: Route path + location pins + gear metrics badge (inspired by Control Systems)
    return (
        <svg viewBox="0 0 320 150" fill="none" className={className} aria-hidden="true">
            {/* Soft route pathways */}
            <path d="M52 124 L118 124 L162 80 L236 80 L272 44" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M84 140 L146 78 L194 78" stroke="rgba(148, 163, 184, 0.24)" strokeWidth="1.3" strokeDasharray="4 4" />
            {/* Pin left */}
            <path d="M126 70 C126 61 140 61 140 70 C140 78 133 86 133 86 C133 86 126 78 126 70 Z" fill="rgba(99, 102, 241, 0.4)" />
            <circle cx="133" cy="70" r="2.8" fill="white" />
            {/* Pin top right */}
            <path d="M226 30 C226 19 244 19 244 30 C244 40 235 50 235 50 C235 50 226 40 226 30 Z" fill="rgba(59, 130, 246, 0.52)" />
            <circle cx="235" cy="30" r="3.4" fill="white" />
            {/* Precision analytics badge */}
            <circle cx="250" cy="102" r="32" fill="rgba(255, 255, 255, 0.78)" stroke="rgba(165, 180, 252, 0.52)" strokeWidth="1.6" strokeDasharray="7 4" />
            <circle cx="250" cy="102" r="23" fill="rgba(99, 102, 241, 0.08)" />
            <rect x="238" y="101" width="6" height="13" rx="2" fill="rgba(99, 102, 241, 0.42)" />
            <rect x="247" y="92" width="6" height="22" rx="2" fill="rgba(59, 130, 246, 0.5)" />
            <rect x="256" y="97" width="6" height="17" rx="2" fill="rgba(14, 165, 233, 0.44)" />
        </svg>
    );
}
