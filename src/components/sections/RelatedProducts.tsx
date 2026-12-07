"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Package, ShoppingCart, Truck, Utensils } from "lucide-react";

export type RelatedProduct = {
    slug: string;
    title: string;
    subtitle: string;
    image: string;
    alt: string;
    category: string;
};

interface RelatedProductsProps {
    products: RelatedProduct[];
    category: string;
    variant?: "default" | "premium";
}

const premiumCardAccents = [
    { badge: "bg-sky-50 text-sky-600" },
    { badge: "bg-violet-50 text-violet-600" },
    { badge: "bg-orange-50 text-orange-600" },
];

export default function RelatedProducts({ products, category, variant = "default" }: RelatedProductsProps) {
    if (products.length === 0) return null;
    const isPremium = variant === "premium";

    return (
        <section className="relative overflow-hidden bg-transparent py-20 px-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className={`${isPremium ? "mb-8" : "mb-12"} flex flex-col gap-5 md:flex-row md:items-end md:justify-between`}>
                    <div>
                        {!isPremium && (
                            <span className="mb-4 inline-block rounded bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
                                More Products
                            </span>
                        )}
                        <h2 className="text-3xl font-black tracking-tight text-[#0B1536] md:text-5xl">
                            Explore More <span className="text-blue-600">Products</span>
                        </h2>
                        <p className="mt-3 max-w-2xl text-base font-medium text-slate-500">
                            Related platforms from our {category.toLowerCase()} portfolio.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-600 md:self-auto"
                    >
                        View all products
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product, index) => {
                        const accent = premiumCardAccents[index % premiumCardAccents.length];
                        const ProductIcon = product.slug === "grocery"
                            ? ShoppingCart
                            : product.slug === "food-delivery"
                                ? Utensils
                                : product.slug === "courier-logistics"
                                    ? Truck
                                    : Package;

                        return (
                            <motion.div
                                key={product.slug}
                                className="h-full min-w-0"
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                            >
                                <Link
                                    href={`/products/${product.slug}`}
                                    aria-label={`Explore ${product.title}`}
                                    className={isPremium
                                        ? "group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-blue-100/80 bg-white shadow-[0_12px_30px_rgba(37,99,235,0.1)] transition-all duration-300 ease-out hover:border-blue-200 hover:shadow-[0_22px_48px_-18px_rgba(37,99,235,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1"
                                        : "group flex h-full flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_30px_-14px_rgba(15,23,42,0.22)] transition-all duration-300 ease-out hover:border-blue-200 hover:shadow-[0_28px_60px_-18px_rgba(37,99,235,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1.5"}
                                >
                                    <div className={`relative ${isPremium ? "aspect-[17/8]" : "aspect-[16/10]"} shrink-0 overflow-hidden bg-slate-100`}>
                                        <Image
                                            src={product.image}
                                            alt={product.alt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className={`object-cover transition-transform duration-300 ease-out ${isPremium ? "motion-safe:group-hover:scale-[1.03]" : "motion-safe:group-hover:scale-[1.06]"}`}
                                        />
                                        <div className={isPremium
                                            ? "pointer-events-none absolute inset-0"
                                            : "absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent"}
                                        />
                                        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-700 shadow-sm backdrop-blur-md">
                                            {product.category}
                                        </span>
                                    </div>

                                    <div
                                        className={isPremium
                                            ? "h-px w-full bg-blue-50"
                                            : "h-px w-full bg-gradient-to-r from-slate-200 via-slate-100 to-transparent"}
                                        aria-hidden="true"
                                    />

                                    {isPremium ? (
                                        <div className="relative z-10 grid flex-1 grid-cols-[2.75rem_minmax(0,1fr)_2.25rem] grid-rows-[auto_1fr] items-start gap-x-2.5 gap-y-1 px-4 py-2 sm:grid-cols-[3rem_1px_minmax(0,1fr)_2.25rem] sm:gap-x-3 sm:py-2 sm:px-5">
                                            <span className={`col-start-1 row-start-1 mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:row-span-2 sm:h-12 sm:w-12 ${accent.badge}`}>
                                                <ProductIcon size={22} strokeWidth={2.2} aria-hidden="true" />
                                            </span>
                                            <span aria-hidden="true" className="hidden h-12 w-px bg-blue-100 sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:mt-1 sm:block" />
                                            <h3 className="col-start-2 col-end-3 row-start-1 min-h-[4.5rem] min-w-0 text-base font-extrabold leading-[1.35] tracking-tight text-[#0B1536] transition-colors duration-300 group-hover:text-blue-600 sm:col-start-3 sm:text-lg">
                                                {product.title}
                                            </h3>
                                            <div className="col-start-1 col-end-4 row-start-2 flex h-full min-w-0 flex-col pl-[3.375rem] sm:col-start-3 sm:col-end-4 sm:row-start-2 sm:pl-0">
                                                <p className="text-sm font-medium leading-5 text-slate-500">
                                                    {product.subtitle}
                                                </p>
                                                <span className="mt-auto inline-block pt-1 text-xs font-bold text-blue-600">
                                                    Explore product
                                                </span>
                                            </div>
                                            <span className="col-start-3 row-start-1 mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(37,99,235,0.22)] sm:col-start-4">
                                                <ArrowRight
                                                    size={16}
                                                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 flex-col p-6">
                                            <h3 className="min-h-[3.25rem] text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                                                {product.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-relaxed text-slate-500">
                                                {product.subtitle}
                                            </p>
                                            <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                                                <span className="text-sm font-bold text-blue-600">
                                                    Explore product
                                                </span>
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(37,99,235,0.35)]">
                                                    <ArrowRight
                                                        size={15}
                                                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
