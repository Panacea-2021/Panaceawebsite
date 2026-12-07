"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Check,
    Code,
    ShoppingBag,
    MapPin,
    CreditCard,
    Cloud,
    Bot,
    Utensils,
    HeartPulse,
    Truck,
    ShoppingCart,
    Home,
    GraduationCap,
    Users,
    RefreshCw,
    Server,
    Shield,
    MessageSquare,
    LifeBuoy,
    Search,
    PenTool,
    Database,
    Smartphone,
    Plug,
    FlaskConical,
    Rocket
} from "lucide-react";
import LightGridBackground from "@/components/fx/LightGridBackground";
import careersStyles from "@/app/careers/Careers.module.css";

const productsList = [
    { icon: <Code size={24} className="text-blue-600" />, bg: "bg-blue-100", title: "Custom On-Demand App Development", desc: "We develop fully customized on-demand mobile and web applications for iOS, Android, and cross-platform frameworks." },
    { icon: <ShoppingBag size={24} className="text-purple-600" />, bg: "bg-purple-100", title: "Multi-Vendor Marketplace Development", desc: "Build scalable platforms that connect multiple service providers with customers in real-time." },
    { icon: <MapPin size={24} className="text-green-600" />, bg: "bg-green-100", title: "Real-Time Tracking & Notifications", desc: "GPS tracking, push notifications, order status updates, and real-time analytics." },
    { icon: <CreditCard size={24} className="text-orange-600" />, bg: "bg-orange-100", title: "Secure Payment Integration", desc: "Seamlessly integrate major payment gateways including Stripe, PayPal, and more for secure transactions." },
    { icon: <Cloud size={24} className="text-cyan-600" />, bg: "bg-cyan-100", title: "Cloud-Based Scalability", desc: "Ensure your platform scales seamlessly with AWS, Google Cloud, and Azure architectures." },
    { icon: <Bot size={24} className="text-red-600" />, bg: "bg-red-100", title: "AI-Powered Automation", desc: "Integrate LLMs, chatbots, and predictive analytics to streamline specific operations." },
];

function ProductsCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selected, setSelected] = useState<number | null>(null);
    const [containerWidth, setContainerWidth] = useState(0);
    const count = productsList.length;
    const cardWidth = 320;
    const gap = 24;
    const setWidth = count * (cardWidth + gap);

    useEffect(() => {
        const measure = () => setContainerWidth(containerRef.current?.clientWidth ?? 0);
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    const handleSelect = (i: number) => setSelected(i);
    const handleClose = () => setSelected(null);

    const selectedOffset = selected !== null
        ? -(selected * (cardWidth + gap)) + (containerWidth / 2 - cardWidth / 2)
        : null;

    const trackCards = [...productsList, ...productsList];

    return (
        <div className="relative" ref={containerRef}>
            <style>{`
                @keyframes prod-marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-${setWidth}px); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .prod-marquee-track { animation: none !important; }
                }
            `}</style>

            <div className="overflow-hidden rounded-2xl">
                <div
                    className={`prod-marquee-track flex gap-6 ${selected === null ? "animate-[prod-marquee_22.5s_linear_infinite]" : ""}`}
                    style={selected !== null ? { transform: `translateX(${selectedOffset}px)`, transition: "transform 0.5s ease-out" } : undefined}
                >
                    {trackCards.map((srv, i) => {
                        const realIndex = i % count;
                        const isActive = selected === realIndex;
                        const isDimmed = selected !== null && selected !== realIndex;
                        return (
                            <div
                                key={i}
                                onClick={() => handleSelect(realIndex)}
                                className={`relative isolate shrink-0 cursor-pointer overflow-hidden rounded-3xl border border-transparent p-8 shadow-[0_14px_36px_rgba(37,99,235,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(37,99,235,0.15)] ${
                                    isActive ? "scale-105 shadow-[0_20px_50px_rgba(37,99,235,0.25)] border-blue-600/40 z-10" : ""
                                } ${isDimmed ? "scale-95 opacity-60" : ""}`}
                                style={{
                                    width: cardWidth,
                                    minHeight: 220,
                                    backgroundImage: "linear-gradient(135deg, #ffffff 0%, #f8fbff 52%, #edf4ff 100%), linear-gradient(135deg, #b9d5ff 0%, #cbdcff 52%, #d9d2ff 100%)",
                                    backgroundOrigin: "border-box",
                                    backgroundClip: "padding-box, border-box",
                                }}
                            >
                                <svg
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-14 w-full"
                                    viewBox="0 0 400 80"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 60 C55 49 90 76 150 61 C206 47 255 74 315 59 C353 49 375 47 400 54 L400 80 L0 80 Z"
                                        fill="#dbeafe"
                                        fillOpacity="0.62"
                                    />
                                    <path
                                        d="M0 70 C58 58 99 72 158 70 C219 68 258 50 315 62 C355 70 380 55 400 50 L400 80 L0 80 Z"
                                        fill="#bfdbfe"
                                        fillOpacity="0.46"
                                    />
                                    <path
                                        d="M230 80 C275 67 301 63 334 70 C362 76 380 59 400 55 L400 80 Z"
                                        fill="#e0e7ff"
                                        fillOpacity="0.55"
                                    />
                                </svg>
                                <div className="relative z-10">
                                    <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/90 ${srv.bg} shadow-[0_8px_20px_rgba(37,99,235,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] transition-transform duration-300 ${isActive ? "scale-110" : ""}`}>
                                        {srv.icon}
                                    </div>
                                    <h3 className="mb-3 text-xl font-extrabold leading-snug tracking-tight text-[#2563EB]">{srv.title}</h3>
                                    <div aria-hidden="true" className="mb-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500" />
                                    <p className="text-sm font-medium leading-relaxed text-slate-600">{srv.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {selected !== null && (
                <div className="mt-6 flex justify-center">
                    <button
                        onClick={handleClose}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-700"
                    >
                        Close & Resume
                    </button>
                </div>
            )}
        </div>
    );
}

export default function ProductsPage() {
    const processGridRef = useRef<HTMLDivElement>(null);
    const [processRevealed, setProcessRevealed] = useState(false);

    useEffect(() => {
        const node = processGridRef.current;
        if (!node) return;

        if (typeof IntersectionObserver === "undefined") {
            const fallback = window.setTimeout(() => setProcessRevealed(true), 0);
            return () => window.clearTimeout(fallback);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setProcessRevealed(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative min-h-screen overflow-hidden bg-white font-sans text-slate-800 selection:bg-blue-500/30">
            <LightGridBackground />
            {/* 1. HERO SECTION */}
            <section className="products-hero-section relative z-10 overflow-hidden px-6 pb-14 md:pb-16">
                <style>{`
                    @keyframes productsHeroRise {
                        from { opacity: 0; transform: translateY(18px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    @keyframes productsHeroSlide {
                        from { opacity: 0; transform: translateX(22px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    @keyframes productsHeroFloat {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-6px); }
                    }
                    .products-hero-rise { animation: productsHeroRise 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
                    .products-hero-slide { animation: productsHeroSlide 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
                    .products-hero-float { animation: productsHeroFloat 7s ease-in-out infinite; }
                    .products-hero-grid { display: grid; align-items: center; gap: 3rem; }
                    .products-hero-visual { max-width: 560px; }
                    .products-hero-lift:hover { transform: translateY(-2px); }
                    .products-hero-section { padding-top: 8rem; }
                    @media (min-width: 768px) {
                        .products-hero-section { padding-top: 9rem; }
                    }
                    @media (min-width: 1280px) {
                        .products-hero-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 4rem; }
                        .products-hero-visual { max-width: none; }
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .products-hero-rise,
                        .products-hero-slide,
                        .products-hero-float {
                            animation: none !important;
                        }
                    }
                `}</style>

                <div className="relative z-10 mx-auto max-w-7xl">
                    <div className="products-hero-grid">
                        {/* Left — copy and calls to action */}
                        <div className="max-w-2xl text-left">
                            <h1
                                className="products-hero-rise text-4xl font-black leading-[1.08] tracking-tight text-[#3366AD] md:text-4xl lg:text-5xl"
                                style={{ animationDelay: '100ms' }}
                            >
                                On-Demand Product <br className="hidden lg:block" />
                                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">Development Company</span> in <br className="hidden lg:block" />
                                Hyderabad
                            </h1>

                            <p
                                className="products-hero-rise mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg"
                                style={{ animationDelay: '180ms' }}
                            >
                                Panacea IT services is a leading On-Demand Products Development Company in Hyderabad, specializing in building scalable, secure, and high-performance on-demand applications for startups, enterprises, and growing businesses.
                            </p>

                            <div
                                className="products-hero-rise mt-9 flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:w-auto"
                                style={{ animationDelay: '260ms' }}
                            >
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <button className="products-hero-lift group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:from-blue-700 hover:to-cyan-600 hover:shadow-xl hover:shadow-cyan-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto">
                                        Get Started
                                        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                                    </button>
                                </Link>
                                <Link
                                    href="#on-demand-product-development-services"
                                    className="products-hero-lift w-full rounded-xl border border-blue-200 bg-white px-8 py-3.5 font-semibold text-[#102A56] transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
                                >
                                    Mobile App Services
                                </Link>
                            </div>
                        </div>

                        {/* Right — laptop and smartphone product mockup */}
                        <div
                            className="products-hero-visual products-hero-slide relative mx-auto w-full"
                            style={{ animationDelay: '120ms' }}
                        >
                            <div className="products-hero-float relative">
                                <div className="relative aspect-[16/10] w-full">
                                    <Image
                                        src="/images/products-hero-on-demand.webp"
                                        alt="On-demand product development platform shown on a laptop and smartphone, with order management, delivery tracking, analytics and a customer ordering app"
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Statistics — preserved from the existing hero */}
                    <div className="relative z-10 mt-16">
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-16 w-full max-w-3xl mx-auto border-t border-blue-200 pt-10">
                            <div className="rounded-xl border border-[#D5E6F7] bg-[#F8FBFF] px-8 py-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md text-center">
                                <h3 className="text-4xl font-black text-[#3366AD] mb-2">2000+</h3>
                                <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Projects Delivered</p>
                            </div>
                            <div className="hidden md:block w-px h-16 bg-blue-200" />
                            <div className="rounded-xl border border-[#D5E6F7] bg-[#F8FBFF] px-8 py-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md text-center">
                                <h3 className="text-4xl font-black text-[#3366AD] mb-2">1000+</h3>
                                <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Global Clients</p>
                            </div>
                            <div className="hidden md:block w-px h-16 bg-blue-200" />
                            <div className="rounded-xl border border-[#D5E6F7] bg-[#F8FBFF] px-8 py-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md text-center">
                                <h3 className="text-4xl font-black text-[#3366AD] mb-2">14+</h3>
                                <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. OVERVIEW SECTION */}
            <section className="relative z-10 shrink-0 px-6 py-14 md:py-16">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] mb-6 tracking-tight">
                            What Are{" "}
                            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                                On-Demand Products?
                            </span>
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            On-demand products are digital platforms that allow users to request services or products instantly through mobile or web applications. As an experienced <span className="text-blue-500 font-semibold cursor-pointer underline decoration-blue-200 underline-offset-4">mobile app development company in Hyderabad</span>, we build customized solutions tailored to your industry and business model.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                "Ride-sharing apps", "Food delivery platforms", "Grocery delivery apps",
                                "Healthcare booking systems", "Home services applications", "",
                                "Logistics & courier platforms", "Marketplace applications"
                            ].filter(Boolean).map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                        <Check size={12} className="text-green-600" />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                            <Image src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop" alt="Team discussing" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 lg:-left-6 lg:right-auto right-6 bg-white py-3 px-6 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3">
                            <div className="text-yellow-500">⚡</div>
                            <span className="font-bold text-slate-900">Instant Delivery</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SERVICES SECTION */}
            <section
                id="on-demand-product-development-services"
                className="relative z-10 scroll-mt-28 px-6 py-14 md:py-16"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight">
                            Our On-Demand Product{" "}
                            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                                Development
                            </span>{" "}
                            Services
                        </h2>
                    </div>

                    {/* Horizontal flowing carousel */}
                    <ProductsCarousel />
                </div>
            </section>

            {/* 4. DOMAINS SECTION */}
            <section className="relative z-10 overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-[#E6F2FF] to-[#DCEBFF] px-6 py-14 md:py-16">
                <style jsx>{`
                    @keyframes industriesParticleDriftOne {
                        0%, 100% { opacity: 0.25; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.55; transform: translate3d(10px, -14px, 0); }
                    }
                    @keyframes industriesParticleDriftTwo {
                        0%, 100% { opacity: 0.2; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.5; transform: translate3d(-12px, 9px, 0); }
                    }
                    @keyframes industriesParticleDriftThree {
                        0%, 100% { opacity: 0.25; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.55; transform: translate3d(-8px, -12px, 0); }
                    }
                    @keyframes industriesParticleDriftFour {
                        0%, 100% { opacity: 0.2; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.5; transform: translate3d(9px, 11px, 0); }
                    }
                    @keyframes industriesParticleDriftFive {
                        0%, 100% { opacity: 0.2; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.45; transform: translate3d(7px, -10px, 0); }
                    }
                    .industries-particle-one { animation: industriesParticleDriftOne 12s ease-in-out infinite; }
                    .industries-particle-two { animation: industriesParticleDriftTwo 15s ease-in-out infinite 1s; }
                    .industries-particle-three { animation: industriesParticleDriftThree 18s ease-in-out infinite 2s; }
                    .industries-particle-four { animation: industriesParticleDriftFour 13s ease-in-out infinite 0.5s; }
                    .industries-particle-five { animation: industriesParticleDriftFive 16s ease-in-out infinite 1.5s; }
                    @media (prefers-reduced-motion: reduce) {
                        .industries-particle-one,
                        .industries-particle-two,
                        .industries-particle-three,
                        .industries-particle-four,
                        .industries-particle-five {
                            animation: none !important;
                        }
                    }
                `}</style>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                    <span className="industries-particle-one absolute left-[8%] top-[15%] h-1.5 w-1.5 rounded-full bg-blue-400/45 shadow-[0_0_14px_rgba(96,165,250,0.45)]" />
                    <span className="industries-particle-two absolute left-[29%] bottom-[18%] h-1 w-1 rounded-full bg-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.4)]" />
                    <span className="industries-particle-three absolute right-[17%] top-[22%] h-1.5 w-1.5 rounded-full bg-sky-400/40 shadow-[0_0_14px_rgba(56,189,248,0.45)]" />
                    <span className="industries-particle-four absolute right-[36%] bottom-[16%] h-1 w-1 rounded-full bg-blue-300/50 shadow-[0_0_12px_rgba(147,197,253,0.45)]" />
                    <span className="industries-particle-five absolute left-[57%] top-[48%] h-1 w-1 rounded-full bg-cyan-300/45 shadow-[0_0_12px_rgba(103,232,249,0.4)]" />
                </div>
                <div className="relative z-10 mx-auto max-w-[1560px] text-center">
                    <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-12">
                        Industries We{" "}
                        <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                            Serve
                        </span>
                    </h2>

                    <div className="mx-auto mb-10 grid w-full max-w-[1050px] auto-rows-fr grid-cols-1 gap-5 text-left md:grid-cols-2 lg:grid-cols-3">
                        {[
                            { Icon: Utensils, title: "Food & Restaurant", accent: "#C96A6A", soft: "#FCE4E5", softDark: "#F9D6D8" },
                            { Icon: HeartPulse, title: "Healthcare & Telemedicine", accent: "#3E9B7D", soft: "#DDF5EC", softDark: "#CDEEE2" },
                            { Icon: Truck, title: "Transportation & Logistics", accent: "#BE8A3C", soft: "#FFF0D6", softDark: "#FCE4C2" },
                            { Icon: ShoppingCart, title: "E-commerce & Retail", accent: "#8266C4", soft: "#EEE4FC", softDark: "#E3D4FA" },
                            { Icon: Home, title: "Beauty & Home Services", accent: "#3E96A8", soft: "#DDF5F8", softDark: "#CDEDF3" },
                            { Icon: GraduationCap, title: "Education & Skill Platforms", accent: "#4F82C8", soft: "#E1ECFF", softDark: "#D3E2FE" },
                        ].map(({ Icon, title, accent, soft, softDark }, index) => (
                            <article
                                key={title}
                                className="group relative isolate flex h-full min-h-[116px] items-center overflow-hidden rounded-3xl border border-blue-100 bg-white px-4 py-4 shadow-[0_8px_24px_rgba(27,65,112,0.08)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(27,65,112,0.13)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:px-5"
                            >
                                <svg
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-0 right-0 z-0 h-12 w-[58%]"
                                    viewBox="0 0 400 100"
                                    preserveAspectRatio="none"
                                >
                                    <defs>
                                        <linearGradient id={`industry-wave-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor={soft} stopOpacity="0.12" />
                                            <stop offset="100%" stopColor={softDark} stopOpacity="0.85" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M0 86 C78 82 128 48 203 56 C281 64 327 24 400 34 L400 100 L0 100 Z"
                                        fill={`url(#industry-wave-${index})`}
                                    />
                                    <path
                                        d="M0 86 C78 82 128 48 203 56 C281 64 327 24 400 34"
                                        fill="none"
                                        stroke={accent}
                                        strokeOpacity="0.2"
                                        strokeWidth="2"
                                    />
                                </svg>
                                <div className="relative z-10 flex w-full items-center gap-3">
                                    <div
                                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:h-16 sm:w-16"
                                        style={{ backgroundColor: soft }}
                                    >
                                        <Icon size={32} strokeWidth={1.7} style={{ color: accent }} aria-hidden="true" />
                                    </div>
                                    <div aria-hidden="true" className="h-10 w-px shrink-0 bg-blue-100 sm:h-12" />
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-base font-semibold leading-snug tracking-tight text-[#3366AD] lg:text-lg">
                                            {title}
                                        </h3>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <p className="text-slate-600 text-lg">
                        We provide tailored on-demand solutions for both startups and established enterprises in Hyderabad and beyond.
                    </p>
                </div>
            </section>

            {/* 5. OUR EDGE SECTION */}
            <section className="relative z-10 overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-[#EAF4FF] to-[#DCEBFF] px-8 py-14 md:px-12 md:py-16">
                <style jsx>{`
                    @keyframes edgeParticleFloat {
                        0%, 100% { opacity: 0.25; transform: translate3d(0, 0, 0); }
                        50% { opacity: 0.65; transform: translate3d(8px, -10px, 0); }
                    }
                    @keyframes edgeFeatureEnter {
                        from { opacity: 0; translate: 0 12px; }
                        to { opacity: 1; translate: 0 0; }
                    }
                    .edge-particle {
                        animation: edgeParticleFloat 8s ease-in-out infinite;
                    }
                    .edge-particle-two { animation-delay: -2s; }
                    .edge-particle-three { animation-delay: -4s; }
                    .edge-particle-four { animation-delay: -6s; }
                    .edge-feature-card {
                        animation: edgeFeatureEnter 500ms ease-out both;
                        animation-delay: var(--edge-card-delay);
                        border: 1.5px solid transparent;
                        background:
                            var(--edge-card-surface) padding-box,
                            linear-gradient(135deg, var(--edge-card-border-start), var(--edge-card-border-end)) border-box;
                        transition: transform 240ms ease, box-shadow 240ms ease;
                    }
                    .edge-feature-card::before {
                        content: "";
                        position: absolute;
                        inset: 1.5px;
                        z-index: 0;
                        border-radius: inherit;
                        background: var(--edge-card-hover-surface);
                        opacity: 0;
                        pointer-events: none;
                        transition: opacity 240ms ease;
                    }
                    .edge-feature-card:hover {
                        transform: translateY(-4px);
                        box-shadow: 0 12px 28px rgba(27, 65, 112, 0.14);
                    }
                    .edge-feature-card:hover::before {
                        opacity: 1;
                    }
                    .edge-feature-icon {
                        transition: transform 240ms ease;
                    }
                    .edge-feature-card:hover .edge-feature-icon {
                        transform: translateY(-1px) scale(1.05) rotate(-2deg);
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .edge-particle,
                        .edge-feature-card {
                            animation: none;
                        }
                        .edge-feature-card,
                        .edge-feature-icon {
                            transition: none;
                        }
                        .edge-feature-card::before {
                            transition: none;
                        }
                        .edge-feature-card:hover {
                            transform: none;
                        }
                        .edge-feature-card:hover .edge-feature-icon {
                            transform: none;
                        }
                    }
                `}</style>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <span className="edge-particle absolute left-[7%] top-[17%] h-2 w-2 rounded-full bg-blue-400/50" />
                    <span className="edge-particle edge-particle-two absolute left-[36%] top-[43%] h-1.5 w-1.5 rounded-full bg-cyan-400/50" />
                    <span className="edge-particle edge-particle-three absolute right-[14%] top-[15%] h-2 w-2 rounded-full bg-violet-400/45" />
                    <span className="edge-particle edge-particle-four absolute right-[6%] bottom-[23%] h-1.5 w-1.5 rounded-full bg-cyan-400/50" />
                </div>

                <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
                    <div>
                        <h2 className="mb-6 text-3xl font-black tracking-tight text-[#3366AD] sm:text-4xl lg:text-[42px]">
                            Why Choose Panacea IT services for <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                                On-Demand Development?
                            </span>
                        </h2>
                        <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            Our expertise ensures your on-demand platform is built for performance, growth, and long-term success. Explore our <span className="cursor-pointer border-b border-blue-200 pb-0.5 font-semibold text-blue-600 hover:text-blue-700">custom software development services</span> and <span className="cursor-pointer border-b border-blue-200 pb-0.5 font-semibold text-blue-600 hover:text-blue-700">cloud services for scalable apps</span>.
                        </p>
                    </div>

                    <div className="mx-2 grid auto-rows-fr gap-2.5">
                        {[
                            {
                                text: "Experienced development team",
                                Icon: Users,
                                accent: "#2563EB",
                                soft: "#DBEAFE",
                                borderStart: "#6ED4F0",
                                borderEnd: "#83AEFA",
                                surface: "linear-gradient(115deg, #EFF7FF 0%, #E7F3FF 100%)",
                                hoverSurface: "linear-gradient(115deg, #E8F3FF 0%, #DFF0FF 100%)",
                            },
                            {
                                text: "Agile & DevOps-driven process",
                                Icon: RefreshCw,
                                accent: "#DB2777",
                                soft: "#FCE7F3",
                                borderStart: "#C59AFF",
                                borderEnd: "#68C4F3",
                                surface: "linear-gradient(115deg, #FFF4F8 0%, #FCECF4 100%)",
                                hoverSurface: "linear-gradient(115deg, #FDECF4 0%, #FBE2EE 100%)",
                            },
                            {
                                text: "Scalable cloud infrastructure",
                                Icon: Server,
                                accent: "#0D9488",
                                soft: "#CCFBF1",
                                borderStart: "#56CDB9",
                                borderEnd: "#59C7DC",
                                surface: "linear-gradient(115deg, #EFFCF8 0%, #E6F9F4 100%)",
                                hoverSurface: "linear-gradient(115deg, #E6F9F4 0%, #DDF6EF 100%)",
                            },
                            {
                                text: "Secure & performance-optimized architecture",
                                Icon: Shield,
                                accent: "#0284C7",
                                soft: "#E0F2FE",
                                borderStart: "#61C5EA",
                                borderEnd: "#A38AF4",
                                surface: "linear-gradient(115deg, #F0F9FF 0%, #E5F5FF 100%)",
                                hoverSurface: "linear-gradient(115deg, #E6F5FF 0%, #DDF1FF 100%)",
                            },
                            {
                                text: "Transparent communication",
                                Icon: MessageSquare,
                                accent: "#7C3AED",
                                soft: "#EDE9FE",
                                borderStart: "#A78BFA",
                                borderEnd: "#78CCF2",
                                surface: "linear-gradient(115deg, #F7F4FF 0%, #F0ECFF 100%)",
                                hoverSurface: "linear-gradient(115deg, #F0ECFF 0%, #E9E3FF 100%)",
                            },
                            {
                                text: "Post-launch support & maintenance",
                                Icon: LifeBuoy,
                                accent: "#0F9F8F",
                                soft: "#DDF8F1",
                                borderStart: "#56C9D7",
                                borderEnd: "#84A8FA",
                                surface: "linear-gradient(115deg, #F0FCF9 0%, #E5F9F3 100%)",
                                hoverSurface: "linear-gradient(115deg, #E7F9F4 0%, #DDF6EF 100%)",
                            },
                        ].map((edge, index) => {
                            const Icon = edge.Icon;

                            return (
                                <article
                                    key={edge.text}
                                    className="edge-feature-card relative flex min-h-[60px] items-center gap-3 overflow-hidden rounded-3xl px-4 py-1 shadow-[0_8px_22px_rgba(27,65,112,0.08)]"
                                    style={{
                                        "--edge-card-border-start": edge.borderStart,
                                        "--edge-card-border-end": edge.borderEnd,
                                        "--edge-card-surface": edge.surface,
                                        "--edge-card-hover-surface": edge.hoverSurface,
                                        "--edge-card-delay": `${index * 70}ms`,
                                    } as React.CSSProperties}
                                >
                                    <div
                                        className="edge-feature-icon relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                                        style={{ backgroundColor: edge.soft }}
                                    >
                                        <Icon size={21} strokeWidth={2.1} style={{ color: edge.accent }} aria-hidden="true" />
                                    </div>
                                    <span className="relative z-10 min-w-0 flex-1 text-base font-semibold leading-snug text-slate-900 sm:text-lg">
                                        {edge.text}
                                    </span>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. DEVELOPMENT PROCESS SECTION */}
            <section className="relative z-10 overflow-hidden px-6 py-14 md:py-16">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-black text-[#3366AD] tracking-tight mb-12 md:mb-14">
                        Our{" "}
                        <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                            Development
                        </span>{" "}
                        Process
                    </h2>

                    <style>{`
                        .process-ribbon-card {
                            --r-base: #eaf2ff;
                            --r-light: #fafcff;
                            --r-dark: #c9dcf5;
                            --r-accent: #2563eb;
                            --r-accent-soft: #cfddfb;
                            position: relative;
                            width: 118px;
                            height: 270px;
                            flex: 0 0 auto;
                            scroll-snap-align: start;
                            filter: drop-shadow(0 20px 16px rgba(15, 23, 42, 0.13)) drop-shadow(0 3px 4px rgba(15, 23, 42, 0.08));
                            transition: transform 300ms ease, filter 300ms ease;
                        }
                        @media (min-width: 768px) {
                            .process-ribbon-card {
                                width: 100%;
                                max-width: 142px;
                                height: 285px;
                                flex: 1 1 0%;
                                justify-self: center;
                            }
                        }
                        @media (prefers-reduced-motion: no-preference) {
                            .process-ribbon-card {
                                opacity: 0;
                            }
                            .process-ribbons-revealed .process-ribbon-card {
                                opacity: 1;
                                animation-name: processRibbonRise, processRibbonFloat;
                                animation-duration: 700ms, var(--r-float-duration, 4.8s);
                                animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1), ease-in-out;
                                animation-delay: calc(var(--r-index, 0) * 135ms), var(--r-float-delay, 0s);
                                animation-iteration-count: 1, infinite;
                                animation-fill-mode: backwards, none;
                            }
                            .process-ribbon-card:hover {
                                transform: translateY(-5px);
                                filter:
                                    drop-shadow(0 30px 26px rgba(15, 23, 42, 0.2))
                                    drop-shadow(0 6px 8px rgba(15, 23, 42, 0.1))
                                    drop-shadow(0 0 18px color-mix(in srgb, var(--r-accent) 22%, transparent));
                            }
                        }
                        @keyframes processRibbonRise {
                            from {
                                opacity: 0;
                                transform: translateY(16px);
                            }
                            to {
                                opacity: 1;
                                transform: translateY(0);
                            }
                        }
                        @keyframes processRibbonFloat {
                            0%,
                            100% {
                                translate: 0 0;
                            }
                            50% {
                                translate: 0 -4px;
                            }
                        }
                        .process-ribbon-flap {
                            position: absolute;
                            inset: 0 0 auto 0;
                            z-index: 20;
                            display: flex;
                            height: 52px;
                            align-items: flex-start;
                            justify-content: center;
                            padding-top: 9px;
                            background:
                                linear-gradient(180deg, transparent 58%, rgba(255, 255, 255, 0.45) 62%, rgba(15, 23, 42, 0.1) 66%, transparent 71%),
                                linear-gradient(115deg, transparent 14%, rgba(255, 255, 255, 0.4) 44%, transparent 62%),
                                linear-gradient(180deg, var(--r-base) 0%, var(--r-base) 36%, var(--r-base) 64%, var(--r-dark) 100%);
                            clip-path: polygon(0 0, 100% 0, 100% 74%, 50% 100%, 0 74%);
                            filter: drop-shadow(0 5px 4px rgba(15, 23, 42, 0.12));
                            box-shadow:
                                inset 0 2px 0 rgba(255, 255, 255, 0.9),
                                inset 0 -14px 16px rgba(15, 23, 42, 0.12);
                        }
                        .process-ribbon-flap::before,
                        .process-ribbon-flap::after {
                            content: "";
                            position: absolute;
                            top: 0;
                            z-index: 2;
                            width: 15px;
                            height: 15px;
                            opacity: 0.95;
                            filter: drop-shadow(1px 1px 2px rgba(15, 23, 42, 0.18));
                        }
                        .process-ribbon-flap::before {
                            left: 0;
                            clip-path: polygon(0 0, 100% 0, 0 100%);
                            background: linear-gradient(135deg, var(--r-dark) 0%, var(--r-base) 30%, var(--r-light) 44%, rgba(255, 255, 255, 0.9) 49%, transparent 50%);
                        }
                        .process-ribbon-flap::after {
                            right: 0;
                            clip-path: polygon(0 0, 100% 0, 100% 100%);
                            background: linear-gradient(225deg, var(--r-dark) 0%, var(--r-base) 30%, var(--r-light) 44%, rgba(255, 255, 255, 0.9) 49%, transparent 50%);
                        }
                        .process-ribbon-number {
                            position: relative;
                            z-index: 3;
                            color: #183153;
                            font-size: 20px;
                            font-weight: 900;
                            letter-spacing: 0.14em;
                            line-height: 1;
                            text-shadow:
                                0 1px 0 rgba(255, 255, 255, 0.9),
                                0 -1px 1px rgba(15, 23, 42, 0.14);
                        }
                        .process-ribbon-body {
                            position: absolute;
                            top: 34px;
                            right: 0;
                            bottom: 0;
                            left: 0;
                            z-index: 0;
                            background:
                                linear-gradient(180deg, rgba(15, 23, 42, 0.07) 0%, rgba(15, 23, 42, 0) 12%, rgba(15, 23, 42, 0) 84%, rgba(15, 23, 42, 0.05) 100%),
                                linear-gradient(115deg, transparent 24%, rgba(255, 255, 255, 0.35) 47%, transparent 63%),
                                linear-gradient(90deg, var(--r-dark) 0%, var(--r-base) 9%, var(--r-light) 30%, var(--r-light) 50%, var(--r-light) 70%, var(--r-base) 91%, var(--r-dark) 100%);
                            clip-path: polygon(0 0, 100% 0, 100% calc(100% - 40px), 50% 100%, 0 calc(100% - 40px));
                            box-shadow:
                                inset 2px 0 3px rgba(255, 255, 255, 0.7),
                                inset -3px 0 5px rgba(15, 23, 42, 0.1),
                                inset 0 2px 2px rgba(255, 255, 255, 0.55),
                                inset 0 -18px 22px rgba(15, 23, 42, 0.08);
                            transition: box-shadow 300ms ease;
                        }
                        .process-ribbon-body::before,
                        .process-ribbon-body::after {
                            content: "";
                            position: absolute;
                            top: 0;
                            bottom: 40px;
                            width: 8px;
                            pointer-events: none;
                        }
                        .process-ribbon-body::before {
                            left: 0;
                            background: linear-gradient(90deg, rgba(15, 23, 42, 0.16), transparent);
                        }
                        .process-ribbon-body::after {
                            right: 0;
                            background: linear-gradient(270deg, rgba(15, 23, 42, 0.16), transparent);
                        }
                        .process-ribbon-card:hover .process-ribbon-body {
                            box-shadow:
                                inset 2px 0 3px rgba(255, 255, 255, 0.95),
                                inset -3px 0 5px color-mix(in srgb, var(--r-accent) 24%, transparent),
                                inset 0 2px 2px rgba(255, 255, 255, 0.7),
                                inset 0 -18px 22px rgba(15, 23, 42, 0.08);
                        }
                        .process-ribbon-band {
                            position: absolute;
                            top: 54px;
                            left: 50%;
                            z-index: 10;
                            width: 103%;
                            height: 54px;
                            transform: translateX(-50%);
                            border-radius: 40% 40% 28% 28% / 34% 34% 30% 30%;
                            background:
                                linear-gradient(115deg, transparent 24%, rgba(255, 255, 255, 0.35) 47%, transparent 64%),
                                linear-gradient(90deg, rgba(15, 23, 42, 0.16) 0%, rgba(255, 255, 255, 0.22) 18%, rgba(255, 255, 255, 0.06) 50%, rgba(255, 255, 255, 0.22) 82%, rgba(15, 23, 42, 0.16) 100%),
                                linear-gradient(180deg, var(--r-base) 0%, var(--r-base) 42%, var(--r-dark) 100%);
                            box-shadow:
                                inset 0 2px 0 rgba(255, 255, 255, 0.6),
                                inset 0 -10px 12px rgba(15, 23, 42, 0.18),
                                0 12px 16px rgba(15, 23, 42, 0.15),
                                0 3px 4px rgba(15, 23, 42, 0.1);
                        }
                        .process-ribbon-band::before {
                            content: "";
                            position: absolute;
                            top: 4px;
                            right: 14%;
                            left: 14%;
                            height: 10px;
                            border-radius: 50%;
                            background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0));
                            opacity: 0.45;
                        }
                        .process-ribbon-band::after {
                            content: "";
                            position: absolute;
                            right: 10%;
                            bottom: 3px;
                            left: 10%;
                            height: 10px;
                            border-radius: 50%;
                            background: linear-gradient(0deg, rgba(15, 23, 42, 0.16), rgba(15, 23, 42, 0));
                            opacity: 0.9;
                        }
                        .process-ribbon-medallion {
                            position: absolute;
                            top: 50%;
                            left: 50%;
                            display: flex;
                            width: 36px;
                            height: 36px;
                            transform: translate(-50%, -50%);
                            align-items: center;
                            justify-content: center;
                            border: 1px solid rgba(255, 255, 255, 0.7);
                            border-radius: 9999px;
                            color: var(--r-accent);
                            background: linear-gradient(160deg, var(--r-accent-soft) 0%, var(--r-dark) 100%);
                            background:
                                radial-gradient(circle at 36% 26%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 42%),
                                linear-gradient(160deg, color-mix(in srgb, var(--r-accent-soft) 80%, #ffffff) 0%, var(--r-accent-soft) 58%, color-mix(in srgb, var(--r-accent-soft) 80%, var(--r-dark)) 100%);
                            box-shadow:
                                0 0 0 1px rgba(15, 23, 42, 0.08),
                                inset 0 3px 5px rgba(15, 23, 42, 0.2),
                                inset 0 -2px 2px rgba(255, 255, 255, 0.7),
                                0 2px 4px rgba(15, 23, 42, 0.14);
                            transition: transform 300ms ease, box-shadow 300ms ease;
                        }
                        @media (prefers-reduced-motion: no-preference) {
                            .process-ribbon-card:hover .process-ribbon-medallion {
                                transform: translate(-50%, -50%) scale(1.08);
                            }
                        }
                        .process-ribbon-medallion svg {
                            transition: filter 300ms ease;
                        }
                        .process-ribbon-card:hover .process-ribbon-medallion {
                            box-shadow:
                                0 0 0 1px rgba(15, 23, 42, 0.08),
                                inset 0 3px 5px rgba(15, 23, 42, 0.2),
                                inset 0 -2px 2px rgba(255, 255, 255, 0.7),
                                0 2px 4px rgba(15, 23, 42, 0.14),
                                0 0 0 3px color-mix(in srgb, var(--r-accent) 16%, transparent),
                                0 0 16px color-mix(in srgb, var(--r-accent) 50%, transparent);
                        }
                        .process-ribbon-card:hover .process-ribbon-medallion svg {
                            filter: drop-shadow(0 0 5px color-mix(in srgb, var(--r-accent) 70%, transparent));
                        }
                        .process-ribbon-title {
                            position: absolute;
                            top: 108px;
                            right: 9px;
                            bottom: 56px;
                            left: 9px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            text-align: center;
                            color: #183153;
                            font-size: 12px;
                            font-weight: 700;
                            line-height: 1.35;
                            text-wrap: balance;
                            overflow-wrap: anywhere;
                            text-shadow: 0 1px 0 rgba(255, 255, 255, 0.65);
                        }
                        @media (min-width: 1024px) {
                            .process-ribbon-title {
                                font-size: 12.5px;
                            }
                        }
                        @media (max-width: 767px) {
                            .process-ribbon-title {
                                right: 7px;
                                left: 7px;
                                font-size: 11.5px;
                            }
                        }
                        .process-ribbon-tip {
                            position: absolute;
                            right: 0;
                            bottom: 0;
                            left: 0;
                            height: 40px;
                            clip-path: polygon(0 0, 100% 0, 50% 100%);
                            background:
                                linear-gradient(90deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.1) 46%, rgba(15, 23, 42, 0.04) 54%, rgba(15, 23, 42, 0.16) 100%),
                                linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(15, 23, 42, 0.04) 55%, rgba(15, 23, 42, 0.18) 100%);
                            pointer-events: none;
                        }
                    `}</style>

                    <div
                        ref={processGridRef}
                        className={`${processRevealed ? "process-ribbons-revealed " : ""}-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pt-2 pb-8 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-7 md:gap-2 md:overflow-visible md:px-0 md:pt-0 md:pb-0 lg:gap-3`}
                        tabIndex={0}
                        aria-label="Development process steps"
                    >
                        {[
                            { id: "01", icon: <Search size={18} />, title: "Requirement Analysis & Business Strategy", body: "#D6E5FF", light: "#E8F1FF", dark: "#B7CFF0", accent: "#4A7FC9", soft: "#E8F1FF" },
                            { id: "02", icon: <PenTool size={18} />, title: "UI/UX Design & Wireframing", body: "#C8EDEB", light: "#DFF6F3", dark: "#A6D9D5", accent: "#3F9B92", soft: "#DFF6F3" },
                            { id: "03", icon: <Database size={18} />, title: "Scalable Backend Development", body: "#DCE5F0", light: "#E9F0F8", dark: "#BFCEE0", accent: "#5F7893", soft: "#E9F0F8" },
                            { id: "04", icon: <Smartphone size={18} />, title: "Mobile & Web App Development", body: "#CDEDE1", light: "#E3F7EE", dark: "#AADBCB", accent: "#3F9B7C", soft: "#E3F7EE" },
                            { id: "05", icon: <Plug size={18} />, title: "API & Payment Integration", body: "#E4D9FA", light: "#F0E8FE", dark: "#CBB8EF", accent: "#8467C4", soft: "#F0E8FE" },
                            { id: "06", icon: <FlaskConical size={18} />, title: "Testing & Quality Assurance", body: "#D3E5F7", light: "#E7F1FC", dark: "#B4CFE9", accent: "#4E82C0", soft: "#E7F1FC" },
                            { id: "07", icon: <Rocket size={18} />, title: "Deployment & Post-Launch Support", body: "#D0EBDD", light: "#E5F7ED", dark: "#ADD8C4", accent: "#4F9273", soft: "#E5F7ED" }
                        ].map((step, index) => (
                            <div
                                key={index}
                                className="process-ribbon-card"
                                style={{
                                    "--r-base": step.body,
                                    "--r-light": step.light,
                                    "--r-dark": step.dark,
                                    "--r-accent": step.accent,
                                    "--r-accent-soft": step.soft,
                                    "--r-index": index,
                                    "--r-float-duration": `${4.5 + (index % 4) * 0.35}s`,
                                    "--r-float-delay": `${index * -0.6}s`,
                                } as React.CSSProperties}
                            >
                                <div className="process-ribbon-flap">
                                    <span className="process-ribbon-number">{step.id}</span>
                                </div>

                                <div className="process-ribbon-band">
                                    <div className="process-ribbon-medallion">{step.icon}</div>
                                </div>

                                <div className="process-ribbon-body">
                                    <span className="process-ribbon-title">{step.title}</span>
                                    <span className="process-ribbon-tip" aria-hidden="true" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. BOTTOM CTA SECTION */}
            <section className="relative z-10 py-8 pb-12 px-6 text-center">
                <div className={`${careersStyles.formCard} max-w-3xl mx-auto rounded-3xl px-6 py-7 md:px-10 md:py-8`}>
                    <div className={careersStyles.formTopAccent} aria-hidden="true" />
                    <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-transparent tracking-tight mb-2.5">
                        Launch Your On-Demand <br className="hidden md:block" />
                        Platform Today
                    </h2>

                    <p className="text-slate-600 text-sm md:text-base mb-6 max-w-xl mx-auto font-medium">
                        Partner with Panacea IT services for scalable, secure on-demand application development in Hyderabad.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                        <Link href="/contact" className="w-full sm:w-auto">
                            <button className={`${careersStyles.heroCta} w-full px-7 py-3 rounded-full text-sm text-white font-bold flex items-center justify-center gap-2 cursor-pointer`}>
                                Contact Us <ArrowRight size={16} />
                            </button>
                        </Link>
                        <button className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#22C55E] text-sm text-white font-bold flex items-center justify-center gap-2 hover:bg-[#16A34A] hover:-translate-y-0.5 transition-all shadow-md cursor-pointer">
                            App Support Services
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
