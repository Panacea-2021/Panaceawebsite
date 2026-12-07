"use client";

import React from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { ContentSection } from "@/data/companyContent";

const palettes = [
    { circle: "bg-blue-200", wave: "#C9DEFE", accent: "#2563EB" },
    { circle: "bg-cyan-200", wave: "#B7EEF4", accent: "#0891B2" },
    { circle: "bg-violet-200", wave: "#D9CEFA", accent: "#7C3AED" },
    { circle: "bg-amber-200", wave: "#FFE39B", accent: "#D97706" },
    { circle: "bg-emerald-100", wave: "#D1FAE5", accent: "#059669" },
    { circle: "bg-rose-100", wave: "#FFE4E6", accent: "#E11D48" },
    { circle: "bg-indigo-100", wave: "#E0E7FF", accent: "#4F46E5" },
    { circle: "bg-teal-100", wave: "#CCFBF1", accent: "#0D9488" },
];

const fallbackEmojis = ["🍽️", "🌐", "☁️", "⚡", "📅", "🔍", "🏷️", "💳", "📱", "⚙️", "⭐", "🔔"];

function featureEmoji(title: string, index: number) {
    const text = title.toLowerCase();

    if (text.includes("sign") || text.includes("login") || text.includes("onboard")) return "🔐";
    if (text.includes("search") || text.includes("filter") || text.includes("discover")) return "🔍";
    if (text.includes("menu") || text.includes("listing") || text.includes("catalog")) return "📋";
    if (text.includes("cart") || text.includes("checkout") || text.includes("order")) return "🛒";
    if (text.includes("payment") || text.includes("billing") || text.includes("commission") || text.includes("payout")) return "💳";
    if (text.includes("track") || text.includes("route") || text.includes("live")) return "📍";
    if (text.includes("rating") || text.includes("review") || text.includes("feedback")) return "⭐";
    if (text.includes("notification") || text.includes("offer") || text.includes("push")) return "🔔";
    if (text.includes("admin") || text.includes("panel") || text.includes("dashboard") || text.includes("manage")) return "⚙️";
    if (text.includes("ai") || text.includes("rag") || text.includes("assistant") || text.includes("automation") || text.includes("predict")) return "✨";
    if (text.includes("analytics") || text.includes("report") || text.includes("insight")) return "📊";
    if (text.includes("booking") || text.includes("schedule") || text.includes("appointment") || text.includes("calendar")) return "📅";
    if (text.includes("security") || text.includes("secure") || text.includes("compliance")) return "🛡️";
    if (text.includes("delivery") || text.includes("fleet") || text.includes("logistics")) return "🚚";
    if (text.includes("school") || text.includes("learning") || text.includes("course")) return "🎓";
    if (text.includes("health") || text.includes("patient") || text.includes("clinic") || text.includes("telemedicine")) return "❤️";
    if (text.includes("social") || text.includes("community") || text.includes("messaging") || text.includes("chat")) return "💬";

    return fallbackEmojis[index % fallbackEmojis.length];
}

export default function ProductFeatures({ section }: { section: ContentSection }) {
    const shouldReduceMotion = useReducedMotion() ?? false;

    if (!section.features || section.features.length === 0) return null;

    const sectionTitle = typeof section.title === "string" ? section.title : "Product Features";
    const titleWords = sectionTitle.trim().split(/\s+/).filter(Boolean);
    const titleLast = titleWords.length > 1 ? titleWords.pop() : "";
    const titleLead = titleWords.join(" ");

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
        visible: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: shouldReduceMotion
                ? { duration: 0 }
                : { delay: (index % 4) * 0.08, duration: 0.4, ease: "easeOut" },
        }),
    };

    return (
        <section className="relative overflow-hidden bg-transparent py-20 px-6">
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.45]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                    maskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black 55%, transparent 100%)",
                }}
            />
            <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-10 text-center md:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-black tracking-tight text-[#0B1536] md:text-5xl"
                    >
                        {titleLead} {titleLast && <span className="text-blue-600">{titleLast}</span>}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto mt-4 max-w-3xl text-base font-medium text-slate-500 md:text-lg"
                    >
                        {section.description}
                    </motion.p>
                </div>

                <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {section.features.map((feature, index) => {
                        const palette = palettes[index % palettes.length];

                        return (
                            <motion.article
                                key={`${feature.title}-${index}`}
                                custom={index}
                                variants={itemVariants}
                                initial={shouldReduceMotion ? "visible" : "hidden"}
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.15 }}
                                whileHover={shouldReduceMotion ? undefined : {
                                    y: -5,
                                    boxShadow: "0 26px 75px rgba(37,99,235,0.14)",
                                    transition: { duration: 0.25, ease: "easeOut" },
                                }}
                                className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[2rem] border border-blue-100/80 bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.06)] motion-safe:transition-colors motion-safe:duration-300 hover:border-blue-200"
                            >
                                <motion.svg
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 w-full"
                                    viewBox="0 0 400 80"
                                    preserveAspectRatio="none"
                                    whileInView={shouldReduceMotion ? undefined : { y: [0, -2, 0] }}
                                    viewport={{ amount: 0.2 }}
                                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: (index % 4) * 0.08 }}
                                >
                                    <path
                                        d="M0 54 C70 80 125 15 205 42 C282 69 322 18 400 50 L400 80 L0 80 Z"
                                        fill={palette.wave}
                                        fillOpacity="0.9"
                                    />
                                    <path
                                        d="M0 54 C70 80 125 15 205 42 C282 69 322 18 400 50"
                                        fill="none"
                                        stroke={palette.accent}
                                        strokeOpacity="0.38"
                                        strokeWidth="2"
                                    />
                                </motion.svg>
                                <div className="relative z-10 flex h-full flex-col">
                                    <div className="mb-5 flex items-start justify-between">
                                        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${palette.circle} shadow-inner`}>
                                            <span className="text-[2rem] leading-none" aria-hidden>
                                                {featureEmoji(feature.title, index)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="min-w-0 text-left">
                                        <h3 className="text-lg font-extrabold leading-snug text-slate-900 motion-safe:transition-colors group-hover:text-blue-600">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                                            {feature.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
