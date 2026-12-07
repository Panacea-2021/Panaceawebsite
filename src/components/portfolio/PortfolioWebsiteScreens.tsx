import Image from "next/image";
import { getPortfolioWebsiteScreens } from "@/data/portfolioWebsiteScreens";
import styles from "./PortfolioWebsiteScreens.module.css";

export default function PortfolioWebsiteScreens({ slug }: { slug: string }) {
  const screens = getPortfolioWebsiteScreens(slug);
  if (screens.length === 0) return null;

  return (
    <div className={styles.showcase}>
      <p className="relative mb-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        Desktop website previews
      </p>
      <div
        className={styles.viewport}
        role="region"
        aria-label="Desktop website screen previews"
        tabIndex={0}
      >
        <div className={styles.track}>
          {[false, true].map((isDuplicate) => (
            <div
              key={String(isDuplicate)}
              className={styles.sequence}
              aria-hidden={isDuplicate}
            >
              {screens.map((screen, index) => (
                <article className={styles.card} key={screen.title}>
                  <div className={styles.imageFrame}>
                    <div className={styles.imageViewport}>
                      <Image
                        src={screen.src}
                        alt={isDuplicate ? "" : `${screen.title} desktop website preview for ${slug}`}
                        fill
                        sizes="(min-width: 1280px) 560px, (min-width: 768px) 42vw, 270px"
                        className={styles.image}
                      />
                    </div>
                  </div>
                  <div className={styles.caption}>
                    <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                    <div className={styles.captionText}>
                      <h3 className={styles.captionTitle}>{screen.title}</h3>
                      <p className={styles.captionDescription}>{screen.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
