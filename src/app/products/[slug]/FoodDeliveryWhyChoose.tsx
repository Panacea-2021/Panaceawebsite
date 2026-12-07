import {
    Check,
    Clock3,
    CreditCard,
    MapPin,
    Search,
    ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import styles from "./FoodDeliveryWhyChoose.module.css";

const benefitCards = [
    { title: "Flexible Business Models", Icon: ShoppingBag, tone: "orange" },
    { title: "Real-Time Delivery", Icon: MapPin, tone: "blue" },
    { title: "Secure Payments", Icon: CreditCard, tone: "green" },
    { title: "AI-Powered Discovery", Icon: Search, tone: "violet" },
];


function FloatingCard({
    title,
    description,
    Icon,
    className,
}: {
    title: string;
    description: string;
    Icon: typeof MapPin;
    className: string;
}) {
    return (
        <div className={`${styles.floatingCard} ${className}`}>
            <span className={styles.floatingIcon}><Icon aria-hidden="true" /></span>
            <span><strong>{title}</strong><small>{description}</small></span>
        </div>
    );
}

export default function FoodDeliveryWhyChoose({
    benefits,
    title,
    intro,
    image,
    imageAlt,
}: {
    benefits?: string[];
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
}) {
    if (!benefits?.length) return null;

    return (
        <section className={styles.section} aria-labelledby="food-delivery-why-title">
            <div className={styles.container}>
                <div className={styles.copy}>
                    <span className={styles.eyebrow}>Food Delivery App Development</span>
                    <h2 className={styles.heading} id="food-delivery-why-title">{title}</h2>
                    <p className={styles.intro}>{intro}</p>

                    <div className={styles.featureGrid}>
                        {benefits.slice(0, 4).map((benefit, index) => {
                            const card = benefitCards[index];
                            const Icon = card.Icon;
                            return (
                                <article className={styles.featureCard} key={benefit}>
                                    <span className={`${styles.featureIcon} ${styles[card.tone]}`}><Icon aria-hidden="true" /></span>
                                    <h3>{card.title}</h3>
                                    <p>{benefit}</p>
                                </article>
                            );
                        })}
                    </div>

                    {benefits.length > 4 && (
                        <ul className={styles.supportingBenefits}>
                            {benefits.slice(4).map((benefit) => (
                                <li key={benefit}><Check aria-hidden="true" /> <span>{benefit}</span></li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className={styles.visualStage} aria-label="Food delivery image and service highlights">
                    <div className={styles.visualGlow} aria-hidden="true" />
                    <div className={styles.productPhoto}>
                        <Image
                            src={image}
                            alt={imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className={styles.productImage}
                        />
                    </div>
                    <FloatingCard
                        className={styles.trackingCard}
                        title="Live Tracking"
                        description="Live status from order confirmation to doorstep delivery."
                        Icon={MapPin}
                    />
                    <FloatingCard
                        className={styles.paymentCard}
                        title="Secure Payments"
                        description="PCI-compliant payment gateway integration"
                        Icon={CreditCard}
                    />
                    <FloatingCard
                        className={styles.deliveryCard}
                        title="Fast Delivery"
                        description="Delivery partner management"
                        Icon={Clock3}
                    />
                </div>
            </div>
        </section>
    );
}
