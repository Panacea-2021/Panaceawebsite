"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "./productData";
import styles from "./editorialShowcase.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_SCROLL_MS = 4000;

function WireframeWaveBackdrop() {
  const curves = Array.from({ length: 18 }, (_, i) => {
    const t = i / 17;
    const yStart = 540 - t * 240;
    const cx1 = 260 + t * 240;
    const cy1 = 440 - t * 420;
    const cx2 = 820 + t * 180;
    const cy2 = 120 + t * 210;
    const yEnd = 20 + t * 490;
    return `M -60 ${yStart} C ${cx1} ${cy1}, ${cx2} ${cy2}, 1480 ${yEnd}`;
  });

  return (
    <div className={styles.bgCanvas} aria-hidden="true">
      <svg className={styles.bgSvg} viewBox="0 0 1440 620" preserveAspectRatio="none">
        <defs>
          <linearGradient id="prodWireGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="prodWireGlow" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="prodRightArc" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        <g className={styles.wireGroup}>
          {curves.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke="url(#prodWireGrad)"
              strokeWidth="1.15"
            />
          ))}
          {[5, 12].map((idx, i) => (
            <path
              key={`pulse-${idx}`}
              d={curves[idx]}
              fill="none"
              stroke="url(#prodWireGlow)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className={styles.wirePulse}
              style={{ animationDelay: `${i * -5}s` }}
            />
          ))}
        </g>

        {/* Bold sweeping architectural arc on the far right edge like the reference */}
        <path
          d="M1370 -20 C1450 210 1420 440 1245 640 L1295 640 C1460 445 1485 210 1412 -20 Z"
          fill="url(#prodRightArc)"
        />
      </svg>
    </div>
  );
}

export default function ProductStack() {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.15 });
  const headingInView = useInView(headingRef, { once: false, amount: 0.25 });
  const headingVisible = headingInView || reduce;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isLocked, setIsLocked] = useState(false);

  const count = products.length;
  const autoPlaying = inView && !isLocked && !reduce && count > 1;

  const goTo = useCallback(
    (next: number) => {
      const wrapped = ((next % count) + count) % count;
      if (wrapped === index && isLocked) {
        // Unselecting the active locked tab immediately advances to the next card and resumes auto-cycling
        setIsLocked(false);
        setDirection(1);
        setIndex((index + 1) % count);
        return;
      }
      setIsLocked(true);
      setDirection(wrapped >= index ? 1 : -1);
      setIndex(wrapped);
    },
    [count, index, isLocked]
  );

  const goNext = useCallback(() => {
    setIsLocked(true);
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setIsLocked(true);
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % count);
    }, AUTO_SCROLL_MS);
    return () => window.clearTimeout(timer);
  }, [index, autoPlaying, count]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const active = products[index];
  const subLeft = active.supportingImages[0];
  const subRight = active.supportingImages[1];

  return (
    <section
      ref={sectionRef}
      id="products"
      className={styles.section}
      aria-labelledby="products-heading"
    >
      <WireframeWaveBackdrop />

      <div className={styles.inner}>
        {/* Compact Top Bar with Product Switcher */}
        <header className={styles.topRow}>
          <motion.div
            ref={headingRef}
            className={styles.topHeadingGroup}
            initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={
              headingVisible
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 18, filter: "blur(6px)" }
            }
            transition={{
              duration: headingInView ? 0.75 : 0.2,
              delay: headingInView && !reduce ? 0.12 : 0,
              ease: EASE,
            }}
          >
            <h2
              id="products-heading"
              className={`${styles.eyebrowHeading} ${
                headingInView && !reduce ? styles.eyebrowHeadingVisible : ""
              }`}
            >
              Our <span className={styles.eyebrowAccent}>Offerings</span>
            </h2>
            <p
              className={`${styles.sectionTitle} ${
                headingInView && !reduce ? styles.sectionTitleVisible : ""
              }`}
            >
              Products That Scale With Your Team
            </p>
          </motion.div>

          <div className={styles.tabsRow} role="tablist" aria-label="Products">
            {products.map((product, i) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => goTo(i)}
                className={`${styles.tabPill} ${i === index ? styles.tabPillActive : ""}`}
              >
                {product.title}
              </button>
            ))}
          </div>
        </header>

        {/* Main 2-Column Editorial Showcase */}
        <div
          className={styles.stage}
          role="region"
          aria-roledescription="carousel"
          aria-label="Product showcase"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              initial={reduce ? false : { opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -36 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
              className={styles.splitGrid}
            >
              {/* Left Column: Title, Copy, Features & White Explore Button */}
              <div className={styles.copyCol}>
                <p className={styles.category}>{active.category}</p>
                <h3 className={styles.productTitle}>{active.title}</h3>
                <p className={styles.description}>{active.description}</p>

                <div className={styles.features}>
                  {active.features.map((feat) => (
                    <span key={feat} className={styles.featureChip}>
                      {feat}
                    </span>
                  ))}
                </div>

                <Link
                  href="/services"
                  className={styles.exploreBtn}
                >
                  <span>Explore</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {/* Right Column: 3-Frame Overlapping Editorial Photo Collage */}
              <div className={styles.collageCol}>
                <motion.div
                  className={styles.mainPhotoFrame}
                  initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Image
                    src={active.imageUrl}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 960px) 62vw, 380px"
                    className={styles.photoImg}
                  />
                </motion.div>

                {subLeft && (
                  <motion.div
                    className={styles.subPhotoLeft}
                    initial={reduce ? false : { opacity: 0, x: -18, y: 18 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.1, ease: EASE }}
                  >
                    <Image
                      src={subLeft.src}
                      alt={subLeft.alt}
                      fill
                      sizes="(max-width: 960px) 40vw, 240px"
                      className={styles.photoImg}
                    />
                  </motion.div>
                )}

                {subRight && (
                  <motion.div
                    className={styles.subPhotoRight}
                    initial={reduce ? false : { opacity: 0, x: 18, y: -12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.52, delay: 0.16, ease: EASE }}
                  >
                    <Image
                      src={subRight.src}
                      alt={subRight.alt}
                      fill
                      sizes="(max-width: 960px) 36vw, 220px"
                      className={styles.photoImg}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress & Controls */}
        <div className={styles.nav}>
          <div className={styles.navMeta}>
            <span className={styles.counter} aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className={styles.progressTrack} aria-hidden="true">
              {autoPlaying ? (
                <motion.div
                  key={index}
                  className={styles.progressFill}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_SCROLL_MS / 1000, ease: "linear" }}
                />
              ) : (
                <div
                  className={styles.progressFill}
                  style={{ transform: `scaleX(${(index + 1) / count})` }}
                />
              )}
            </div>
          </div>

          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={goPrev}
              aria-label="Previous product"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className={styles.arrowBtn}
              onClick={goNext}
              aria-label="Next product"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
