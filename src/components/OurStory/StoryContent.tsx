"use client";

import { motion } from "framer-motion";
import styles from "./OurStory.module.css";
import { companyProfile } from "@/data/companyProfile";

const ease = [0.22, 1, 0.36, 1] as const;

type StoryContentProps = {
  visible: boolean;
  reduced: boolean;
};

export default function StoryContent({ visible, reduced }: StoryContentProps) {
  const reveal = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 10 },
    animate: visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    transition: { duration: 0.45, delay: reduced ? 0 : delay, ease },
  });

  return (
    <div className={styles.content}>
      {companyProfile.introParagraphs.map((paragraph, index) => (
        <motion.p key={paragraph} className={styles.copy} {...reveal(0.2 + index * 0.1)}>
          {paragraph}
        </motion.p>
      ))}
    </div>
  );
}
