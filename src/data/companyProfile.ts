/**
 * Core, verified company profile used across the website and the AI assistant.
 * Keep this file aligned with public website copy when company details change.
 */
export const companyProfile = {
  legalName: "Panacea IT Services Pvt. Ltd.",
  shortName: "Panacea",
  introParagraphs: [
    "Panacea IT Services Pvt Ltd is a research-driven technology company founded by industry experts with deep expertise in mobile, web, and enterprise software for modern businesses worldwide.",
    "Driven by product excellence and a client-first vision, we help startups and global brands turn ambitious ideas into reliable digital products — combining thoughtful design, modern engineering, and measurable outcomes.",
    "For over a decade, Panacea has stood as a trusted partner from Hyderabad to the USA, delivering ISO-certified quality across custom software, SaaS platforms, cloud, and digital growth services.",
  ],
  stats: [
    { value: "100+", label: "Projects delivered" },
    { value: "14+", label: "Years of excellence" },
    { value: "ISO", label: "Certified IT company" },
    { value: "2", label: "Offices in Hyderabad and the USA" },
  ],
  email: "contact@panaceaitservices.com",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/Panacea-Itservices/pfbid02xyrubFZ9aJzH3pyxSHRhyMoUXDVmGXJWnU3uKffcqQT7Vk5gGH8t99QrE1NqobY2l/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/panaceaitservices/?hl=en",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/107517525/",
    },
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.panaceaitservices.com",
} as const;
