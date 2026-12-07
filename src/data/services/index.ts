import { softwareAndMobileServices } from "./softwareAndMobile";
import { cloudAiSalesforceServices } from "./cloudAiSalesforce";
import { businessAndDesignServices } from "./businessAndDesign";
import { digitalMarketingServices } from "./digitalMarketing";
import type { ServiceDetailData } from "./types";

export * from "./types";

export const allServiceDetails: Record<string, ServiceDetailData> = {
  ...softwareAndMobileServices,
  ...cloudAiSalesforceServices,
  ...businessAndDesignServices,
  ...digitalMarketingServices,
};

/**
 * Dynamic [slug] static params (excludes "digital-marketing" which has its own dedicated route file).
 */
export const dynamicServiceSlugs: string[] = Object.keys(allServiceDetails).filter(
  (slug) => slug !== "digital-marketing"
);

/**
 * Resolves a service detail record by slug.
 * Designed so it can be replaced with an async CMS/API fetch without changing UI components.
 */
export function getServiceDetail(slug: string): ServiceDetailData | null {
  const normalized = slug.trim().toLowerCase();
  return allServiceDetails[normalized] ?? null;
}
