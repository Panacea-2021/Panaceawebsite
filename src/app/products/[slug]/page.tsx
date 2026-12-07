import React from "react";
import { getPageContent, productsContent } from "@/data/companyContent";
import { fallbackProductMedia, productMedia } from "@/data/productMedia";
import ProductHero from "@/components/sections/ProductHero";
import ProductFeatures from "@/components/sections/ProductFeatures";
import FoodDeliveryWhyChoose from "./FoodDeliveryWhyChoose";
import ProductWhyChooseSection from "./ProductWhyChooseSection";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ProductFAQ from "@/components/products/ProductFAQ";
import RelatedProducts from "@/components/sections/RelatedProducts";
import CTASection from "@/components/sections/CTASection";
import FoodDeliveryHero from "./FoodDeliveryHero";
import FoodDeliveryAppScreens from "./FoodDeliveryAppScreens";
import ProductHeroVisual from "./ProductHeroVisual";
import ProductAppScreens from "./ProductAppScreens";
import ProductOverviewSection from "./ProductOverviewSection";
import LightGridBackground from "@/components/fx/LightGridBackground";
import styles from "./ProductDetail.module.css";
import { notFound } from "next/navigation";

const productHeroOverviews: Record<string, string> = {
    "car-wash": "Help drivers find wash services, choose packages, schedule visits, track technicians, and pay securely in one app.",
    grocery: "Connect local stores and shoppers with accurate inventory, flexible delivery slots, and secure checkout.",
    "courier-logistics": "Manage shipments from pickup to delivery with optimized routes, live fleet tracking, and proof of delivery.",
    tickets: "Make events and travel easy to book with live seat availability, secure payments, and digital tickets.",
    "party-rentals": "Help customers reserve event rentals with live inventory, delivery scheduling, and secure deposit payments.",
    "appointment-booking": "Give service teams conflict-free scheduling, automated reminders, and easy online payments.",
    "home-services": "Connect homeowners with verified professionals for transparent bookings, live job updates, and secure payments.",
    "multi-vendor-marketplace": "Bring sellers and shoppers together with managed storefronts, shared carts, commissions, and order visibility.",
    "online-store": "Help retailers manage product catalogs, smooth checkout, order tracking, and repeat-purchase campaigns.",
    "subscription-commerce": "Manage recurring plans, billing, and customer self-service for reliable subscription revenue.",
    "b2b-marketplace": "Digitize wholesale purchasing with bulk pricing, quote workflows, buyer portals, and credit terms.",
    school: "Coordinate school operations, student records, family updates, fee payments, and transport tracking.",
    "child-care": "Simplify daycare operations with digital attendance, family updates, daily reports, and automated billing.",
    omr: "Speed up exam processing with custom answer sheets, high-volume scanning, configurable grading, and audit-ready results.",
    elearning: "Deliver structured online courses with interactive lessons, progress tracking, assessments, and certificates.",
    "interactive-media": "Create interactive streaming experiences with personalized discovery, live participation, and creator tools.",
    "patient-management": "Coordinate secure patient records, clinician schedules, billing, and self-service access in one system.",
    telemedicine: "Enable secure virtual visits, digital prescriptions, provider scheduling, and organized follow-up care.",
    "clinic-booking": "Let patients book available clinic appointments online, receive reminders, and pay consultation fees securely.",
    "fitness-wellness": "Support classes, memberships, workout tracking, and trainer-led programs in a connected wellness app.",
    influencers: "Connect brands with creators and manage campaign briefs, deliverables, performance, and payments.",
    "community-platform": "Help members connect through profiles, topic groups, events, and safe, moderated discussions.",
    "content-sharing": "Give creators tools to publish media, grow audiences, and manage comments and monetization.",
    "messaging-app": "Support real-time chats, group collaboration, rich media sharing, and secure communication.",
    "ai-assistant": "Build grounded AI assistants that answer from approved sources, connect business tools, and follow safety controls.",
    "rag-knowledge-base": "Turn business documents into searchable, citation-backed answers with role-based access.",
    "ai-automation": "Automate repetitive business workflows with AI decisioning, system integrations, and human review.",
    "predictive-analytics": "Turn business data into demand forecasts, anomaly alerts, and actionable executive insights.",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const content = getPageContent("products", resolvedParams.slug);
    if (!content) return { title: 'Product Not Found' };
    return { title: `${content.title} | Panacea IT Services`, description: content.overview };
}

