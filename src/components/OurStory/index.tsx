"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Award, Layers, MapPin, ShieldCheck } from "lucide-react";
import StoryIdentity from "./StoryIdentity";
import StoryContent from "./StoryContent";
import StoryMetricCard, { type StoryMetric } from "./StoryMetricCard";
import LightWaveDesign from "@/components/fx/LightWaveDesign";
import styles from "./OurStory.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

const STATS: StoryMetric[] = [
  {
    id: "projects",
    icon: Layers,
    value: 100,
    suffix: "+",
    label: "Projects delivered",
    accent: "pink",
  },
  {
    id: "years",
    icon: Award,
    value: 14,
    suffix: "+",
    label: "Years of excellence",
    accent: "blue",
  },
  {
    id: "iso",
    icon: ShieldCheck,
    display: "ISO",
    label: "Certified IT company",
    accent: "teal",
  },
  {
    id: "offices",
    icon: MapPin,
    value: 2,
    label: "Offices · Hyderabad & USA",
    accent: "amber",
  },
];

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.05, margin: "120px 0px" });
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const reduced = useReducedMotion() === true;
  const visible = inView || reduced;
  const headingVisible = headingInView || reduced;

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="our-story-heading"
    >
      <LightWaveDesign variant="a" />
      <div className={styles.wrap}>
        <motion.header
          ref={headingRef}
          className={styles.headingBlock}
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
            id="our-story-heading"
            className={`${styles.heading} ${
              headingInView && !reduced ? styles.headingVisible : ""
            }`}
          >
            Our <span className={styles.headingText}>Story</span>
          </h2>
        </motion.header>

        <motion.div
          className={styles.surface}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.55, delay: reduced ? 0 : 0.08, ease }}
        >
          {/* Flowing pastel lavender-blue → orchid → blush-pink double-wave backdrop */}
          <svg
            className={styles.waveBg}
            viewBox="0 0 1200 540"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="ourStoryWaveFill" x1="0%" y1="15%" x2="100%" y2="85%">
                <stop offset="0%" stopColor="#dde4fa" stopOpacity="0.96" />
                <stop offset="44%" stopColor="#f1e4f3" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#fde3e6" stopOpacity="0.96" />
              </linearGradient>
            </defs>
            <path
              d="M 0 0 H 360 C 445 78, 575 96, 725 46 C 885 -8, 1065 -4, 1200 96 V 428 C 1085 530, 910 542, 775 462 C 650 390, 515 376, 395 446 C 265 516, 110 492, 0 365 Z"
              fill="url(#ourStoryWaveFill)"
            />
          </svg>

          <div className={styles.layout}>
            <StoryIdentity visible={visible} reduced={reduced} />
            <StoryContent visible={visible} reduced={reduced} />

            <div className={styles.metricsWrap}>
              <ul className={styles.metrics}>
                {STATS.map((metric, index) => (
                  <StoryMetricCard
                    key={metric.id}
                    metric={metric}
                    index={index}
                    visible={visible}
                    reduced={reduced}
                    active={false}
                  />
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
