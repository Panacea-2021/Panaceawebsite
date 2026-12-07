import React from "react";
import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { getServiceDetail } from "@/data/services";
import ServiceDetailView from "@/components/services-detail/ServiceDetailView";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-service-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-service-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Marketing Services | Panacea IT Services",
  description:
    "Search engine optimization, local SEO, AI search visibility, Google Ads, Meta advertising, social media, content marketing, video production, branding, and marketing automation.",
};

export default function DigitalMarketingPage() {
  const service = getServiceDetail("digital-marketing");
  if (!service) {
    notFound();
  }

  return (
    <div className={`${sora.variable} ${plusJakarta.variable}`}>
      <ServiceDetailView service={service} />
    </div>
  );
}
