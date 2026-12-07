"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

interface ProductHeroProps {
    title: string;
    subtitle: string;
    overview: string;
    image: string;
    imageAlt: string;
    heroVisual?: React.ReactNode;
    highlights?: string[];
}

export default function ProductHero({
    title,
    subtitle,
    overview,
    image,
    imageAlt,
    heroVisual,
    highlights = [],
}: ProductHeroProps) {
    const words = title.split(" ");
    const lastWord = words.length > 1 ? words.pop() : "";
    const leadWords = words.join(" ");
    return (
        <section className="relative overflow-hidden bg-transparent pt-[5.5rem] pb-14 sm:pt-[6.5rem] sm:pb-16 lg:pt-[clamp(7rem,9vw,8.5rem)] lg:pb-[4.5rem]">
            <style jsx>{`
                @keyframes productHeroOrbDrift {
                    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                    50% { transform: translate3d(16px, -12px, 0) scale(1.04); }
                }
                @keyframes productHeroOrbDriftAlt {
                    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                    50% { transform: translate3d(-14px, 12px, 0) scale(1.05); }
                }
                @keyframes productHeroLightFlow {
                    0%, 100% { opacity: 0.35; transform: translateX(-8%); }
                    50% { opacity: 0.6; transform: translateX(8%); }
                }
                @keyframes productHeroParticleDriftOne {
                    0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.95; transform: translate3d(14px, -17px, 0); }
                }
                @keyframes productHeroParticleDriftTwo {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-12px, 14px, 0); }
                }
                @keyframes productHeroParticleDriftThree {
                    0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.95; transform: translate3d(-13px, -10px, 0); }
                }
                @keyframes productHeroParticleDriftFour {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(10px, 12px, 0); }
                }
                @keyframes productHeroParticleDriftFive {
                    0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.95; transform: translate3d(5px, -18px, 0); }
                }
                @keyframes productHeroParticleDriftSix {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-15px, 3px, 0); }
                }
                @keyframes productHeroParticleDriftSeven {
                    0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.95; transform: translate3d(9px, 16px, 0); }
                }
                @keyframes productHeroParticleDriftEight {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-6px, -15px, 0); }
                }
                .product-hero-orb-primary { animation: productHeroOrbDrift 14s ease-in-out infinite; }
                .product-hero-orb-secondary { animation: productHeroOrbDriftAlt 12s ease-in-out infinite; }
                .product-hero-light { animation: productHeroLightFlow 15s ease-in-out infinite; }
                .product-hero-particle-one { animation: productHeroParticleDriftOne 11s ease-in-out infinite; }
                .product-hero-particle-two { animation: productHeroParticleDriftTwo 13s ease-in-out infinite 1s; }
                .product-hero-particle-three { animation: productHeroParticleDriftThree 15s ease-in-out infinite 2s; }
                .product-hero-particle-four { animation: productHeroParticleDriftFour 17s ease-in-out infinite 0.5s; }
                .product-hero-particle-five { animation: productHeroParticleDriftFive 12s ease-in-out infinite 1.5s; }
                .product-hero-particle-six { animation: productHeroParticleDriftSix 14s ease-in-out infinite 2.5s; }
                .product-hero-particle-seven { animation: productHeroParticleDriftSeven 16s ease-in-out infinite 0.75s; }
                .product-hero-particle-eight { animation: productHeroParticleDriftEight 18s ease-in-out infinite 1.75s; }
                @media (prefers-reduced-motion: reduce) {
                    .product-hero-orb-primary,
                    .product-hero-orb-secondary,
                    .product-hero-light,
                    .product-hero-particle-one,
                    .product-hero-particle-two,
                    .product-hero-particle-three,
                    .product-hero-particle-four,
                    .product-hero-particle-five,
                    .product-hero-particle-six,
                    .product-hero-particle-seven,
                    .product-hero-particle-eight {
                        animation: none !important;
                    }
                }
            `}</style>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <div className="product-hero-orb-primary absolute -left-24 -top-32 h-72 w-72 rounded-full bg-gradient-to-br from-sky-300/25 via-cyan-200/15 to-transparent blur-3xl" />
                <div className="product-hero-orb-secondary absolute -bottom-40 right-[12%] h-80 w-80 rounded-full bg-gradient-to-br from-blue-300/20 via-sky-200/15 to-transparent blur-3xl" />
                <div className="product-hero-light absolute -inset-y-1/3 left-[30%] w-[35%] rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-2xl" />
                <span className="product-hero-particle-one absolute left-[10%] top-[18%] h-1.5 w-1.5 rounded-full bg-sky-400/85 shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
                <span className="product-hero-particle-two absolute left-[32%] top-[72%] h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                <span className="product-hero-particle-three absolute right-[14%] top-[24%] h-1.5 w-1.5 rounded-full bg-blue-400/85 shadow-[0_0_14px_rgba(96,165,250,0.75)]" />
                <span className="product-hero-particle-four absolute right-[34%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-sky-300/85 shadow-[0_0_13px_rgba(125,211,252,0.75)]" />
                <span className="product-hero-particle-five absolute left-[56%] top-[20%] h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                <span className="product-hero-particle-six absolute right-[48%] top-[52%] h-1 w-1 rounded-full bg-sky-400/85 shadow-[0_0_12px_rgba(56,189,248,0.75)]" />
                <span className="product-hero-particle-seven absolute left-[76%] bottom-[20%] h-1.5 w-1.5 rounded-full bg-blue-400/85 shadow-[0_0_14px_rgba(96,165,250,0.75)]" />
                <span className="product-hero-particle-eight absolute right-[7%] top-[70%] h-1 w-1 rounded-full bg-cyan-300/85 shadow-[0_0_12px_rgba(103,232,249,0.75)]" />
            </div>
            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10 min-[1200px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                    <div className="min-w-0">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="text-center lg:text-left"
                        >
                            <h1 className="text-[clamp(1.75rem,6.8vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#101F36] sm:text-[clamp(2rem,2.9vw,2.6rem)]">
                                {leadWords}{" "}
                                {lastWord && (
                                    <span className="bg-gradient-to-r from-[#438CF0] via-[#376FE0] to-[#635BD8] bg-clip-text text-transparent">
                                        {lastWord}
                                    </span>
                                )}
                            </h1>

                            <p className="mt-3 mx-auto max-w-xl text-sm font-medium leading-relaxed text-[#657185] sm:text-base lg:mx-0">
                                {subtitle}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#10264A]">
                                    <Sparkles size={12} className="text-blue-600" />
                                    Product Spotlight
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                                    <ShieldCheck size={12} />
                                    ISO-Certified
                                </span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
                            className="mt-4 border-t border-blue-200/80 pt-4 text-center lg:text-left"
                        >
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
                                Overview
                            </p>
                            <p className="mx-auto mt-1.5 max-w-[32rem] text-[13px] font-medium leading-[1.6] text-slate-700 sm:text-sm lg:mx-0">
                                {overview}
                            </p>

                            {highlights.length > 0 && (
                                <ul className="mx-auto mt-3 grid max-w-[34rem] grid-cols-2 gap-x-4 gap-y-2 text-left lg:mx-0">
                                    {highlights.slice(0, 4).map((highlight) => (
                                        <li key={highlight} className="flex items-start gap-1.5">
                                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                                            <span className="text-xs font-semibold leading-snug text-[#183153] sm:text-[13px]">
                                                {highlight}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                            className="mt-5"
                        >
                            <div className="flex flex-col items-center justify-center gap-3 min-[481px]:flex-row min-[481px]:flex-wrap lg:justify-start">
                                <Link
                                    href="/contact"
                                    className="group inline-flex min-h-12 w-full max-w-[15rem] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#438DF1] to-[#3777E8] px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-cyan-600 min-[481px]:w-auto"
                                >
                                    Request a Quote
                                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                </Link>
                                <Link
                                    href="#product-features"
                                    className="inline-flex min-h-12 w-full max-w-[15rem] items-center justify-center gap-2 rounded-full border border-[#6B9EE8] bg-white/75 px-6 py-3 text-sm font-bold text-[#172A46] transition-colors hover:bg-white min-[481px]:w-auto"
                                >
                                    Explore Features
                                    <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
                        className="relative min-w-0"
                    >
                        {heroVisual ?? (
                            <div className="relative aspect-[75/32] overflow-hidden rounded-3xl border border-white/80 bg-[#D9ECFF] shadow-[0_18px_42px_rgba(37,99,235,0.12)]">
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    fill
                                    priority
                                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 46vw, 44vw"
                                    className="object-cover object-center"
                                />
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
