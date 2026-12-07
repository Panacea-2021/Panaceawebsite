"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Shield, Cpu, Activity, Globe, type LucideIcon } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import styles from "./TrustSection.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

type Feature = {
  key: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  side: "left" | "right";
  pos: "tl" | "bl" | "tr" | "br";
  accent: "blue" | "violet" | "pink" | "cyan";
};

const FEATURES: Feature[] = [
  {
    key: "iso",
    icon: Shield,
    title: "ISO & Compliance",
    desc: "Global security standards.",
    side: "left",
    pos: "tl",
    accent: "blue",
  },
  {
    key: "scale",
    icon: Cpu,
    title: "Scalable Architecture",
    desc: "Enterprise-ready growth.",
    side: "left",
    pos: "bl",
    accent: "violet",
  },
  {
    key: "perf",
    icon: Activity,
    title: "High Performance",
    desc: "Uptime & speed-focused.",
    side: "right",
    pos: "tr",
    accent: "pink",
  },
  {
    key: "partner",
    icon: Globe,
    title: "Digital Partner",
    desc: "Global 24/7 support.",
    side: "right",
    pos: "br",
    accent: "cyan",
  },
];

const METRICS = [
  { value: "99.9%", label: "Platform Reliability" },
  { value: "24/7", label: "Global Support" },
  { value: "10K+", label: "Users & Businesses" },
  { value: "Enterprise", label: "Ready Infrastructure" },
] as const;

const PARTICLES = [
  { top: "16%", left: "8%", size: 5, delay: "0s", dur: "18s", dx: "7px", dy: "-12px", color: "rgba(56,189,248,0.55)" },
  { top: "22%", left: "86%", size: 4, delay: "1.2s", dur: "21s", dx: "-8px", dy: "-10px", color: "rgba(129,140,248,0.5)" },
  { top: "64%", left: "6%", size: 3, delay: "0.7s", dur: "16s", dx: "6px", dy: "-14px", color: "rgba(251,113,133,0.45)" },
  { top: "72%", left: "90%", size: 6, delay: "2s", dur: "23s", dx: "-5px", dy: "-11px", color: "rgba(34,211,238,0.45)" },
  { top: "40%", left: "14%", size: 3, delay: "1.6s", dur: "19s", dx: "9px", dy: "-8px", color: "rgba(56,189,248,0.4)" },
  { top: "36%", left: "78%", size: 4, delay: "2.4s", dur: "17s", dx: "-7px", dy: "-13px", color: "rgba(129,140,248,0.4)" },
] as const;

const POS_CLASS: Record<Feature["pos"], string> = {
  tl: styles.cardTl,
  bl: styles.cardBl,
  tr: styles.cardTr,
  br: styles.cardBr,
};

const ACCENT_CLASS: Record<Feature["accent"], string> = {
  blue: styles.cardBlue,
  violet: styles.cardViolet,
  pink: styles.cardPink,
  cyan: styles.cardCyan,
};

type CardPlacement = {
  x: number;
  y: number;
  dx: number;
  dy: number;
};

type LayoutSeed = {
  baseAngle: number;
  angleJitter: number[];
  radialBias: number[];
  order: number[];
};

type RectBox = { x: number; y: number; w: number; h: number };

const SAFE_IMAGE_GAP = 24;
const CARD_GAP = 16;
const EDGE_PAD = 10;
const ANGLE_OFFSETS = [0, 0.14, -0.14, 0.28, -0.28, 0.44, -0.44, 0.62, -0.62];

function createRandomSeed(): LayoutSeed {
  const order = [0, 1, 2, 3];
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    baseAngle: Math.random() * Math.PI * 2,
    angleJitter: Array.from({ length: 4 }, () => (Math.random() - 0.5) * 0.52),
    radialBias: Array.from({ length: 4 }, () => 0.12 + Math.random() * 0.72),
    order,
  };
}

