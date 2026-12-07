import React from "react";
import { getPageContent, hireContent } from "@/data/companyContent";
import HeroSection from "@/components/sections/HeroSection";
import ResourceFeatureCards from "@/components/resources/ResourceFeatureCards";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ResourceFAQ from "@/components/resources/ResourceFAQ";
import CTASection from "@/components/sections/CTASection";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import LightGridBackground from "@/components/fx/LightGridBackground";
import styles from "./ResourcesDetail.module.css";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const content = getPageContent("hire", resolvedParams.slug);
    if (!content) return { title: 'Service Not Found' };
    return { title: `${content.title} | Panacea IT Services`, description: content.overview };
}

export async function generateStaticParams() {
    return Object.keys(hireContent).map((slug) => ({
        slug: String(slug),
    }));
}

export default async function HirePage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const content = getPageContent("hire", resolvedParams.slug);
    if (!content) notFound();

    const heroImageMap: Record<string, { src: string; w: number; h: number }> = {
        mobile: { src: "/aboutus.webp", w: 1600, h: 1066 },
        react: { src: "/ourservicesimage.webp", w: 5760, h: 2060 },
    };
    const heroImageInfo = heroImageMap[resolvedParams.slug] ?? { src: "/aboutus.webp", w: 1600, h: 1066 };

    const benefitsImageMap: Record<string, string> = {
        mobile: "/hire/why-hire-mobile.webp",
        react: "/hire/why-hire-mobile.webp",
    };
    const heroImage = heroImageInfo.src;
    const heroImageWidth = heroImageInfo.w;
    const heroImageHeight = heroImageInfo.h;

    const isMobileHire = true; // all hire pages use the Resources split hero
    const isMobileDeveloperPage = resolvedParams.slug === "mobile";

    return (
        <div className={`${styles.resourcesDetailPage} min-h-screen bg-white font-sans selection:bg-blue-500/30`}>
            <LightGridBackground />
            {isMobileHire ? (
                <section className={`relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 ${isMobileDeveloperPage ? styles.mobileHeroSection : ""}`}>
                    <div className="relative mx-auto max-w-7xl px-6">
                        <div className={`grid ${isMobileDeveloperPage ? "items-start" : "items-center"} lg:grid-cols-2 ${isMobileDeveloperPage ? styles.mobileHeroGrid : "gap-12"}`}>
                            <div className={isMobileDeveloperPage ? styles.mobileHeroCopy : ""}>
                                <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/40 bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    {content.subtitle}
                                </div>
                                <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                                    {content.title}
                                </h1>
                                <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
                                    {content.overview}
                                </p>
                                <div className="mt-8">
                                    <Link
                                        href="/contact"
                                        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/30 transition-all hover:from-cyan-400 hover:to-blue-500"
                                    >
                                        Let&apos;s Discuss
                                        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>

                            <div className="relative flex items-center justify-center">
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -left-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-3xl"
                                />
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -right-6 bottom-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
                                />
                                <div className={`relative z-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl ${isMobileDeveloperPage ? styles.mobileHeroImageFrame : ""}`}>
                                    <Image
                                        src={heroImage}
                                        alt={`${content.title} hero image`}
                                        width={heroImageWidth}
                                        height={heroImageHeight}
                                        className={`h-auto w-full max-w-[620px] rounded-2xl object-contain ${isMobileDeveloperPage ? styles.mobileHeroImage : ""}`}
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
            ) : (
                <HeroSection title={content.title} subtitle={content.subtitle} overview={content.overview} />
            )}
            <ResourceFeatureCards section={content.sections} centered={resolvedParams.slug === "mobile"} />
            <BenefitsSection
                benefits={content.sections.benefits}
                title="Why Hire From Us"
                image={benefitsImageMap[resolvedParams.slug] ?? "/hire/why-hire-mobile.webp"}
                imageAlt={`${content.title} team and services`}
            />
            <ProcessTimeline process={content.sections.process} />
            <ResourceFAQ faqs={content.sections.faqs} />
            <CTASection
                variant="resourceDetail"
                title={`Hire Expert ${content.title.replace('Hire ', '')}`}
            />
        </div>
    );
}
