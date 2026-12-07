"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Sparkles,
  Globe,
  Server,
  Palette,
  TrendingUp,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import styles from "./SoftwareServicesBento.module.css";

function ServicesWaveBackdrop() {
  return (
    <div className={styles.heroWaveBg} aria-hidden="true">
      <svg
        className={styles.heroWaveSvg}
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ssbTopWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.82" />
            <stop offset="52%" stopColor="#e0f2fe" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#f8fbff" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="ssbMidWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eef6ff" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#e0e7ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="ssbBottomRibbon1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="ssbBottomRibbon2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8fbff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#e8f3ff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        {/* Soft pastel top-left silk wave */}
        <path
          d="M0 0 H420 C300 95 170 165 0 225 Z"
          fill="url(#ssbTopWave)"
        />
        <path
          d="M0 198 C155 135 268 70 392 0"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.75"
        />

        {/* Soft mid organic wash */}
        <path
          d="M0 325 C195 205 415 225 565 340 C755 480 1055 190 1440 235 V565 H0 Z"
          fill="url(#ssbMidWave)"
        />

        {/* Soft lower double-ribbon waves */}
        <path
          d="M0 578 C240 648 510 545 790 582 C1070 618 1265 688 1440 708 V820 H0 Z"
          fill="url(#ssbBottomRibbon1)"
        />
        <path
          d="M0 580 C240 650 510 547 790 584 C1070 620 1265 690 1440 710"
          fill="none"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="2"
        />
        <path
          d="M0 652 C310 725 615 632 940 660 C1185 682 1335 742 1440 765 V820 H0 Z"
          fill="url(#ssbBottomRibbon2)"
        />
      </svg>

      {/* Subtle architectural dot grids */}
      <span className={`${styles.dotMatrix} ${styles.dotMatrixTL}`} />
      <span className={`${styles.dotMatrix} ${styles.dotMatrixTR}`} />
    </div>
  );
}

function CardPatternArtwork({ index, accent }: { index: number; accent: string }) {
  switch (index) {
    case 0:
      // Applied AI & Automation: neural orbital rings + connected dots
      return (
        <svg className={styles.cardPatternSvg} viewBox="0 0 260 330" fill="none" aria-hidden="true">
          <circle cx="215" cy="265" r="92" stroke={accent} strokeOpacity="0.14" strokeWidth="1.2" />
          <circle cx="215" cy="265" r="62" stroke={accent} strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="215" cy="265" r="32" fill={accent} fillOpacity="0.08" />
          <path d="M135 235 L178 210 L225 232" stroke={accent} strokeOpacity="0.2" strokeWidth="1.1" />
          <circle cx="135" cy="235" r="3" fill={accent} fillOpacity="0.32" />
          <circle cx="178" cy="210" r="3.5" fill={accent} fillOpacity="0.38" />
          <circle cx="225" cy="232" r="3" fill={accent} fillOpacity="0.32" />
        </svg>
      );
    case 1:
      // Web Development & 3D: isometric geometric layers + sweeping curve
      return (
        <svg className={styles.cardPatternSvg} viewBox="0 0 260 330" fill="none" aria-hidden="true">
          <path
            d="M-10 285 C75 240 165 295 270 218 V340 H-10 Z"
            fill={accent}
            fillOpacity="0.07"
          />
          <path
            d="M-10 302 C80 262 175 305 270 245"
            stroke={accent}
            strokeOpacity="0.2"
            strokeWidth="1.25"
          />
          <rect x="168" y="218" width="54" height="54" rx="12" transform="rotate(14 168 218)" stroke={accent} strokeOpacity="0.16" strokeWidth="1.2" />
          <rect x="184" y="232" width="46" height="46" rx="10" transform="rotate(14 184 232)" fill={accent} fillOpacity="0.06" />
        </svg>
      );
    case 2:
      // Product Strategy & Design: architectural compass arcs + layered waves
      return (
        <svg className={styles.cardPatternSvg} viewBox="0 0 260 330" fill="none" aria-hidden="true">
          <path
            d="M-10 250 C65 215 155 278 270 228 V340 H-10 Z"
            fill={accent}
            fillOpacity="0.07"
          />
          <circle cx="220" cy="70" r="76" stroke={accent} strokeOpacity="0.11" strokeWidth="1.2" />
          <circle cx="220" cy="70" r="46" stroke={accent} strokeOpacity="0.15" strokeWidth="1.1" strokeDasharray="3 5" />
          <path d="M120 285 Q190 220 265 258" stroke={accent} strokeOpacity="0.2" strokeWidth="1.25" />
        </svg>
      );
    case 3:
      // UI/UX & Interaction Design: overlapping frosted rings + grid dots
      return (
        <svg className={styles.cardPatternSvg} viewBox="0 0 260 330" fill="none" aria-hidden="true">
          <circle cx="198" cy="252" r="56" fill={accent} fillOpacity="0.07" />
          <circle cx="232" cy="224" r="42" stroke={accent} strokeOpacity="0.18" strokeWidth="1.25" />
          <circle cx="164" cy="276" r="28" stroke={accent} strokeOpacity="0.14" strokeWidth="1.1" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={182 + c * 14}
                cy={196 + r * 14}
                r="1.4"
                fill={accent}
                fillOpacity="0.22"
              />
            ))
          )}
        </svg>
      );
    default:
      // Digital Marketing: ascending growth bars + upward smooth trend arc
      return (
        <svg className={styles.cardPatternSvg} viewBox="0 0 260 330" fill="none" aria-hidden="true">
          <rect x="148" y="256" width="14" height="44" rx="5" fill={accent} fillOpacity="0.08" />
          <rect x="170" y="238" width="14" height="62" rx="5" fill={accent} fillOpacity="0.1" />
          <rect x="192" y="216" width="14" height="84" rx="5" fill={accent} fillOpacity="0.12" />
          <rect x="214" y="190" width="14" height="110" rx="5" fill={accent} fillOpacity="0.15" />
          <path
            d="M134 252 Q180 236 232 178"
            stroke={accent}
            strokeOpacity="0.28"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="232" cy="178" r="3.5" fill={accent} fillOpacity="0.4" />
        </svg>
      );
  }
}