function boxesOverlap(a: RectBox, b: RectBox, gap: number): boolean {
  return !(
    a.x + a.w + gap <= b.x ||
    b.x + b.w + gap <= a.x ||
    a.y + a.h + gap <= b.y ||
    b.y + b.h + gap <= a.y
  );
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function computeCardPlacements(
  stageW: number,
  stageH: number,
  imgBox: RectBox,
  cardSizes: { w: number; h: number }[],
  seed: LayoutSeed,
): CardPlacement[] {
  const imgCx = imgBox.x + imgBox.w / 2;
  const imgCy = imgBox.y + imgBox.h / 2;
  const placed: RectBox[] = [];
  const results: CardPlacement[] = Array.from({ length: cardSizes.length }, () => ({
    x: EDGE_PAD,
    y: EDGE_PAD,
    dx: 0,
    dy: 20,
  }));

  seed.order.forEach((cardIndex, slotIndex) => {
    const { w: cardW, h: cardH } = cardSizes[cardIndex];
    const baseTheta = seed.baseAngle + slotIndex * (Math.PI / 2) + seed.angleJitter[slotIndex];
    const maxX = Math.max(EDGE_PAD, stageW - cardW - EDGE_PAD);
    const maxY = Math.max(EDGE_PAD, stageH - cardH - EDGE_PAD);

    let chosen: RectBox | null = null;
    let chosenAngle = baseTheta;

    for (const offset of ANGLE_OFFSETS) {
      const theta = baseTheta + offset;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      const halfW = imgBox.w / 2 + SAFE_IMAGE_GAP + cardW / 2;
      const halfH = imgBox.h / 2 + SAFE_IMAGE_GAP + cardH / 2;

      const tMinX = Math.abs(cos) > 1e-4 ? halfW / Math.abs(cos) : Infinity;
      const tMinY = Math.abs(sin) > 1e-4 ? halfH / Math.abs(sin) : Infinity;
      const tMin = Math.min(tMinX, tMinY);

      const roomX = cos >= 0 ? stageW - EDGE_PAD - cardW / 2 - imgCx : imgCx - EDGE_PAD - cardW / 2;
      const roomY = sin >= 0 ? stageH - EDGE_PAD - cardH / 2 - imgCy : imgCy - EDGE_PAD - cardH / 2;
      const tMaxX = Math.abs(cos) > 1e-4 ? roomX / Math.abs(cos) : Infinity;
      const tMaxY = Math.abs(sin) > 1e-4 ? roomY / Math.abs(sin) : Infinity;
      const tMax = Math.min(tMaxX, tMaxY);

      if (tMax < tMin) continue;

      const extra = Math.min(tMax - tMin, 76) * seed.radialBias[slotIndex];
      const t = tMin + extra;
      const candidate: RectBox = {
        x: clamp(imgCx + cos * t - cardW / 2, EDGE_PAD, maxX),
        y: clamp(imgCy + sin * t - cardH / 2, EDGE_PAD, maxY),
        w: cardW,
        h: cardH,
      };

      const hitsImage = boxesOverlap(candidate, imgBox, SAFE_IMAGE_GAP - 1);
      const hitsCard = placed.some((p) => boxesOverlap(candidate, p, CARD_GAP));
      if (!hitsImage && !hitsCard) {
        chosen = candidate;
        chosenAngle = theta;
        break;
      }
    }

    if (!chosen) {
      const fallbacks: RectBox[] = [
        { x: EDGE_PAD, y: EDGE_PAD, w: cardW, h: cardH },
        { x: maxX, y: EDGE_PAD, w: cardW, h: cardH },
        { x: EDGE_PAD, y: maxY, w: cardW, h: cardH },
        { x: maxX, y: maxY, w: cardW, h: cardH },
      ];
      chosen =
        fallbacks.find(
          (fb) =>
            !boxesOverlap(fb, imgBox, SAFE_IMAGE_GAP - 2) &&
            !placed.some((p) => boxesOverlap(fb, p, CARD_GAP - 2)),
        ) ?? fallbacks[slotIndex % fallbacks.length];
    }

    placed.push(chosen);
    results[cardIndex] = {
      x: Math.round(chosen.x),
      y: Math.round(chosen.y),
      dx: Math.round(Math.cos(chosenAngle) * 28),
      dy: Math.round(Math.sin(chosenAngle) * 28),
    };
  });

  return results;
}

function ConnectionLines({
  visible,
  reduced,
  cardRefs,
  imageRef,
  layoutKey,
}: {
  visible: boolean;
  reduced: boolean;
  cardRefs: React.MutableRefObject<(HTMLElement | null)[]>;
  imageRef: React.RefObject<HTMLDivElement | null>;
  layoutKey: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  const updatePaths = useCallback(() => {
    const svg = svgRef.current;
    const image = imageRef.current;
    if (!svg || !image) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const container = svg.parentElement;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const iRect = image.getBoundingClientRect();
    const ix = iRect.left + iRect.width / 2 - cRect.left;
    const iy = iRect.top + iRect.height / 2 - cRect.top;

    cardRefs.current.forEach((card, i) => {
      const path = svg.querySelector<SVGPathElement>(`#trust-path-${i}`);
      const nodeA = svg.querySelector<SVGCircleElement>(`#trust-node-a-${i}`);
      const nodeB = svg.querySelector<SVGCircleElement>(`#trust-node-b-${i}`);
      const motionEl = svg.querySelector<SVGElement>(`#trust-motion-${i}`);
      if (!card || !path) return;

      const aRect = card.getBoundingClientRect();
      const ax = aRect.left + aRect.width / 2 - cRect.left;
      const ay = aRect.top + aRect.height / 2 - cRect.top;

      const normX = Math.abs(ax - ix) / Math.max(1, iRect.width / 2);
      const normY = Math.abs(ay - iy) / Math.max(1, iRect.height / 2);

      let x1: number;
      let y1: number;
      let x2: number;
      let y2: number;
      let d: string;

      if (normX >= normY) {
        const fromLeft = ax < ix;
        x1 = fromLeft ? aRect.right - cRect.left + 2 : aRect.left - cRect.left - 2;
        y1 = ay;
        x2 = fromLeft ? iRect.left - cRect.left - 2 : iRect.right - cRect.left + 2;
        y2 = clamp(ay * 0.62 + iy * 0.38, iRect.top - cRect.top + 28, iRect.bottom - cRect.top - 28);
        const bulgeX = (x2 - x1) * 0.45;
        d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + bulgeX).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - bulgeX).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      } else {
        const fromTop = ay < iy;
        x1 = ax;
        y1 = fromTop ? aRect.bottom - cRect.top + 2 : aRect.top - cRect.top - 2;
        x2 = clamp(ax * 0.62 + ix * 0.38, iRect.left - cRect.left + 28, iRect.right - cRect.left - 28);
        y2 = fromTop ? iRect.top - cRect.top - 2 : iRect.bottom - cRect.top + 2;
        const bulgeY = (y2 - y1) * 0.45;
        d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + bulgeY).toFixed(1)}, ${x2.toFixed(1)} ${(y2 - bulgeY).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      nodeA?.setAttribute("cx", String(x1));
      nodeA?.setAttribute("cy", String(y1));
      nodeB?.setAttribute("cx", String(x2));
      nodeB?.setAttribute("cy", String(y2));
      motionEl?.querySelector("mpath")?.setAttribute("href", `#trust-path-${i}`);
    });
  }, [cardRefs, imageRef]);

  useEffect(() => {
    updatePaths();
    const ro = new ResizeObserver(updatePaths);
    const container = svgRef.current?.parentElement;
    if (container) ro.observe(container);
    window.addEventListener("resize", updatePaths);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePaths);
    };
  }, [updatePaths, visible, layoutKey]);

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(updatePaths, 140);
    const t2 = window.setTimeout(updatePaths, 460);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, [visible, layoutKey, updatePaths]);

  return (
    <svg
      ref={svgRef}
      className={styles.connections}
      aria-hidden
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.7s ease" }}
    >
      <defs>
        <linearGradient id="trustConnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(56,189,248,0.18)" />
          <stop offset="45%" stopColor="rgba(129,140,248,0.72)" />
          <stop offset="100%" stopColor="rgba(251,113,133,0.24)" />
        </linearGradient>
      </defs>
      {FEATURES.map((feature, i) => (
        <g key={feature.key}>
          <path
            id={`trust-path-${i}`}
            pathLength={1}
            className={`${styles.connectionPath} ${visible && !reduced ? styles.connectionPathReveal : ""}`}
            style={{ animationDelay: `${0.12 * i}s` }}
          />
          <circle id={`trust-node-a-${i}`} r="2.2" className={styles.endpoint} />
          <circle id={`trust-node-b-${i}`} r="2.2" className={styles.endpoint} />
          {!reduced && visible && (
            <circle r="2.4" className={styles.travelDot}>
              <animateMotion
                id={`trust-motion-${i}`}
                dur={`${6.4 + i * 0.55}s`}
                begin={`${i * 0.8}s`}
                repeatCount="indefinite"
              >
                <mpath href={`#trust-path-${i}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}
    </svg>
  );
}

export default function CompactTrustSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduced = prefersReducedMotion === true;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const seedRef = useRef<LayoutSeed | null>(null);

  const inView = useInView(sectionRef, { once: true, amount: 0.22, margin: "-48px 0px" });
  const visible = inView || reduced;
  const [linesVisible, setLinesVisible] = useState(false);
  const [placements, setPlacements] = useState<CardPlacement[] | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  const recalculatePlacements = useCallback(() => {
    const stage = stageRef.current;
    const image = imageRef.current;
    if (!stage || !image) return;

    if (window.matchMedia("(max-width: 1023px)").matches) {
      setIsDesktop(false);
      setPlacements(null);
      return;
    }

    setIsDesktop(true);
    if (!seedRef.current) {
      seedRef.current = createRandomSeed();
    }

    const sRect = stage.getBoundingClientRect();
    const iRect = image.getBoundingClientRect();
    if (sRect.width < 100 || iRect.width < 100) return;

    const imgBox: RectBox = {
      x: iRect.left - sRect.left,
      y: iRect.top - sRect.top,
      w: iRect.width,
      h: iRect.height,
    };

    const cardSizes = FEATURES.map((_, idx) => {
      const el = cardRefs.current[idx];
      const rect = el?.getBoundingClientRect();
      return {
        w: rect && rect.width > 120 ? rect.width : 236,
        h: rect && rect.height > 80 ? rect.height : 128,
      };
    });

    const next = computeCardPlacements(
      sRect.width,
      sRect.height,
      imgBox,
      cardSizes,
      seedRef.current,
    );
    setPlacements(next);
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(recalculatePlacements);
    const ro = new ResizeObserver(recalculatePlacements);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", recalculatePlacements);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", recalculatePlacements);
    };
  }, [recalculatePlacements]);

  useEffect(() => {
    if (!visible) return;
    const delay = reduced ? 80 : 720;
    const t = window.setTimeout(() => setLinesVisible(true), delay);
    return () => window.clearTimeout(t);
  }, [visible, reduced]);

  const layoutKey = placements
    ? placements.map((p) => `${p.x},${p.y}`).join("|")
    : "grid";

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="trust-heading"
    >
      <div className={styles.bg} aria-hidden>
        <span className={`${styles.orb} ${styles.orbCyan}`} />
        <span className={`${styles.orb} ${styles.orbViolet}`} />
        <span className={`${styles.orb} ${styles.orbPink}`} />
        <span className={styles.centerGlow} />
        <span className={styles.grid} />
        <span className={styles.dots} />
        <span className={styles.grain} />
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={styles.particle}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              ["--delay" as string]: p.delay,
              ["--dur" as string]: p.dur,
              ["--dx" as string]: p.dx,
              ["--dy" as string]: p.dy,
              ["--p" as string]: p.color,
            }}
          />
        ))}
      </div>
      <div className={styles.fadeTop} aria-hidden />
      <div className={styles.fadeBottom} aria-hidden />

      <div className={styles.wrap}>
        <header className={styles.header}>
          <div className={styles.headingGlow} aria-hidden />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, ease }}
          >
            <div id="trust-heading">
              <SectionTitle>Why Businesses Trust Us</SectionTitle>
            </div>
            <motion.span
              className={styles.underline}
              aria-hidden
              initial={reduced ? false : { scaleX: 0, opacity: 0 }}
              animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.7, delay: reduced ? 0 : 0.16, ease }}
            />
          </motion.div>
          <motion.p
            className={styles.lede}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: reduced ? 0 : 0.2, ease }}
          >
            Built for performance. Designed for scale. Trusted for results.
          </motion.p>
        </header>

        <div ref={stageRef} className={styles.stage}>
          <ConnectionLines
            visible={linesVisible && placements !== null}
            reduced={reduced}
            cardRefs={cardRefs}
            imageRef={imageRef}
            layoutKey={layoutKey}
          />

          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const placement = placements?.[index];
            const cardReady = !isDesktop || placement !== undefined;
            const showCard = visible && cardReady;
            const slideX = placement ? placement.dx : feature.side === "left" ? -28 : 28;
            const slideY = placement ? placement.dy : 14;

            return (
              <motion.article
                key={feature.key}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`${styles.card} ${POS_CLASS[feature.pos]} ${ACCENT_CLASS[feature.accent]}`}
                style={
                  placement
                    ? { left: `${placement.x}px`, top: `${placement.y}px` }
                    : undefined
                }
                tabIndex={0}
                initial={reduced ? false : { opacity: 0, x: slideX, y: slideY }}
                animate={
                  showCard
                    ? { opacity: 1, x: 0, y: 0 }
                    : { opacity: 0, x: slideX, y: slideY }
                }
                transition={{
                  duration: 0.65,
                  delay: reduced ? 0 : 0.2 + index * 0.09,
                  ease,
                }}
              >
                <span className={styles.cardGlow} aria-hidden />
                <span className={styles.iconWrap} aria-hidden>
                  <Icon size={18} strokeWidth={2} />
                </span>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.desc}</p>
                <span className={styles.cardAccent} aria-hidden />
              </motion.article>
            );
          })}

          <div className={styles.imageSlot}>
            <span className={styles.imageGlow} aria-hidden />
            <span className={`${styles.speck} ${styles.speckA}`} aria-hidden />
            <span className={`${styles.speck} ${styles.speckB}`} aria-hidden />
            <span className={`${styles.speck} ${styles.speckC}`} aria-hidden />
            <span className={`${styles.speck} ${styles.speckD}`} aria-hidden />
            <motion.div
              ref={imageRef}
              className={styles.imageFrame}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.75, delay: reduced ? 0 : 0.12, ease }}
            >
              <div className={styles.imageFloat}>
                <div className={styles.imageCrop}>
                  <Image
                    src="/whyBusinessTrustUs.png"
                    alt="Panacea IT Services team collaborating in a modern office, building secure and scalable software"
                    fill
                    sizes="(max-width: 720px) 92vw, (max-width: 1024px) 360px, 360px"
                    className={styles.image}
                  />
                  <span className={styles.imageOverlay} aria-hidden />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <ul className={styles.metrics}>
          {METRICS.map((metric, index) => (
            <motion.li
              key={metric.label}
              className={styles.metric}
              tabIndex={0}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: 0.55,
                delay: reduced ? 0 : 0.42 + index * 0.08,
                ease,
              }}
            >
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
