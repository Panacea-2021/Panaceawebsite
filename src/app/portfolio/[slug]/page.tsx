import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  BookOpen,
  Briefcase,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  ChartNoAxesCombined,
  FileText,
  Layers,
  LayoutGrid,
  Target,
  Lightbulb,
  Monitor,
  Users,
  ChevronDown,
} from "lucide-react";
import { getProjectBySlug, portfolioProjects } from "@/data/portfolioProjects";
import { caseStudies } from "@/data/portfolioCaseStudies";
import PortfolioWebsiteScreens from "@/components/portfolio/PortfolioWebsiteScreens";
import ProjectInfoCarousel from "./ProjectInfoCarousel";
import ProjectInfoCard from "./ProjectInfoCard";
import LightGridBackground from "@/components/fx/LightGridBackground";
import styles from "./PortfolioDetail.module.css";

type Params = { slug: string };

function getFeatureIcon(feature: string) {
  const text = feature.toLowerCase();

  if (/attendance|booking|availability|schedule|time slot/.test(text)) return CalendarCheck2;
  if (/billing|invoice|payment|checkout|cart/.test(text)) return FileText;
  if (/room/.test(text)) return BedDouble;
  if (/parent|customer|account|user|staff|portal|authentication/.test(text)) return Users;
  if (/course|lesson|quiz|assessment|learning/.test(text)) return BookOpen;
  if (/market|revenue|portfolio|performance|fund|holding|data|score|chart|progress/.test(text)) {
    return ChartNoAxesCombined;
  }
  if (/responsive|web|interface|screen|mobile/.test(text)) return Monitor;
  if (/catalog|product|module|design|typography|color|component|layout|navigation|system|sheet|upload|scanning/.test(text)) {
    return LayoutGrid;
  }

  return Layers;
}

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | Panacea IT Services" };
  return {
    title: `${project.name} Case Study | Panacea IT Services`,
    description: `${project.name} — a ${project.category} project delivered by Panacea IT Services.`,
  };
}

