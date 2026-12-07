"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { portfolioProjects as projects } from "@/data/portfolioProjects";
import { productMedia } from "@/data/productMedia";
import {
  ArrowRight,
  Filter,
  ChevronDown,
} from "lucide-react";
import LightGridBackground from "@/components/fx/LightGridBackground";
import careersStyles from "@/app/careers/Careers.module.css";
import styles from "./Portfolio.module.css";

const categories = [
  "All Projects",
  "Web Development",
  "Mobile Applications",
  "UI/UX Design",
  "Enterprise Solutions",
];

type PortfolioCardVisual = {
  src: string;
  alt: string;
};

const unsplashCardImage = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1400&q=80`;

const portfolioCardVisuals: Record<string, PortfolioCardVisual> = {
  "stox-11": {
    src: unsplashCardImage("photo-1611974789855-9c2a0a7236a3"),
    alt: "Stock market chart and trading data on a display",
  },
  "hyderabad-party-rentals": {
    src: productMedia["party-rentals"].image,
    alt: productMedia["party-rentals"].alt,
  },
  "digi-akshara": {
    src: productMedia.elearning.image,
    alt: productMedia.elearning.alt,
  },
  bov: {
    src: unsplashCardImage("photo-1460925895917-afdab827c52f"),
    alt: "Business operations analytics dashboard on a computer",
  },
  "baba-car-wash": {
    src: productMedia["car-wash"].image,
    alt: productMedia["car-wash"].alt,
  },
  "brain-buzz": {
    src: unsplashCardImage("photo-1498050108023-c5249f4df085"),
    alt: "Laptop workspace for digital product design",
  },
  "mutual-funds": {
    src: productMedia["predictive-analytics"].image,
    alt: "Investment analytics dashboard with performance charts",
  },
  "omr-sheet": {
    src: productMedia.omr.image,
    alt: productMedia.omr.alt,
  },
  "child-care-management": {
    src: productMedia["child-care"].image,
    alt: productMedia["child-care"].alt,
  },
  evergreen: {
    src: unsplashCardImage("photo-1486406146926-c627a92ad1ab"),
    alt: "Modern commercial property exterior",
  },
};

const faqs = [
  {
    q: "What kind of projects does Panacea deliver?",
    a: "Panacea delivers web applications, mobile apps, and enterprise software solutions across industries such as finance, education, healthcare, logistics, and on-demand services.",
  },
  {
    q: "Can Panacea build a custom solution for my business?",
    a: "Yes. Panacea works with clients to design and build custom software tailored to specific business workflows, goals, and technical requirements.",
  },
  {
    q: "Do you provide post-launch support and maintenance?",
    a: "Panacea offers ongoing support and maintenance options. Specific scope and terms are agreed per project.",
  },
  {
    q: "How do I start a project with Panacea?",
    a: "You can reach out through the Contact page or the Start Your Project button below. Our team will schedule a discovery discussion to understand your requirements.",
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filtered =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      <LightGridBackground />

      {/* Hero */}
      <section className="relative z-10 overflow-hidden pt-32 pb-4 md:pt-40 md:pb-8 2xl:pt-[172px]">
        <div className="relative mx-auto max-w-[1714px] px-6 2xl:pl-[37px] 2xl:pr-0">
          <div className="grid -translate-y-6 items-center gap-12 lg:grid-cols-2 2xl:translate-y-0 2xl:grid-cols-[minmax(0,700px)_minmax(0,830px)] 2xl:justify-between 2xl:gap-0">
            <div>
              <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-[#2563EB] md:text-5xl lg:whitespace-nowrap lg:text-[3rem] xl:text-[3.5rem] 2xl:text-[4.25rem]">
                Our Work{" "}
                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                  Our Impact
                </span>
              </h1>
              <p className="mt-6 max-w-[700px] text-base font-medium leading-relaxed text-slate-600 md:text-lg 2xl:text-[1.375rem] 2xl:leading-[1.6]">
                Panacea IT Services designs and builds digital products that solve real business
                problems. Explore a selection of projects delivered across web, mobile, and
                enterprise platforms.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 2xl:mt-10">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#4f46e5] to-[#0284c7] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:-translate-y-0.5 2xl:px-8 2xl:py-[18px] 2xl:text-base"
                >
                  Start Your Project
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/85 px-7 py-3.5 text-sm font-bold text-slate-800 backdrop-blur-md transition-colors hover:bg-white 2xl:px-8 2xl:py-[18px] 2xl:text-base"
                >
                  View Projects
                </a>
              </div>
            </div>

            {/* Visual composition */}
            <div className={`relative block ${styles.heroVisual}`}>
              <div className="relative mx-auto aspect-[1.49/1] w-full max-w-[830px] 2xl:justify-self-end">
                <Image
                  src="/portfolio/portfolio-hero-reference.png"
                  alt="Portfolio hero visual with a laptop, tablet, smartphone, and four service labels"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 690px, 830px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Projects */}
      <section id="projects" className="relative z-10 pt-4 pb-10 md:pt-8 md:pb-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
                Featured{" "}
                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                A curated set of projects delivered by Panacea across web, mobile, and enterprise
                platforms.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Filter className="h-4 w-4" />
              <span>{filtered.length} project{filtered.length === 1 ? "" : "s"}</span>
            </div>
          </div>

          {/* Filter pills */}
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, idx) => {
                const visual = portfolioCardVisuals[project.slug] ?? {
                  src: project.cardImage ?? project.image!,
                  alt: `${project.name} project visual`,
                };
                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.4 }}
                    whileHover={{ y: -6 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/40 hover:shadow-[0_12px_40px_rgba(37,99,235,0.18)]"
                  >
                    {/* Image with overlay */}
                    <div className="relative aspect-[16/7] w-full overflow-hidden">
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07133a]/75 via-[#07133a]/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <span className="inline-flex items-center rounded-full bg-cyan-400/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-200 backdrop-blur-sm">
                          {project.category}
                        </span>
                        <h3 className="mt-2 text-xl font-black tracking-tight text-white drop-shadow-md">
                          {project.name}
                        </h3>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex flex-1 flex-col p-4">
                      <p className="flex-1 text-sm leading-relaxed text-slate-600">
                        A Panacea-delivered project in the {project.category.toLowerCase()} space.
                        Detailed case study available on request.
                      </p>

                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                      >
                        View Project
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="py-16 text-center text-slate-500">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* Project details note */}
      <section className="relative z-10 py-8 md:py-10">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-blue-50/40 p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl"
            />
            <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                  <h2 className="text-2xl font-black tracking-tight text-[#3366AD] md:text-3xl">
                    <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                      Project
                    </span>{" "}
                    Details
                  </h2>
                </div>
                <p className="mt-4 max-w-[720px] text-base leading-7 text-slate-600">
                  Detailed case studies covering project overview, business challenge, our solution,
                  technologies used, and final outcome are available on request. Please contact our
                  team to receive relevant project documentation.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-500 hover:to-cyan-400 md:self-auto"
              >
                Request project details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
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
            Let&apos;s discuss how Panacea can help you design, build, and launch your next digital
            product.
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

      {/* FAQ */}
      <section className="relative z-10 py-10 md:py-14">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Portfolio
              </span>{" "}
              Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-slate-600">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
