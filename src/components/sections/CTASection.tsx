"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import careersStyles from "@/app/careers/Careers.module.css";

export default function CTASection({
    title = "Ready to Transform Your Business?",
    description = "Partner with Panacea IT Services to build scalable, high-performance digital solutions that drive measurable growth.",
    primaryLabel = "Start Your Project",
    primaryHref = "/contact",
    variant = "default",
}: {
    title?: string;
    description?: string;
    primaryLabel?: string;
    primaryHref?: string;
    variant?: "default" | "productDetail" | "resourceDetail";
}) {
    const isProductDetail = variant === "productDetail";
    const isResourceDetail = variant === "resourceDetail";

    return (
        <section
            className={isResourceDetail
                ? "relative overflow-hidden bg-gradient-to-br from-[#EAF4FF] via-[#DCEEFF] to-[#F4F9FF] px-6 py-8 pb-12 text-center"
                : isProductDetail
                    ? "relative z-10 overflow-hidden bg-transparent px-6 py-8 pb-12 text-center"
                    : "relative overflow-hidden bg-transparent px-6 py-16 text-center"}
        >
            {isResourceDetail && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[100px]" />
                    <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-400/20 blur-[100px]" />
                </div>
            )}

            <div className={isProductDetail || isResourceDetail
                ? "relative z-10 mx-auto w-full max-w-3xl text-center"
                : "relative z-10 mx-auto max-w-4xl text-center"}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 24 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className={isResourceDetail || isProductDetail
                        ? `${careersStyles.formCard} mx-auto rounded-3xl px-6 py-7 md:px-10 md:py-8`
                        : "relative overflow-hidden rounded-3xl border border-blue-200/75 bg-white/85 px-6 py-9 shadow-[0_22px_54px_rgba(37,99,235,0.12)] backdrop-blur-xl md:px-12 md:py-11"}
                >
                    {(isResourceDetail || isProductDetail) ? (
                        <div className={careersStyles.formTopAccent} aria-hidden="true" />
                    ) : (
                        <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#0ea5e9]" />
                    )}

                    <h2 className={isResourceDetail || isProductDetail
                        ? "mb-2.5 bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-2xl font-black tracking-tight text-transparent md:text-3xl"
                        : "mb-3 bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-2xl font-black tracking-tight text-transparent md:text-4xl"}
                    >
                        {title}
                    </h2>
                    <p className={isResourceDetail || isProductDetail
                        ? "mx-auto mb-6 max-w-xl text-sm font-medium text-slate-600 md:text-base"
                        : "mx-auto mb-7 max-w-2xl text-sm font-medium text-slate-600 md:text-base"}
                    >
                        {description}
                    </p>

                    <div className={isResourceDetail || isProductDetail
                        ? "flex flex-col items-center justify-center gap-3 sm:flex-row"
                        : "flex flex-col items-center justify-center gap-3.5 sm:flex-row"}
                    >
                        <Link href={primaryHref} className="w-full sm:w-auto">
                            <motion.button
                                whileHover={isProductDetail ? undefined : { scale: 1.03 }}
                                whileTap={isProductDetail ? undefined : { scale: 0.97 }}
                                className={isResourceDetail || isProductDetail
                                    ? `${careersStyles.heroCta} flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white sm:w-auto cursor-pointer`
                                    : "flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#0ea5e9] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl sm:w-auto cursor-pointer"}
                            >
                                {primaryLabel} <ArrowRight size={17} />
                            </motion.button>
                        </Link>
                        <Link href="/contact" className="w-full sm:w-auto">
                            <motion.button
                                whileHover={isProductDetail ? undefined : { scale: 1.03 }}
                                whileTap={isProductDetail ? undefined : { scale: 0.97 }}
                                className={isProductDetail
                                    ? "flex w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] px-7 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#16A34A] sm:w-auto cursor-pointer"
                                    : "flex w-full items-center justify-center gap-2 rounded-full border border-blue-200/90 bg-white/90 px-7 py-3 text-sm font-bold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#eff6ff] hover:text-[#3366ad] sm:w-auto cursor-pointer"}
                            >
                                <Phone size={16} className={isProductDetail ? "text-white" : "text-[#2563eb]"} /> Contact Sales
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
