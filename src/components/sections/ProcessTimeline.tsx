"use client";

import React from "react";
import { motion } from "framer-motion";
import TiltCard from "@/app/careers/TiltCard";
import styles from "@/components/services-detail/ServiceDetail.module.css";

const STEP_TONES = [
    { card: styles.cardCream, dot: "from-[#38BDF8] to-[#60A5FA]", stem: "#38BDF8" },
    { card: styles.cardLavender, dot: "from-[#818CF8] to-[#A78BFA]", stem: "#818CF8" },
    { card: styles.cardLime, dot: "from-[#14B8A6] to-[#38BDF8]", stem: "#14B8A6" },
    { card: styles.cardCoral, dot: "from-[#3B82F6] to-[#6366F1]", stem: "#3B82F6" },
];

export default function ProcessTimeline({
    process,
    intro = "Our proven agile methodology ensures transparency, quality, and timely delivery.",
}: {
    process?: { step: number; name: string; desc: string }[];
    intro?: string;
}) {
    if (!process || process.length === 0) return null;

    const desktopCols =
        process.length <= 3
            ? "lg:grid-cols-3"
            : process.length === 4
            ? "lg:grid-cols-4"
            : process.length === 5
            ? "lg:grid-cols-5"
            : "lg:grid-cols-6";

    return (
        <section className="py-16 px-6 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-black tracking-tight text-[#3366AD] mb-3.5"
                    >
                        How We{" "}
                        <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                            Deliver Success
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-600 text-base md:text-lg font-medium max-w-2xl mx-auto"
                    >
                        {intro}
                    </motion.p>
                </div>

                {/* Desktop Alternating Horizontal Timeline (One Card Above, One Card Below) */}
                <div className="relative hidden lg:block">
                    {/* Center Horizontal Glowing Line */}
                    <div
                        aria-hidden="true"
                        className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-blue-200/80 overflow-hidden"
                    >
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            style={{ transformOrigin: "left center" }}
                            className="h-full w-full rounded-full bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#0ea5e9] shadow-[0_0_12px_rgba(37,99,235,0.4)]"
                        />
                    </div>

                    <div className={`grid ${desktopCols} gap-3`}>
                        {process.map((step, idx) => {
                            const tone = STEP_TONES[idx % STEP_TONES.length];
                            const isTop = idx % 2 === 0;

                            const cardEl = (
                                <TiltCard
                                    maxTilt={6}
                                    className={`${styles.solutionCard} ${tone.card} group w-full p-4 text-center flex flex-col justify-center min-h-[146px]`}
                                >
                                    <div className="relative z-10">
                                        <h3 className="text-[15px] font-extrabold text-slate-900 mb-1.5 transition-colors group-hover:text-[#3366AD]">
                                            {step.name}
                                        </h3>
                                        <p className="text-slate-600 text-xs font-medium leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>
                                </TiltCard>
                            );

                            return (
                                <motion.div
                                    key={`${step.step}-${step.name}`}
                                    initial={{ opacity: 0, y: isTop ? -22 : 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: idx * 0.08,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="grid grid-rows-[1fr_auto_1fr] items-center justify-items-center"
                                >
                                    {/* Top Slot */}
                                    <div className="flex w-full flex-col items-center justify-end self-stretch pb-1">
                                        {isTop ? (
                                            <>
                                                {cardEl}
                                                <span
                                                    aria-hidden="true"
                                                    className="h-6 w-[2px] rounded-full opacity-65"
                                                    style={{ background: tone.stem }}
                                                />
                                            </>
                                        ) : null}
                                    </div>

                                    {/* Center Numbered Node */}
                                    <div
                                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${tone.dot} border-4 border-white text-white font-black text-base shadow-[0_8px_22px_rgba(37,99,235,0.28)]`}
                                    >
                                        {step.step}
                                    </div>

                                    {/* Bottom Slot */}
                                    <div className="flex w-full flex-col items-center justify-start self-stretch pt-1">
                                        {!isTop ? (
                                            <>
                                                <span
                                                    aria-hidden="true"
                                                    className="h-6 w-[2px] rounded-full opacity-65"
                                                    style={{ background: tone.stem }}
                                                />
                                                {cardEl}
                                            </>
                                        ) : null}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile & Tablet Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
                    {process.map((step, idx) => {
                        const tone = STEP_TONES[idx % STEP_TONES.length];
                        return (
                            <motion.div
                                key={`${step.step}-mobile`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: idx * 0.06 }}
                            >
                                <TiltCard
                                    maxTilt={5}
                                    className={`${styles.solutionCard} ${tone.card} group h-full p-5 flex items-start gap-4`}
                                >
                                    <span
                                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${tone.dot} border-2 border-white text-white font-black text-sm shadow-md`}
                                    >
                                        {step.step}
                                    </span>
                                    <div className="relative z-10">
                                        <h3 className="text-base font-extrabold text-slate-900 mb-1">
                                            {step.name}
                                        </h3>
                                        <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
