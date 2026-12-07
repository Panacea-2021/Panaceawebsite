"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, MonitorSmartphone, CheckCircle, ArrowRight } from "lucide-react";
import Image from "next/image";
import LightGridBackground from "@/components/fx/LightGridBackground";
import careersStyles from "@/app/careers/Careers.module.css";

const resourcesData = [
    {
        category: "Mobile App Developers",
        desc: "Hire dedicated mobile app developers to build native or cross-platform applications.",
        icon: <Smartphone size={32} strokeWidth={2.5} className="text-white" />,
        skills: ["iOS (Swift/Objective-C)", "Android (Kotlin/Java)", "React Native", "Flutter"]
    },
    {
        category: "Web App Developers",
        desc: "Full-stack developers for scalable, secure, and high-performance web applications.",
        icon: <MonitorSmartphone size={32} strokeWidth={2.5} className="text-white" />,
        skills: ["React & Next.js", "Node.js & Express", "Python & Django", "Angular & Vue"]
    }
];

export default function ResourcesPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-white font-sans selection:bg-blue-500/30">
            <LightGridBackground />
            {/* Hero */}
            <section className="relative z-10 overflow-hidden pt-32 pb-10 md:pt-40 md:pb-16">
                <div className="relative mx-auto max-w-7xl px-6">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        <div className="lg:-translate-y-3">
                            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-[#3366AD] md:text-5xl lg:text-6xl">
                                Hire Top{" "}
                                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                                    Talent
                                </span>
                            </h1>
                            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
                                Scale your engineering teams rapidly with our pre-vetted, highly skilled IT
                                professionals. Flexible hiring models tailored to your project.
                            </p>
                            <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-slate-600 md:text-base">
                                Access skilled developers who can seamlessly integrate with your team,
                                accelerate development and help you deliver projects faster.
                            </p>
                            <p className="mt-4 text-xs font-bold tracking-wide text-blue-700 sm:text-sm">
                                Flexible hiring options • Experienced professionals • Scalable teams
                            </p>
                        </div>

                        {/* Right side image with animated background */}
                        <div className="relative flex items-center justify-center">
                            <div
                                aria-hidden
                                className="pointer-events-none absolute -left-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-3xl animate-pulse"
                            />
                            <div
                                aria-hidden
                                className="pointer-events-none absolute -right-6 bottom-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl animate-pulse"
                                style={{ animationDelay: "1.5s" }}
                            />
                            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm shadow-2xl">
                                <Image
                                    src="/aboutus.webp"
                                    alt="Panacea engineering team collaborating in a modern office"
                                    width={1600}
                                    height={1066}
                                    className="h-auto w-full max-w-[520px] rounded-2xl object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white"
                />
            </section>

            {/* Resources Grid */}
            <section className="relative z-10 py-10 md:py-14">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
                            Build Your Team with the{" "}
                            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                                Right Expertise
                            </span>
                        </h2>
                        <p className="mt-3 max-w-2xl text-slate-600">
                            Choose experienced developers with the right technical skills to bring your ideas to life.
                        </p>
                    </div>

                    <div className="mx-auto grid w-[94%] auto-rows-fr gap-6 md:grid-cols-2 md:gap-7">
                        {resourcesData.map((resource, idx) => (
                            <motion.div
                                key={idx}
                                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 shadow-[0_4px_20px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 ${
                                    idx === 0
                                        ? "border-blue-200/80 bg-blue-50/70 hover:border-blue-300 hover:shadow-[0_12px_40px_rgba(37,99,235,0.16)]"
                                        : "border-cyan-200/80 bg-cyan-50/70 hover:border-cyan-300 hover:shadow-[0_12px_40px_rgba(6,182,212,0.16)]"
                                }`}
                                initial={{ y: 40, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                <div className="mb-4 flex items-start gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                                        {resource.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black tracking-tight text-[#3366AD]">
                                            {resource.category}
                                        </h3>
                                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                                            {resource.desc}
                                        </p>
                                    </div>
                                </div>

                                <div className="mb-5 space-y-2 rounded-2xl border border-white/80 bg-white/80 p-4">
                                    {resource.skills.map((skill, sIdx) => (
                                        <div key={sIdx} className="flex items-center gap-3 text-slate-700 font-medium">
                                            <CheckCircle size={18} strokeWidth={2.5} className="shrink-0 text-blue-600" />
                                            <span className="text-sm">{skill}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href="/contact"
                                    className="mt-auto inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-500 hover:to-cyan-400"
                                >
                                    Hire Now
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Strip */}
            <section className="relative z-10 py-10 md:py-12">
                <style jsx>{`
                    @keyframes resourceMetricGlow {
                        from { transform: translate3d(-2%, -1%, 0) scale(1); }
                        to { transform: translate3d(2%, 1%, 0) scale(1.06); }
                    }
                    @keyframes resourceMetricParticleFloat {
                        0%, 100% { opacity: 0.35; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.8; transform: translate3d(2px, -6px, 0); }
                    }
                    @keyframes resourceMetricShimmer {
                        0%, 68% { opacity: 0; transform: translateX(-120%) skewX(-14deg); }
                        72% { opacity: 0.55; }
                        88%, 100% { opacity: 0; transform: translateX(300%) skewX(-14deg); }
                    }
                    .resource-metric-glow {
                        background:
                            radial-gradient(ellipse at 24% 34%, rgba(56, 189, 248, 0.2), transparent 56%),
                            radial-gradient(ellipse at 78% 72%, rgba(37, 99, 235, 0.13), transparent 58%);
                        animation: resourceMetricGlow 12s ease-in-out infinite alternate;
                    }
                    .resource-metric-particle {
                        animation: resourceMetricParticleFloat 7s ease-in-out infinite;
                    }
                    .resource-metric-particle-two { animation-delay: -2.3s; }
                    .resource-metric-particle-three { animation-delay: -4.6s; }
                    .resource-metric-shimmer {
                        background: linear-gradient(105deg, transparent 34%, rgba(255, 255, 255, 0.62) 50%, transparent 66%);
                        animation: resourceMetricShimmer 9s ease-in-out infinite;
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .resource-metric-glow,
                        .resource-metric-particle,
                        .resource-metric-shimmer {
                            animation: none !important;
                        }
                    }
                `}</style>
                <div className="mx-auto max-w-6xl px-6">
                    <div className="mx-auto grid w-[94%] grid-cols-1 gap-x-7 gap-y-6 text-center divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
                        <motion.div
                            className="rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#38BDF8] to-[#06B6D4] p-[1.5px] shadow-sm transition-all duration-200 hover:shadow-md"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#F8FBFF] p-4">
                                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                                    <div className="resource-metric-glow absolute inset-0" />
                                    <div className="resource-metric-shimmer absolute inset-y-0 -left-1/2 w-1/2" />
                                    <span className="resource-metric-particle absolute left-[18%] top-[28%] h-1 w-1 rounded-full bg-cyan-400/80 shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-two absolute right-[20%] top-[22%] h-1.5 w-1.5 rounded-full bg-blue-400/70 shadow-[0_0_9px_rgba(96,165,250,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-three absolute right-[34%] bottom-[20%] h-1 w-1 rounded-full bg-cyan-300/80 shadow-[0_0_8px_rgba(103,232,249,0.65)]" />
                                </div>
                                <h4 className="relative z-10 mb-1 text-4xl font-black text-blue-600">24h</h4>
                                <p className="relative z-10 text-slate-500 font-bold uppercase tracking-widest text-xs">Onboarding Time</p>
                            </div>
                        </motion.div>
                        <motion.div
                            className="rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#38BDF8] to-[#06B6D4] p-[1.5px] shadow-sm transition-all duration-200 hover:shadow-md"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#F8FBFF] p-4">
                                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                                    <div className="resource-metric-glow absolute inset-0" />
                                    <div className="resource-metric-shimmer absolute inset-y-0 -left-1/2 w-1/2" />
                                    <span className="resource-metric-particle absolute left-[18%] top-[28%] h-1 w-1 rounded-full bg-cyan-400/80 shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-two absolute right-[20%] top-[22%] h-1.5 w-1.5 rounded-full bg-blue-400/70 shadow-[0_0_9px_rgba(96,165,250,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-three absolute right-[34%] bottom-[20%] h-1 w-1 rounded-full bg-cyan-300/80 shadow-[0_0_8px_rgba(103,232,249,0.65)]" />
                                </div>
                                <h4 className="relative z-10 mb-1 text-4xl font-black text-blue-600">Top 1%</h4>
                                <p className="relative z-10 text-slate-500 font-bold uppercase tracking-widest text-xs">Pre-vetted Developers</p>
                            </div>
                        </motion.div>
                        <motion.div
                            className="rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#38BDF8] to-[#06B6D4] p-[1.5px] shadow-sm transition-all duration-200 hover:shadow-md"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#F8FBFF] p-4">
                                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                                    <div className="resource-metric-glow absolute inset-0" />
                                    <div className="resource-metric-shimmer absolute inset-y-0 -left-1/2 w-1/2" />
                                    <span className="resource-metric-particle absolute left-[18%] top-[28%] h-1 w-1 rounded-full bg-cyan-400/80 shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-two absolute right-[20%] top-[22%] h-1.5 w-1.5 rounded-full bg-blue-400/70 shadow-[0_0_9px_rgba(96,165,250,0.65)]" />
                                    <span className="resource-metric-particle resource-metric-particle-three absolute right-[34%] bottom-[20%] h-1 w-1 rounded-full bg-cyan-300/80 shadow-[0_0_8px_rgba(103,232,249,0.65)]" />
                                </div>
                                <h4 className="relative z-10 mb-1 text-4xl font-black text-blue-600">0</h4>
                                <p className="relative z-10 text-slate-500 font-bold uppercase tracking-widest text-xs">Hidden Recruitment Costs</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative z-10 py-8 pb-12 px-6 text-center">
                <div className={`${careersStyles.formCard} max-w-3xl mx-auto rounded-3xl px-6 py-7 md:px-10 md:py-8`}>
                    <div className={careersStyles.formTopAccent} aria-hidden="true" />
                    <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-transparent tracking-tight mb-2.5">
                        Have a project in mind?
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base mb-6 max-w-xl mx-auto font-medium">
                        Let&apos;s discuss how Panacea can help you design, build, and launch your next
                        digital product.
                    </p>
                    <Link
                        href="/contact"
                        className={`${careersStyles.heroCta} mx-auto flex w-fit max-w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white`}
                    >
                        Start Your Project
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
