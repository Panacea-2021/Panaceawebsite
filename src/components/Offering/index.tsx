"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import OfferingCard from "./OfferingCard";
import { offerings } from "./offeringData";
import LightWaveDesign from "@/components/fx/LightWaveDesign";
import styles from "./Offering.module.css";

const HEADING_LINES = [
  { text: "Boost And Lead With", accent: false },
  { text: "Technology Trends", accent: true },
] as const;

const PILLARS = [
  { value: "08+", label: "Core Capabilities" },
  { value: "99.9%", label: "Uptime Architecture" },
  { value: "24/7", label: "Enterprise Delivery" },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Offering() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(sectionRef, { margin: "120px" });
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const reduced = useReducedMotion() === true;
  const headingVisible = headingInView || reduced;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || !inView || hoveredIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % offerings.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced, inView, hoveredIndex]);

  const highlightedIndex = hoveredIndex ?? activeIndex;

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="offering-heading"
    >
      <LightWaveDesign variant="b" />

      {/* Architectural studio overlay with subtle motion */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.meshGlowPrimary} />
        <div className={styles.meshGlowSecondary} />
        <div className={styles.gridOverlay} />
        <span className={`${styles.scanLineH} ${styles.scanLineH1}`} />
        <span className={`${styles.scanLineH} ${styles.scanLineH2}`} />
        <span className={styles.scanLineV} />
        <div className={styles.topBeam} />
        <div className={styles.bottomBeam} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2
            ref={headingRef}
            id="offering-heading"
            className={`${styles.heading} ${
              headingInView && !reduced ? styles.headingVisible : ""
            }`}
          >
            {HEADING_LINES.map((line, idx) => (
              <motion.span
                key={line.text}
                className={
                  line.accent
                    ? `${styles.headingLine} ${styles.headingAccent}`
                    : styles.headingLine
                }
                initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={
                  headingVisible
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 18, filter: "blur(6px)" }
                }
                transition={{
                  duration: headingInView ? 0.75 : 0.2,
                  delay: headingInView && !reduced ? 0.08 + idx * 0.08 : 0,
                  ease: EASE,
                }}
              >
                {line.text}
              </motion.span>
            ))}
          </h2>

          <motion.p
            className={styles.subhead}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: reduced ? 0 : 0.3, ease: EASE }}
          >
            Empowering your digital journey with state-of-the-art engineering and
            design solutions tailored to scale your business in the modern technical era.
          </motion.p>

          <div className={styles.pillarsWrap}>
            <motion.span
              className={styles.pillarsRule}
              aria-hidden="true"
              initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: reduced ? 0 : 0.34, ease: EASE }}
            />
            <div className={styles.pillars}>
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  className={styles.pillar}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: reduced ? 0 : 0.38 + idx * 0.08,
                    ease: EASE,
                  }}
                >
                  <span className={styles.pillarValue}>{pillar.value}</span>
                  <span className={styles.pillarLabel}>{pillar.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.stage}>
          {/* Precision architectural orbital rings behind the capability matrix */}
          <div className={styles.orbitBackdrop} aria-hidden="true">
            <svg
              className={styles.orbitSvg}
              viewBox="0 0 600 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="offeringArcA" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.6" />
                  <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="offeringArcB" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.52" />
                  <stop offset="55%" stopColor="#6366f1" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="offeringArcC" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.48" />
                  <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>

              <circle
                cx="300"
                cy="300"
                r="272"
                stroke="rgba(37, 99, 235, 0.14)"
                strokeWidth="1"
                strokeDasharray="3 9"
              />
              <circle
                cx="300"
                cy="300"
                r="214"
                stroke="rgba(2, 132, 199, 0.16)"
                strokeWidth="1"
              />
              <circle
                cx="300"
                cy="300"
                r="148"
                stroke="rgba(99, 102, 241, 0.14)"
                strokeWidth="1"
                strokeDasharray="2 7"
              />

              <g className={styles.orbitSpinSlow}>
                <circle
                  cx="300"
                  cy="300"
                  r="272"
                  stroke="url(#offeringArcA)"
                  strokeWidth="2"
                  strokeDasharray="240 1500"
                  strokeLinecap="round"
                />
                <circle cx="300" cy="28" r="4" fill="#0284c7" />
                <circle cx="300" cy="28" r="11" fill="#38bdf8" opacity="0.22" />
                <circle cx="300" cy="572" r="3" fill="#2563eb" opacity="0.7" />
              </g>

              <g className={styles.orbitSpinReverse}>
                <circle
                  cx="300"
                  cy="300"
                  r="214"
                  stroke="url(#offeringArcB)"
                  strokeWidth="1.8"
                  strokeDasharray="190 1200"
                  strokeLinecap="round"
                />
                <circle cx="514" cy="300" r="3.5" fill="#2563eb" />
                <circle cx="514" cy="300" r="9.5" fill="#60a5fa" opacity="0.22" />
              </g>

              <g className={styles.orbitSpinInner}>
                <circle
                  cx="300"
                  cy="300"
                  r="148"
                  stroke="url(#offeringArcC)"
                  strokeWidth="1.5"
                  strokeDasharray="120 900"
                  strokeLinecap="round"
                />
                <circle cx="152" cy="300" r="2.8" fill="#0ea5e9" opacity="0.85" />
              </g>
            </svg>
          </div>

          <div className={styles.grid}>
            {offerings.map((item, index) => (
              <OfferingCard
                key={item.id}
                item={item}
                index={index}
                isActive={!reduced && highlightedIndex === index}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