export async function generateStaticParams() {
    return Object.keys(productsContent).map((slug) => ({
        slug: String(slug),
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const content = getPageContent("products", resolvedParams.slug);
    if (!content) notFound();

    const media = productMedia[resolvedParams.slug] ?? fallbackProductMedia;
    const featureSection = resolvedParams.slug === "food-delivery"
        ? { ...content.sections, features: content.sections.features?.slice(0, 8) }
        : content.sections;
    const heroOverview = resolvedParams.slug === "food-delivery"
        ? content.overview
        : productHeroOverviews[resolvedParams.slug];
    if (!heroOverview) throw new Error(`Product hero overview is not configured for "${resolvedParams.slug}".`);
    const highlights = content.sections.features?.slice(0, 4).map((feature) => feature.title) ?? [];
    const relatedProducts = Object.entries(productMedia)
        .filter(([slug, item]) => item.category === media.category && slug !== resolvedParams.slug)
        .slice(0, 3)
        .map(([slug, item]) => {
            const relatedContent = productsContent[slug];
            return {
                slug,
                title: relatedContent?.title ?? item.shortName,
                subtitle: relatedContent?.subtitle ?? "A scalable digital product built for modern businesses.",
                image: item.image,
                alt: item.alt,
                category: item.category,
            };
        });

    return (
        <div className={`${styles.productDetailPage} relative min-h-screen overflow-hidden bg-white font-sans selection:bg-blue-500/30`}>
            <LightGridBackground />

            <div className="relative z-10">
                {resolvedParams.slug === "food-delivery" ? (
                    <FoodDeliveryHero title={content.title} />
                ) : (
                    <ProductHero
                        title={content.title}
                        subtitle={content.subtitle}
                        overview={heroOverview}
                        image={media.image}
                        imageAlt={media.alt}
                        heroVisual={
                            <ProductHeroVisual
                                image={media.image}
                                imageAlt={media.alt}
                            />
                        }
                        highlights={highlights}
                    />
                )}
                <div
                    id="product-features"
                    className={styles.productFeaturesWrapper}
                >
                    <ProductFeatures section={featureSection} />
                </div>
                <ProductOverviewSection
                    slug={resolvedParams.slug}
                    productName={media.shortName}
                    featureDescription={content.sections.description}
                    overview={content.overview}
                />
                {resolvedParams.slug === "food-delivery" ? (
                    <FoodDeliveryAppScreens />
                ) : (
                    <ProductAppScreens
                        slug={resolvedParams.slug}
                        features={content.sections.features ?? []}
                    />
                )}
                {resolvedParams.slug === "food-delivery" ? (
                    <FoodDeliveryWhyChoose
                        benefits={content.sections.benefits}
                        title={`Why Choose Us for ${media.shortName} Development`}
                        intro={`We combine product strategy, design, and engineering to deliver a ${media.shortName.toLowerCase()} that is secure, scalable, and built around your users.`}
                        image={media.benefitImage ?? media.image}
                        imageAlt={media.benefitAlt ?? media.alt}
                    />
                ) : (
                    <ProductWhyChooseSection
                        slug={resolvedParams.slug}
                        productLabel={media.shortName}
                        features={content.sections.features ?? []}
                        benefits={content.sections.benefits}
                        title={`Why Choose Us for ${media.shortName} Development`}
                        intro={`We combine product strategy, design, and engineering to deliver a ${media.shortName.toLowerCase()} that is secure, scalable, and built around your users.`}
                        image={media.image}
                        imageAlt={media.alt}
                    />
                )}
                <ProcessTimeline process={content.sections.process} />
                <ProductFAQ faqs={content.sections.faqs} />
                <RelatedProducts
                    products={relatedProducts}
                    category={media.category}
                    variant="premium"
                />
                <CTASection
                    variant="productDetail"
                    title={`Ready to Build Your ${media.shortName}?`}
                    description="Share your product idea and we will help you define the right features, architecture, and launch roadmap."
                    primaryLabel="Request a Product Demo"
                />
            </div>
        </div>
    );
}