export default async function PortfolioCaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const cs = caseStudies[slug];
  return (
    <main className={`${styles.portfolioDetailPage} min-h-screen bg-white`}>
      <LightGridBackground />
      {/* Hero */}
      <section className="relative overflow-hidden bg-transparent">
        <div className="relative min-h-[460px] w-full">
          <Image
            src={project.heroImage}
            alt={`${project.name} project visual`}
            fill
            priority
            sizes="100vw"
            className={`object-cover ${project.slug === "bov" ? "object-top" : "object-center"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EAF4FF]/55 via-[#EAF4FF]/10 to-transparent" />

          <div className="relative mx-auto flex min-h-[460px] max-w-7xl flex-col justify-end px-6 pb-10 md:pb-14">
            <h1 className="mt-0 text-4xl font-black leading-[1.05] tracking-tight text-[#3366AD] md:text-5xl lg:text-6xl">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-700 md:text-lg">
              A {project.category.toLowerCase()} project delivered by Panacea IT Services.
            </p>
          </div>
        </div>
      </section>

      {/* Project Snapshot */}
      <section className="relative -mt-10 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:grid-cols-4 md:p-8">
            {[
              { label: "Project", value: project.name, icon: <Briefcase className="h-5 w-5" /> },
              { label: "Category", value: project.category, icon: <Layers className="h-5 w-5" /> },
              { label: "Delivered by", value: "Panacea IT Services", icon: <CheckCircle2 className="h-5 w-5" /> },
              { label: "Status", value: "Completed", icon: <Calendar className="h-5 w-5" /> },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Project */}
      <section className="bg-transparent py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[55%_45%] lg:items-center">
            <div>
              <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
                About{" "}
                <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                  {project.name}
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
                {project.overview ??
                  `${project.name} is a ${project.category.toLowerCase()} solution delivered by Panacea IT Services.`}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                This project reflects Panacea&apos;s focus on building reliable, user-centric digital
                products tailored to real business needs within the {project.category.toLowerCase()} space.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                Business Context: {project.name} represents Panacea&apos;s work in the{" "}
                {project.category.toLowerCase()} domain. Detailed business context, challenges, and
                outcomes are available from the Panacea team on request.
              </p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <Image
                src={project.aboutImage}
                alt={`${project.name} project visual`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Project Details */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-8">
            <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
              Key{" "}
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Project Details
              </span>
            </h2>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-[35%_65%] bg-blue-600 text-white">
              <div className="px-6 py-4 text-xs font-bold uppercase tracking-[0.16em]">Project Detail</div>
              <div className="border-l border-slate-200/50 pl-8 pr-6 py-4 text-xs font-bold uppercase tracking-[0.16em]">
                Information
              </div>
            </div>
            {[
              { label: "Project Name", value: project.name },
              { label: "Project Type", value: project.category },
              project.industry ? { label: "Industry", value: project.industry } : null,
              project.solution ? { label: "Solution", value: project.solution } : null,
              project.role ? { label: "Role", value: project.role } : null,
              project.developmentPartner ? { label: "Development Partner", value: project.developmentPartner } : null,
            ]
              .filter(Boolean)
              .map((row, idx) => (
                <div
                  key={row!.label}
                  className={`grid grid-cols-[35%_65%] border-t border-slate-200 ${
                    idx % 2 === 0 ? "bg-slate-50" : "bg-white"
                  }`}
                >
                  <div className="px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    {row!.label}
                  </div>
                  <div className="border-l border-slate-200 pl-8 pr-6 py-4 text-sm font-medium text-slate-800">
                    {row!.value}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Business Problem */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
            Business{" "}
            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
              Problem
            </span>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
            {project.problemDetail ??
              `Addressing the core requirements of a ${project.category.toLowerCase()} project for ${project.name}.`}
          </p>
          {project.challenges && project.challenges.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.challenges.map((c: { title: string; desc: string }) => (
                <div
                  key={c.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 pl-16 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-[0_4px_20px_rgba(37,99,235,0.15)]"
                >
                  <div
                    className="absolute left-0 top-0 h-full w-12 bg-gradient-to-b from-blue-600 to-cyan-500"
                    style={{ clipPath: "polygon(0 0, 100% 0, 60% 100%, 0 100%)" }}
                    aria-hidden
                  />
                  <div className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white">
                    <Target className="h-4 w-4" />
                  </div>
                  <span className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-xs font-black text-slate-700">
                    {project.challenges!.indexOf(c) + 1 < 10 ? `0${project.challenges!.indexOf(c) + 1}` : project.challenges!.indexOf(c) + 1}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Our Solution */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
            Our{" "}
            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
              Solution
            </span>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
            {project.solutionDetail ??
              `Panacea designed and delivered a ${project.category.toLowerCase()} solution for ${project.name}.`}
          </p>
          {project.solutionHighlights && project.solutionHighlights.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.solutionHighlights.map((h: { title: string; desc: string }, idx: number) => (
                <div
                  key={h.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 pl-16 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-[0_4px_20px_rgba(37,99,235,0.15)]"
                >
                  <div
                    className="absolute left-0 top-0 h-full w-12 bg-gradient-to-b from-cyan-500 to-blue-600"
                    style={{ clipPath: "polygon(0 0, 100% 0, 60% 100%, 0 100%)" }}
                    aria-hidden
                  />
                  <div className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white">
                    <Lightbulb className="h-4 w-4" />
                  </div>
                  <span className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-xs font-black text-slate-700">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{h.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{h.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Key Features */}
      {project.features && project.features.length > 0 && (
        <section className="bg-transparent py-12 md:py-16">
          <div className={`mx-auto max-w-7xl px-6 ${styles.keyFeaturesLayout}`}>
            <div className={styles.keyFeaturesIntro}>
              <h2 className={styles.keyFeaturesTitle}>
                <span className={styles.keyFeaturesKey}>Key</span>{" "}
                <span>Features</span>
              </h2>
              <div className={styles.keyFeaturesUnderline} aria-hidden="true" />
              <p className={styles.keyFeaturesDescription}>
                Illustrative feature concepts based on the project type.
              </p>
            </div>

            <div className={styles.keyFeaturesHub} aria-hidden="true">
              <div className={styles.keyFeaturesHubRing}>
                <div className={styles.keyFeaturesHubCore}>
                  <LayoutGrid className={styles.keyFeaturesHubIcon} strokeWidth={1.8} />
                </div>
              </div>
            </div>

            <svg
              className={styles.keyFeaturesConnectors}
              viewBox="0 0 1000 480"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <g className={styles.keyFeaturesConnectorPaths}>
                <path d="M 410 160 C 450 120, 428 60, 456 60" />
                <path d="M 438 218 C 450 200, 436 180, 456 180" />
                <path d="M 438 262 C 450 280, 436 300, 456 300" />
                <path d="M 410 320 C 450 360, 428 420, 456 420" />
              </g>
              <g className={styles.keyFeaturesConnectorNodes}>
                {[60, 180, 300, 420].map((y) => (
                  <g key={y}>
                    <circle className={styles.keyFeaturesConnectorNode} cx="456" cy={y} r="10" />
                    <circle className={styles.keyFeaturesConnectorNodeCore} cx="456" cy={y} r="4.5" />
                  </g>
                ))}
                <circle className={styles.keyFeaturesConnectorNodeSmall} cx="410" cy="160" r="7" />
                <circle className={styles.keyFeaturesConnectorNodeSmall} cx="438" cy="218" r="7" />
                <circle className={styles.keyFeaturesConnectorNodeSmall} cx="438" cy="262" r="7" />
                <circle className={styles.keyFeaturesConnectorNodeSmall} cx="410" cy="320" r="7" />
              </g>
            </svg>

            <div className={styles.keyFeaturesCards}>
              {project.features.map((feature: string, idx: number) => {
                const FeatureIcon = getFeatureIcon(feature);

                return (
                  <div key={feature} className={styles.keyFeatureCard}>
                    <span className={styles.keyFeatureIcon} aria-hidden="true">
                      <FeatureIcon className="h-7 w-7" strokeWidth={1.9} />
                    </span>
                    <span className={styles.keyFeatureDivider} aria-hidden="true" />
                    <p className={styles.keyFeatureText}>{feature}</p>
                    <span className={styles.keyFeatureNumber}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Website Screens */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 md:px-6">
          <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
            Website{" "}
            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
              Screens
            </span>
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Illustrative desktop interface concepts shaped around this project&apos;s workflows.
          </p>
          <div className="mt-8">
            <PortfolioWebsiteScreens slug={project.slug} />
          </div>
        </div>
      </section>

      {/* Project information cards */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <ProjectInfoCarousel>
            <ProjectInfoCard color="blue" number="01" icon="layers" title="Technologies Used" eyebrow="Technology stack">
              {project.technologies && project.technologies.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-600">
                  Technology details to be confirmed. Panacea selects the most suitable technology
                  stack for each project based on its requirements.
                </p>
              )}
            </ProjectInfoCard>

            <ProjectInfoCard color="orange" number="02" icon="delivery" title="What Panacea Delivered" eyebrow="Our delivery">
              <p className="text-sm leading-relaxed text-slate-600">
                {project.solution ??
                  `Panacea designed and delivered a ${project.category.toLowerCase()} solution for ${project.name}.`}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Panacea&apos;s role on this engagement was {project.role?.toLowerCase() ?? "development partner"},
                supporting the client from delivery through launch.
              </p>
            </ProjectInfoCard>

            <ProjectInfoCard color="teal" number="03" icon="highlights" title="Project Highlights" eyebrow="Highlights">
              <ul className="space-y-2">
                {[
                  `${project.name} — a ${project.category.toLowerCase()} project`,
                  "Delivered by Panacea IT Services",
                  `Role: ${project.role ?? "Development Partner"}`,
                  `Development partner: ${project.developmentPartner ?? "Panacea IT Services"}`,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </ProjectInfoCard>

            {cs && (
              <ProjectInfoCard color="purple" number="04" icon="context" title="Business Context" eyebrow="Context">
                <p className="text-sm leading-relaxed text-slate-600">{cs.businessContext}</p>
              </ProjectInfoCard>
            )}

            {cs && cs.objectives.length > 0 && (
              <ProjectInfoCard color="deepblue" number="05" icon="objectives" title="Project Objectives" eyebrow="Objectives">
                <ul className="space-y-2">
                  {cs.objectives.map((obj: string) => (
                    <li key={obj} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      {obj}
                    </li>
                  ))}
                </ul>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="deepteal" number="06" icon="approach" title="Our Approach">
                <p className="text-sm leading-relaxed text-slate-600">{cs.approach}</p>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="purple" number="07" icon="architecture" title="Solution Architecture" eyebrow="Architecture">
                <p className="text-sm leading-relaxed text-slate-600">
                  The solution uses a mobile app with frontend and backend components to manage content
                  and user data.
                </p>
                <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                  <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold text-slate-700">
                    <span className="rounded-lg bg-white px-2.5 py-1 shadow-sm">Frontend</span>
                    <span className="text-slate-400">-&gt;</span>
                    <span className="rounded-lg bg-white px-2.5 py-1 shadow-sm">Backend / API</span>
                    <span className="text-slate-400">-&gt;</span>
                    <span className="rounded-lg bg-white px-2.5 py-1 shadow-sm">Database</span>
                    <span className="text-slate-400">-&gt;</span>
                    <span className="rounded-lg bg-white px-2.5 py-1 shadow-sm">Client</span>
                  </div>
                  <p className="mt-1.5 text-[10px] text-slate-500">
                    Illustrative high-level flow. Actual architecture details available on request.
                  </p>
                </div>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="pink" number="08" icon="design" title="UI/UX Design" eyebrow="Design">
                <p className="text-sm leading-relaxed text-slate-600">{cs.uiux}</p>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="coral" number="09" icon="implementation" title="Development & Implementation" eyebrow="Implementation">
                <p className="text-sm leading-relaxed text-slate-600">{cs.development}</p>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="purple" number="10" icon="security" title="Security & Performance" eyebrow="Security">
                <p className="text-sm leading-relaxed text-slate-600">{cs.security}</p>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="teal" number="11" icon="results" title="Results & Business Impact" eyebrow="Results">
                <p className="text-sm leading-relaxed text-slate-600">{cs.results}</p>
              </ProjectInfoCard>
            )}

            {cs && cs.futureScope.length > 0 && (
              <ProjectInfoCard color="orange" number="12" icon="future" title="Future Scope" eyebrow="Future scope">
                <ul className="space-y-2">
                  {cs.futureScope.map((item: string) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </ProjectInfoCard>
            )}

            {cs && (
              <ProjectInfoCard color="purple" number="13" icon="role" title="Panacea's Role" eyebrow="Our role">
                <p className="text-sm leading-relaxed text-slate-600">{cs.panaceaRole}</p>
              </ProjectInfoCard>
            )}
          </ProjectInfoCarousel>
        </div>
      </section>



      {cs && cs.faqs.length > 0 && (
        <section className="bg-transparent py-12 md:py-16">
          <div className="mx-auto w-[94%] max-w-[720px] px-6 text-center sm:w-[88%] lg:w-full">
            <h2 className="mt-0 text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <div className="mt-8 space-y-3 text-left">
              {cs.faqs.map((faq: { q: string; a: string }, idx: number) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <summary className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4 text-sm font-bold text-slate-900">
                    <span className="pl-6 text-left md:pl-7">{faq.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pl-6 text-sm text-slate-600 md:pl-7">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="bg-transparent py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-black tracking-tight text-[#3366AD] md:text-4xl">
            Interested in a{" "}
            <span className="bg-gradient-to-r from-[#437ec0] via-[#5ea1d7] to-[#3366ad] bg-clip-text text-transparent">
              similar solution?
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-700 md:text-lg">
            Let&apos;s discuss how Panacea can help you design, build, and launch your next digital
            product.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-cyan-500/30 transition-all hover:from-cyan-400 hover:to-blue-500"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Back link */}
      <div className="mx-auto max-w-7xl px-6 pt-6 pb-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition-colors hover:text-blue-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
