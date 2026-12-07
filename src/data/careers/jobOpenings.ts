import type { JobArtworkKey } from "@/app/careers/CardArtworks";

export type JobOpening = {
  title: string;
  type: string;
  location: string;
  experience: string;
  department: string;
  badgeTone: string;
  artwork: JobArtworkKey;
  applyHref: string;
};

/**
 * Single source of truth for open roles.
 *
 * The Careers page and the Panacea AI Assistant knowledge base both read from
 * this array, so publishing or removing a role updates the chatbot as soon as
 * the change is deployed (or refreshed in development).
 */
export const jobOpenings: JobOpening[] = [
  {
    title: "Senior Full Stack Engineer",
    type: "Full-Time",
    location: "Hyderabad, India / Remote",
    experience: "5+ Years",
    department: "Engineering",
    badgeTone: "bg-blue-50/90 text-blue-700 border-blue-200/80",
    artwork: "fullstack",
    applyHref: "/careers#apply",
  },
  {
    title: "UI/UX Designer",
    type: "Full-Time",
    location: "Bangalore, India",
    experience: "3+ Years",
    department: "Design",
    badgeTone: "bg-violet-50/90 text-violet-700 border-violet-200/80",
    artwork: "design",
    applyHref: "/careers#apply",
  },
  {
    title: "AWS Cloud Architect",
    type: "Contract",
    location: "Remote (USA/India)",
    experience: "7+ Years",
    department: "Cloud & DevOps",
    badgeTone: "bg-sky-50/90 text-sky-700 border-sky-200/80",
    artwork: "cloud",
    applyHref: "/careers#apply",
  },
  {
    title: "Product Marketing Manager",
    type: "Full-Time",
    location: "Remote",
    experience: "4+ Years",
    department: "Marketing",
    badgeTone: "bg-indigo-50/90 text-indigo-700 border-indigo-200/80",
    artwork: "marketing",
    applyHref: "/careers#apply",
  },
];
