import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BatteryFull,
    BadgeCheck,
    Bell,
    Heart,
    Home,
    Search,
    Signal,
    UserRound,
    Wifi,
} from "lucide-react";
import type { CSSProperties } from "react";
import {
    foodDeliveryImageAssets,
    productShowcaseAssets,
} from "./ProductAppScreenAssets";
import type { ProductShowcaseImage } from "./ProductAppScreenAssets";
import {
    productScreenPalettes,
    productShowcaseStories,
} from "./ProductAppScreenStories";
import type { ProductShowcaseStory } from "./ProductAppScreenStories";
import styles from "./ProductOverviewSection.module.css";

type ProductOverviewSectionProps = {
    slug: string;
    productName: string;
    featureDescription: string;
    overview: string;
};

const foodDeliveryStory: ProductShowcaseStory = {
    search: "Restaurants, dishes...",
    filters: ["Popular", "Pizza", "Healthy"],
    section: "Popular near you",
    items: [
        { title: "House special biryani", detail: "Saffron Kitchen · 25–35 min", value: "$14.50" },
        { title: "Garden salad bowl", detail: "Fresh greens · made to order", value: "$9.00" },
    ],
    selection: "Saffron Kitchen",
    selectionDetail: "Indian · North Indian · Biryani",
    schedule: "Delivery in 25–35 min",
    selectedTime: "25–35 min",
    location: "Hyderabad",
    status: "Order updates available",
    amount: "$14.50",
    reference: "Order preview",
    action: "View menu",
};

function getOverviewImage(slug: string): ProductShowcaseImage | null {
    if (slug === "influencers") return null;

    const image = slug === "food-delivery"
        ? foodDeliveryImageAssets["restaurant-meal"]
        : productShowcaseAssets[slug]?.[0];

    if (!image) throw new Error(`Product overview image is not configured for "${slug}".`);
    return image;
}

function getOverviewStory(slug: string): ProductShowcaseStory {
    const story = slug === "food-delivery"
        ? foodDeliveryStory
        : productShowcaseStories[slug];

    if (!story) throw new Error(`Product overview screen is not configured for "${slug}".`);
    return story;
}

function firstTwoSentences(text: string) {
    const sentences = text.match(/[^.!?]+[.!?]+/g);
    return sentences ? sentences.slice(0, 2).join(" ").trim() : text;
}

function InfluencerMarketplaceVisual({ story }: { story: ProductShowcaseStory }) {
    const campaignName = story.selection.split(" · ")[0];

    return (
        <div className={styles.creatorMarketplace}>
            <div className={styles.creatorProfile}>
                <span className={styles.creatorAvatar}>AC</span>
                <span className={styles.creatorIdentity}>
                    <b>{story.items[0].title}</b>
                    <small>Creator profile</small>
                </span>
                <BadgeCheck aria-hidden="true" />
            </div>
            <div className={styles.creatorDetails}>
                <small>NICHE · AUDIENCE · RATING</small>
                <b>{story.items[0].detail}</b>
            </div>
            <div className={styles.campaignBrief}>
                <small>CAMPAIGN BRIEF</small>
                <b>{campaignName}</b>
                <span>{story.selectionDetail}</span>
            </div>
        </div>
    );
}

function OverviewPhone({
    slug,
    productName,
    image,
    story,
    accent,
}: {
    slug: string;
    productName: string;
    image: ProductShowcaseImage | null;
    story: ProductShowcaseStory;
    accent: string;
}) {
    return (
        <div
            className={styles.phoneFrame}
            style={{ "--screen-accent": accent } as CSSProperties}
            role="img"
            aria-label={`${productName} illustrative mobile app screen featuring ${story.items[0].title}`}
        >
            <div className={styles.phoneScreen}>
                <div className={styles.statusBar} aria-hidden="true">
                    <span />
                    <span className={styles.dynamicIsland} />
                    <span className={styles.statusIcons}><Signal /><Wifi /><BatteryFull /></span>
                </div>
                <div className={styles.appHeader}>
                    <span className={styles.brandMark}>{productName.slice(0, 1)}</span>
                    <b>{productName}</b>
                    <Bell aria-hidden="true" />
                </div>
                <div className={styles.appContent}>
                    <div className={styles.screenHeading}>
                        <small>{story.section}</small>
                        <h3>{slug === "influencers" ? "Find a creator" : story.selection}</h3>
                    </div>
                    <div className={styles.searchBox}>
                        <Search aria-hidden="true" />
                        <span>{story.search}</span>
                    </div>
                    <div className={styles.categoryRow}>
                        {story.filters.map((filter) => <span key={filter}>{filter}</span>)}
                    </div>
                    <div className={styles.photoCard}>
                        {image ? (
                            <>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    sizes="(max-width: 900px) 70vw, 260px"
                                />
                                <span>{story.items[0].value}</span>
                                <button type="button" aria-label="Save item"><Heart aria-hidden="true" /></button>
                            </>
                        ) : (
                            <InfluencerMarketplaceVisual story={story} />
                        )}
                    </div>
                    {slug === "influencers" ? (
                        <div className={styles.itemDetails}>
                            <div>
                                <b>Campaign budget</b>
                                <span>{story.reference}</span>
                            </div>
                            <strong>{story.amount.split(" · ").pop()}</strong>
                        </div>
                    ) : (
                        <div className={styles.itemDetails}>
                            <div>
                                <b>{story.items[0].title}</b>
                                <span>{story.items[0].detail}</span>
                            </div>
                            <strong>{story.items[0].value}</strong>
                        </div>
                    )}
                    <div className={styles.primaryAction}>{story.action}<ArrowRight aria-hidden="true" /></div>
                </div>
                <div className={styles.bottomNav} aria-hidden="true">
                    <span className={styles.activeNav}><Home /><small>Explore</small></span>
                    <span><Heart /><small>Saved</small></span>
                    <span><UserRound /><small>Account</small></span>
                </div>
            </div>
        </div>
    );
}

export default function ProductOverviewSection({
    slug,
    productName,
    featureDescription,
    overview,
}: ProductOverviewSectionProps) {
    const image = getOverviewImage(slug);
    const story = getOverviewStory(slug);
    const accent = productScreenPalettes[slug]?.accent ?? "#438df1";

    return (
        <section className={styles.section} aria-labelledby={`product-overview-${slug}`}>
            <div className={styles.container}>
                <div className={styles.visualColumn}>
                    <div className={styles.visualBackdrop} aria-hidden="true" />
                    <OverviewPhone
                        slug={slug}
                        productName={productName}
                        image={image}
                        story={story}
                        accent={accent}
                    />
                    <span className={styles.conceptLabel}>Illustrative app concept</span>
                </div>
                <div className={styles.copyColumn}>
                    <span className={styles.eyebrow}>About this product</span>
                    <h2 id={`product-overview-${slug}`}>
                        {productName} Solutions Designed Around Your Users
                    </h2>
                    <p className={styles.lead}>{featureDescription}</p>
                    <p className={styles.description}>{firstTwoSentences(overview)}</p>
                    <Link href="/contact" className={styles.quoteButton}>
                        Request a Quote
                        <ArrowRight aria-hidden="true" size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
