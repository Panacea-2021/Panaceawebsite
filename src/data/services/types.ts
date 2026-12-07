export type ServiceIconKey =
  | "smartphone"
  | "globe"
  | "code"
  | "layers"
  | "cloud"
  | "cpu"
  | "shield"
  | "zap"
  | "database"
  | "palette"
  | "search"
  | "megaphone"
  | "barChart"
  | "workflow"
  | "rocket"
  | "wrench"
  | "checkCircle"
  | "sparkles"
  | "users"
  | "lock"
  | "video"
  | "compass"
  | "server"
  | "layout";

export interface ServiceOverviewBlock {
  whatItIs: string;
  whyNeeded: string;
  problemsSolved: string[];
  howPanaceaHelps: string;
}

export interface ServiceOfferingItem {
  title: string;
  desc: string;
  icon: ServiceIconKey;
}

export interface ServiceCapabilityItem {
  title: string;
  desc: string;
  tag: string;
}

export interface ServiceIndustryItem {
  industry: string;
  useCase: string;
}

export interface ServiceTechGroup {
  category: string;
  items: string[];
}

export interface ServiceProcessStep {
  step: number;
  name: string;
  desc: string;
}

export interface ServiceWhyItem {
  title: string;
  desc: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServiceCtaBlock {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface ServiceDetailData {
  slug: string;
  title: string;
  subtitle: string;
  heroDescription: string;
  heroHighlights: [string, string, string];
  overview: ServiceOverviewBlock;
  offeringsTitle?: string;
  offeringsSubtitle?: string;
  offerings: ServiceOfferingItem[];
  capabilities: ServiceCapabilityItem[];
  industries: ServiceIndustryItem[];
  technologies: ServiceTechGroup[];
  process: ServiceProcessStep[];
  whyChoose: ServiceWhyItem[];
  relatedProjectSlugs?: string[];
  faqs: ServiceFaqItem[];
  cta: ServiceCtaBlock;
}