type ServiceItem = {
  title: string;
  tag: string;
  desc: string;
  icon: LucideIcon;
  accent: string;
  soft: string;
  glow: string;
  href: string;
  /** Desktop scroll-driven 3D stacked-deck → gentle circular arch spread */
  pose: {
    x: string;
    y: number;
    endY: number;
    rotateX: number;
    rotateY: number;
    endRotateY: number;
    rotateZ: number;
    endRotateZ: number;
    scale: number;
    startOpacity: number;
    range: [number, number];
    zIndex: number;
  };
};

const SERVICES: ServiceItem[] = [
  {
    title: "Applied AI & Automation",
    tag: "AI & ML",
    desc: "Production-ready generative AI, autonomous workflows, and intelligent automation tailored to your operations.",
    icon: Sparkles,
    accent: "#4f46e5",
    soft: "rgba(79, 70, 229, 0.12)",
    glow: "rgba(99, 102, 241, 0.24)",
    href: "/services",
    pose: {
      x: "216%",
      y: 0,
      endY: 28,
      rotateX: 10,
      rotateY: 16,
      endRotateY: 9,
      rotateZ: -2.4,
      endRotateZ: -5,
      scale: 0.98,
      startOpacity: 1,
      range: [0.0, 0.86],
      zIndex: 5,
    },
  },
  {
    title: "Web Development & 3D",
    tag: "Engineering",
    desc: "High-performance web applications, SaaS platforms, and interactive 3D experiences built for speed and scale.",
    icon: Globe,
    accent: "#2563eb",
    soft: "rgba(37, 99, 235, 0.12)",
    glow: "rgba(37, 99, 235, 0.24)",
    href: "/services",
    pose: {
      x: "108%",
      y: 4,
      endY: 8,
      rotateX: 8,
      rotateY: 11,
      endRotateY: 4,
      rotateZ: -1.1,
      endRotateZ: -2.2,
      scale: 0.96,
      startOpacity: 0.92,
      range: [0.04, 0.9],
      zIndex: 4,
    },
  },
  {
    title: "In-House Server",
    tag: "Infrastructure",
    desc: "Dedicated on-premise server setup, private data security, high-availability hosting, and 24/7 infrastructure management.",
    icon: Server,
    accent: "#0284c7",
    soft: "rgba(2, 132, 199, 0.12)",
    glow: "rgba(14, 165, 233, 0.24)",
    href: "/services",
    pose: {
      x: "0%",
      y: 8,
      endY: 0,
      rotateX: 6,
      rotateY: 5,
      endRotateY: 0,
      rotateZ: 0,
      endRotateZ: 0,
      scale: 0.94,
      startOpacity: 0.86,
      range: [0.07, 0.93],
      zIndex: 3,
    },
  },
  {
    title: "UI/UX & Interaction Design",
    tag: "Experience",
    desc: "Intuitive interfaces, scalable design systems, and fluid micro-interactions that elevate every touchpoint.",
    icon: Palette,
    accent: "#0891b2",
    soft: "rgba(8, 145, 178, 0.12)",
    glow: "rgba(6, 182, 212, 0.24)",
    href: "/services",
    pose: {
      x: "-108%",
      y: 12,
      endY: 8,
      rotateX: 5,
      rotateY: 2,
      endRotateY: -4,
      rotateZ: 1.2,
      endRotateZ: 2.2,
      scale: 0.91,
      startOpacity: 0.78,
      range: [0.1, 0.96],
      zIndex: 2,
    },
  },
  {
    title: "Digital Marketing",
    tag: "Growth",
    desc: "Data-driven SEO, AI search visibility, paid media campaigns, and conversion strategies that accelerate pipeline.",
    icon: TrendingUp,
    accent: "#0d9488",
    soft: "rgba(13, 148, 136, 0.12)",
    glow: "rgba(20, 184, 166, 0.24)",
    href: "/services",
    pose: {
      x: "-216%",
      y: 16,
      endY: 28,
      rotateX: 4,
      rotateY: -2,
      endRotateY: -9,
      rotateZ: 2.4,
      endRotateZ: 5,
      scale: 0.88,
      startOpacity: 0.7,
      range: [0.13, 1.0],
      zIndex: 1,
    },
  },
];

