import Image from "next/image";
import {
    Activity,
    Bell,
    CalendarDays,
    Check,
    FileText,
    Heart,
    MessageCircle,
    Package,
    Search,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
    Star,
    Truck,
    type LucideIcon,
} from "lucide-react";
import styles from "./ProductWhyChooseSection.module.css";

type ProductFeature = {
    title: string;
    desc: string;
};

const cardPalettes = [
    { tone: "blue", wave: "#C9DEFE", accent: "#2563EB" },
    { tone: "mint", wave: "#B7EEE4", accent: "#10B981" },
    { tone: "violet", wave: "#D9CEFA", accent: "#8B5CF6" },
    { tone: "orange", wave: "#FFE39B", accent: "#F97316" },
];

function iconForText(value: string): LucideIcon {
    const text = value.toLowerCase();

    if (/sign.?up|login|secure|safety|privacy|protect/.test(text)) return ShieldCheck;
    if (/search|filter|discover/.test(text)) return Search;
    if (/cart|checkout|payment|billing|invoice|purchase|order/.test(text)) return ShoppingCart;
    if (/track|route|delivery|driver|shipment|arrival/.test(text)) return Truck;
    if (/rating|review|feedback|quality/.test(text)) return Star;
    if (/notification|offer|alert|reminder/.test(text)) return Bell;
    if (/booking|schedule|appointment|calendar|slot|event/.test(text)) return CalendarDays;
    if (/message|chat|conversation|community|connect/.test(text)) return MessageCircle;
    if (/patient|health|doctor|medical|clinic|fitness|wellness/.test(text)) return Heart;
    if (/ai|automation|assistant|recommendation|smart/.test(text)) return Sparkles;
    if (/analytics|forecast|metric|report|data|insight|monitor/.test(text)) return Activity;
    if (/menu|catalog|listing|product|record|document|course/.test(text)) return FileText;
    if (/manage|admin|panel|workflow|staff|team|service/.test(text)) return Package;
    if (/food|restaurant|grocery|store/.test(text)) return ShoppingCart;

    return Check;
}

function splitBenefit(benefit: string) {
    const words = benefit.trim().split(/\s+/);
    const titleLength = Math.min(words.length, 3);

    return {
        title: words.slice(0, titleLength).join(" "),
        description: words.slice(titleLength).join(" "),
    };
}

export default function ProductWhyChooseSection({
    slug,
    productLabel,
    title,
    intro,
    features,
    benefits,
    image,
    imageAlt,
}: {
    slug: string;
    productLabel: string;
    title: string;
    intro: string;
    features: ProductFeature[];
    benefits?: string[];
    image: string;
    imageAlt: string;
}) {
    const callouts = benefits?.slice(0, 3) ?? [];

    return (
        <section className={styles.section} aria-labelledby={`why-choose-${slug}`}>
            <div className={styles.container}>
                <div className={styles.copy}>
                    <span className={styles.eyebrow}>{productLabel} Development</span>
                    <h2 className={styles.heading} id={`why-choose-${slug}`}>{title}</h2>
                    <p className={styles.intro}>{intro}</p>

                    <div className={styles.featureGrid}>
                        {features.slice(0, 4).map((feature, index) => {
                            const palette = cardPalettes[index % cardPalettes.length];
                            const Icon = iconForText(feature.title);

                            return (
                                <article className={styles.featureCard} key={`${feature.title}-${index}`}>
                                    <svg className={styles.wave} aria-hidden="true" viewBox="0 0 400 80" preserveAspectRatio="none">
                                        <path
                                            d="M0 54 C70 80 125 15 205 42 C282 69 322 18 400 50 L400 80 L0 80 Z"
                                            fill={palette.wave}
                                            fillOpacity="0.9"
                                        />
                                        <path
                                            d="M0 54 C70 80 125 15 205 42 C282 69 322 18 400 50"
                                            fill="none"
                                            stroke={palette.accent}
                                            strokeOpacity="0.38"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                    <span className={`${styles.featureIcon} ${styles[palette.tone]}`}>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </article>
                            );
                        })}
                    </div>

                    {benefits && benefits.length > 0 && (
                        <ul className={styles.benefitList}>
                            {benefits.map((benefit, index) => (
                                <li key={`${benefit}-${index}`}><Check aria-hidden="true" /><span>{benefit}</span></li>
                            ))}
                        </ul>
                    )}
                </div>

                <div
                    className={styles.visualStage}
                    role="group"
                    aria-label={`${productLabel} product visual`}
                >
                    <div className={styles.visualGlow} aria-hidden="true" />
                    <div className={styles.visualPhoto}>
                        <Image
                            src={image}
                            alt={imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className={styles.productImage}
                        />
                    </div>
                    {callouts.map((benefit, index) => {
                        const { title: calloutTitle, description } = splitBenefit(benefit);
                        const Icon = iconForText(benefit);
                        const position = [styles.calloutTop, styles.calloutMiddle, styles.calloutBottom][index];

                        return (
                            <div className={`${styles.callout} ${position}`} key={`${benefit}-${index}`}>
                                <span className={styles.calloutIcon}><Icon aria-hidden="true" /></span>
                                <span className={styles.calloutCopy}>
                                    <strong>{calloutTitle}</strong>
                                    {description && <small>{description}</small>}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
