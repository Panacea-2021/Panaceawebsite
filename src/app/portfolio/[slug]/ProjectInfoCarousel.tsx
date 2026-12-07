"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./ProjectInfoCarousel.module.css";

const AUTO_ROTATION_MS = 2800;
const SWIPE_THRESHOLD = 48;
const INTERACTION_PAUSE_MS = 900;

export default function ProjectInfoCarousel({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);
  const total = cards.length;
  const [active, setActive] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const resumeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (total < 2 || interactionPaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, AUTO_ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [interactionPaused, reduceMotion, total]);

  useEffect(
    () => () => {
      if (resumeTimeout.current !== null) {
        window.clearTimeout(resumeTimeout.current);
      }
    },
    []
  );

  const pauseAfterInteraction = () => {
    setInteractionPaused(true);
    if (resumeTimeout.current !== null) {
      window.clearTimeout(resumeTimeout.current);
    }
    resumeTimeout.current = window.setTimeout(() => {
      setInteractionPaused(false);
      resumeTimeout.current = null;
    }, INTERACTION_PAUSE_MS);
  };

  const navigate = (direction: -1 | 1) => {
    setActive((current) => (current + direction + total) % total);
    pauseAfterInteraction();
  };

  const relativeOffset = (index: number) => {
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  };

  if (total === 0) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-label="Project information cards"
      aria-roledescription="carousel"
      onFocusCapture={pauseAfterInteraction}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          navigate(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          navigate(1);
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch" || event.pointerType === "pen") {
          pointerStartX.current = event.clientX;
          pauseAfterInteraction();
        }
      }}
      onPointerUp={(event) => {
        if (pointerStartX.current === null) return;
        const distance = event.clientX - pointerStartX.current;
        pointerStartX.current = null;
        if (distance > SWIPE_THRESHOLD) navigate(-1);
        if (distance < -SWIPE_THRESHOLD) navigate(1);
      }}
      onPointerCancel={() => {
        pointerStartX.current = null;
      }}
    >
      <div className={styles.stage}>
        {cards.map((card, index) => {
          const offset = relativeOffset(index);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          const positioned = distance <= 3;
          const interactive = distance <= 2;
          const horizontalOffset =
            offset === 0 ? 0 : Math.sign(offset) * (66 + (distance - 1) * 52);
          const scale = isActive ? 1.02 : distance === 1 ? 0.88 : distance === 2 ? 0.72 : 0.68;
          const rotateY = offset === 0 ? 0 : offset < 0 ? 12 : -12;
          const depth = isActive ? 20 : distance === 1 ? -12 : -42;
          const opacity = isActive ? 1 : distance === 1 ? 0.92 : distance === 2 ? 0.76 : 0;

          return (
            <div
              key={index}
              className={styles.slide}
              data-active={isActive}
              data-distance={distance}
              data-position={offset}
              aria-hidden={!isActive}
              aria-label={`Project information card ${index + 1} of ${total}`}
              aria-roledescription="slide"
              onClick={() => {
                if (!isActive) {
                  setActive(index);
                  pauseAfterInteraction();
                }
              }}
              style={{
                transform: `translateX(${horizontalOffset}%) translateY(${isActive ? -4 : distance * 5}px) translateZ(${depth}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: total - distance,
                pointerEvents: interactive ? "auto" : "none",
                filter: isActive ? "none" : `saturate(${distance === 1 ? 0.92 : 0.82})`,
                visibility: positioned ? "visible" : "hidden",
              }}
            >
              {card}
            </div>
          );
        })}

        <button
          type="button"
          className={`${styles.navButton} ${styles.previous}`}
          aria-label="Previous project information card"
          onClick={() => navigate(-1)}
          disabled={total < 2}
        >
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        <button
          type="button"
          className={`${styles.navButton} ${styles.next}`}
          aria-label="Next project information card"
          onClick={() => navigate(1)}
          disabled={total < 2}
        >
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>

      <span className={styles.visuallyHidden} aria-live="polite">
        Project information card {active + 1} of {total}
      </span>
    </div>
  );
}
