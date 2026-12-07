"use client";

import Image from "next/image";
import styles from "./ProductHeroVisual.module.css";

export default function ProductHeroVisual({
    image,
    imageAlt,
}: {
    image: string;
    imageAlt: string;
}) {
    return (
        <div className={styles.visual} role="group" aria-label="Product app preview with a product-related image">
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.productImage}>
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 767px) 60vw, (max-width: 1023px) 40vw, 22rem"
                    className={styles.productImageContent}
                />
            </div>
        </div>
    );
}
