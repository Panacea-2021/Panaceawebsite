import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import styles from "./FoodDeliveryHero.module.css";

export default function FoodDeliveryHero({ title }: { title: string }) {
    return (
        <section className={styles.hero} aria-labelledby="food-delivery-hero-title">
            <div className={styles.layout}>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>
                        <span aria-hidden="true" />
                        Food Delivery App Development
                    </p>
                    <h1 id="food-delivery-hero-title" aria-label={title}>
                        Food Delivery App{" "}
                        <br className={styles.desktopBreak} />
                        <span className={styles.headingAccent}>Development</span>{" "}
                        <span className={styles.headingAccent}>Company</span>{" "}
                        <br className={styles.desktopBreak} />
                        in Hyderabad
                    </h1>
                    <p className={styles.description}>
                        Launch a scalable, user-friendly food delivery app with seamless ordering,
                        real-time tracking, and secure payments.
                    </p>
                    <div className={styles.actions}>
                        <Link className={styles.primaryAction} href="/contact">
                            Request a Quote
                            <ArrowRight aria-hidden="true" size={16} />
                        </Link>
                        <Link className={styles.secondaryAction} href="#product-features">
                            Explore Features
                            <ArrowRight aria-hidden="true" size={16} />
                        </Link>
                    </div>
                </div>
                <div className={styles.visual}>
                    <Image
                        src="/products/food-delivery-hero-upload.png"
                        alt="Food delivery app illustration with a customer phone, delivery rider, order tracking, payment options and ratings"
                        fill
                        priority
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 90vw, 52vw"
                        className={styles.illustration}
                    />
                </div>
            </div>
        </section>
    );
}
