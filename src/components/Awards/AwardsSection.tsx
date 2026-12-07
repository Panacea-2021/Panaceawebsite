"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { motion, useInView, useReducedMotion } from "framer-motion";
import AwardsBackground from "./AwardsBackground";
import AwardCarousel from "./AwardCarousel";
import { EASE } from "./data";
import styles from "./Awards.module.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export default function AwardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { amount: 0.18, margin: "8% 0px" });
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const headingVisible = headingInView || reduceMotion;
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="awards-heading"
    >
      <AwardsBackground reduceMotion={reduceMotion} active={inView} />

      <div className={styles.inner}>
        <motion.header
          ref={headingRef}
          className={styles.header}
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={
            headingVisible
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 18, filter: "blur(6px)" }
          }
          transition={{
            duration: headingInView ? 0.75 : 0.2,
            delay: headingInView && !reduceMotion ? 0.12 : 0,
            ease: EASE,
          }}
        >
          <p className={styles.kicker}>Our Awards</p>
          <div className={styles.kickerDivider} aria-hidden>
            <span className={styles.kickerLine} />
            <span className={styles.kickerStar}>★</span>
            <span className={styles.kickerLine} />
          </div>
          <h2
            id="awards-heading"
            className={`${styles.heading} ${playfair.className} ${
              headingInView && !reduceMotion ? styles.headingVisible : ""
            }`}
          >
            A Legacy of <span className={styles.headingAccent}>Distinction</span>
          </h2>
          <p className={styles.subheading}>
            Recognizing creativity, craftsmanship, and ideas that leave a lasting
            mark.
          </p>
        </motion.header>

        <AwardCarousel reduceMotion={reduceMotion} inView={inView} />

        <motion.div
          className={styles.ctaWrap}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: EASE }}
        >
          <Link
            href="/awards"
            className={styles.cta}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const id = Date.now();
              setRipples((prev) => [
                ...prev,
                { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
              ]);
              window.setTimeout(() => {
                setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
              }, 700);
            }}
          >
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                className={styles.ctaRipple}
                style={{ left: ripple.x, top: ripple.y }}
                aria-hidden
              />
            ))}
            View All Achievements
            <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
