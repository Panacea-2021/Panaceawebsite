export type ServiceArchetype =
  | "mobile"
  | "web"
  | "cloud"
  | "ai"
  | "salesforce"
  | "design"
  | "marketing";

export interface ServiceThemeConfig {
  archetype: ServiceArchetype;
  categoryLabel: string;
  floatingTags: [string, string, string];
  heroMetric: { value: string; label: string };
  secondaryMetric: { value: string; label: string };
  whyHeadingAccent: string;
  layoutVariant: "bento" | "staggered" | "editorial";
}

const ARCHETYPE_CONFIG: Record<ServiceArchetype, ServiceThemeConfig> = {
  mobile: {
    archetype: "mobile",
    categoryLabel: "Mobile Engineering",
    floatingTags: ["iOS & Android", "Native & Cross-Platform", "Store-Ready Delivery"],
    heroMetric: { value: "iOS & Android", label: "Unified Release Quality" },
    secondaryMetric: { value: "Offline-Ready", label: "Secure Sync & Push" },
    whyHeadingAccent: "mobile craft",
    layoutVariant: "staggered",
  },
  web: {
    archetype: "web",
    categoryLabel: "Web & Software Engineering",
    floatingTags: ["Next.js & React", "Clean APIs", "SEO & Performance"],
    heroMetric: { value: "Modern Stack", label: "Frontend + Backend APIs" },
    secondaryMetric: { value: "Responsive", label: "Desktop, Tablet & Mobile" },
    whyHeadingAccent: "engineering precision",
    layoutVariant: "bento",
  },
  cloud: {
    archetype: "cloud",
    categoryLabel: "Cloud & DevOps",
    floatingTags: ["Automated CI/CD", "Infrastructure as Code", "Security & Monitoring"],
    heroMetric: { value: "IaC Ready", label: "Repeatable Environments" },
    secondaryMetric: { value: "Zero-Downtime", label: "Staged Cloud Rollouts" },
    whyHeadingAccent: "cloud reliability",
    layoutVariant: "editorial",
  },
  ai: {
    archetype: "ai",
    categoryLabel: "AI & Data Intelligence",
    floatingTags: ["Grounded RAG", "ML Pipelines", "Data Governance"],
    heroMetric: { value: "Cited RAG", label: "Grounded AI Workflows" },
    secondaryMetric: { value: "Clean Data", label: "Tested ETL & APIs" },
    whyHeadingAccent: "applied intelligence",
    layoutVariant: "bento",
  },
  salesforce: {
    archetype: "salesforce",
    categoryLabel: "CRM & Business Solutions",
    floatingTags: ["Flow Automation", "Clean Data Model", "API Integrations"],
    heroMetric: { value: "Flow-First", label: "Scalable CRM Architecture" },
    secondaryMetric: { value: "Unified Ops", label: "Connected Systems" },
    whyHeadingAccent: "operational clarity",
    layoutVariant: "editorial",
  },
  design: {
    archetype: "design",
    categoryLabel: "Design & Experience Studio",
    floatingTags: ["Design Systems", "Clickable Prototypes", "WCAG Accessibility"],
    heroMetric: { value: "Figma Systems", label: "Developer-Ready Specs" },
    secondaryMetric: { value: "User-First", label: "Clear Responsive Flows" },
    whyHeadingAccent: "human-first design",
    layoutVariant: "staggered",
  },
  marketing: {
    archetype: "marketing",
    categoryLabel: "Digital Marketing Solutions",
    floatingTags: ["Search & AI Visibility", "Clean Attribution", "Conversion Focused"],
    heroMetric: { value: "Full-Funnel", label: "Search, Paid & Creative" },
    secondaryMetric: { value: "GA4 Tracked", label: "Clear Lead Attribution" },
    whyHeadingAccent: "measurable growth",
    layoutVariant: "bento",
  },
};

export function resolveServiceTheme(slug: string): ServiceThemeConfig {
  const s = slug.toLowerCase();

  if (
    ["mobile", "ios", "android", "ipad", "flutter", "react-native", "cross-platform"].includes(s)
  ) {
    return ARCHETYPE_CONFIG.mobile;
  }

  if (
    ["cloud-consulting", "aws", "devops", "cloud-migration", "cloud-managed"].includes(s)
  ) {
    return ARCHETYPE_CONFIG.cloud;
  }

  if (["ai-consulting", "ml", "data-engineering", "gen-ai"].includes(s)) {
    return ARCHETYPE_CONFIG.ai;
  }

  if (
    [
      "sf-consulting",
      "sf-implementation",
      "sf-lightning",
      "sf-integration",
      "it-consulting",
      "digital-transformation",
      "process-automation",
      "erp-crm",
      "product-advisory",
      "managed-it",
    ].includes(s)
  ) {
    return ARCHETYPE_CONFIG.salesforce;
  }

  if (
    [
      "ui-ux",
      "prototyping",
      "testing",
      "branding",
      "photography",
      "design-services",
      "website-designing",
    ].includes(s)
  ) {
    return ARCHETYPE_CONFIG.design;
  }

  if (
    [
      "digital-marketing",
      "seo",
      "local-seo",
      "ai-search",
      "google-ads",
      "meta-ads",
      "social-media",
      "content-marketing",
      "video-reels",
      "marketing-automation",
    ].includes(s)
  ) {
    return ARCHETYPE_CONFIG.marketing;
  }

  return ARCHETYPE_CONFIG.web;
}
