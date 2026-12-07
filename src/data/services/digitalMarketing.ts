import type { ServiceDetailData } from "./types";

export const digitalMarketingServices: Record<string, ServiceDetailData> = {
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Search, paid media, content, creative, and marketing automation working together",
    heroDescription:
      "Attract qualified prospects, build consistent brand authority, and convert digital traffic into measurable inquiries through coordinated SEO, paid campaigns, social media, and automated follow-ups.",
    heroHighlights: ["Search & AI Visibility", "Paid Acquisition & Social", "Conversion & Analytics"],
    overview: {
      whatItIs:
        "Digital marketing unites search engine optimization, local visibility, paid search and social advertising, content creation, brand creative, and CRM automation to drive sustainable lead generation.",
      whyNeeded:
        "Running disconnected ads or sporadic social posts without clear landing pages, tracking, or follow-up wastes marketing spend. Coordinated channels reinforce each other and compound results.",
      problemsSolved: [
        "Low organic visibility leaving businesses completely dependent on paid clicks",
        "Ad spend going to untargeted audiences or slow, unconvincing landing pages",
        "Inconsistent brand messaging across search, social, and email channels",
        "Unclear marketing attribution with no visibility into which channels generate real leads",
      ],
      howPanaceaHelps:
        "Panacea aligns channel strategy, technical tracking, landing page UX, creative production, and transparent reporting so every marketing effort connects cleanly to business inquiries.",
    },
    offerings: [
      { title: "Search Engine Optimization (SEO)", desc: "Technical SEO, keyword strategy, on-page structure, and authority content for lasting organic discovery.", icon: "search" },
      { title: "Local SEO & AI Search Visibility", desc: "Google Business Profile optimization, location pages, and structured content ready for AI search answers.", icon: "globe" },
      { title: "Google Ads & Meta Advertising", desc: "Intent-driven search ads and creative-tested Facebook/Instagram campaigns with clean conversion tracking.", icon: "megaphone" },
      { title: "Social Media & Short-Form Video", desc: "Consistent content calendars, Reels/Shorts production, and community engagement that build trust.", icon: "video" },
      { title: "Content Marketing & Branding", desc: "Helpful guides, service pages, and cohesive visual identity systems that differentiate your business.", icon: "palette" },
      { title: "Marketing Automation & Analytics", desc: "Lead capture routing, email nurture sequences, CRM sync, and clear performance dashboards.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Clean Conversion Attribution", desc: "GA4, Google Tag Manager, and CRM lead-source tracking so you know what drives inquiries.", tag: "Analytics" },
      { title: "Landing Page + Campaign Synergy", desc: "Direct alignment between ad copy, search intent, and fast, persuasive landing pages.", tag: "Conversion" },
      { title: "Structured Experimentation", desc: "Disciplined testing of creatives, audiences, keywords, and offers to steadily refine performance.", tag: "Optimization" },
      { title: "Clear Monthly Reporting", desc: "Plain-language summaries of spend, traffic, lead quality, and next-month actions.", tag: "Transparency" },
    ],
    industries: [
      { industry: "B2B & Technology Services", useCase: "Search visibility, authority content, LinkedIn/Google lead funnels, and CRM nurturing." },
      { industry: "Local Services & Clinics", useCase: "Google Maps visibility, local search ads, review workflows, and fast booking pages." },
      { industry: "E-Commerce & Consumer Brands", useCase: "Shopping/Meta ad funnels, short-form product videos, and cart-recovery email flows." },
      { industry: "Education & Real Estate", useCase: "Admissions or property inquiry campaigns backed by automated WhatsApp/email follow-ups." },
    ],
    technologies: [
      { category: "Search & Analytics", items: ["Google Search Console", "Google Analytics 4", "Google Tag Manager", "Semrush / Ahrefs"] },
      { category: "Ad Platforms", items: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "Looker Studio"] },
      { category: "Content & Automation", items: ["HubSpot", "Mailchimp / Brevo", "Figma", "CapCut / Premiere"] },
    ],
    process: [
      { step: 1, name: "Channel & Funnel Audit", desc: "Review website health, current search rankings, ad accounts, tracking, and lead flow." },
      { step: 2, name: "Strategy & Channel Mix", desc: "Prioritize the right blend of SEO, paid ads, content, and automation for your budget." },
      { step: 3, name: "Tracking & Asset Setup", desc: "Configure GA4/GTM conversions, landing page improvements, and campaign creative." },
      { step: 4, name: "Campaign Execution", desc: "Launch structured search, social, content, and nurture workflows cleanly." },
      { step: 5, name: "Measure, Refine & Scale", desc: "Review real inquiry quality monthly and double down on top-performing channels." },
    ],
    whyChoose: [
      { title: "Marketing + Web Engineering Together", desc: "We fix technical SEO, page speed, and landing pages directly instead of waiting on external vendors." },
      { title: "Focused on Qualified Inquiries", desc: "Measured on real leads, bookings, and pipeline quality rather than vanity impressions." },
      { title: "Transparent Account Ownership", desc: "You retain full admin ownership of your ad accounts, analytics, and creative assets." },
      { title: "Clear, Honest Communication", desc: "Plain-language reporting and realistic expectations without inflated promises." },
    ],
    faqs: [
      { q: "Should we start with SEO, paid ads, or both?", a: "Paid search/social delivers immediate visibility and lets you test messaging quickly, while SEO and content build durable organic traffic over time. Combining both often yields the strongest balance." },
      { q: "Do we keep ownership of our Google Ads, Meta, and GA4 accounts?", a: "Yes. Campaigns run inside your own accounts so you retain complete historical data and billing transparency." },
      { q: "How do you track whether marketing is actually generating leads?", a: "We configure clean conversion tracking for form submissions, calls, and key site actions inside GA4 and link them back to campaign sources." },
      { q: "Can we engage Panacea for a single channel like SEO or Google Ads?", a: "Yes. Every marketing discipline is available individually or as a coordinated multi-channel retainer." },
    ],
    cta: {
      title: "Build a Predictable Digital Growth Engine",
      description: "Tell us your audience and growth priorities so we can recommend the cleanest channel mix.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=digital-marketing",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  seo: {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    subtitle: "Technical precision, search-intent content, and steady organic visibility on Google",
    heroDescription:
      "Improve how your website is crawled, understood, and ranked for the exact services and solutions your customers actively search for — built on clean white-hat SEO fundamentals.",
    heroHighlights: ["Technical SEO Audits", "Search-Intent Content", "Clean Analytics Tracking"],
    overview: {
      whatItIs:
        "Search Engine Optimization improves your website's technical health, page structure, content relevance, and authority so qualified buyers find your pages organically on Google.",
      whyNeeded:
        "Organic search captures prospects at the exact moment they are researching a solution — delivering compounding traffic without paying for every single click.",
      problemsSolved: [
        "Important service or product pages buried past page one for buyer-intent keywords",
        "Crawl errors, duplicate URLs, slow Core Web Vitals, or missing metadata holding rankings back",
        "Thin generic pages that fail to answer real customer questions clearly",
        "Unmeasured SEO retainers that report meaningless keyword lists without tracking leads",
      ],
      howPanaceaHelps:
        "Panacea combines deep technical SEO fixes, competitor and keyword research, clean on-page optimization, and transparent Search Console + GA4 reporting.",
    },
    offerings: [
      { title: "Technical SEO Audits & Fixes", desc: "Resolve crawlability, indexing, canonical tags, Core Web Vitals, XML sitemaps, and broken links.", icon: "wrench" },
      { title: "Keyword & Intent Research", desc: "Map commercial and informational queries directly to dedicated landing pages and guides.", icon: "search" },
      { title: "On-Page & Content Optimization", desc: "Refine titles, headings, internal linking, and clear copy aligned to searcher intent.", icon: "layout" },
      { title: "Structured Data (Schema)", desc: "Implement JSON-LD schema for services, FAQs, articles, and organization clarity.", icon: "code" },
      { title: "Monthly SEO Reporting", desc: "Track impressions, clicks, non-branded rankings, and organic inquiries clearly each month.", icon: "barChart" },
    ],
    capabilities: [
      { title: "White-Hat Sustainability", desc: "Clean, guideline-aligned practices built to endure search algorithm updates.", tag: "Long-Term" },
      { title: "Direct Engineering Execution", desc: "Our developers implement speed, schema, and semantic HTML fixes directly when needed.", tag: "Technical" },
      { title: "Internal Link Architecture", desc: "Logical topic clusters and hub-and-spoke linking that strengthen key money pages.", tag: "Structure" },
      { title: "Conversion-Aligned Traffic", desc: "Prioritizing buyer-intent service queries rather than irrelevant high-volume traffic.", tag: "ROI Focus" },
    ],
    industries: [
      { industry: "B2B & IT Services", useCase: "Ranking dedicated service, industry, and solution pages for commercial buyer queries." },
      { industry: "E-Commerce & Retail", useCase: "Category page architecture, product schema, and clean faceted URL handling." },
      { industry: "Healthcare & Education", useCase: "Helpful informational hubs and program/treatment pages built on clear expertise." },
      { industry: "SaaS & Product Companies", useCase: "Use-case landing pages, comparison content, and problem-solving guides." },
    ],
    technologies: [
      { category: "Search & Crawl Tools", items: ["Google Search Console", "Screaming Frog", "Ahrefs", "Semrush"] },
      { category: "Speed & Schema", items: ["PageSpeed Insights", "Lighthouse", "JSON-LD Schema", "GA4"] },
    ],
    process: [
      { step: 1, name: "Technical & Baseline Audit", desc: "Crawl your site, inspect Search Console data, and uncover indexing or speed blockers." },
      { step: 2, name: "Keyword & Page Mapping", desc: "Identify high-intent queries and assign clear keyword targets to each page." },
      { step: 3, name: "Technical & On-Page Fixes", desc: "Clean up metadata, headings, internal links, schema, and Core Web Vitals." },
      { step: 4, name: "Content Expansion", desc: "Publish structured service pages and helpful guides answering buyer questions." },
      { step: 5, name: "Track & Iterate", desc: "Review organic clicks, ranking movement, and inquiries monthly to guide next actions." },
    ],
    whyChoose: [
      { title: "Technical + Content Balance", desc: "We fix both underlying site architecture and customer-facing page quality." },
      { title: "No Black-Hat Shortcuts", desc: "Zero spammy link schemes or keyword stuffing that risk penalties." },
      { title: "Transparent Search Console Data", desc: "Reporting grounded directly in your own Google Search Console and GA4 metrics." },
      { title: "Focused on Business Leads", desc: "Success is measured by qualified organic inquiries, not vanity metrics." },
    ],
    faqs: [
      { q: "How long does SEO take to show meaningful movement?", a: "Technical fixes and on-page improvements can begin indexing within weeks, while steady organic growth typically builds over 3 to 6 months depending on competition and site history." },
      { q: "Do you guarantee #1 rankings on Google?", a: "No reputable SEO partner can guarantee a fixed ranking because Google controls search algorithms. We commit to clean technical execution, intent-matched content, and transparent progress tracking." },
      { q: "Will you optimize our existing pages or create new ones?", a: "Both. We start by strengthening high-potential existing pages and then fill content gaps with targeted service or guide pages." },
      { q: "Can your team implement technical SEO changes directly on our site?", a: "Yes. Because Panacea also has web engineers, we can implement metadata, schema, redirects, and speed fixes cleanly." },
    ],
    cta: {
      title: "Strengthen Your Organic Search Visibility",
      description: "Share your website URL and target markets for a practical SEO audit and action plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=seo",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "local-seo": {
    slug: "local-seo",
    title: "Local SEO",
    subtitle: "Stand out in Google Maps and neighborhood searches when nearby customers are ready",
    heroDescription:
      "Strengthen your Google Business Profile, local citations, service-area landing pages, and review workflows so customers searching in your city find and contact you first.",
    heroHighlights: ["Google Business Profile", "City & Service-Area Pages", "Review & Citation Hygiene"],
    overview: {
      whatItIs:
        "Local SEO optimizes your Google Business Profile, website location signals, directory listings, and customer review workflows to capture high-intent regional and 'near me' searches.",
      whyNeeded:
        "Local searchers are often ready to call, visit, or request a quote immediately. Incomplete profiles, inconsistent addresses, or weak location pages hand those inquiries directly to nearby competitors.",
      problemsSolved: [
        "Missing or poorly categorized Google Business Profiles failing to appear in the Map Pack",
        "Inconsistent Name, Address, and Phone (NAP) listings across online directories",
        "Generic websites lacking clear city or service-area landing pages",
        "No simple process for satisfied customers to leave authentic Google reviews",
      ],
      howPanaceaHelps:
        "Panacea cleans up local citations, optimizes Google Business Profiles, builds helpful location pages with LocalBusiness schema, and sets up practical review-request workflows.",
    },
    offerings: [
      { title: "Google Business Profile Optimization", desc: "Primary/secondary categories, service lists, photo updates, Q&A, and regular profile posts.", icon: "globe" },
      { title: "Local Citation & NAP Cleanup", desc: "Audit and align business details consistently across trusted local and industry directories.", icon: "checkCircle" },
      { title: "Location & Service-Area Pages", desc: "Focused, non-spammy city pages tailored to the services you offer in each region.", icon: "layout" },
      { title: "LocalBusiness Schema Markup", desc: "Structured address, hours, geo, and contact schema helping search engines verify your footprint.", icon: "code" },
      { title: "Review Generation & Response Ops", desc: "Simple post-service review links and professional response templates that build local trust.", icon: "users" },
    ],
    capabilities: [
      { title: "Multi-Location Readiness", desc: "Clean profile and landing-page governance for single offices or multi-branch networks.", tag: "Scalable" },
      { title: "Call & Direction Tracking", desc: "UTM-tagged profile links and GBP insights tracking calls, website clicks, and direction requests.", tag: "Attribution" },
      { title: "Authentic Review Hygiene", desc: "Policy-compliant workflows encouraging genuine customer feedback without risky gimmicks.", tag: "Compliance" },
      { title: "Local Competitor Benchmarking", desc: "Clear visibility into how nearby competitors structure categories, reviews, and pages.", tag: "Insights" },
    ],
    industries: [
      { industry: "Clinics, Dental & Healthcare", useCase: "Capturing local appointment searches across specialties and neighborhood branches." },
      { industry: "Home, Event & Local Services", useCase: "Service-area visibility for rentals, repairs, cleaning, and on-site providers." },
      { industry: "Education & Childcare Centers", useCase: "Helping local parents find nearby campuses, view reviews, and book visits." },
      { industry: "Retail, Hospitality & Showrooms", useCase: "Driving accurate map directions, store hours, and local foot traffic." },
    ],
    technologies: [
      { category: "Local Platforms", items: ["Google Business Profile", "Apple Business Connect", "Bing Places"] },
      { category: "Tracking & Schema", items: ["Google Search Console", "GA4 + UTM Tracking", "LocalBusiness JSON-LD", "BrightLocal"] },
    ],
    process: [
      { step: 1, name: "Local Footprint Audit", desc: "Inspect Google Business Profile, NAP accuracy, local rankings, and review volume." },
      { step: 2, name: "GBP & Citation Alignment", desc: "Optimize profile categories, descriptions, services, media, and core directory listings." },
      { step: 3, name: "Location Page & Schema Build", desc: "Create clear local landing pages with structured LocalBusiness markup." },
      { step: 4, name: "Review Workflow Setup", desc: "Provide clean post-service review links and response guidelines for your team." },
      { step: 5, name: "Local Performance Tracking", desc: "Monitor map impressions, calls, clicks, and local inquiries monthly." },
    ],
    whyChoose: [
      { title: "Policy-Safe Practices", desc: "Strict adherence to Google Business Profile guidelines so listings never risk suspension." },
      { title: "Real Local Utility", desc: "Genuine, helpful location pages instead of thin doorway spam." },
      { title: "Clear Local Lead Metrics", desc: "Track actual calls, website visits, and direction taps from your listings." },
      { title: "Seamless Website Alignment", desc: "Connects GBP profiles directly to fast, mobile-friendly local landing pages." },
    ],
    faqs: [
      { q: "Can Local SEO help if we serve multiple cities or have more than one office?", a: "Yes. We structure individual Google Business Profiles for physical branches and tailored service-area pages for the regions you cover." },
      { q: "Do we need a physical storefront to use Local SEO?", a: "No. Service-area businesses that travel to customers can optimize Google Business Profile cleanly with hidden street addresses and defined service regions." },
      { q: "How do you help us get more Google reviews safely?", a: "We set up simple direct review links and polite post-service email/WhatsApp prompts — never fake reviews or policy-violating incentives." },
      { q: "How do we measure Local SEO progress?", a: "Through Google Business Profile calls, website clicks, direction requests, local search queries, and tracked inquiry forms." },
    ],
    cta: {
      title: "Get Found First by Local Customers",
      description: "Share your business locations and service areas to plan a focused Local SEO cleanup and growth plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=local-seo",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "ai-search": {
    slug: "ai-search",
    title: "AI Search Visibility (GEO / AEO)",
    subtitle: "Make your brand clear, structured, and citable across AI answers and modern search",
    heroDescription:
      "Prepare your website for AI Overviews, ChatGPT, Perplexity, and Gemini — structuring authoritative service explanations, clean schema, and verifiable facts so AI engines represent your business accurately.",
    heroHighlights: ["Answer-Engine Structure", "Entity & Schema Clarity", "Verifiable Expert Content"],
    overview: {
      whatItIs:
        "AI Search Visibility (also called Answer Engine Optimization or Generative Engine Optimization) structures your site's content, entities, and technical signals so AI-powered search tools can accurately cite and recommend your services.",
      whyNeeded:
        "More buyers now ask AI assistants to compare vendors, explain solutions, and shortlist providers. Websites filled with vague marketing fluff or poor structure are easily overlooked or misrepresented.",
      problemsSolved: [
        "AI search summaries omitting your brand or misstating what services you actually offer",
        "Vague, unstructured copy that answer engines struggle to extract clean facts from",
        "Missing Organization, Service, and FAQ schema leaving brand entities ambiguous",
        "Technical crawler blocks or client-only rendering hiding key information from bots",
      ],
      howPanaceaHelps:
        "Panacea audits how AI search engines currently interpret your brand, strengthens entity and JSON-LD schema, crafts clear answer-first FAQ and service content, and ensures clean server-rendered crawlability.",
    },
    offerings: [
      { title: "AI Visibility & Citation Audit", desc: "Evaluate how Google AI Overviews, ChatGPT, and Perplexity currently describe your brand and category.", icon: "search" },
      { title: "Answer-First Content Architecture", desc: "Clear definitions, comparison clarity, and direct Q&A blocks designed for both human readers and AI extraction.", icon: "layout" },
      { title: "Entity & JSON-LD Schema", desc: "Structured Organization, Service, Product, and FAQPage markup establishing unambiguous brand facts.", icon: "code" },
      { title: "Technical Crawler Readiness", desc: "Verify server-side rendering, robots.txt hygiene, clean canonicals, and fast HTML delivery.", icon: "globe" },
      { title: "Authoritative Topic Hubs", desc: "Publish original, factual guides and service documentation that earn natural citations.", icon: "sparkles" },
    ],
    capabilities: [
      { title: "Clarity Over Buzzwords", desc: "Direct, factual service explanations that both human decision-makers and LLMs trust.", tag: "Authority" },
      { title: "SEO + AEO Alignment", desc: "Built on strong traditional technical SEO foundations so rankings and AI citations reinforce each other.", tag: "Unified" },
      { title: "Structured Knowledge Signals", desc: "Consistent brand descriptions across your website, LinkedIn, directories, and schema.", tag: "Entities" },
      { title: "Ongoing Citation Monitoring", desc: "Periodic prompt checks across major AI engines to track visibility and accuracy.", tag: "Tracking" },
    ],
    industries: [
      { industry: "B2B Software & IT Services", useCase: "Ensuring clear, accurate representation when buyers ask AI tools to shortlist vendors." },
      { industry: "SaaS & Technical Products", useCase: "Structured feature documentation, integration matrices, and clear use-case answers." },
      { industry: "Healthcare & Legal Services", useCase: "Factual, well-structured FAQ and service pages that avoid vague or misleading summaries." },
      { industry: "E-Commerce & Specialized Brands", useCase: "Clear product specifications, comparison clarity, and structured catalog schema." },
    ],
    technologies: [
      { category: "Standards & Markup", items: ["JSON-LD Schema.org", "Semantic HTML5", "Server-Side Rendering", "XML Sitemaps"] },
      { category: "Audit & Monitoring", items: ["Google Search Console", "GA4 AI Referral Tracking", "Structured Content Audits"] },
    ],
    process: [
      { step: 1, name: "AI Citation & Entity Baseline", desc: "Test key buyer prompts across AI search tools and audit existing brand entity signals." },
      { step: 2, name: "Technical Crawl & Schema Review", desc: "Verify HTML accessibility, SSR output, robots rules, and JSON-LD completeness." },
      { step: 3, name: "Content & FAQ Restructuring", desc: "Rewrite key service and FAQ sections for crisp, direct, verifiable clarity." },
      { step: 4, name: "Authority & Brand Consistency", desc: "Align external profiles, documentation, and supporting topic hubs." },
      { step: 5, name: "Monitoring & Refinement", desc: "Track AI referral traffic in GA4 and periodically re-test category prompts." },
    ],
    whyChoose: [
      { title: "Grounded in Real Technical SEO", desc: "No gimmicks — built on clean HTML, strong schema, and genuinely helpful content." },
      { title: "Human-First Readability", desc: "Content structured clearly for AI also converts human visitors better." },
      { title: "Full Technical Implementation", desc: "We implement SSR, schema, and page structure improvements directly." },
      { title: "Honest Measurement", desc: "Transparent tracking of AI referral visits, Search Console queries, and brand accuracy." },
    ],
    faqs: [
      { q: "Is AI Search Visibility separate from traditional SEO?", a: "They work closely together. Strong technical SEO, fast server-rendered pages, and clear authority content remain the core foundation that feeds both Google rankings and AI answers." },
      { q: "Can anyone guarantee that ChatGPT or Google AI Overviews will recommend our brand?", a: "No one can force a specific AI output, but clear factual content, consistent brand entities, and clean technical structure substantially improve your eligibility to be accurately cited." },
      { q: "Does this require publishing spammy AI-generated blog posts?", a: "Quite the opposite. Generic filler hurts credibility — clear, original, factual service pages and thoughtful FAQs perform far better." },
      { q: "Can we track traffic coming from AI search tools?", a: "Yes. We configure GA4 referral segments to monitor visits and conversions arriving from ChatGPT, Perplexity, and related AI platforms." },
    ],
    cta: {
      title: "Prepare Your Brand for AI-Powered Search",
      description: "Share your website to audit how clearly search and AI tools currently understand your business.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ai-search",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "google-ads": {
    slug: "google-ads",
    title: "Google Ads / PPC",
    subtitle: "Intent-driven search and shopping campaigns engineered for qualified inquiries",
    heroDescription:
      "Reach buyers at the exact moment they search for your services — with tightly structured Google Ads campaigns, negative keyword discipline, clean conversion tracking, and landing page alignment.",
    heroHighlights: ["High-Intent Search Ads", "Clean Conversion Tracking", "Disciplined Budget Control"],
    overview: {
      whatItIs:
        "Google Ads (PPC) management builds, tracks, and continuously optimizes paid search, display, and shopping campaigns to capture active buyer demand.",
      whyNeeded:
        "Unlike passive interruption ads, Google Search reaches people explicitly looking for what you sell — but poorly structured campaigns quickly burn budget on irrelevant clicks.",
      problemsSolved: [
        "Wasted ad spend triggered by broad, irrelevant search terms without negative keywords",
        "Broken or missing conversion tracking making it impossible to know true cost per lead",
        "Sending paid clicks to slow homepages instead of focused service landing pages",
        "Set-and-forget campaigns drifting in cost per acquisition over time",
      ],
      howPanaceaHelps:
        "Panacea builds tightly themed ad groups, audits search term reports weekly, configures accurate GA4/GTM conversion tracking, and pairs ads with clear, fast landing pages.",
    },
    offerings: [
      { title: "Search Campaign Architecture", desc: "Tightly themed ad groups, intent-focused match types, and compelling ad copy extensions.", icon: "search" },
      { title: "Conversion & Call Tracking", desc: "Accurate Google Tag Manager and GA4 tracking for form fills, calls, and qualified actions.", icon: "barChart" },
      { title: "Negative Keyword & Bid Hygiene", desc: "Ongoing search-term pruning and bid strategy tuning to protect budget from irrelevant clicks.", icon: "shield" },
      { title: "Landing Page Alignment", desc: "Recommendations and custom landing page improvements that boost Quality Score and lead conversion.", icon: "layout" },
      { title: "Performance Max & Remarketing", desc: "Structured retargeting and shopping/PMax setups with clear asset groups and audience signals.", icon: "megaphone" },
    ],
    capabilities: [
      { title: "Zero-Waste Search Term Pruning", desc: "Regular search query audits blocking job seekers, freebie hunters, and off-topic clicks.", tag: "Efficiency" },
      { title: "Full Account Ownership", desc: "Campaigns built inside your own Google Ads account with complete billing transparency.", tag: "Transparency" },
      { title: "Ad Copy & Extension Testing", desc: "Iterative testing of headlines, sitelinks, callouts, and value propositions.", tag: "Optimization" },
      { title: "Clear Cost-Per-Lead Reporting", desc: "Live dashboards showing spend, clicks, conversions, and cost per qualified inquiry.", tag: "Reporting" },
    ],
    industries: [
      { industry: "B2B & IT Services", useCase: "High-intent commercial search campaigns driving consultation and RFP inquiries." },
      { industry: "Local Services & Clinics", useCase: "Geo-targeted search and call campaigns capturing urgent regional demand." },
      { industry: "E-Commerce & Retail", useCase: "Google Shopping feeds, product-level margin bidding, and cart remarketing." },
      { industry: "Education & Real Estate", useCase: "Program and property search campaigns linked directly to lead-capture landing pages." },
    ],
    technologies: [
      { category: "Ad & Tracking Stack", items: ["Google Ads", "Google Tag Manager", "Google Analytics 4", "Enhanced Conversions"] },
      { category: "Reporting & Research", items: ["Looker Studio", "Keyword Planner", "Merchant Center", "CRM Lead Sync"] },
    ],
    process: [
      { step: 1, name: "Account & Keyword Discovery", desc: "Audit past ad data (if any), research buyer search intent, and define target CPA." },
      { step: 2, name: "Tracking & Landing Page Setup", desc: "Verify form/call conversion tracking and ensure landing pages load fast and match intent." },
      { step: 3, name: "Campaign Build & Launch", desc: "Structure ad groups, extensions, geo targeting, negative lists, and ad variations." },
      { step: 4, name: "Weekly Optimization", desc: "Prune search terms, refine bids, pause underperforming ads, and test fresh messaging." },
      { step: 5, name: "Monthly Lead & ROI Review", desc: "Review conversion quality with your sales team and adjust budget allocation." },
    ],
    whyChoose: [
      { title: "Built Around Lead Quality", desc: "We optimize for actual sales-qualified inquiries, not cheap low-intent clicks." },
      { title: "Transparent Billing", desc: "You pay Google directly from your own account with zero hidden media markups." },
      { title: "Landing Page + Ad Alignment", desc: "Our design and web teams can optimize destination pages alongside campaigns." },
      { title: "Active Weekly Management", desc: "Continuous search-term cleanup and testing rather than passive automation." },
    ],
    faqs: [
      { q: "How much ad budget do we need to start Google Ads?", a: "Budget depends on your industry's cost-per-click and geographic target. We estimate realistic click volumes and starting budgets during discovery before you spend a dollar." },
      { q: "Do we pay Google directly for ad spend?", a: "Yes. Your card or billing profile stays directly in your own Google Ads account, completely separate from management fees." },
      { q: "Can you audit and fix our existing Google Ads account?", a: "Yes. We frequently audit wasted search terms, broad-match leaks, and broken tracking to improve efficiency quickly." },
      { q: "Will we need dedicated landing pages?", a: "Dedicated service landing pages usually convert significantly better than generic homepages. We can optimize your current pages or design focused ones." },
    ],
    cta: {
      title: "Capture High-Intent Search Demand Cleanly",
      description: "Share your services, target regions, and lead goals to plan a disciplined Google Ads strategy.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=google-ads",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "meta-ads": {
    slug: "meta-ads",
    title: "Meta Advertising",
    subtitle: "Creative-led Facebook and Instagram campaigns engineered for reach and conversions",
    heroDescription:
      "Turn attention on Instagram and Facebook into leads and sales — pairing thumb-stopping creative testing, clean Pixel + Conversions API tracking, and disciplined audience scaling.",
    heroHighlights: ["Facebook & Instagram Ads", "Pixel & CAPI Tracking", "Structured Creative Testing"],
    overview: {
      whatItIs:
        "Meta advertising plans, designs, tracks, and optimizes paid social campaigns across Instagram, Facebook, Reels, and Stories to build demand and drive direct conversions.",
      whyNeeded:
        "Many buyers aren't actively searching on Google yet — Meta lets you visually demonstrate your product or service to well-matched audiences and retarget warm website visitors.",
      problemsSolved: [
        "Ad fatigue from running the same static banner until click costs climb",
        "Inaccurate conversion tracking due to missing Conversions API (CAPI) setup",
        "Low-quality instant-form leads lacking proper qualification questions",
        "Boosting posts randomly instead of running structured funnel campaigns",
      ],
      howPanaceaHelps:
        "Panacea pairs structured Meta Ads Manager campaigns with fresh creative angles, clean Pixel + CAPI event tracking, qualified lead forms or landing pages, and transparent reporting.",
    },
    offerings: [
      { title: "Full-Funnel Campaign Structure", desc: "Prospecting, engagement, and warm retargeting campaigns across Feed, Stories, and Reels.", icon: "megaphone" },
      { title: "Ad Creative & Hook Testing", desc: "Static, carousel, and short-form video variations tested systematically to find winning angles.", icon: "palette" },
      { title: "Pixel & Conversions API Setup", desc: "Clean server-side and browser event tracking improving Meta's optimization accuracy.", icon: "code" },
      { title: "Qualified Lead Gen Campaigns", desc: "High-intent instant forms with screening questions or fast website landing-page flows.", icon: "users" },
      { title: "E-Commerce Catalog & Dynamic Ads", desc: "Product feed integration and dynamic retargeting for cart abandoners and browsers.", icon: "zap" },
    ],
    capabilities: [
      { title: "Creative-First Performance", desc: "Continuous rotation of hooks, visuals, and offers to beat creative fatigue early.", tag: "Creative" },
      { title: "Lead Quality Filtering", desc: "Intent questions and CRM integration so sales teams receive serious prospects.", tag: "Lead Quality" },
      { title: "Accurate Event Hygiene", desc: "Deduplicated Pixel + CAPI events feeding clean conversion signals back to Meta.", tag: "Tracking" },
      { title: "Clear Funnel Visibility", desc: "Reporting covering CPM, CTR, hook rate, cost per lead/purchase, and creative winners.", tag: "Analytics" },
    ],
    industries: [
      { industry: "E-Commerce & D2C Brands", useCase: "Visual product storytelling, Reels ads, catalog campaigns, and cart retargeting." },
      { industry: "Local Services, Clinics & Events", useCase: "Geo-targeted Instagram/Facebook lead ads driving bookings and inquiries." },
      { industry: "Education & Training", useCase: "Webinar registrations, course inquiry funnels, and parent/student awareness campaigns." },
      { industry: "Real Estate & Hospitality", useCase: "Visual property/venue showcases with qualified site-visit or booking lead forms." },
    ],
    technologies: [
      { category: "Meta Ecosystem", items: ["Meta Ads Manager", "Meta Business Suite", "Meta Pixel", "Conversions API (CAPI)"] },
      { category: "Creative & Analytics", items: ["Figma", "Reels / Short Video", "GA4 + UTM Tagging", "Looker Studio"] },
    ],
    process: [
      { step: 1, name: "Offer & Audience Strategy", desc: "Clarify ideal customer segments, core value hooks, and conversion destination." },
      { step: 2, name: "Tracking & Account Hygiene", desc: "Configure Pixel, CAPI, domain verification, and CRM lead sync cleanly." },
      { step: 3, name: "Creative Production", desc: "Design crisp static, carousel, and Reels ad variants tailored to Meta placements." },
      { step: 4, name: "Launch & Iterative Testing", desc: "Test hooks, formats, and audiences cleanly while pausing fatigued ads early." },
      { step: 5, name: "Scale & Report", desc: "Reallocate spend into winning creatives and share clear monthly performance insights." },
    ],
    whyChoose: [
      { title: "Structured Ads Manager Execution", desc: "Real campaign architecture — never wasteful random post boosting." },
      { title: "Creative + Performance United", desc: "Designers and media buyers collaborate so creatives actually match audience psychology." },
      { title: "Clean Lead Handoff", desc: "Instant CRM/email sync so your team follows up while prospect interest is hot." },
      { title: "Full Account Transparency", desc: "Your Business Manager, ad account, and creative library remain 100% yours." },
    ],
    faqs: [
      { q: "Should we use Meta Instant Forms or send traffic to our website?", a: "Instant Forms with smart qualifying questions work well for fast lead volume on mobile, while dedicated landing pages often produce higher-intent prospects. We test what delivers the best sales quality for you." },
      { q: "Do you create the ad graphics and short videos too?", a: "Yes. Our creative team produces static, carousel, and Reels-formatted ad variations tailored to Meta placements." },
      { q: "Why is Meta Conversions API (CAPI) important?", a: "Browser privacy restrictions can block standard pixels. Pairing Pixel with CAPI improves conversion visibility and helps Meta optimize delivery more accurately." },
      { q: "How often are creatives refreshed?", a: "We monitor frequency and click-through trends continuously and rotate fresh hooks and visuals before performance fatigues." },
    ],
    cta: {
      title: "Turn Social Attention Into Qualified Inquiries",
      description: "Tell us about your offer and target customers to build a creative-led Meta advertising plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=meta-ads",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "social-media": {
    slug: "social-media",
    title: "Social Media Marketing",
    subtitle: "Consistent brand presence, thoughtful storytelling, and engaged digital communities",
    heroDescription:
      "Build lasting audience trust across Instagram, LinkedIn, Facebook, and YouTube through structured content calendars, crisp brand visuals, and active community management.",
    heroHighlights: ["Multi-Platform Strategy", "Cohesive Visual Feeds", "Consistent Publishing"],
    overview: {
      whatItIs:
        "Social media marketing plans, creates, schedules, and analyzes organic content across your key social platforms to strengthen brand recognition, educate buyers, and foster community engagement.",
      whyNeeded:
        "Prospective clients routinely check your Instagram or LinkedIn before reaching out. An inactive or inconsistent social profile weakens credibility even when your website looks great.",
      problemsSolved: [
        "Irregular posting schedules that go quiet for weeks whenever teams get busy",
        "Mismatched graphics and off-brand captions diluting visual identity",
        "Posting promotional flyers with zero educational value or audience engagement",
        "Lack of clarity on which content formats actually resonate with followers",
      ],
      howPanaceaHelps:
        "Panacea builds repeatable monthly content pillars, designs cohesive carousel and video templates, manages scheduling and approvals smoothly, and tracks meaningful engagement trends.",
    },
    offerings: [
      { title: "Social Strategy & Content Pillars", desc: "Define platform-specific voice, educational themes, and posting cadence aligned to your audience.", icon: "compass" },
      { title: "Visual Feed & Carousel Design", desc: "Crisp branded templates, educational carousels, and announcement graphics that look cohesive.", icon: "palette" },
      { title: "Reels & Short-Form Content", desc: "Platform-native vertical clips highlighting products, tips, behind-the-scenes work, and team expertise.", icon: "video" },
      { title: "LinkedIn B2B Positioning", desc: "Thoughtful company and leadership posts crafted to build credibility with B2B decision-makers.", icon: "users" },
      { title: "Scheduling & Engagement Insights", desc: "Organized approval calendars, consistent publishing, and monthly reach/engagement reviews.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Platform-Native Formats", desc: "Tailoring messaging for LinkedIn professionals vs. Instagram visual discovery rather than blind copy-pasting.", tag: "Relevance" },
      { title: "Smooth Monthly Approvals", desc: "Organized content calendars shared ahead of time for quick, stress-free sign-off.", tag: "Workflow" },
      { title: "Brand Consistency", desc: "Strict adherence to typography, color palette, and tone across every post.", tag: "Identity" },
      { title: "Actionable Content Metrics", desc: "Tracking saves, shares, profile visits, and link clicks to refine future topics.", tag: "Insights" },
    ],
    industries: [
      { industry: "B2B & Technology Companies", useCase: "LinkedIn expertise posts, product walkthroughs, and culture highlights that build trust." },
      { industry: "Consumer Brands & Retail", useCase: "Visual product stories, seasonal collections, Reels, and community engagement." },
      { industry: "Education & Clinics", useCase: "Helpful tips, campus/facility highlights, and approachable expert explainers." },
      { industry: "Events, Hospitality & Real Estate", useCase: "Visual showcase feeds, behind-the-scenes setups, and local audience discovery." },
    ],
    technologies: [
      { category: "Platforms", items: ["Instagram", "LinkedIn", "Facebook", "YouTube Shorts", "X"] },
      { category: "Creative & Ops", items: ["Figma", "Adobe Creative Suite", "Meta Business Suite", "Scheduling & Analytics Tools"] },
    ],
    process: [
      { step: 1, name: "Channel & Audience Audit", desc: "Review current profiles, visual consistency, competitor presence, and audience expectations." },
      { step: 2, name: "Content Pillars & Tone", desc: "Define recurring themes mixing expertise, proof, product value, and culture." },
      { step: 3, name: "Monthly Calendar & Creative", desc: "Draft captions, carousels, graphics, and short-form video scripts for review." },
      { step: 4, name: "Publishing & Community Care", desc: "Publish consistently at optimal times and keep profile details and highlights fresh." },
      { step: 5, name: "Monthly Insights & Refinement", desc: "Analyze top-performing topics and formats to sharpen the next month's plan." },
    ],
    whyChoose: [
      { title: "Substance Over Filler", desc: "Posts designed to inform and build real credibility rather than generic holiday templates." },
      { title: "Cohesive Visual Polish", desc: "Your social profiles look as sharp and modern as your website." },
      { title: "Predictable Approval Rhythm", desc: "Clear monthly calendars eliminate last-minute posting scrambles." },
      { title: "Aligned With Paid & Web Teams", desc: "Organic winners can smoothly support ad campaigns and website storytelling." },
    ],
    faqs: [
      { q: "Which social platforms should our business focus on?", a: "We recommend focusing deeply on the 2–3 platforms where your buyers actually spend time — typically LinkedIn + Instagram for B2B/services, or Instagram + Facebook + YouTube Shorts for consumer and local brands." },
      { q: "Do we get to review and approve posts before they go live?", a: "Yes. Every month's visuals and captions are shared in an organized calendar for your review and feedback before scheduling." },
      { q: "How do you get real photos or topics from our team?", a: "We run a brief monthly alignment call and provide simple prompts so capturing authentic team, product, or project updates takes minimal time." },
      { q: "Can social media marketing be paired with Meta Ads?", a: "Yes. Strong organic content builds trust for prospects who click your ads and check your profile before inquiring." },
    ],
    cta: {
      title: "Build a Credible, Consistent Social Presence",
      description: "Tell us which channels matter most to your brand and let us build a structured monthly social plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=social-media",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "content-marketing": {
    slug: "content-marketing",
    title: "Content Marketing",
    subtitle: "Clear, authoritative website copy, guides, and editorial content that earn buyer trust",
    heroDescription:
      "Educate prospective customers, strengthen organic search visibility, and shorten sales conversations with well-researched service pages, practical articles, and structured brand messaging.",
    heroHighlights: ["Search-Intent Editorial", "High-Clarity Web Copy", "B2B & Consumer Guides"],
    overview: {
      whatItIs:
        "Content marketing plans, writes, structures, and distributes helpful articles, service pages, FAQs, and brand guides that answer real customer questions and demonstrate domain expertise.",
      whyNeeded:
        "Buyers research thoroughly before contacting a company. Clear, genuinely useful content builds authority, supports SEO and AI search visibility, and pre-qualifies inbound leads.",
      problemsSolved: [
        "Generic, thin website copy that fails to explain how your services solve real problems",
        "Inactive blogs or AI-sounding filler articles that fail to rank or engage readers",
        "Sales teams repeatedly answering the same foundational questions over email",
        "Lack of structured educational content to fuel SEO, newsletters, and LinkedIn",
      ],
      howPanaceaHelps:
        "Panacea pairs keyword and buyer research with clear editorial craft — producing clean, readable, non-fluffy content structured for both human decision-makers and search engines.",
    },
    offerings: [
      { title: "Service & Landing Page Copy", desc: "Clear, persuasive website copy structured around customer problems, solutions, and proof.", icon: "layout" },
      { title: "SEO Articles & Deep Guides", desc: "Well-researched blog posts and topic hubs targeting real buyer questions and search intent.", icon: "search" },
      { title: "Comparison & FAQ Libraries", desc: "Direct, transparent answers helping prospects evaluate options and choose confidently.", icon: "checkCircle" },
      { title: "Email & Newsletter Content", desc: "Consistent educational updates that keep subscribers warm without pushy sales noise.", icon: "megaphone" },
      { title: "Content Audits & Refreshes", desc: "Update aging articles and thin pages with stronger structure, accuracy, and internal links.", icon: "wrench" },
    ],
    capabilities: [
      { title: "Zero-Fluff Editorial Standard", desc: "Clear, human-readable prose focused on accuracy and usefulness rather than word-count padding.", tag: "Quality" },
      { title: "Search & AI Readability", desc: "Clean headings, concise summaries, and structured Q&As that perform well in Google and AI search.", tag: "Discovery" },
      { title: "Multi-Channel Repurposing", desc: "Every core guide can cleanly fuel LinkedIn posts, email sequences, and sales collateral.", tag: "Leverage" },
      { title: "Performance Measurement", desc: "Tracking organic traffic, engagement, and assisted inquiries per content piece.", tag: "Analytics" },
    ],
    industries: [
      { industry: "Technology & SaaS", useCase: "Architecture explainers, implementation guides, and clear product/service pages." },
      { industry: "Professional & Financial Services", useCase: "Educational articles and FAQ libraries building high-trust authority." },
      { industry: "Healthcare & Education", useCase: "Accessible, accurate guides answering parent, student, and patient questions." },
      { industry: "E-Commerce & Specialty Brands", useCase: "Buying guides, care tips, and category content supporting organic product discovery." },
    ],
    technologies: [
      { category: "Research & SEO", items: ["Google Search Console", "Ahrefs / Semrush", "Keyword Intent Mapping"] },
      { category: "Publishing & Tracking", items: ["Next.js / MDX", "Sanity / Strapi / WordPress", "GA4 Content Analytics"] },
    ],
    process: [
      { step: 1, name: "Audience & Topic Discovery", desc: "Capture real buyer questions from sales calls, Search Console, and competitor gaps." },
      { step: 2, name: "Editorial Roadmap", desc: "Prioritize high-impact service pages, pillar guides, and supporting articles." },
      { step: 3, name: "Structured Drafting", desc: "Write clear, accurate drafts with strong headings, examples, and scannable layout." },
      { step: 4, name: "Subject-Matter Review", desc: "Collaborate quickly with your team to verify technical and brand accuracy." },
      { step: 5, name: "Publish, Link & Measure", desc: "Optimize metadata and internal links, publish cleanly, and track organic performance." },
    ],
    whyChoose: [
      { title: "Written for Real Decision-Makers", desc: "Clear, practical explanations without bloated jargon or generic filler." },
      { title: "SEO Built Naturally", desc: "Intent-matched structure and clean headings without awkward keyword stuffing." },
      { title: "Direct Publishing Support", desc: "We can format, add schema/metadata, and publish cleanly into your CMS or codebase." },
      { title: "Compounding Brand Asset", desc: "Every well-crafted guide continues attracting and educating prospects long after publishing." },
    ],
    faqs: [
      { q: "How do you ensure content accurately reflects our industry expertise?", a: "We align on brief outlines and key points with your team before drafting and run every piece through your review so technical accuracy stays spotless." },
      { q: "Can you rewrite our existing website pages as well as publish blog articles?", a: "Yes. Strengthening core homepage and service pages is often the highest-impact place to start before expanding into articles." },
      { q: "How many pieces of content should we publish per month?", a: "Consistency and depth matter more than volume — even 2 to 4 thorough, intent-matched pieces per month outperform dozens of thin filler posts." },
      { q: "Do you handle metadata, internal linking, and CMS formatting?", a: "Yes. We deliver publish-ready content complete with title tags, meta descriptions, clean heading structure, and internal link suggestions." },
    ],
    cta: {
      title: "Turn Clear Content Into Compounding Trust",
      description: "Share your website and audience questions to map out a practical content marketing roadmap.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=content-marketing",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "video-reels": {
    slug: "video-reels",
    title: "Video & Reels Production",
    subtitle: "Crisp short-form videos, product explainers, and motion edits built for modern feeds",
    heroDescription:
      "Capture attention in the first three seconds with structured scripts, clean editing, motion graphics, and vertical Reels/Shorts tailored for Instagram, YouTube, LinkedIn, and paid social ads.",
    heroHighlights: ["Reels & YouTube Shorts", "Product & Service Explainers", "Ad-Ready Motion Edits"],
    overview: {
      whatItIs:
        "Video and Reels production covers concept scripting, motion graphics, dynamic editing, captions, and platform-specific exports for short-form social feeds, websites, and ad campaigns.",
      whyNeeded:
        "Short-form video consistently earns stronger attention and faster product comprehension than static posts alone — helping prospects see your offering in action within seconds.",
      problemsSolved: [
        "Raw phone clips sitting unused because teams lack time or editing polish",
        "Slow video intros that lose viewers before the core message lands",
        "Missing on-screen captions hurting engagement for silent mobile scrollers",
        "Inconsistent visual framing across Instagram Reels, YouTube Shorts, and LinkedIn",
      ],
      howPanaceaHelps:
        "Panacea turns raw footage, screen recordings, or brand assets into crisp, well-paced videos with strong opening hooks, readable brand typography, clean sound mixing, and multi-platform exports.",
    },
    offerings: [
      { title: "Instagram Reels & YouTube Shorts", desc: "Fast-paced vertical clips with crisp hooks, dynamic captions, and clean brand styling.", icon: "video" },
      { title: "Product & App Walkthroughs", desc: "Polished UI screen recordings with smooth zoom callouts showing software features clearly.", icon: "smartphone" },
      { title: "Performance Ad Video Variations", desc: "Multiple opening hooks and aspect ratios built specifically for Meta and YouTube ad testing.", icon: "megaphone" },
      { title: "Motion Graphics & Explainers", desc: "Clean 2D animated typography, icons, and brand transitions communicating complex ideas simply.", icon: "sparkles" },
      { title: "Brand & Event Highlight Cuts", desc: "Tightly edited recap reels and leadership clips ready for LinkedIn and website embeds.", icon: "palette" },
    ],
    capabilities: [
      { title: "Hook-First Pacing", desc: "Structured scripting that grabs attention immediately and keeps viewers watching.", tag: "Retention" },
      { title: "Sound-Off Accessibility", desc: "Clean, readable burned-in captions and visual callouts designed for mobile scrolling.", tag: "Mobile-First" },
      { title: "Multi-Ratio Delivery", desc: "Delivered cleanly in 9:16 vertical, 1:1/4:5 feed, and 16:9 widescreen formats as needed.", tag: "Versatile" },
      { title: "Brand Typography & Color", desc: "Consistent fonts, lower-thirds, and color grading matching your digital identity.", tag: "Brand Cohesion" },
    ],
    industries: [
      { industry: "SaaS & Mobile Apps", useCase: "Crisp app feature demos, launch teasers, and animated UI walkthroughs." },
      { industry: "E-Commerce & D2C Brands", useCase: "Product showcase reels, unboxing/benefit clips, and paid social ad hooks." },
      { industry: "Local Services & Clinics", useCase: "Approachable expert Q&A clips, facility walkthroughs, and service explainers." },
      { industry: "Education & Events", useCase: "Program highlights, campus/setup reels, and short instructional clips." },
    ],
    technologies: [
      { category: "Editing & Motion", items: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Figma Motion Assets"] },
      { category: "Formats", items: ["9:16 Reels / Shorts", "4:5 / 1:1 Feed Ads", "16:9 Web & YouTube", "SRT / Burned Captions"] },
    ],
    process: [
      { step: 1, name: "Concept & Hook Scripting", desc: "Define video goal, target platform, opening hook, and concise visual script." },
      { step: 2, name: "Asset & Footage Collection", desc: "Gather brand kits, UI captures, or raw team clips with clear shooting tips." },
      { step: 3, name: "Editing & Motion Graphics", desc: "Cut pacing tightly, add clean transitions, captions, UI callouts, and audio polish." },
      { step: 4, name: "Review & Revisions", desc: "Refine timing, text hierarchy, or music balance based on your feedback." },
      { step: 5, name: "Multi-Platform Export", desc: "Deliver crisp, platform-optimized MP4 files plus thumbnail frames." },
    ],
    whyChoose: [
      { title: "Built for Digital Feeds", desc: "Pacing, safe zones, and captions engineered specifically for mobile viewers." },
      { title: "No Heavy Studio Needed for Software", desc: "We create sharp product demos and motion explainers directly from your app and brand assets." },
      { title: "Ad-Testing Friendly", desc: "Easy to spin off multiple opening hooks from one core edit for paid campaigns." },
      { title: "Consistent Visual Quality", desc: "Clean brand typography and audio balance across every release." },
    ],
    faqs: [
      { q: "Can you produce product videos if we don't have a film crew?", a: "Yes. We can build crisp UI walkthroughs, motion-graphic explainers, and polished edits from simple smartphone clips you capture using our quick filming checklist." },
      { q: "Do you include captions and licensed background music?", a: "Yes. Every edit includes clean, readable captions and copyright-safe audio suited for commercial social use." },
      { q: "Can one video be adapted for Instagram Reels, YouTube Shorts, and LinkedIn?", a: "Yes. We export cleanly framed aspect ratios and safe-zone layouts for each target platform." },
      { q: "How many revisions are included per video?", a: "We follow a clear script-approval then edit-review workflow with structured revision rounds so edits stay fast and aligned." },
    ],
    cta: {
      title: "Bring Your Brand Story to Life in Motion",
      description: "Share your product or campaign goals to plan a batch of crisp Reels, explainers, or ad videos.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=video-reels",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  branding: {
    slug: "branding",
    title: "Branding & Creative",
    subtitle: "Distinctive visual identity systems, messaging clarity, and cohesive creative assets",
    heroDescription:
      "Shape a recognizable, trustworthy brand identity — uniting logo craft, color and typography systems, brand guidelines, and digital creative templates ready for web, product, and campaigns.",
    heroHighlights: ["Visual Identity Systems", "Brand Guidelines", "Digital-First Creative"],
    overview: {
      whatItIs:
        "Branding and creative design defines how your organization looks, sounds, and presents itself across websites, apps, pitch decks, social media, and marketing collateral.",
      whyNeeded:
        "In crowded digital markets, a clear, cohesive identity helps prospects recognize you instantly, remember what you stand for, and trust your professionalism before speaking with sales.",
      problemsSolved: [
        "Outdated logos or inconsistent colors across website, decks, and social channels",
        "Blending into competitors with generic visuals and unclear positioning",
        "Every new presentation, ad, or landing page starting from scratch visually",
        "Difficulty scaling brand consistency across internal teams and external vendors",
      ],
      howPanaceaHelps:
        "Panacea builds clean, modern identity systems grounded in digital usability — delivering versatile logos, accessible color palettes, typography pairings, and practical brand guidelines.",
    },
    offerings: [
      { title: "Logo & Brand Identity Design", desc: "Clean, scalable primary marks, wordmarks, and favicons built to shine on screens and print.", icon: "palette" },
      { title: "Color, Typography & Visual Language", desc: "Accessible palettes, font hierarchies, iconography styles, and graphic motifs.", icon: "sparkles" },
      { title: "Brand Guidelines Book", desc: "Clear, practical usage rules so internal teams and partners apply the brand consistently.", icon: "layout" },
      { title: "Pitch Decks & Sales Collateral", desc: "Polished capability decks, one-pagers, and proposal templates that win stakeholder confidence.", icon: "layers" },
      { title: "Social & Campaign Creative Kits", desc: "Reusable Figma templates for announcements, ads, headers, and digital launches.", icon: "megaphone" },
    ],
    capabilities: [
      { title: "Digital & UI Ready", desc: "Colors and typography tested directly for web contrast, mobile favicons, and dark/light surfaces.", tag: "Screen-First" },
      { title: "Scalable Vector Craft", desc: "Precision SVG and print-ready vector files that stay razor-sharp at any size.", tag: "Precision" },
      { title: "Practical Reusable Templates", desc: "Editable Figma kits empowering your team to produce on-brand graphics rapidly.", tag: "Usability" },
      { title: "Messaging & Tone Alignment", desc: "Clear headline voice and brand descriptors paired cohesively with visual style.", tag: "Positioning" },
    ],
    industries: [
      { industry: "Startups & New Product Launches", useCase: "Complete foundational identity from logo and palette to pitch deck and launch graphics." },
      { industry: "Established B2B & Tech Firms", useCase: "Brand refreshes modernizing visual credibility without losing existing equity." },
      { industry: "E-Commerce & Consumer Brands", useCase: "Distinctive digital identity, packaging direction, and cohesive campaign templates." },
      { industry: "Education & Service Institutions", useCase: "Warm, trustworthy visual systems uniting websites, brochures, and campus signage." },
    ],
    technologies: [
      { category: "Design & Vector", items: ["Adobe Illustrator", "Figma", "Adobe Photoshop", "Brand Style Guides"] },
      { category: "Deliverables", items: ["SVG / EPS / PNG Masters", "Color & Font Tokens", "Pitch Deck Templates", "Social UI Kits"] },
    ],
    process: [
      { step: 1, name: "Brand Discovery & Positioning", desc: "Explore your mission, audience perceptions, competitors, and personality attributes." },
      { step: 2, name: "Visual Direction & Moodboards", desc: "Align on aesthetic tone, color mood, and typographic direction early." },
      { step: 3, name: "Identity Exploration", desc: "Present focused logo and visual system concepts in realistic digital contexts." },
      { step: 4, name: "System Refinement", desc: "Polish the chosen direction across icons, typography, grids, and collateral." },
      { step: 5, name: "Guidelines & Asset Handover", desc: "Deliver complete vector packs, Figma templates, and a practical brand guide." },
    ],
    whyChoose: [
      { title: "Designed for Real Digital Products", desc: "We test identities inside real websites, navbars, and mobile icons — not just mockups." },
      { title: "Clean, Timeless Aesthetic", desc: "Confident, modern design systems that age gracefully rather than chasing short-lived fads." },
      { title: "Ready-to-Use Templates", desc: "Hands your team editable decks and social kits they can use immediately." },
      { title: "Unified Studio Execution", desc: "Flows seamlessly into website design, UI/UX, and marketing campaigns." },
    ],
    faqs: [
      { q: "Can you refresh our existing brand without throwing away our current logo?", a: "Yes. A brand refresh can refine typography, color hierarchy, iconography, and layouts while keeping your recognizable mark intact." },
      { q: "What files do we receive at the end of a branding project?", a: "Full vector masters (SVG, EPS, PDF), web exports (PNG/WebP), color/font tokens, a brand guidelines document, and editable Figma creative templates." },
      { q: "How long does a brand identity project typically take?", a: "Focused identity systems usually take 2 to 4 weeks from discovery through final guidelines and templates." },
      { q: "Can you also apply the new brand directly to our website?", a: "Yes. Our UI/UX and web engineering teams can roll the refreshed identity straight onto your site and apps." },
    ],
    cta: {
      title: "Build a Brand People Recognize and Trust",
      description: "Share where your brand is today and what kind of impression you want to create next.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=branding",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "marketing-automation": {
    slug: "marketing-automation",
    title: "Marketing Automation",
    subtitle: "Automated lead capture, CRM routing, email nurturing, and lifecycle follow-ups",
    heroDescription:
      "Ensure every website inquiry, download, or sign-up receives a timely, relevant follow-up — connecting forms, CRM pipelines, email journeys, and analytics cleanly.",
    heroHighlights: ["CRM Lead Routing", "Email Nurture Flows", "Lifecycle Attribution"],
    overview: {
      whatItIs:
        "Marketing automation connects your website forms, landing pages, CRM, and email/messaging platforms to capture leads, score intent, trigger timely follow-ups, and track conversions automatically.",
      whyNeeded:
        "Hot inquiries cool down quickly when responses take days. Automated routing and helpful nurture sequences keep prospects engaged consistently without adding manual chasing for your sales team.",
      problemsSolved: [
        "Website leads sitting unanswered in shared inboxes or lost in spreadsheets",
        "Prospects who aren't ready to buy today forgotten with zero ongoing follow-up",
        "Sales reps lacking context on which pages or campaigns a lead engaged with",
        "Manual newsletter exports and disconnected customer lists causing deliverability issues",
      ],
      howPanaceaHelps:
        "Panacea sets up clean form-to-CRM pipelines, segmented email sequences, deliverability authentication (SPF/DKIM/DMARC), and lifecycle dashboards.",
    },
    offerings: [
      { title: "Lead Capture & CRM Routing", desc: "Instant form/webhook sync into Salesforce, HubSpot, or custom CRMs with owner assignment and alerts.", icon: "workflow" },
      { title: "Email Nurture & Drip Sequences", desc: "Automated welcome, educational, and re-engagement journeys triggered by user behavior.", icon: "megaphone" },
      { title: "Audience Segmentation & Scoring", desc: "Group contacts by service interest, lifecycle stage, and engagement so messages stay relevant.", icon: "users" },
      { title: "Deliverability & Domain Auth", desc: "Proper SPF, DKIM, DMARC, and list-hygiene setup helping emails land cleanly in primary inboxes.", icon: "shield" },
      { title: "Funnel & Attribution Dashboards", desc: "Track open/click trends, sequence conversions, and closed-loop lead sources.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Instant Lead Response", desc: "Automated confirmation emails and internal Slack/CRM notifications within seconds of inquiry.", tag: "Speed" },
      { title: "Clean Data Hygiene", desc: "Deduplicated contacts, UTM source capture, and consent/unsubscribe compliance built in.", tag: "Compliance" },
      { title: "Behavior-Triggered Journeys", desc: "Tailor follow-ups based on specific service forms, downloads, or cart/booking actions.", tag: "Relevance" },
      { title: "Website + CRM Integration", desc: "Direct API and webhook engineering connecting custom Next.js forms cleanly to marketing tools.", tag: "Engineering" },
    ],
    industries: [
      { industry: "B2B Services & Agencies", useCase: "Instant inquiry routing, consultation booking links, and helpful case-study follow-up drips." },
      { industry: "SaaS & Software Products", useCase: "Automated trial onboarding tips, activation nudges, and renewal reminders." },
      { industry: "E-Commerce & Local Bookings", useCase: "Cart recovery emails, post-purchase follow-ups, and repeat-customer offers." },
      { industry: "Education & Real Estate", useCase: "Automated brochure delivery, counselor assignment, and scheduled follow-up reminders." },
    ],
    technologies: [
      { category: "Automation & CRM", items: ["HubSpot", "Salesforce", "Brevo", "Mailchimp", "ActiveCampaign"] },
      { category: "Integration & Auth", items: ["Webhooks / REST APIs", "n8n / Zapier", "SPF / DKIM / DMARC", "GA4 UTM Capture"] },
    ],
    process: [
      { step: 1, name: "Funnel & Tool Audit", desc: "Map current lead forms, CRM lists, email tools, and drop-off points." },
      { step: 2, name: "Journey & Segmentation Plan", desc: "Design welcome, nurture, and handoff triggers aligned with your sales cycle." },
      { step: 3, name: "Technical Integration & Auth", desc: "Connect forms, UTM capture, CRM fields, and SPF/DKIM/DMARC domain authentication." },
      { step: 4, name: "Email Copy & Flow Testing", desc: "Craft clear, human email templates and test every trigger and unsubscribe link." },
      { step: 5, name: "Launch & Ongoing Tuning", desc: "Monitor deliverability, reply rates, and lead-to-meeting conversion over time." },
    ],
    whyChoose: [
      { title: "Clean Technical Integration", desc: "Our engineers wire custom website forms and CRM webhooks reliably without fragile hacks." },
      { title: "Human, Helpful Messaging", desc: "Clear, respectful follow-ups that add value instead of spammy daily blasts." },
      { title: "Deliverability First", desc: "Proper DNS authentication and list hygiene protect your sender reputation." },
      { title: "Transparent Funnel Metrics", desc: "Clear visibility from first click through form submission and nurtured inquiry." },
    ],
    faqs: [
      { q: "Which email or CRM platforms do you work with?", a: "We configure HubSpot, Salesforce, Brevo, Mailchimp, ActiveCampaign, and custom Node.js/webhook integrations depending on your stack and budget." },
      { q: "Can you connect our existing website contact forms to our CRM automatically?", a: "Yes. We capture form fields and UTM campaign sources cleanly and route leads directly into your CRM with instant team alerts." },
      { q: "How do you prevent automated emails from going to spam?", a: "We configure SPF, DKIM, and DMARC records properly, maintain clean opt-in lists, avoid spammy copy patterns, and include clean one-click unsubscribe links." },
      { q: "Will our team be able to edit email templates and sequences easily?", a: "Yes. We build clean modular templates and walk your team through making updates anytime." },
    ],
    cta: {
      title: "Follow Up With Every Lead Automatically",
      description: "Tell us which forms, CRM, or email tools you use and let us build a clean automation workflow.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=marketing-automation",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },
};
