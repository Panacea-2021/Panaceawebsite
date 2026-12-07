"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EASE, type Award } from "./data";
import styles from "./Awards.module.css";

function BadgeRing({ id }: { id: number }) {
  const rimId = `awardRim-${id}`;
  const coreId = `awardCore-${id}`;
  return (
    <svg viewBox="0 0 120 120" className={styles.badgeRing} aria-hidden>
      <defs>
        <linearGradient id={rimId} x1="12" y1="8" x2="108" y2="112">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#d8e2ee" />
          <stop offset="72%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#eef3f8" />
        </linearGradient>
        <radialGradient id={coreId} cx="42%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="56%" stopColor="#16366b" />
          <stop offset="100%" stopColor="#0b1a38" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="57" fill={`url(#${rimId})`} />
      <circle cx="60" cy="60" r="49" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
      <circle cx="60" cy="60" r="46" fill={`url(#${coreId})`} />
    </svg>
  );
}

export default function AwardCard({
  award,
  index,
  featured,
  reduceMotion,
  lit,
}: {
  award: Award;
  index: number;
  featured: boolean;
  reduceMotion: boolean;
  lit: boolean;
}) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.55,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: EASE,
      }}
    >
      <article
        className={`${styles.card} ${featured ? styles.cardFeatured : ""} ${
          lit ? styles.cardLit : ""
        }`}
      >
        <span className={styles.cardTopGlow} aria-hidden />
        <span className={styles.cardShine} aria-hidden />

        <div className={styles.cardInner}>
          <div className={`${styles.badgeWrap} ${reduceMotion ? styles.badgeStatic : ""}`}>
            <div className={styles.badgeGlow} aria-hidden />
            <div className={styles.badgeFace}>
              <BadgeRing id={award.id} />
              <div className={styles.badgeInner}>
                <Image
                  src={award.image}
                  alt={`${award.title} medal`}
                  fill
                  sizes="96px"
                  className={styles.badgeImage}
                />
              </div>
            </div>
          </div>

          <div className={styles.cardContent}>
            <p className={styles.year}>{award.year}</p>
            <span className={styles.categoryChip}>{award.category}</span>
            <h3 className={styles.cardTitle}>{award.title}</h3>
            <p className={styles.cardHighlight}>{award.highlight}</p>
            <p className={styles.cardDesc}>{award.description}</p>
          </div>
        </div>
      </article>
    </motion.div>
  );
}
