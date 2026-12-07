"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { IconType } from "react-icons";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaVuejs,
  FaAngular,
  FaSwift,
  FaAws,
  FaDocker,
  FaFigma,
  FaPython,
  FaGitAlt,
  FaJira,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiIonic,
  SiLaravel,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiKubernetes,
  SiAdobexd,
  SiTensorflow,
  SiOpenai,
  SiPostman,
  SiGoogleanalytics,
  SiGoogleads,
  SiGooglesearchconsole,
  SiMeta,
  SiSemrush,
  SiHubspot,
  SiMailchimp,
  SiCanva,
  SiFlutter,
  SiKotlin,
  SiAndroid,
  SiExpo,
  SiDart,
} from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import styles from "./Technologies.module.css";

const categories = [
  "Web Platform",
  "Mobile Apps",
  "Databases",
  "Cloud & DevOps",
  "UI/UX",
  "AI",
  "Digital Marketing",
  "Tools",
] as const;

type Category = (typeof categories)[number];

type TechItem = {
  name: string;
  icon: IconType;
  color: string;
};

const techData: Record<Category, TechItem[]> = {
  "Web Platform": [
    { name: "React Js", icon: FaReact, color: "#61DAFB" },
    { name: "Next Js", icon: SiNextdotjs, color: "#000000" },
    { name: "Node.js", icon: FaNodeJs, color: "#339933" },
    { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    { name: "Vue.js", icon: FaVuejs, color: "#4FC08D" },
    { name: "Angular", icon: FaAngular, color: "#DD0031" },
  ],
  "Mobile Apps": [
    { name: "React Native", icon: FaReact, color: "#61DAFB" },
    { name: "Flutter", icon: SiFlutter, color: "#02569B" },
    { name: "Swift", icon: FaSwift, color: "#F05138" },
    { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
    { name: "Ionic", icon: SiIonic, color: "#3880FF" },
    { name: "Android", icon: SiAndroid, color: "#3DDC84" },
    { name: "Expo", icon: SiExpo, color: "#000020" },
    { name: "Dart", icon: SiDart, color: "#0175C2" },
  ],
  Databases: [
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", icon: FaAws, color: "#FF9900" },
    { name: "Docker", icon: FaDocker, color: "#2496ED" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
  ],
  "UI/UX": [
    { name: "Figma", icon: FaFigma, color: "#F24E1E" },
    { name: "Adobe XD", icon: SiAdobexd, color: "#FF61F6" },
  ],
  AI: [
    { name: "Python", icon: FaPython, color: "#3776AB" },
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
    { name: "OpenAI", icon: SiOpenai, color: "#412991" },
  ],
  "Digital Marketing": [
    { name: "Google Analytics", icon: SiGoogleanalytics, color: "#E37400" },
    { name: "Google Ads", icon: SiGoogleads, color: "#4285F4" },
    { name: "Search Console", icon: SiGooglesearchconsole, color: "#458CF5" },
    { name: "Meta", icon: SiMeta, color: "#0082FB" },
    { name: "Semrush", icon: SiSemrush, color: "#FF642D" },
    { name: "HubSpot", icon: SiHubspot, color: "#FF7A59" },
    { name: "Mailchimp", icon: SiMailchimp, color: "#FFE01B" },
    { name: "Canva", icon: SiCanva, color: "#00C4CC" },
  ],
  Tools: [
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
    { name: "Jira", icon: FaJira, color: "#0052CC" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  ],
};

const EASE = [0.22, 1, 0.36, 1] as const;

function TechCard({
  tech,
  category,
  index,
  selected,
  reduce,
  onSelect,
}: {
  tech: TechItem;
  category: string;
  index: number;
  selected: boolean;
  reduce: boolean;
  onSelect: (name: string) => void;
}) {
  const Icon = tech.icon;

  return (
    <motion.article
      className={`${styles.card} ${selected ? styles.cardSelected : ""}`}
      style={{ "--i": index, "--logo": tech.color } as CSSProperties}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.88 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reduce ? 0.2 : 0.42,
        delay: reduce ? 0 : index * 0.07,
        ease: EASE,
      }}
      onClick={() => onSelect(tech.name)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(tech.name);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={tech.name}
      aria-pressed={selected}
    >
      <div className={styles.cardLift}>
        <div className={reduce ? undefined : styles.cardFloat}>
          <div
            className={styles.tooltip}
            role="tooltip"
            aria-hidden
          >
            <span className={styles.tooltipName}>{tech.name}</span>
            <span className={styles.tooltipMeta}>
              <span className={styles.tooltipCat}>{category}</span>
              <ArrowUpRight className={styles.tooltipArrow} strokeWidth={2.2} />
            </span>
          </div>

          <div className={styles.hexStack}>
            <span className={styles.hexGlow} aria-hidden />
            <div className={styles.hexStage} data-tech-hex>
              <span className={styles.hexBorder} aria-hidden />
              <span className={styles.hexFace} aria-hidden />
              <span className={styles.hexContent}>
                <span className={styles.logo}>
                  <Icon size={40} style={{ color: tech.color }} aria-hidden />
                </span>
              </span>
            </div>
          </div>

          <div className={styles.nameWrap}>
            <span className={styles.name}>{tech.name}</span>
            <ArrowUpRight className={styles.explore} strokeWidth={2.4} aria-hidden />
          </div>
          <span className={styles.activeDot} aria-hidden />
        </div>
      </div>
    </motion.article>
  );
}

export default function TechnologiesSection() {
  const [activeTab, setActiveTab] = useState<Category>("Web Platform");
  const [selected, setSelected] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectTimer = useRef<number | null>(null);
  const didCenterTab = useRef(false);

  const reduce = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { once: false, amount: 0.18 });

  const items = techData[activeTab];
  const count = items.length;

  useEffect(() => {
    const button = tabRefs.current[activeTab];
    const scroller = tabsRef.current;
    if (!button || !scroller) return;

    if (!didCenterTab.current) {
      didCenterTab.current = true;
      return;
    }

    const target =
      button.offsetLeft - (scroller.clientWidth - button.offsetWidth) / 2;

    scroller.scrollTo({
      left: Math.max(0, target),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeTab, reduce]);

  useEffect(() => {
    return () => {
      if (selectTimer.current) window.clearTimeout(selectTimer.current);
    };
  }, []);

  const onSelect = useCallback((name: string) => {
    setSelected(name);
    if (selectTimer.current) window.clearTimeout(selectTimer.current);
    selectTimer.current = window.setTimeout(() => setSelected(null), 1400);
  }, []);

  const reveal = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: inView ? { opacity: 1 } : { opacity: 0 }, transition: { duration: 0.25, delay: 0 } }
      : {
          initial: { opacity: 0, y: 18, filter: "blur(6px)" },
          animate: inView
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 18, filter: "blur(6px)" },
          transition: {
            duration: inView ? 0.75 : 0.2,
            delay: inView ? delay : 0,
            ease: EASE,
          },
        };

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${inView ? styles.isVisible : ""}`}
      aria-labelledby="technologies-heading"
    >
      <div className={styles.bgCanvas} aria-hidden>
        <span className={styles.bgMesh} />
        <span className={styles.centerGlow} />

        <span className={`${styles.particle} ${styles.dot} ${styles.p1}`} />
        <span className={`${styles.particle} ${styles.dot} ${styles.p2}`} />
        <span className={`${styles.particle} ${styles.spark} ${styles.p3}`} />
        <span className={`${styles.particle} ${styles.dot} ${styles.p4}`} />
        <span className={`${styles.particle} ${styles.spark} ${styles.p5}`} />
        <span className={`${styles.particle} ${styles.dot} ${styles.p6} ${styles.hideMobile}`} />
        <span className={`${styles.particle} ${styles.dot} ${styles.p7} ${styles.hideMobile}`} />
        <span className={`${styles.particle} ${styles.spark} ${styles.p8} ${styles.hideMobile}`} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <motion.div {...reveal(0.16)} id="technologies-heading">
            <SectionTitle
              className={styles.mainTitle}
              textClassName={`${styles.titleShimmer} ${inView && !reduce ? styles.shimmerOn : ""}`}
            >
              The technologies we use
            </SectionTitle>
          </motion.div>
        </header>

        <motion.div className={styles.navBlock} {...reveal(0.46)}>
          <div className={styles.tabsWrap}>
            <div
              ref={tabsRef}
              className={styles.tabs}
              role="tablist"
              aria-label="Technology categories"
            >
              {categories.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    ref={(node) => {
                      tabRefs.current[tab] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tech-category-indicator"
                        className={styles.tabIndicator}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 34 }
                        }
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <p className={styles.count} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span
                key={count}
                className={styles.countNum}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                {String(count).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            {count === 1 ? "Technology" : "Technologies"}
          </p>
        </motion.div>

        <div className={styles.stage} ref={stageRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className={styles.grid}
              role="tabpanel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: reduce ? 0.18 : 0.28, ease: EASE }}
            >
              {items.map((tech, index) => (
                <TechCard
                  key={tech.name}
                  tech={tech}
                  category={activeTab}
                  index={index}
                  selected={selected === tech.name}
                  reduce={reduce}
                  onSelect={onSelect}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
