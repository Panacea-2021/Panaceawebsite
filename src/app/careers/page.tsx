"use client";

import React, { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
    Briefcase,
    MapPin,
    Clock,
    ArrowRight,
    ArrowDownRight,
    Zap,
    Target,
    Coffee,
    Sparkles,
    Send,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import styles from "./Careers.module.css";
import LightGridBackground from "@/components/fx/LightGridBackground";
import TiltCard from "./TiltCard";
import {
    PerkCardArtwork,
    JobCardArtwork,
    type PerkArtworkKey,
} from "./CardArtworks";
import { jobOpenings } from "@/data/careers/jobOpenings";

const heroWords = [
    { text: "Build", highlight: false },
    { text: "the", highlight: false },
    { text: "Future", highlight: true },
    { text: "With", highlight: false },
    { text: "Us", highlight: false },
];

const culturePerks: Array<{
    icon: React.ReactNode;
    title: string;
    desc: string;
    iconWrap: string;
    cardTone: string;
    offsetClass: string;
    floatDelay: string;
    artwork: PerkArtworkKey;
}> = [
        {
            icon: <Zap size={24} />,
            title: "Innovation First",
            desc: "Work with cutting-edge tech stacks and shape industry standards.",
            iconWrap: "from-blue-600 to-sky-500 text-white shadow-blue-500/25",
            cardTone: styles.perkToneBlue,
            offsetClass: "",
            floatDelay: "0s",
            artwork: "innovation",
        },
        {
            icon: <Coffee size={24} />,
            title: "Work-Life Harmony",
            desc: "Flexible hours, remote options, and generous time off policies.",
            iconWrap: "from-sky-500 to-cyan-500 text-white shadow-sky-500/25",
            cardTone: styles.perkToneCyan,
            offsetClass: "md:translate-y-4",
            floatDelay: "1.4s",
            artwork: "harmony",
        },
        {
            icon: <Target size={24} />,
            title: "Impact Driven",
            desc: "Build products that solve real-world problems for global enterprises.",
            iconWrap: "from-indigo-600 to-violet-500 text-white shadow-indigo-500/25",
            cardTone: styles.perkToneLavender,
            offsetClass: "",
            floatDelay: "2.6s",
            artwork: "impact",
        },
    ];

export default function CareersPage() {
    const [roleTitle, setRoleTitle] = useState(jobOpenings[0].title);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [experienceYears, setExperienceYears] = useState("");
    const [portfolioUrl, setPortfolioUrl] = useState("");
    const [resumeUrl, setResumeUrl] = useState("");
    const [coverNote, setCoverNote] = useState("");
    const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
    const [error, setError] = useState("");

    const scrollToOpenings = () => {
        document.getElementById("open-positions")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const applyFor = (title: string) => {
        setRoleTitle(title);
        document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const submitApplication = async (event: FormEvent) => {
        event.preventDefault();
        setStatus("saving");
        setError("");
        try {
            const res = await fetch("/api/careers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName,
                    email,
                    phone,
                    roleTitle,
                    experienceYears,
                    portfolioUrl,
                    resumeUrl,
                    coverNote,
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.error || "Could not submit your application.");
            setStatus("saved");
            setFullName("");
            setEmail("");
            setPhone("");
            setExperienceYears("");
            setPortfolioUrl("");
            setResumeUrl("");
            setCoverNote("");
        } catch (err) {
            setStatus("error");
            setError(err instanceof Error ? err.message : "Could not submit your application.");
        }
    };

    return (
        <div className={`${styles.page} bg-white pt-32 font-sans selection:bg-blue-500/20`}>
            {/* Clean white editorial background with subtle grid & soft glow */}
            <LightGridBackground />

            {/* Hero Section — 2-Column Editorial Split matching Products First-Screen Format */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-14">
                    {/* Left — Left-Aligned Badge, Heading, Description & Dual CTAs */}
                    <div className="max-w-2xl text-left">
                        <motion.span
                            initial={{ y: 14, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-blue-100/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 shadow-2xs"
                        >
                            Join Our Team
                            <Sparkles size={13} className="text-violet-500" />
                        </motion.span>

                        <h1
                            className="mt-5 font-black tracking-[-0.03em] leading-[1.12] text-[#3366AD] flex flex-wrap items-center gap-x-[0.24em] gap-y-1"
                            style={{ fontSize: "clamp(2.1rem, 3.8vw, 3.25rem)" }}
                        >
                            {heroWords.map((word, index) => (
                                <motion.span
                                    key={word.text}
                                    className={
                                        word.highlight
                                            ? `${styles.gradientText} inline-block`
                                            : "inline-block"
                                    }
                                    initial={{ y: 22, opacity: 0, filter: "blur(6px)" }}
                                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.06 + index * 0.065,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {word.text}
                                </motion.span>
                            ))}
                        </h1>

                        <motion.p
                            className="mt-5 text-slate-600 text-base md:text-lg max-w-xl font-medium leading-relaxed"
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                        >
                            We are looking for passionate builders, designers, and thinkers to help us create innovative digital experiences for the world.
                        </motion.p>

                        <motion.div
                            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <button
                                type="button"
                                onClick={scrollToOpenings}
                                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:from-blue-700 hover:to-cyan-600 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                            >
                                <span>Explore Opportunities</span>
                                <ArrowDownRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                                />
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" })
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200/90 bg-white/95 px-7 py-3.5 text-sm sm:text-[15px] font-bold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer"
                            >
                                <span>Apply Now</span>
                            </button>
                        </motion.div>
                    </div>

                    {/* Right — Floating Dual-Device Careers & Team Workspace Visual */}
                    <motion.div
                        className="relative mx-auto w-full max-w-[560px] select-none"
                        initial={{ x: 24, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.div
                            animate={{ y: [0, -7, 0] }}
                            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                            className="relative pb-6 pr-4 sm:pr-10"
                        >
                            {/* Soft circular glow behind devices */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-4 -top-6 h-60 w-60 rounded-full bg-gradient-to-br from-indigo-300/35 via-sky-200/30 to-transparent blur-2xl"
                            />

                            {/* Laptop Frame */}
                            <div className="relative z-10 w-[92%] rounded-[20px] border-[6px] border-[#1e293b] bg-[#0f172a] shadow-[0_28px_64px_rgba(15,23,42,0.2)] overflow-hidden">
                                <div className="flex bg-[#f8fbff] min-h-[240px] sm:min-h-[275px]">
                                    {/* Left App Sidebar */}
                                    <div className="hidden sm:flex w-[90px] flex-col gap-2 bg-[#122652] p-3 text-white">
                                        <div className="flex items-center gap-1.5 mb-2">
                                            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                                            <span className="text-[9px] font-extrabold tracking-wide">Panacea</span>
                                        </div>
                                        {["Careers", "Open Roles", "Culture", "Growth", "Apply"].map((nav, i) => (
                                            <div
                                                key={nav}
                                                className={`rounded-md px-2 py-1 text-[8px] font-semibold ${
                                                    i === 0 ? "bg-blue-500/35 text-white" : "text-slate-300/80"
                                                }`}
                                            >
                                                {nav}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Careers Hub Main Area */}
                                    <div className="flex-1 p-3.5 sm:p-4 text-left">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-[11px] font-extrabold text-slate-800">Panacea Talent Hub</span>
                                            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[9px] font-bold text-blue-700">
                                                Hiring Now
                                            </span>
                                        </div>

                                        {/* Culture Highlights Row */}
                                        <div className="grid grid-cols-3 gap-2 mb-3">
                                            <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                                                <p className="text-[8px] font-semibold text-slate-400">Open Roles</p>
                                                <p className="text-xs font-black text-slate-900">{jobOpenings.length} Active</p>
                                            </div>
                                            <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                                                <p className="text-[8px] font-semibold text-slate-400">Work Mode</p>
                                                <p className="text-xs font-black text-blue-600">Hybrid</p>
                                            </div>
                                            <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-2xs">
                                                <p className="text-[8px] font-semibold text-slate-400">Locations</p>
                                                <p className="text-xs font-black text-indigo-600">HYD &amp; US</p>
                                            </div>
                                        </div>

                                        {/* Featured Open Roles List */}
                                        <div className="rounded-xl border border-slate-100 bg-white p-2.5 shadow-2xs space-y-2">
                                            <p className="text-[8.5px] font-bold text-slate-500">Featured Positions</p>
                                            {jobOpenings.slice(0, 3).map((job) => (
                                                <div
                                                    key={job.title}
                                                    className="flex items-center justify-between rounded-lg bg-[#f8fbff] px-2.5 py-1.5 border border-blue-50"
                                                >
                                                    <span className="text-[9.5px] font-bold text-slate-800 truncate pr-2">
                                                        {job.title}
                                                    </span>
                                                    <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[8px] font-bold text-blue-600">
                                                        {job.department}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Laptop Silver Base */}
                            <div className="relative z-10 -ml-2 w-[96%] h-3 rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-lg" />

                            {/* Overlapping Smartphone Mockup on Right */}
                            <div className="absolute right-0 bottom-0 z-20 w-[124px] sm:w-[144px] rounded-[24px] border-[5px] border-[#0f172a] bg-white p-2.5 shadow-[0_24px_48px_rgba(15,23,42,0.26)] text-left">
                                <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-[#0f172a]" />
                                <div className="rounded-xl bg-gradient-to-br from-[#2563eb] via-[#6366f1] to-[#0ea5e9] p-2.5 text-white">
                                    <p className="text-[7px] font-bold uppercase tracking-wider opacity-85">Quick Apply</p>
                                    <p className="mt-0.5 text-[10px] font-extrabold leading-tight">
                                        Build With Panacea
                                    </p>
                                </div>
                                <div className="mt-2 grid grid-cols-2 gap-1.5">
                                    <div className="rounded-lg bg-blue-50 p-1.5 text-center">
                                        <p className="text-[9px] font-black text-blue-700">Growth</p>
                                        <p className="text-[7px] font-semibold text-slate-500">Mentored</p>
                                    </div>
                                    <div className="rounded-lg bg-emerald-50 p-1.5 text-center">
                                        <p className="text-[9px] font-black text-emerald-700">Impact</p>
                                        <p className="text-[7px] font-semibold text-slate-500">Global</p>
                                    </div>
                                </div>
                                <div className="mt-2 space-y-1.5">
                                    <div className="h-2 w-full rounded-full bg-slate-100" />
                                    <div className="h-2 w-3/4 rounded-full bg-blue-100" />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Smooth Animated Section Divider */}
            <div className="relative z-10 py-1.5">
                <div className={styles.sectionDivider} />
            </div>

            {/* Content Sections */}
            <section className="relative z-10 w-full pt-8 pb-14">
                {/* Life at Panacea Section */}
                <div className="max-w-7xl mx-auto px-6 mb-12">
                    <motion.div
                        className="text-center mb-8"
                        initial={{ y: 26, opacity: 0, filter: "blur(5px)" }}
                        whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h2
                            className={`${styles.sectionHeading} font-black tracking-[-0.03em] leading-[1.12]`}
                            style={{ fontSize: "clamp(2.15rem, 4.4vw, 3.25rem)" }}
                        >
                            Life at Panacea
                        </h2>
                        <motion.div
                            className={styles.headingUnderline}
                            initial={{ scaleX: 0, opacity: 0 }}
                            whileInView={{ scaleX: 1, opacity: 1 }}
                            viewport={{ once: false, amount: 0.4 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <p className="mt-5 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                            We foster an environment of continuous learning, autonomy, and impactful work.
                        </p>
                    </motion.div>

                    {/* 3D Mouse-Tilt Glassmorphism Cards with Subtle Asymmetrical Rhythm */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:pb-4">
                        {culturePerks.map((perk, i) => (
                            <motion.div
                                key={perk.title}
                                className={perk.offsetClass}
                                initial={{ y: 34, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.58, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <TiltCard
                                    className={`${styles.perkCard} ${perk.cardTone} h-full p-8 lg:p-9 rounded-[2rem] group`}
                                >
                                    <PerkCardArtwork
                                        kind={perk.artwork}
                                        className={`${styles.cardArtwork} top-1 right-1 w-[210px] h-[142px]`}
                                    />
                                    <div className="relative z-10">
                                        <div
                                            className={`${styles.floatingIcon} w-14 h-14 bg-gradient-to-br ${perk.iconWrap} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                                            style={{ animationDelay: perk.floatDelay }}
                                        >
                                            {perk.icon}
                                        </div>
                                        <h3 className="text-2xl font-extrabold text-slate-900 mb-3 tracking-tight group-hover:text-blue-700 transition-colors">
                                            {perk.title}
                                        </h3>
                                        <p className="text-slate-600 font-medium leading-[1.68]">
                                            {perk.desc}
                                        </p>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Animated Divider into Open Positions */}
                <div className="py-1.5 mb-7">
                    <div className={styles.sectionDivider} />
                </div>

                {/* Open Positions List */}
                <div id="open-positions" className="max-w-5xl mx-auto px-6 scroll-mt-28">
                    <motion.div
                        className="text-center mb-8"
                        initial={{ y: 24, opacity: 0, filter: "blur(5px)" }}
                        whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2
                            className={`${styles.sectionHeading} font-black tracking-[-0.03em] leading-[1.12]`}
                            style={{ fontSize: "clamp(2.15rem, 4.4vw, 3.25rem)" }}
                        >
                            Open Positions
                        </h2>
                        <motion.div
                            className={styles.headingUnderline}
                            initial={{ scaleX: 0, opacity: 0 }}
                            whileInView={{ scaleX: 1, opacity: 1 }}
                            viewport={{ once: false, amount: 0.4 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </motion.div>

                    <div className="space-y-5">
                        {jobOpenings.map((job, idx) => {
                            const isSelected = roleTitle === job.title;
                            return (
                                <motion.button
                                    type="button"
                                    key={job.title}
                                    onClick={() => applyFor(job.title)}
                                    className={`${styles.jobCard} ${isSelected ? styles.jobCardActive : ""} group block w-full text-left p-6 md:p-8 rounded-[1.85rem] cursor-pointer`}
                                    initial={{ y: 24, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: false, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <JobCardArtwork
                                        kind={job.artwork}
                                        className={`${styles.cardArtwork} inset-y-0 my-auto right-16 md:right-24 w-[250px] md:w-[300px] h-[140px] hidden sm:block`}
                                    />
                                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2.5 mb-3">
                                                <span
                                                    className={`text-xs font-bold uppercase tracking-widest border px-3.5 py-1 rounded-full ${job.badgeTone}`}
                                                >
                                                    {job.department}
                                                </span>
                                                {isSelected ? (
                                                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100/90 px-2.5 py-0.5 rounded-full">
                                                        Selected
                                                    </span>
                                                ) : null}
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 group-hover:text-blue-700 transition-colors tracking-tight">
                                                {job.title}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 font-medium">
                                                <span className="flex items-center gap-2 bg-white/85 border border-slate-200/80 px-4 py-2 rounded-xl shadow-sm">
                                                    <Briefcase size={15} className="text-blue-500" /> {job.type}
                                                </span>
                                                <span className="flex items-center gap-2 bg-white/85 border border-slate-200/80 px-4 py-2 rounded-xl shadow-sm">
                                                    <MapPin size={15} className="text-violet-500" /> {job.location}
                                                </span>
                                                <span className="flex items-center gap-2 bg-white/85 border border-slate-200/80 px-4 py-2 rounded-xl shadow-sm">
                                                    <Clock size={15} className="text-sky-500" /> {job.experience}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-blue-500/25 group-hover:scale-110 group-hover:shadow-blue-600/40 transition-all duration-300">
                                            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform duration-300" />
                                        </div>
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Application Form Card */}
                    <motion.form
                        id="apply"
                        onSubmit={submitApplication}
                        className={`${styles.formCard} mt-9 rounded-[2.2rem] p-7 md:p-10 scroll-mt-28`}
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className={styles.formTopAccent} aria-hidden="true" />

                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <h2 className={`${styles.sectionHeading} text-3xl md:text-4xl font-black tracking-tight`}>
                                    Apply
                                </h2>
                                <p className="mt-2 max-w-2xl text-slate-600 font-medium">
                                    Share a link to your resume and portfolio. Files are not uploaded here.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-white/80 border border-blue-200/80 px-4 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
                                <Sparkles size={13} className="text-violet-500" />
                                {roleTitle}
                            </span>
                        </div>

                        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                            <label className="text-sm font-semibold text-slate-700">
                                Full name
                                <input
                                    required
                                    value={fullName}
                                    onChange={(event) => setFullName(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                />
                            </label>
                            <label className="text-sm font-semibold text-slate-700">
                                Email
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                />
                            </label>
                            <label className="text-sm font-semibold text-slate-700">
                                Phone
                                <input
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                />
                            </label>
                            <label className="text-sm font-semibold text-slate-700">
                                Role
                                <select
                                    value={roleTitle}
                                    onChange={(event) => setRoleTitle(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                >
                                    {jobOpenings.map((job) => (
                                        <option key={job.title}>{job.title}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="text-sm font-semibold text-slate-700">
                                Experience
                                <input
                                    value={experienceYears}
                                    onChange={(event) => setExperienceYears(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                    placeholder="5+ years"
                                />
                            </label>
                            <label className="text-sm font-semibold text-slate-700">
                                Portfolio URL
                                <input
                                    type="url"
                                    value={portfolioUrl}
                                    onChange={(event) => setPortfolioUrl(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                    placeholder="https://"
                                />
                            </label>
                            <label className="md:col-span-2 text-sm font-semibold text-slate-700">
                                Resume URL
                                <input
                                    type="url"
                                    value={resumeUrl}
                                    onChange={(event) => setResumeUrl(event.target.value)}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                    placeholder="https://"
                                />
                            </label>
                            <label className="md:col-span-2 text-sm font-semibold text-slate-700">
                                Note
                                <textarea
                                    value={coverNote}
                                    onChange={(event) => setCoverNote(event.target.value)}
                                    rows={4}
                                    className="mt-1.5 w-full rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
                                />
                            </label>
                        </div>

                        {error ? (
                            <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm font-semibold text-red-700">
                                <AlertCircle size={17} className="shrink-0" />
                                <span>{error}</span>
                            </div>
                        ) : null}

                        {status === "saved" ? (
                            <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm font-semibold text-emerald-700">
                                <CheckCircle2 size={17} className="shrink-0" />
                                <span>Application received. We will review it shortly.</span>
                            </div>
                        ) : null}

                        <button
                            type="submit"
                            disabled={status === "saving"}
                            className={`${styles.submitBtn} mt-7 inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold text-white disabled:opacity-60 cursor-pointer`}
                        >
                            <Send size={15} />
                            {status === "saving" ? "Sending…" : "Submit application"}
                        </button>
                    </motion.form>
                </div>
            </section>
        </div>
    );
}
