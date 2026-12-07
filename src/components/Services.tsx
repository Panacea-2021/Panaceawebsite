"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import LightWaveDesign from "@/components/fx/LightWaveDesign";
import ServiceShowcaseVisual, {
  type ShowcaseVisualId,
} from "@/components/ServiceShowcaseVisuals";
import styles from "./OurServicesSection.module.css";

type ShowcaseService = {
  id: ShowcaseVisualId;
  number: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  benefits: string[];
  href: string;
};

const SHOWCASE_SERVICES: ShowcaseService[] = [
  {
    id: "ai",
    number: "01",
    tabLabel: "AI & AUTOMATION",
    eyebrow: "01 · INTELLIGENT SYSTEMS",
    title: "AI & Automation",
    description:
      "Deploy practical generative AI, custom LLM integrations, and autonomous business workflows engineered for accuracy, speed, and enterprise security.",
    benefits: [
      "Custom LLM assistants & RAG knowledge pipelines",
      "End-to-end business workflow & process automation",
      "Predictive analytics & machine learning models",
      "Enterprise-grade data privacy & governance",
    ],
    href: "/services",
  },
  {
    id: "web",
    number: "02",
    tabLabel: "WEB DEVELOPMENT",
    eyebrow: "02 · MODERN WEB ENGINEERING",
    title: "Web Development",
    description:
      "Launch high-performance websites, SaaS platforms, and enterprise web portals built with modern frameworks for speed, SEO, and conversion.",
    benefits: [
      "Next.js, React & TypeScript production architectures",
      "Scalable SaaS platforms, CMS & enterprise portals",
      "Core Web Vitals optimization & technical SEO",
      "Secure API integrations & ongoing maintenance",
    ],
    href: "/services",
  },
  {
    id: "app",
    number: "03",
    tabLabel: "APP DEVELOPMENT",
    eyebrow: "03 · MOBILE EXPERIENCES",
    title: "App Development",
    description:
      "Build fast, intuitive iOS, Android, and cross-platform mobile applications designed to scale smoothly from launch to millions of users.",
    benefits: [
      "Native iOS (Swift) & Android (Kotlin) engineering",
      "Cross-platform Flutter & React Native delivery",
      "Offline-first sync, push alerts & real-time telemetry",
      "App Store / Play Store launch & post-release support",
    ],
    href: "/services",
  },
  {
    id: "uiux",
    number: "04",
    tabLabel: "UI/UX DESIGN",
    eyebrow: "04 · EXPERIENCE & DESIGN SYSTEMS",
    title: "UI/UX Design",
    description:
      "Transform complex workflows into intuitive, conversion-focused interfaces backed by user research, interactive prototyping, and scalable design systems.",
    benefits: [
      "User research, wireframing & interactive prototypes",
      "Reusable component libraries & Figma design systems",
      "Usability testing & conversion-led UX iteration",
      "WCAG-compliant accessible interfaces across devices",
    ],
    href: "/services",
  },
  {
    id: "cloud",
    number: "05",
    tabLabel: "CLOUD & DEVOPS",
    eyebrow: "05 · SCALABLE INFRASTRUCTURE",
    title: "Cloud & DevOps",
    description:
      "Modernize your infrastructure with automated CI/CD pipelines, resilient cloud architectures, and 24/7 monitoring built for zero-downtime scale.",
    benefits: [
      "AWS & Azure cloud architecture, migration & FinOps",
      "Automated CI/CD pipelines & containerized Kubernetes",
      "High-availability scaling & disaster recovery",
      "24/7 security hardening, logging & observability",
    ],
    href: "/services",
  },
  {
    id: "marketing",
    number: "06",
    tabLabel: "DIGITAL MARKETING",
    eyebrow: "06 · GROWTH & ACQUISITION",
    title: "Digital Marketing",
    description:
      "Turn visibility into measurable pipeline with data-driven SEO, AI search optimization, performance paid media, and conversion analytics.",
    benefits: [
      "Technical SEO, local SEO & AI search visibility",
      "High-intent Google Ads, Meta & LinkedIn campaigns",
      "Content strategy & conversion rate optimization",
      "Transparent attribution dashboards & ROI tracking",
    ],
    href: "/services",
  },
  {
    id: "software",
    number: "07",
    tabLabel: "SOFTWARE DEVELOPMENT",
    eyebrow: "07 · CUSTOM ENTERPRISE SYSTEMS",
    title: "Software Development",
    description:
      "Engineer bespoke enterprise applications, ERP/CRM platforms, and mission-critical backend systems tailored around your exact operational workflows.",
    benefits: [
      "Custom enterprise software & legacy modernization",
      "Microservices, secure REST/GraphQL APIs & databases",
      "Automated QA testing & security-first engineering",
      "Dedicated agile delivery teams & long-term SLAs",
    ],
    href: "/services",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const AUTO_DURATION_MS = 5000;

const OurServicesSection = () => {
  const reduced = useReducedMotion() === true;
  const titleId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-80px 0px" });
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const headingVisible = headingInView || reduced;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLocked, setIsLocked] = useState(false);

  const activeService = SHOWCASE_SERVICES[activeIndex];
  const totalCount = String(SHOWCASE_SERVICES.length).padStart(2, "0");
  const autoPlaying = !isLocked && inView && !reduced;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SERVICES.length);
    }, AUTO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoPlaying]);

  const selectTab = (nextIndex: number) => {
    if (nextIndex === activeIndex && isLocked) {
      // Clicking the already-locked active tab unlocks and resumes auto-cycling
      setIsLocked(false);
      return;
    }
    setIsLocked(true);
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((idx + 1) % SHOWCASE_SERVICES.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((idx - 1 + SHOWCASE_SERVICES.length) % SHOWCASE_SERVICES.length);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={titleId}
    >
      <LightWaveDesign variant="a" />

      <div className={styles.showcaseWrap}>
        {/* Header */}
        <motion.header
          ref={headingRef}
          className={styles.showcaseHeader}
          initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={
            headingVisible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 18, filter: "blur(6px)" }
          }
          transition={{
            duration: headingInView ? 0.75 : 0.2,
            delay: headingInView && !reduced ? 0.12 : 0,
            ease,
          }}
        >
          <h2
            id={titleId}
            className={`${styles.showcaseHeading} ${
              headingInView && !reduced ? styles.showcaseHeadingVisible : ""
            }`}
          >
            Our <span className={styles.showcaseHeadingAccent}>Services</span>
          </h2>
          <p className={styles.showcaseSubheading}>What We Do</p>
          <span className={styles.showcaseRule} aria-hidden="true" />
        </motion.header>

        {/* Horizontal Service Category Tabs with sliding gradient pill */}
        <div className={styles.tabsOuter}>
          <div
            className={styles.tabsList}
            role="tablist"
            aria-label="Service categories"
          >
            {SHOWCASE_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectTab(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTabPill"
                      className={styles.tabActiveBg}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                    />
                  )}
                  <span className={styles.tabNum}>{service.number}</span>
                  <span className={styles.tabName}>{service.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Segmented Progress Indicator + Animated Counter (01/07) */}
        <div className={styles.progressRow} aria-hidden="true">
          <div className={styles.progressTrack}>
            {SHOWCASE_SERVICES.map((service, idx) => {
              const isCurrent = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => selectTab(idx)}
                  className={styles.progressSeg}
                  aria-label={`Jump to ${service.title}`}
                >
                  <span
                    className={`${styles.progressFill} ${
                      isPassed
                        ? styles.progressFillPassed
                        : isCurrent && !autoPlaying
                          ? styles.progressFillActive
                          : ""
                    }`}
                  >
                    {isCurrent && autoPlaying && (
                      <motion.span
                        key={activeIndex}
                        className={styles.progressFillRunner}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_DURATION_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <span className={styles.progressCounter}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={activeService.number}
                initial={reduced ? false : { opacity: 0, y: direction > 0 ? 8 : -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? -8 : 8 }}
                transition={{ duration: reduced ? 0 : 0.22, ease }}
                className="inline-block"
              >
                {activeService.number}
              </motion.strong>
            </AnimatePresence>
            <span>/{totalCount}</span>
          </span>
        </div>

        {/* Large Interactive Content Panel with Directional Slide Transition */}
        <div
          id={`service-panel-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          className={styles.panel}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a, button")) return;
            setIsLocked((prev) => !prev);
          }}
        >
          {/* Subtle architectural pastel SVG background artwork inside the panel */}
          <svg
            className={styles.panelBgArt}
            viewBox="0 0 1160 460"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="servicePanelWave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.52" />
              </linearGradient>
              <linearGradient id="servicePanelWave2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            <path
              d="M0 330 C210 250 430 340 670 285 C860 242 1020 278 1160 225 V460 H0 Z"
              fill="url(#servicePanelWave1)"
            />
            <path
              d="M0 375 C260 315 510 385 780 335 C955 302 1070 330 1160 295 V460 H0 Z"
              fill="url(#servicePanelWave2)"
            />
            <path
              d="M540 315 C740 255 960 295 1160 225"
              fill="none"
              stroke="rgba(56, 189, 248, 0.28)"
              strokeWidth="1.4"
            />
            <circle cx="1075" cy="92" r="95" stroke="rgba(37, 99, 235, 0.1)" strokeWidth="1.2" fill="none" />
            <circle cx="1075" cy="92" r="58" stroke="rgba(2, 132, 199, 0.14)" strokeWidth="1.1" strokeDasharray="4 5" fill="none" />
            <circle cx="88" cy="76" r="64" stroke="rgba(79, 70, 229, 0.09)" strokeWidth="1.1" fill="none" />
          </svg>
          <span className={styles.panelDotGrid} aria-hidden="true" />
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeService.id}
              custom={direction}
              initial={
                reduced
                  ? false
                  : { opacity: 0, x: direction * 26, scale: 0.985 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -22, scale: 0.985 }
              }
              transition={{ duration: reduced ? 0 : 0.34, ease }}
              className={styles.panelGrid}
            >
              {/* Left Side: Active Service Animated Illustration */}
              <div className={styles.visualCol}>
                <ServiceShowcaseVisual id={activeService.id} reduced={reduced} />
              </div>

              {/* Right Side: Staggered Service Details */}
              <div className={styles.contentCol}>
                <motion.p
                  className={styles.panelEyebrow}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.04, ease }}
                >
                  {activeService.eyebrow}
                </motion.p>

                <motion.h3
                  className={styles.panelTitle}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08, ease }}
                >
                  {activeService.title}
                </motion.h3>

                <motion.p
                  className={styles.panelDesc}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12, ease }}
                >
                  {activeService.description}
                </motion.p>

                <motion.p
                  className={styles.benefitsHeading}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.16, ease }}
                >
                  WHAT YOU GET
                </motion.p>

                <ul className={styles.benefitsList}>
                  {activeService.benefits.map((benefit, bIdx) => (
                    <motion.li
                      key={benefit}
                      className={styles.benefitItem}
                      initial={reduced ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.18 + bIdx * 0.05,
                        ease,
                      }}
                    >
                      <span className={styles.benefitCheck} aria-hidden="true">
                        <Check size={13} strokeWidth={2.6} />
                      </span>
                      <span>{benefit}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  className={styles.panelActions}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.34, ease }}
                >
                  <Link href={activeService.href} className={styles.exploreLink}>
                    <span>Explore Service</span>
                    <span className={styles.exploreLinkArrow} aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Inline CTA */}
        <motion.div
          className={styles.lower}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduced ? 0 : 0.4, ease }}
        >
          <div className={styles.cta}>
            <p className={styles.ctaTitle}>
              Let&apos;s build something exceptional together.
            </p>
            <div className={styles.ctaWrap}>
              <span className={styles.ctaGlow} aria-hidden />
              <Link href="/contact" className={styles.ctaBtn}>
                Start a Project
                <span className={styles.ctaArrow} aria-hidden>
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurServicesSection;