const STATS = [
  { value: 14, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 20, suffix: "+", label: "Industries Served" },
  { value: null, display: "24/7", label: "Support" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function StatValue({
  value,
  suffix,
  display,
  reduced,
}: {
  value?: number;
  suffix?: string;
  display?: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 70, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (display != null || value == null) return;
    if (reduced) {
      motionValue.set(value);
      return;
    }
    if (inView) motionValue.set(value);
  }, [display, inView, motionValue, reduced, value]);

  useEffect(() => {
    if (display != null || value == null) return;
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest).toLocaleString("en-US")}${suffix ?? ""}`;
      }
    });
  }, [display, springValue, suffix, value]);

  if (display) {
    return (
      <span ref={ref} className={styles.statValue}>
        {display}
      </span>
    );
  }

  return (
    <span ref={ref} className={styles.statValue}>
      {reduced ? `${value}${suffix ?? ""}` : `0${suffix ?? ""}`}
    </span>
  );
}

function GlassServiceCard({
  service,
  index,
  scrollProgress,
  enable3D,
  reduced,
}: {
  service: ServiceItem;
  index: number;
  scrollProgress: MotionValue<number>;
  enable3D: boolean;
  reduced: boolean;
}) {
  const Icon = service.icon;
  const { pose } = service;

  // Scroll-controlled stacked-deck → gentle circular arch spread (GPU transforms & opacity only)
  const x = useTransform(scrollProgress, pose.range, [pose.x, "0%"]);
  const y = useTransform(scrollProgress, pose.range, [pose.y, pose.endY]);
  const rotateX = useTransform(scrollProgress, pose.range, [pose.rotateX, 0]);
  const rotateY = useTransform(scrollProgress, pose.range, [pose.rotateY, pose.endRotateY]);
  const rotateZ = useTransform(scrollProgress, pose.range, [pose.rotateZ, pose.endRotateZ]);
  const scale = useTransform(scrollProgress, pose.range, [pose.scale, 1]);
  const opacity = useTransform(
    scrollProgress,
    [pose.range[0], Math.min(pose.range[0] + 0.45, pose.range[1])],
    [pose.startOpacity, 1]
  );

  // Subtle GPU-only 3D hover tilt (no React re-renders)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 24, mass: 0.4 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 24, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enable3D || reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltX.set(-py * 8);
    rawTiltY.set(px * 8);
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const cardInner = (
    <motion.div
      className={styles.cardTiltWrap}
      style={enable3D && !reduced ? { rotateX: tiltX, rotateY: tiltY } : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Link
        href={service.href}
        aria-label={`${service.title} — Explore service`}
        className={`${styles.card} ${styles.cardTint}`}
        style={
          {
            "--accent": service.accent,
            "--accent-soft": service.soft,
            "--accent-glow": service.glow,
          } as React.CSSProperties
        }
      >
        <CardPatternArtwork index={index} accent={service.accent} />
        <span className={styles.glassSpecular} aria-hidden />
        <span className={styles.cardAccentBar} aria-hidden />

        <div className={styles.cardTop}>
          <span className={styles.iconWrap}>
            <Icon size={21} strokeWidth={1.85} aria-hidden />
          </span>
          <span className={styles.cardTag}>{service.tag}</span>
        </div>

        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.desc}>{service.desc}</p>

        <span className={styles.explore} aria-hidden>
          <span className={styles.exploreLine}>Explore service</span>
          <span className={styles.exploreArrow}>
            <ArrowRight size={14} strokeWidth={2} />
          </span>
        </span>
      </Link>
    </motion.div>
  );

  if (enable3D && !reduced) {
    return (
      <motion.div
        className={styles.cardSlot}
        style={{
          x,
          y,
          rotateX,
          rotateY,
          rotateZ,
          scale,
          opacity,
          zIndex: pose.zIndex,
        }}
      >
        {cardInner}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={styles.cardSlot}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.08, ease }}
    >
      {cardInner}
    </motion.div>
  );
}

export default function SoftwareServicesBento() {
  const reduced = useReducedMotion() === true;
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLElement>(null);
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const headingVisible = headingInView || reduced;
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 98%", "start 46%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.3,
  });

  return (
    <section className={styles.section}>
      <ServicesWaveBackdrop />
      <div className="relative z-[1] mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className={styles.shell}>
          <div className={styles.glassBackdropRibbon} aria-hidden />

          <div className={styles.inner}>
            <motion.header
              ref={headingRef}
              className={styles.header}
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
                className={`${styles.heading} ${
                  headingInView && !reduced ? styles.headingVisible : ""
                }`}
              >
                Technology that moves your{" "}
                <span className={styles.gradText}>business forward.</span>
                <motion.span
                  className={styles.headingAccent}
                  aria-hidden
                  initial={reduced ? false : { scaleX: 0, opacity: 0 }}
                  animate={
                    headingVisible
                      ? { scaleX: 1, opacity: 1 }
                      : { scaleX: 0, opacity: 0 }
                  }
                  transition={{
                    duration: headingInView ? 0.7 : 0.2,
                    delay: headingInView && !reduced ? 0.22 : 0,
                    ease,
                  }}
                />
              </h2>
              <p className={styles.lead}>
                From applied AI to interactive 3D web platforms, we engineer scalable digital
                products designed around your business.
              </p>
            </motion.header>

            <div ref={stageRef} className={styles.stage3d}>
              <div className={styles.grid}>
                {SERVICES.map((service, index) => (
                  <GlassServiceCard
                    key={service.title}
                    service={service}
                    index={index}
                    scrollProgress={smoothProgress}
                    enable3D={isDesktop}
                    reduced={reduced}
                  />
                ))}
              </div>
            </div>

            <motion.div
              className={styles.stats}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.15, ease }}
            >
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  {"display" in stat ? (
                    <StatValue display={stat.display} reduced={reduced} />
                  ) : (
                    <StatValue value={stat.value} suffix={stat.suffix} reduced={reduced} />
                  )}
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className={styles.cta}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease }}
            >
              <p className={styles.ctaKicker}>Have a project in mind?</p>
              <p className={styles.ctaTitle}>Let&apos;s build something remarkable together.</p>
              <div className={styles.ctaRow}>
                <div className={styles.primaryWrap}>
                  <span className={styles.primaryGlow} aria-hidden />
                  <Link href="/services" className={styles.primaryBtn}>
                    Explore all services
                    <span className={styles.primaryArrow} aria-hidden>
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </div>
                <Link href="/contact" className={styles.secondaryBtn}>
                  Talk to an expert
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
