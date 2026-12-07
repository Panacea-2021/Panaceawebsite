import type { ReactNode } from "react";
import {
  Briefcase,
  Code2,
  Handshake,
  Layers,
  Lightbulb,
  Network,
  PackageCheck,
  Palette,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import styles from "./ProjectInfoCard.module.css";

const icons = {
  layers: Layers,
  delivery: PackageCheck,
  highlights: Sparkles,
  context: Briefcase,
  objectives: Target,
  approach: Route,
  architecture: Network,
  design: Palette,
  implementation: Code2,
  security: ShieldCheck,
  results: TrendingUp,
  future: Lightbulb,
  role: Handshake,
} as const;

type IconName = keyof typeof icons;
type ColorName =
  | "blue"
  | "orange"
  | "teal"
  | "purple"
  | "deepblue"
  | "deepteal"
  | "pink"
  | "coral";

export default function ProjectInfoCard({
  color = "blue",
  number,
  icon,
  title,
  eyebrow,
  children,
}: {
  color?: ColorName;
  number: string;
  icon: IconName;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const Icon = icons[icon];

  return (
    <article className={styles.card} data-color={color}>
      <span className={styles.iconContainer} data-icon={icon}>
        <Icon aria-hidden="true" size={24} strokeWidth={2} />
      </span>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
      <span className={styles.number}>{number}</span>
    </article>
  );
}
