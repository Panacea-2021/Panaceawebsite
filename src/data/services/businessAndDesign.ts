import type { ServiceDetailData } from "./types";

export const businessAndDesignServices: Record<string, ServiceDetailData> = {
  "it-consulting": {
    slug: "it-consulting",
    title: "IT Consulting",
    subtitle: "Clear technology strategy, architecture reviews, and practical delivery roadmaps",
    heroDescription:
      "Make confident technology decisions before committing major budgets — aligning software architecture, vendor selection, security posture, and engineering roadmaps with real business goals.",
    heroHighlights: ["Technology Roadmaps", "Architecture Reviews", "Vendor & Stack Advisory"],
    overview: {
      whatItIs:
        "IT consulting provides objective technical leadership to assess existing systems, evaluate new platforms, and plan phased technology investments that support business growth.",
      whyNeeded:
        "Growing companies often accumulate mismatched tools, slow systems, and unclear technical priorities. Sound architectural guidance prevents costly detours and stalled projects.",
      problemsSolved: [
        "Uncertainty around choosing the right tech stack, cloud provider, or build-vs-buy path",
        "Slow, brittle systems holding back new product launches or operational expansion",
        "Lack of clear technical documentation, security baselines, or disaster recovery plans",
        "Misalignment between leadership goals and day-to-day engineering execution",
      ],
      howPanaceaHelps:
        "Panacea's senior architects audit your current systems and business priorities to deliver clear, actionable roadmaps, cost estimates, and risk-mitigated execution plans.",
    },
    offerings: [
      { title: "Technology & Stack Advisory", desc: "Objective guidance on frameworks, cloud platforms, databases, and third-party SaaS choices.", icon: "compass" },
      { title: "System & Codebase Audits", desc: "Independent review of architecture, performance bottlenecks, security gaps, and technical debt.", icon: "shield" },
      { title: "Build vs. Buy Evaluation", desc: "Clear total-cost-of-ownership comparisons between custom software and commercial platforms.", icon: "barChart" },
      { title: "IT Roadmap & Phasing", desc: "Prioritized quarterly milestones linking technical work directly to business outcomes.", icon: "workflow" },
      { title: "Security & Continuity Planning", desc: "Practical access governance, backup verification, and operational resilience baselines.", icon: "lock" },
    ],
    capabilities: [
      { title: "Pragmatic Decision Frameworks", desc: "Clear pros, cons, cost tradeoffs, and maintenance impacts for every technical option.", tag: "Clarity" },
      { title: "Cross-Domain Perspective", desc: "Unified advisory spanning web, mobile, cloud, data, CRM, and security.", tag: "Holistic" },
      { title: "Actionable Deliverables", desc: "Concrete architecture diagrams, risk registers, and phased plans — not vague slides.", tag: "Practical" },
      { title: "Execution Continuity", desc: "Optional seamless handoff to our engineering teams or collaboration with your internal staff.", tag: "Flexible" },
    ],
    industries: [
      { industry: "Growing Mid-Market Businesses", useCase: "Consolidating scattered departmental tools into a cohesive, scalable IT roadmap." },
      { industry: "Startups & Scale-Ups", useCase: "Architecture reviews ahead of rapid user growth, enterprise onboarding, or fundraising." },
      { industry: "Education & Healthcare Organizations", useCase: "Modernizing administrative portals while strengthening privacy and uptime." },
      { industry: "Retail & Service Enterprises", useCase: "Connecting digital customer channels cleanly with back-office inventory and finance." },
    ],
    technologies: [
      { category: "Architecture & Cloud", items: ["AWS", "Azure", "GCP", "Microservices", "REST / GraphQL"] },
      { category: "Planning & Governance", items: ["Architecture Decision Records", "C4 Diagrams", "Jira / Linear", "OWASP Baselines"] },
      { category: "Platforms Evaluated", items: ["Next.js / React", "Node.js / Python", "Salesforce", "ERP & BI Tools"] },
    ],
    process: [
      { step: 1, name: "Executive & Team Discovery", desc: "Understand business priorities, operational bottlenecks, budgets, and timelines." },
      { step: 2, name: "Current-State Technical Audit", desc: "Review existing applications, infrastructure, integrations, and security hygiene." },
      { step: 3, name: "Options & Tradeoff Modeling", desc: "Compare architectural paths, tools, and build-vs-buy scenarios objectively." },
      { step: 4, name: "Target Blueprint & Roadmap", desc: "Deliver a phased implementation plan with clear milestones and risk controls." },
      { step: 5, name: "Advisory & Execution Support", desc: "Guide vendor selection, internal teams, or phased delivery as needed." },
    ],
    whyChoose: [
      { title: "Business-Aligned Advice", desc: "Every technical recommendation ties directly back to operational efficiency and ROI." },
      { title: "Vendor-Neutral Objectivity", desc: "We recommend what genuinely fits your team and budget rather than pushing unnecessary licenses." },
      { title: "Real-World Engineering Roots", desc: "Advice comes from architects who actively build and maintain production systems." },
      { title: "Clear, Jargon-Free Communication", desc: "Stakeholders get transparent tradeoffs they can act on immediately." },
    ],
    faqs: [
      { q: "Can we engage Panacea strictly for an independent audit or strategy roadmap?", a: "Yes. Many clients start with a focused consulting or audit engagement and then choose whether to execute internally or with our team." },
      { q: "What deliverables do we receive from an IT consulting engagement?", a: "Typically an executive summary, current-state findings, target architecture diagrams, prioritized recommendations, and a phased roadmap." },
      { q: "Can you review an existing application built by another vendor?", a: "Yes. We conduct objective codebase, cloud, and security reviews to surface technical debt and stabilization priorities." },
      { q: "How long does an initial consulting assessment take?", a: "Focused audits and roadmaps usually take 2 to 4 weeks depending on the number of systems and stakeholders involved." },
    ],
    cta: {
      title: "Make Confident Technology Decisions",
      description: "Schedule a consultation to review your current systems, bottlenecks, and upcoming IT priorities.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=it-consulting",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "digital-transformation": {
    slug: "digital-transformation",
    title: "Digital Transformation",
    subtitle: "Modernizing legacy workflows, customer touchpoints, and data operations step by step",
    heroDescription:
      "Replace paper processes, fragmented spreadsheets, and aging software with connected digital platforms that help your teams move faster and serve customers better.",
    heroHighlights: ["Legacy Modernization", "Connected Operations", "Phased Adoption"],
    overview: {
      whatItIs:
        "Digital transformation modernizes how an organization operates and serves customers by replacing manual processes and outdated systems with integrated web, mobile, cloud, and data platforms.",
      whyNeeded:
        "Relying on manual handoffs, disconnected legacy software, and offline paperwork slows response times, increases human error, and makes scaling to new branches or markets difficult.",
      problemsSolved: [
        "Paper-based or spreadsheet-heavy workflows causing delays and transcription errors",
        "Customer interactions stuck on phone calls instead of clean online self-service",
        "Leadership lacking real-time operational visibility across branches or teams",
        "Transformation initiatives failing because too much changes at once without user buy-in",
      ],
      howPanaceaHelps:
        "Panacea delivers digital transformation in practical, high-impact phases — digitizing priority workflows first, connecting existing data safely, and guiding staff through smooth adoption.",
    },
    offerings: [
      { title: "Workflow Digitization", desc: "Transform paper forms, manual bookings, and email approvals into clean digital portals.", icon: "workflow" },
      { title: "Customer Self-Service Channels", desc: "Launch responsive web and mobile portals for bookings, orders, status tracking, and payments.", icon: "smartphone" },
      { title: "Legacy System Modernization", desc: "Incrementally replace aging desktop or monolithic tools with modern cloud-native apps.", icon: "cloud" },
      { title: "Unified Data & Reporting", desc: "Connect operations, finance, and customer channels into clear real-time management dashboards.", icon: "barChart" },
      { title: "Change & Rollout Support", desc: "Pilot rollouts, UAT validation, and team onboarding guides to drive genuine adoption.", icon: "users" },
    ],
    capabilities: [
      { title: "Phased Value Delivery", desc: "Ship measurable operational improvements in weeks instead of risky multi-year big-bang rewrites.", tag: "Low Risk" },
      { title: "Clean Data Continuity", desc: "Structured migration and dual-run safety so historical business records remain intact.", tag: "Data Integrity" },
      { title: "Mobile & Field Readiness", desc: "Give on-site staff intuitive mobile tools synced cleanly with back-office dashboards.", tag: "Mobility" },
      { title: "Security & Governance", desc: "Modern authentication, role-based access, and automated cloud backups from day one.", tag: "Governance" },
    ],
    industries: [
      { industry: "Education & Assessment", useCase: "Moving from manual paper sheets and registers to digital OMR, learning apps, and parent portals." },
      { industry: "Event & Equipment Services", useCase: "Digitizing phone-based inquiries into online catalogs, availability calendars, and dispatch dashboards." },
      { industry: "Property & Facility Operations", useCase: "Replacing paper inspection logs and rent ledgers with connected mobile and web portals." },
      { industry: "Traditional B2B Enterprises", useCase: "Connecting sales, inventory, approvals, and executive reporting into one modern ecosystem." },
    ],
    technologies: [
      { category: "Digital Channels", items: ["Next.js", "React", "Flutter", "React Native"] },
      { category: "Cloud & Integration", items: ["AWS", "Azure", "Node.js APIs", "Webhooks", "Salesforce"] },
      { category: "Data & Analytics", items: ["PostgreSQL", "BigQuery", "Power BI", "Automated ETL"] },
    ],
    process: [
      { step: 1, name: "Operational Value Mapping", desc: "Identify the highest-friction manual workflows and customer experience gaps." },
      { step: 2, name: "Phased Transformation Plan", desc: "Sequence quick wins and foundational platform upgrades with minimal disruption." },
      { step: 3, name: "Co-Design with End Users", desc: "Prototype new digital workflows directly with the staff and customers who will use them." },
      { step: 4, name: "Iterative Build & Integration", desc: "Deliver modern web/mobile apps connected cleanly to existing records and tools." },
      { step: 5, name: "Pilot Rollout & Scale", desc: "Validate with a pilot group, train teams, and expand smoothly across the organization." },
    ],
    whyChoose: [
      { title: "Practical, Phased Approach", desc: "Focused on steady, real-world adoption rather than disruptive all-at-once overhauls." },
      { title: "End-to-End Capability", desc: "Strategy, UX design, web/mobile engineering, cloud, and data under one roof." },
      { title: "Built Around Your Staff", desc: "Simple, intuitive interfaces that reduce training friction for non-technical teams." },
      { title: "Measurable Operational Clarity", desc: "Clear before-and-after improvements in turnaround speed, visibility, and accuracy." },
    ],
    relatedProjectSlugs: ["omr-sheet", "hyderabad-party-rentals", "child-care-management"],
    faqs: [
      { q: "Where should an organization start with digital transformation?", a: "Start with the single workflow causing the biggest daily bottleneck — such as manual bookings, disconnected reporting, or paper approvals — prove value fast, and expand from there." },
      { q: "Do we have to replace all our existing software at once?", a: "No. We design modern apps and APIs that integrate with your working tools while replacing legacy bottlenecks step by step." },
      { q: "How do you help non-technical staff adapt to new digital tools?", a: "We involve end users early during UX prototyping, keep interfaces clean and uncluttered, and support phased rollouts with hands-on walkthroughs." },
      { q: "Can you digitize both customer-facing channels and internal operations?", a: "Yes. Connecting customer self-service directly to internal admin dashboards delivers the strongest operational gains." },
    ],
    cta: {
      title: "Modernize Operations at Your Own Pace",
      description: "Share the manual bottlenecks holding your business back and let us plan a practical digital roadmap.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=digital-transformation",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "process-automation": {
    slug: "process-automation",
    title: "Process Automation",
    subtitle: "Eliminate repetitive manual tasks with reliable workflow orchestration and API automation",
    heroDescription:
      "Connect your apps, automate routine approvals, sync data automatically, and trigger timely notifications so your team spends time on high-value work instead of manual copy-pasting.",
    heroHighlights: ["Workflow Orchestration", "API & Webhook Sync", "Audit-Ready Triggers"],
    overview: {
      whatItIs:
        "Process automation replaces repetitive, rule-based manual tasks across departments with automated software workflows, API triggers, scheduled jobs, and approval pipelines.",
      whyNeeded:
        "Manual data re-entry between forms, CRMs, spreadsheets, and billing tools wastes skilled staff hours and introduces avoidable errors that slow down customer fulfillment.",
      problemsSolved: [
        "Staff spending hours every week copying leads, orders, or invoices between tools",
        "Delayed approvals and missed follow-ups buried in email threads",
        "Human transcription mistakes causing billing or inventory discrepancies",
        "Inability to handle higher order or inquiry volume without hiring proportionally",
      ],
      howPanaceaHelps:
        "Panacea maps your repetitive workflows and builds resilient, monitored automations using custom APIs, cloud queues, CRM flows, and workflow engines with clear error alerts.",
    },
    offerings: [
      { title: "Cross-App API Automation", desc: "Automatically sync leads, bookings, invoices, and customer updates between your web app, CRM, and billing tools.", icon: "workflow" },
      { title: "Approval & Escalation Pipelines", desc: "Rule-based routing, status tracking, and automated reminders for internal requests and quotes.", icon: "checkCircle" },
      { title: "Document & Notification Triggers", desc: "Automated PDF invoice/receipt generation, email/SMS alerts, and scheduled summary digests.", icon: "zap" },
      { title: "Scheduled Data & Report Jobs", desc: "Reliable background jobs that reconcile records, clean exports, and refresh dashboards automatically.", icon: "database" },
      { title: "AI-Assisted Triage & Extraction", desc: "Combine structured document parsing with human-in-the-loop review for semi-structured inputs.", icon: "cpu" },
    ],
    capabilities: [
      { title: "Retry & Failure Visibility", desc: "Automatic retries, dead-letter logs, and instant alerts so no automated task fails silently.", tag: "Reliability" },
      { title: "Idempotent Execution", desc: "Safeguards preventing duplicate invoices, emails, or CRM records if an event fires twice.", tag: "Accuracy" },
      { title: "Clear Audit Trails", desc: "Full execution logs showing when each workflow ran, what changed, and who approved it.", tag: "Governance" },
      { title: "Maintainable Architecture", desc: "Clean code or structured workflow tools instead of tangled, fragile scripts.", tag: "Maintainability" },
    ],
    industries: [
      { industry: "Sales & Marketing Operations", useCase: "Instant lead enrichment, CRM routing, follow-up task creation, and pipeline alerts." },
      { industry: "Finance & Back-Office", useCase: "Automated invoice generation, payment reconciliation updates, and expense approvals." },
      { industry: "Customer Operations & Support", useCase: "Automated ticket categorization, SLA escalation alerts, and onboarding checklists." },
      { industry: "Logistics & Service Scheduling", useCase: "Automated dispatch notifications, status SMS updates, and completion reporting." },
    ],
    technologies: [
      { category: "Custom Orchestration", items: ["Node.js", "Python", "AWS Lambda / Step Functions", "SQS / Webhooks"] },
      { category: "Workflow Platforms", items: ["n8n", "Make", "Zapier", "Salesforce Flow", "Power Automate"] },
      { category: "Integrations", items: ["REST APIs", "Stripe / Razorpay", "Google Workspace", "Slack / Email / SMS"] },
    ],
    process: [
      { step: 1, name: "Workflow Audit", desc: "Map current manual steps, handoff delays, error rates, and involved software tools." },
      { step: 2, name: "Automation Design", desc: "Select the cleanest approach (custom API workers vs. workflow engine) and define edge cases." },
      { step: 3, name: "Build & Safeguards", desc: "Implement triggers, data transforms, idempotency checks, and retry handling." },
      { step: 4, name: "Staging Validation", desc: "Test happy paths, malformed inputs, and failure alerts thoroughly." },
      { step: 5, name: "Launch & Monitoring", desc: "Roll out smoothly with execution dashboards and clear operational handover." },
    ],
    whyChoose: [
      { title: "Built for Reliability", desc: "Every automation includes error handling, retries, and clear alerting — never brittle fire-and-forget scripts." },
      { title: "Right Tool for the Job", desc: "We balance lightweight workflow platforms with custom cloud code where volume or complexity demands it." },
      { title: "Fast Time to Value", desc: "High-friction workflows can be automated and saving hours within weeks." },
      { title: "Clean Visibility", desc: "Clear logs and documentation make ongoing adjustments effortless." },
    ],
    faqs: [
      { q: "What types of business tasks are best suited for automation?", a: "Repetitive, rule-based work such as lead routing, invoice/receipt generation, multi-system data syncing, status notifications, and scheduled reporting." },
      { q: "Do you use tools like n8n/Zapier or custom code?", a: "Both. Low-code tools work great for simple SaaS glue, while custom Node.js/Python cloud workers are cleaner, cheaper, and more reliable for high-volume or core operational workflows." },
      { q: "What happens if one of the connected apps has an API outage?", a: "We design queued retries and instant failure alerts so records are safely retried once the external service recovers." },
      { q: "Will our team still be able to review or approve sensitive steps?", a: "Yes. We build human-in-the-loop approval checkpoints wherever financial or customer-sensitive sign-off is needed." },
    ],
    cta: {
      title: "Automate Repetitive Work Across Your Stack",
      description: "Tell us which manual tasks slow your team down and we'll map out a clean, reliable automation plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=process-automation",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "erp-crm": {
    slug: "erp-crm",
    title: "ERP & CRM Solutions",
    subtitle: "Unified operational, inventory, finance, and customer management platforms",
    heroDescription:
      "Streamline sales pipelines, customer records, inventory, billing, and multi-department operations with tailored ERP and CRM implementations and custom integrations.",
    heroHighlights: ["Custom & Cloud CRM", "Operations & Inventory", "Unified Reporting"],
    overview: {
      whatItIs:
        "ERP and CRM solutions centralize customer relationships, sales pipelines, orders, inventory, billing, and internal resource management into connected, role-based platforms.",
      whyNeeded:
        "When sales teams use one tool, operations uses spreadsheets, and finance uses another, leadership lacks a clear picture of margins, inventory, and customer health.",
      problemsSolved: [
        "Disconnected sales, inventory, and billing data requiring manual reconciliation",
        "Poor visibility into order fulfillment status, stock levels, or receivables",
        "Customer history scattered across emails, personal phones, and isolated sheets",
        "Rigid enterprise suites packed with unused features that slow down daily staff",
      ],
      howPanaceaHelps:
        "Panacea configures leading CRM/ERP platforms or builds tailored web-based operational modules — connecting customer, inventory, and financial data into one clean source of truth.",
    },
    offerings: [
      { title: "Custom CRM & Pipeline Portals", desc: "Lead tracking, contact histories, follow-up reminders, and conversion dashboards tailored to your sales cycle.", icon: "users" },
      { title: "Operations & Inventory Modules", desc: "Real-time stock tracking, purchase orders, vendor directories, and multi-branch availability.", icon: "layers" },
      { title: "Billing & Invoicing Workflows", desc: "Automated quotes, deposit tracking, recurring billing, and payment gateway status sync.", icon: "barChart" },
      { title: "Salesforce & Third-Party ERP Setup", desc: "Structured configuration, role permissions, and clean integrations with your existing tools.", icon: "workflow" },
      { title: "Data Migration & Consolidation", desc: "Cleanse and unify scattered spreadsheets and legacy records into one structured database.", icon: "database" },
    ],
    capabilities: [
      { title: "Role-Based Department Views", desc: "Sales, ops, finance, and leadership each see focused dashboards tailored to their responsibilities.", tag: "Usability" },
      { title: "Audit Trails & Approvals", desc: "Traceable discount approvals, stock adjustments, and financial record changes.", tag: "Control" },
      { title: "Clean API Connectivity", desc: "Sync smoothly with e-commerce storefronts, mobile apps, and accounting software.", tag: "Integration" },
      { title: "Real-Time Operational KPIs", desc: "Instant visibility into pipeline, utilization, order status, and revenue trends.", tag: "Analytics" },
    ],
    industries: [
      { industry: "Childcare & Education Groups", useCase: "Multi-center enrollment, attendance, parent CRM, and automated monthly fee billing." },
      { industry: "Rentals & Service Businesses", useCase: "Inventory availability, customer bookings, dispatch scheduling, and invoicing." },
      { industry: "Distribution & Wholesale", useCase: "Dealer portals, tiered pricing, purchase orders, and warehouse stock visibility." },
      { industry: "B2B Services & Agencies", useCase: "Client CRM, project resource tracking, milestone billing, and utilization dashboards." },
    ],
    technologies: [
      { category: "Platforms & Custom", items: ["Salesforce", "Odoo", "HubSpot", "Custom Next.js / Node.js ERP"] },
      { category: "Data & Integrations", items: ["PostgreSQL", "REST / Webhooks", "Stripe / Razorpay", "Accounting APIs"] },
      { category: "Reporting", items: ["Power BI", "Metabase", "Custom Role Dashboards"] },
    ],
    process: [
      { step: 1, name: "Cross-Department Discovery", desc: "Map sales, fulfillment, inventory, and billing handoffs across teams." },
      { step: 2, name: "Platform vs. Custom Architecture", desc: "Recommend the best mix of configured ERP/CRM and custom workflow modules." },
      { step: 3, name: "Configuration & Module Build", desc: "Implement objects, dashboards, permissions, and external integrations." },
      { step: 4, name: "Data Migration & UAT", desc: "Validate migrated historical data and run real-world scenarios with each department." },
      { step: 5, name: "Rollout, Training & Support", desc: "Launch cleanly with staff onboarding and ongoing operational enhancements." },
    ],
    whyChoose: [
      { title: "Fits Real Team Workflows", desc: "Designed to cut clicks and manual reconciliation rather than add administrative friction." },
      { title: "Clean Single Source of Truth", desc: "Customer, order, and billing records stay synchronized across departments." },
      { title: "Phased Implementation", desc: "Go live with core modules first so teams adopt smoothly without disruption." },
      { title: "Strong Integration Expertise", desc: "Connects seamlessly with customer websites, mobile apps, and payment tools." },
    ],
    relatedProjectSlugs: ["child-care-management", "bov", "hyderabad-party-rentals"],
    faqs: [
      { q: "Should we configure an existing ERP/CRM or build a custom operational platform?", a: "Standard CRM/ERP platforms work well when your processes align closely with standard modules; custom web platforms shine when unique operational rules or customer portals are central to your business. We help you evaluate both objectively." },
      { q: "Can you connect our ERP/CRM to our website or mobile app?", a: "Yes. We build clean API integrations so online bookings, leads, and orders flow directly into your back-office system." },
      { q: "How do you migrate years of spreadsheets cleanly?", a: "We define strict deduplication and validation rules, test imports in staging, and verify record counts with your team before go-live." },
      { q: "Can different branches or staff roles have restricted access?", a: "Yes. Role-based access control ensures every user sees only the branches, records, and financial fields relevant to their role." },
    ],
    cta: {
      title: "Unify Your Sales & Operations Systems",
      description: "Discuss your current CRM, inventory, or billing bottlenecks with our team to design a cleaner system.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=erp-crm",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "product-advisory": {
    slug: "product-advisory",
    title: "Product Advisory",
    subtitle: "Validate ideas, scope lean MVPs, and shape scalable digital product roadmaps",
    heroDescription:
      "Bridge business vision and technical execution — turning product concepts into clear user journeys, prioritized MVP scopes, realistic architecture plans, and release roadmaps.",
    heroHighlights: ["MVP Scoping & Discovery", "User Journey Validation", "Technical Feasibility"],
    overview: {
      whatItIs:
        "Product advisory combines product strategy, UX discovery, and technical architecture to validate concepts and define a focused, build-ready roadmap before full engineering starts.",
      whyNeeded:
        "Building too many unvalidated features burns budget and delays launch. Focused product discovery clarifies what to build first, how users will adopt it, and how it should scale.",
      problemsSolved: [
        "Bloated initial feature lists that double development cost and delay launch",
        "Unclear requirements causing scope creep and mid-sprint rework",
        "Technical architecture mismatches discovered only after engineering begins",
        "Difficulty prioritizing phase-one MVP features versus later roadmap enhancements",
      ],
      howPanaceaHelps:
        "Panacea runs structured product discovery workshops, maps end-to-end user flows, validates technical feasibility, and delivers a crisp PRD, clickable prototype, and milestone plan.",
    },
    offerings: [
      { title: "MVP Scope & Prioritization", desc: "Distill big product visions into a lean, high-impact first release that validates real user value.", icon: "compass" },
      { title: "User Journey & Flow Mapping", desc: "Clarify onboarding, core tasks, edge cases, and admin workflows before writing code.", icon: "workflow" },
      { title: "Technical Feasibility & Architecture", desc: "Validate third-party APIs, compliance needs, data models, and cloud stack choices early.", icon: "cpu" },
      { title: "Interactive Prototype Validation", desc: "Clickable Figma prototypes you can test with customers or stakeholders before engineering.", icon: "palette" },
      { title: "Release & Budget Roadmapping", desc: "Clear sprint breakdown, milestone estimates, and phase-two evolution planning.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Scope Discipline", desc: "MoSCoW prioritization keeping phase one lean while preserving clean hooks for phase two.", tag: "Focus" },
      { title: "Design + Engineering Alignment", desc: "Product thinkers, UX designers, and solution architects collaborating together from day one.", tag: "Alignment" },
      { title: "Build-Ready Documentation", desc: "Clear user stories, acceptance criteria, wireframes, and architecture diagrams.", tag: "Clarity" },
      { title: "Risk De-Risking", desc: "Spotting integration limits, store policies, and data bottlenecks before sprint one.", tag: "Risk Control" },
    ],
    industries: [
      { industry: "Early-Stage Startups", useCase: "Defining an investor-ready MVP scope, clickable prototype, and realistic build plan." },
      { industry: "Growing SaaS Products", useCase: "Planning major v2 redesigns, new product modules, or mobile companion launches." },
      { industry: "Enterprise Innovation Teams", useCase: "Scoping internal platforms or new digital business lines with clear governance." },
      { industry: "Domain Founders", useCase: "Translating deep industry knowledge in finance, education, or logistics into software specs." },
    ],
    technologies: [
      { category: "Discovery & Design", items: ["Figma", "FigJam / Miro", "User Story Mapping", "Clickable Prototypes"] },
      { category: "Architecture & Delivery", items: ["PRD & Specs", "C4 System Diagrams", "API Contracts", "Agile Roadmaps"] },
    ],
    process: [
      { step: 1, name: "Vision & Audience Alignment", desc: "Clarify target users, core problem statement, business model, and launch goals." },
      { step: 2, name: "User Flows & Feature Mapping", desc: "Map every user role, core journey, and prioritize must-have MVP scope." },
      { step: 3, name: "Prototype & UX Validation", desc: "Build interactive wireframes to review usability and refine screens early." },
      { step: 4, name: "Architecture & Stack Plan", desc: "Select frameworks, database design, integrations, and security baselines." },
      { step: 5, name: "Build-Ready Roadmap Handover", desc: "Deliver complete specs, prototype, and phased sprint schedule." },
    ],
    whyChoose: [
      { title: "Prevents Costly Rework", desc: "A short discovery phase saves weeks of mid-build ambiguity and scope changes." },
      { title: "Grounded in Real Engineering", desc: "Every UX flow and feature is vetted for technical practicality and maintainability." },
      { title: "Founder-Friendly Clarity", desc: "Clear specs, visual prototypes, and transparent milestone estimates." },
      { title: "Seamless Path to Engineering", desc: "Move directly into development with our team or use the deliverables with any engineering team." },
    ],
    faqs: [
      { q: "How long does a product advisory / discovery sprint take?", a: "Most MVP discovery sprints take 1 to 3 weeks and deliver a prioritized scope, clickable prototype, architecture blueprint, and milestone plan." },
      { q: "Do I need technical knowledge to start product advisory?", a: "Not at all. Bring your industry insight and business goals, and we help translate them into clear product specs and technical decisions." },
      { q: "Can we use the discovery deliverables to raise stakeholder alignment before building?", a: "Yes. Clickable prototypes, clear architecture diagrams, and phased estimates are ideal for internal alignment or investor discussions." },
      { q: "Are we locked into building with Panacea after advisory?", a: "No. All specs, wireframes, and architecture documents belong to you, though our engineering team is ready if you choose to continue with us." },
    ],
    cta: {
      title: "Shape a Smarter Product Roadmap",
      description: "Share your product idea or upcoming v2 initiative to plan a focused, high-confidence discovery sprint.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=product-advisory",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "managed-it": {
    slug: "managed-it",
    title: "Managed IT Services",
    subtitle: "Dependable ongoing technical support, system administration, and application care",
    heroDescription:
      "Keep your business applications, cloud servers, integrations, and security posture running reliably every day with structured monitoring, timely support, and proactive maintenance.",
    heroHighlights: ["Structured Support SLAs", "Proactive System Health", "Security & Backup Hygiene"],
    overview: {
      whatItIs:
        "Managed IT services provide continuous operational support for your digital infrastructure, business applications, cloud environments, and integrations under a predictable ongoing model.",
      whyNeeded:
        "Downtime, broken integrations, unpatched software, and slow troubleshooting disrupt staff productivity and customer trust — especially for teams without a large in-house IT department.",
      problemsSolved: [
        "Reactive firefighting whenever an app, server, or integration stops working",
        "Lack of clear ownership across hosting, domains, SSL, backups, and application fixes",
        "Mounting security risk from delayed updates and unmanaged user access",
        "Unpredictable emergency contractor expenses whenever issues arise",
      ],
      howPanaceaHelps:
        "Panacea delivers proactive monitoring, structured ticket management, scheduled maintenance windows, backup verification, and clear monthly health reporting.",
    },
    offerings: [
      { title: "Application & Portal Support", desc: "Ongoing troubleshooting, bug resolution, and smooth operation for your business web and mobile apps.", icon: "wrench" },
      { title: "Infrastructure & Server Care", desc: "Proactive uptime checks, resource monitoring, SSL/DNS management, and routine patching.", icon: "server" },
      { title: "Security & Access Hygiene", desc: "Periodic permission audits, dependency patching, vulnerability checks, and MFA enforcement.", icon: "shield" },
      { title: "Backup & Disaster Readiness", desc: "Automated backup verification and documented recovery runbooks for business continuity.", icon: "database" },
      { title: "Integration & Vendor Coordination", desc: "Monitor connected APIs, payment gateways, and third-party SaaS tools so workflows stay uninterrupted.", icon: "workflow" },
    ],
    capabilities: [
      { title: "Clear Ticket & Escalation Flow", desc: "Prioritized support queues with transparent status updates from report to resolution.", tag: "Responsiveness" },
      { title: "Preventive Maintenance Cadence", desc: "Scheduled monthly updates and health checks that stop problems before they hit users.", tag: "Proactive" },
      { title: "Unified Technical Ownership", desc: "One reliable partner coordinating cloud, apps, databases, and integrations.", tag: "Simplicity" },
      { title: "Monthly Operational Summaries", desc: "Clear visibility into uptime, resolved issues, updates applied, and improvement advice.", tag: "Transparency" },
    ],
    industries: [
      { industry: "Growing SMBs & Multi-Branch Teams", useCase: "Reliable technical operations without the overhead of recruiting a large internal IT team." },
      { industry: "E-Commerce & Digital Services", useCase: "Continuous store, payment, and server monitoring protecting daily revenue." },
      { industry: "Education & Healthcare Organizations", useCase: "Steady portal uptime, access governance, and dependable backup schedules." },
      { industry: "B2B Enterprises", useCase: "Augmenting internal IT teams with specialized cloud, app, and integration support." },
    ],
    technologies: [
      { category: "Environments", items: ["AWS", "Azure", "Vercel", "Linux / Docker", "PostgreSQL / MySQL"] },
      { category: "Monitoring & ITSM", items: ["Sentry", "CloudWatch", "Datadog", "Jira Service Management", "Uptime Monitoring"] },
    ],
    process: [
      { step: 1, name: "Systems & Access Onboarding", desc: "Inventory applications, servers, domains, backups, and support priorities." },
      { step: 2, name: "Monitoring & Baseline Stabilization", desc: "Set up health alerts, backup checks, and clear immediate high-risk issues." },
      { step: 3, name: "SLA & Escalation Setup", desc: "Establish communication channels, priority levels, and maintenance schedules." },
      { step: 4, name: "Day-to-Day Operations", desc: "Deliver proactive patching, alert response, bug fixes, and user support." },
      { step: 5, name: "Monthly Health Reviews", desc: "Review reliability trends, resolved tickets, and upcoming technical needs." },
    ],
    whyChoose: [
      { title: "Predictable Monthly Care", desc: "Structured support plans replace unpredictable emergency troubleshooting." },
      { title: "Full-Stack Depth Behind Support", desc: "Direct access to cloud, backend, frontend, and mobile engineers when deep fixes are needed." },
      { title: "Clean Documentation", desc: "Every environment and fix is documented so nothing depends on guesswork." },
      { title: "Proactive Mindset", desc: "Focused on preventing outages rather than just reacting after they happen." },
    ],
    faqs: [
      { q: "What systems can Panacea cover under Managed IT?", a: "We cover business web applications, mobile app backends, cloud servers (AWS/Azure/GCP), databases, integrations, domains/SSL, and routine maintenance." },
      { q: "How quickly are issues acknowledged and triaged?", a: "Response and resolution targets are aligned by severity tier (critical outages vs. routine requests) in your support agreement." },
      { q: "Can Managed IT include small enhancements as well as support?", a: "Yes. Many clients combine ongoing monitoring and support with dedicated monthly engineering hours for steady improvements." },
      { q: "Do we retain full ownership of our accounts and credentials?", a: "Yes. All cloud accounts, repositories, and domains remain under your organization's ownership." },
    ],
    cta: {
      title: "Simplify Your Ongoing IT Operations",
      description: "Talk with our team about setting up reliable monitoring, maintenance, and application support.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=managed-it",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "ui-ux": {
    slug: "ui-ux",
    title: "UI/UX Design",
    subtitle: "Human-centered interfaces, clear user flows, and scalable design systems",
    heroDescription:
      "Design intuitive web applications, mobile apps, and digital platforms that make complex workflows feel effortless — uniting UX research, visual craft, and developer-ready Figma systems.",
    heroHighlights: ["UX Research & Flows", "Scalable Design Systems", "Developer-Ready Figma"],
    overview: {
      whatItIs:
        "UI/UX design combines user research, information architecture, interaction design, and visual craft to make digital products clear, accessible, and genuinely enjoyable to use.",
      whyNeeded:
        "Even powerful software fails when users feel confused, overwhelmed by cluttered screens, or stuck in multi-step forms. Thoughtful UX increases adoption, retention, and conversion.",
      problemsSolved: [
        "High drop-offs during onboarding, booking, or checkout flows",
        "Inconsistent buttons, typography, and spacing across different screens",
        "Complex dashboards that bury critical actions under visual clutter",
        "Design-to-development handoff gaps causing rework during engineering",
      ],
      howPanaceaHelps:
        "Panacea designs clean, accessible interfaces grounded in real user journeys — delivering clickable prototypes, component libraries, and well-structured Figma specs engineers love.",
    },
    offerings: [
      { title: "UX Research & Journey Mapping", desc: "User flows, personas, information architecture, and usability audits to eliminate friction early.", icon: "compass" },
      { title: "Web & SaaS Interface Design", desc: "Clean dashboards, marketing websites, and multi-role portals built for clarity and scannability.", icon: "layout" },
      { title: "Mobile App UI/UX Design", desc: "Touch-friendly iOS and Android screens adhering cleanly to Apple HIG and Material guidelines.", icon: "smartphone" },
      { title: "Design Systems & Component Libraries", desc: "Reusable Figma tokens, typography scales, states, and components for consistent scaling.", icon: "layers" },
      { title: "UX Audits & Redesigns", desc: "Heuristic evaluation and visual modernization of existing apps to lift usability and clarity.", icon: "palette" },
    ],
    capabilities: [
      { title: "WCAG Accessibility Hygiene", desc: "Readable color contrast, clear focus states, and legible typography across all devices.", tag: "Accessibility" },
      { title: "Responsive Multi-Breakpoint Craft", desc: "Intentional desktop, tablet, and mobile layouts designed cohesively from the start.", tag: "Responsive" },
      { title: "Interactive Prototypes", desc: "Clickable Figma flows that let stakeholders experience transitions before coding begins.", tag: "Validation" },
      { title: "Clean Dev Handoff", desc: "Auto-layout frames, design tokens, empty/error states, and clear annotations for engineers.", tag: "Handoff" },
    ],
    industries: [
      { industry: "EdTech & Consumer Apps", useCase: "Engaging learning interfaces, quiz flows, and clean progress visuals for students and parents." },
      { industry: "Fintech & Analytics", useCase: "Readable portfolio dashboards, clean charts, and calm high-trust transaction flows." },
      { industry: "SaaS & B2B Tools", useCase: "Streamlined onboarding, multi-role admin consoles, and intuitive data tables." },
      { industry: "E-Commerce & Bookings", useCase: "Frictionless catalog browsing, date pickers, and clear mobile checkout experiences." },
    ],
    technologies: [
      { category: "Design & Prototyping", items: ["Figma", "FigJam", "Auto Layout", "Design Tokens", "Interactive Prototypes"] },
      { category: "UX & Validation", items: ["User Flows", "Wireframing", "Heuristic Audits", "WCAG Contrast Checks"] },
      { category: "Motion & Handoff", items: ["Micro-Interaction Specs", "Lottie / Rive Specs", "Tailwind / CSS Token Mapping"] },
    ],
    process: [
      { step: 1, name: "User & Business Discovery", desc: "Understand user goals, task frequency, brand tone, and conversion priorities." },
      { step: 2, name: "Information Architecture & Wireframes", desc: "Structure navigation, screens, and key flows before visual styling." },
      { step: 3, name: "Visual Direction & UI System", desc: "Establish typography, color palette, spacing, and core reusable components." },
      { step: 4, name: "High-Fidelity Screens & Prototypes", desc: "Design complete responsive screens including empty, loading, and error states." },
      { step: 5, name: "Usability Review & Dev Handoff", desc: "Refine with stakeholder feedback and hand off clean, tokenized Figma files." },
    ],
    whyChoose: [
      { title: "Clarity Over Clutter", desc: "Clean visual hierarchy ensures users immediately know where to look and what to do next." },
      { title: "Built for Real Engineering", desc: "Our designers work side-by-side with frontend and mobile engineers so every design builds cleanly." },
      { title: "Complete Edge-State Coverage", desc: "We design empty states, validation errors, and mobile views — not just ideal desktop shots." },
      { title: "Reusable Design Systems", desc: "Tokenized Figma libraries make adding future screens faster and visually consistent." },
    ],
    relatedProjectSlugs: ["brain-buzz", "stox-11", "digi-akshara"],
    faqs: [
      { q: "Do we receive full editable Figma source files?", a: "Yes. You receive organized Figma files containing user flows, responsive screens, interactive prototypes, and reusable component libraries." },
      { q: "Can you redesign an existing product without breaking familiar user habits?", a: "Yes. We audit existing usage patterns and modernize visual clarity and flows thoughtfully so current users transition smoothly." },
      { q: "Do you design for both web and mobile apps?", a: "Yes. We design responsive web apps, marketing websites, and native/cross-platform iOS and Android interfaces." },
      { q: "Can Panacea's engineering team build the UI after design is approved?", a: "Yes. Our frontend and mobile engineers collaborate closely with our designers for pixel-accurate implementation." },
    ],
    cta: {
      title: "Elevate Your Product's User Experience",
      description: "Share your app or website with our UI/UX designers to craft a cleaner, more intuitive interface.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ui-ux",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  prototyping: {
    slug: "prototyping",
    title: "Prototyping & Wireframing",
    subtitle: "Interactive clickable prototypes to validate ideas and align teams before coding",
    heroDescription:
      "Turn product ideas into tangible, clickable wireframes and high-fidelity Figma prototypes in days — letting you test flows with users, align stakeholders, and eliminate guesswork.",
    heroHighlights: ["Clickable Figma Flows", "Rapid User Validation", "Zero-Rework Clarity"],
    overview: {
      whatItIs:
        "Prototyping and wireframing translates concepts and written requirements into visual screen blueprints and interactive clickable flows before full software development begins.",
      whyNeeded:
        "Fixing a confusing workflow during wireframing takes minutes; fixing it after backend and frontend code are written takes weeks. Prototyping de-risks every product investment.",
      problemsSolved: [
        "Misunderstandings between founders, stakeholders, and engineers reading text specs",
        "Expensive mid-development pivots when users struggle with untested flows",
        "Difficulty presenting an early software concept clearly to investors or partners",
        "Missing edge cases discovered too late in QA",
      ],
      howPanaceaHelps:
        "Panacea rapidly creates structured low-fidelity wireframes and polished clickable prototypes covering real user tasks, responsive views, and interactive transitions.",
    },
    offerings: [
      { title: "Low-Fidelity Wireframes", desc: "Fast structural layouts focusing strictly on screen hierarchy, content order, and navigation.", icon: "layout" },
      { title: "Interactive Clickable Prototypes", desc: "Realistic Figma prototypes simulating taps, forms, modals, and multi-step user journeys.", icon: "smartphone" },
      { title: "MVP & Investor Demo Flows", desc: "Polished interactive walkthroughs ready for stakeholder reviews, sales demos, or pitch meetings.", icon: "rocket" },
      { title: "Usability Testing & Iteration", desc: "Structured walkthrough sessions to spot friction points and refine flows before coding.", icon: "users" },
      { title: "Engineering Spec Alignment", desc: "Annotated flows mapping screen states cleanly to API needs and sprint stories.", icon: "code" },
    ],
    capabilities: [
      { title: "Fast Iterative Cycles", desc: "Review and refine multiple layout directions rapidly before committing engineering hours.", tag: "Speed" },
      { title: "Realistic Micro-Interactions", desc: "Smart animate transitions, drawers, tabs, and overlays that feel like a live app.", tag: "Fidelity" },
      { title: "Complete Task Flows", desc: "Covers onboarding, primary actions, settings, and edge states end-to-end.", tag: "Thoroughness" },
      { title: "Direct Handoff to UI & Dev", desc: "Clean Figma structure that transitions smoothly into full visual design and development.", tag: "Continuity" },
    ],
    industries: [
      { industry: "Startups & New Ventures", useCase: "Interactive MVP prototypes for early customer feedback and stakeholder alignment." },
      { industry: "SaaS & Enterprise Teams", useCase: "Validating complex new dashboard modules or workflow redesigns with internal staff." },
      { industry: "Mobile App Founders", useCase: "Testing thumb-friendly navigation and booking flows on real phones via Figma Mirror." },
      { industry: "E-Commerce & Portals", useCase: "Comparing checkout or catalog filter concepts before engineering changes." },
    ],
    technologies: [
      { category: "Prototyping Tools", items: ["Figma", "FigJam", "Interactive Variables", "Smart Animate", "Figma Mirror"] },
      { category: "Artifacts", items: ["User Flow Diagrams", "Low-Fi Wireframes", "Hi-Fi Clickable Prototypes", "Flow Annotations"] },
    ],
    process: [
      { step: 1, name: "Flow & Scope Mapping", desc: "Outline key user roles, core scenarios, and screens to include in the prototype." },
      { step: 2, name: "Low-Fidelity Wireframing", desc: "Sketch screen layouts and navigation hierarchy for quick structural sign-off." },
      { step: 3, name: "Interactive Linking", desc: "Connect screens into realistic clickable paths for desktop or mobile viewing." },
      { step: 4, name: "Feedback & Refinement", desc: "Test with stakeholders or sample users and polish friction points." },
      { step: 5, name: "Final Prototype Handover", desc: "Deliver shareable prototype links and annotated Figma files ready for build." },
    ],
    whyChoose: [
      { title: "Saves Significant Build Cost", desc: "Catching UX and scope gaps early prevents expensive coding rework." },
      { title: "Testable on Real Devices", desc: "Open prototypes directly in a browser or on mobile phones for realistic evaluation." },
      { title: "Practical Engineering Awareness", desc: "Every prototyped flow is realistic to build cleanly within your timeline." },
      { title: "Fast Turnaround", desc: "Structured sprints move you from rough idea to clickable flow quickly." },
    ],
    relatedProjectSlugs: ["brain-buzz"],
    faqs: [
      { q: "What is the difference between a wireframe and an interactive prototype?", a: "Wireframes are simple structural layouts showing where elements sit, while an interactive prototype links screens together so you can click or tap through real user flows." },
      { q: "Can we test a mobile prototype on our own phones?", a: "Yes. We provide shareable Figma links that open smoothly on desktop browsers as well as iPhone and Android screens." },
      { q: "How fast can you produce an MVP prototype?", a: "Depending on screen count, focused MVP wireframes and clickable prototypes typically take 1 to 2 weeks." },
      { q: "Does the prototype carry straight into full UI design and development?", a: "Yes. We structure components cleanly in Figma so approved prototypes evolve directly into final UI and developer handoff." },
    ],
    cta: {
      title: "See & Test Your Product Before Writing Code",
      description: "Share your idea or feature list and let us build a clickable prototype your team can experience firsthand.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=prototyping",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  photography: {
    slug: "photography",
    title: "Brand & Product Photography",
    subtitle: "Crisp, cohesive commercial photography and visual assets crafted for digital brands",
    heroDescription:
      "Replace generic stock photos with authentic, art-directed product, team, and brand photography optimized for websites, e-commerce catalogs, social campaigns, and digital launches.",
    heroHighlights: ["Art-Directed Brand Shoots", "E-Commerce & Product Visuals", "Web-Optimized Delivery"],
    overview: {
      whatItIs:
        "Brand and product photography plans, shoots, retouches, and delivers original commercial imagery tailored specifically for your website, app, e-commerce catalog, and marketing campaigns.",
      whyNeeded:
        "Audiences immediately recognize generic stock photos. Original, well-lit photography builds genuine trust, elevates perceived product quality, and makes websites and ads stand out.",
      problemsSolved: [
        "Generic stock imagery making a credible business look impersonal or dated",
        "Inconsistent lighting, cropping, or backgrounds across e-commerce product listings",
        "Heavy, unoptimized images slowing down website and mobile app load times",
        "Lack of cohesive visual assets for hero banners, team pages, and social campaigns",
      ],
      howPanaceaHelps:
        "Panacea aligns creative direction with your website and brand guidelines — delivering color-graded, web-ready high-resolution and WebP assets sized for every digital placement.",
    },
    offerings: [
      { title: "Product & E-Commerce Photography", desc: "Clean studio and lifestyle product shots with consistent angles, lighting, and color accuracy.", icon: "palette" },
      { title: "Corporate & Team Portraits", desc: "Approachable, cohesive leadership, team, and workspace photography for About and Careers pages.", icon: "users" },
      { title: "Brand & Lifestyle Visuals", desc: "Art-directed scenes showing your service or product in authentic real-world settings.", icon: "sparkles" },
      { title: "Retouching & Color Grading", desc: "Clean background work, natural retouching, and unified color tones matching your brand palette.", icon: "wrench" },
      { title: "Web & Campaign Asset Packs", desc: "Exported in crisp hero ratios, square social crops, and lightweight WebP formats ready for launch.", icon: "globe" },
    ],
    capabilities: [
      { title: "UI-Aware Composition", desc: "Framed with negative space in mind so text overlays, cards, and mobile crops look balanced.", tag: "Digital-First" },
      { title: "Consistent Visual Tone", desc: "Unified color grading and lighting across every image on your site and campaigns.", tag: "Brand Cohesion" },
      { title: "Multi-Format Exports", desc: "Delivered in print-ready high resolution alongside compressed WebP/JPG web variants.", tag: "Performance" },
      { title: "Structured Shot Lists", desc: "Planned directly against your website sitemap and campaign calendar so nothing is missed.", tag: "Organization" },
    ],
    industries: [
      { industry: "E-Commerce & Retail Brands", useCase: "Clean catalog galleries, detail close-ups, and lifestyle hero banners." },
      { industry: "Corporate & Technology Companies", useCase: "Authentic leadership portraits, office culture imagery, and event coverage." },
      { industry: "Hospitality, Events & Real Estate", useCase: "Bright, inviting venue, setup, and property showcase photography." },
      { industry: "Healthcare & Education", useCase: "Warm, trustworthy campus, clinic, and staff imagery replacing cold stock photos." },
    ],
    technologies: [
      { category: "Production & Grading", items: ["Adobe Lightroom", "Adobe Photoshop", "Color Calibration", "Studio Lighting"] },
      { category: "Digital Delivery", items: ["WebP / AVIF Optimization", "Responsive Aspect Ratios", "Organized Cloud Asset Library"] },
    ],
    process: [
      { step: 1, name: "Creative Brief & Shot List", desc: "Align on brand mood, website placements, aspect ratios, and required scenes." },
      { step: 2, name: "Styling & Production Planning", desc: "Coordinate locations, lighting style, props, and shooting schedule." },
      { step: 3, name: "Art-Directed Shoot", desc: "Capture clean, versatile frames with intentional composition for desktop and mobile." },
      { step: 4, name: "Selection & Retouching", desc: "Curate top selects, balance color tones, and perform natural retouching." },
      { step: 5, name: "Multi-Format Asset Delivery", desc: "Deliver organized high-res masters plus web-ready optimized files." },
    ],
    whyChoose: [
      { title: "Designed for Web & Digital Use", desc: "Shots are planned specifically to fit modern hero sections, cards, and social ads." },
      { title: "Cohesive Brand Look", desc: "Consistent lighting and color palettes tie your entire website together." },
      { title: "Performance-Ready Files", desc: "Web-optimized exports keep your pages fast without sacrificing crispness." },
      { title: "Seamless Creative Alignment", desc: "Coordinates smoothly with our UI/UX and digital marketing teams." },
    ],
    faqs: [
      { q: "Do you help plan the shot list based on our website sections?", a: "Yes. We map every required hero banner, card image, and portrait directly against your site layout and campaign needs before shooting." },
      { q: "Will we receive both high-resolution and web-optimized image files?", a: "Yes. You receive full-resolution edited masters alongside lightweight WebP/JPG exports ready for fast web loading." },
      { q: "Can you retouch and color-grade existing product or team photos?", a: "Yes. We also provide commercial retouching, background cleanup, and color unification for existing brand photography." },
      { q: "Can the photography align with a website redesign or ad campaign?", a: "Yes. Pairing photography with your web design or marketing team ensures every visual fits cleanly." },
    ],
    cta: {
      title: "Upgrade Your Brand's Visual Presence",
      description: "Tell us about your brand, products, or upcoming launch to plan a clean, cohesive photo shoot.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=photography",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "design-services": {
    slug: "design-services",
    title: "Design Services",
    subtitle: "Cohesive product UI/UX, brand identity, and visual design built for digital growth",
    heroDescription:
      "Unite brand identity, web and mobile UI/UX, interactive prototyping, and reusable design systems so every touchpoint looks sharp, credible, and effortless to navigate.",
    heroHighlights: ["UI/UX & Product Design", "Brand Systems", "Interactive Prototypes"],
    overview: {
      whatItIs:
        "Design services bring together user experience research, interface design, visual identity, and design systems to give digital products and companies a clear, memorable presence.",
      whyNeeded:
        "Fragmented visuals across your website, mobile app, and marketing channels dilute brand trust. Cohesive design improves comprehension, usability, and customer confidence.",
      problemsSolved: [
        "Websites, apps, and marketing materials looking disconnected from one another",
        "Dated visual styles that make strong engineering look less credible",
        "Cluttered layouts that obscure calls to action and confuse visitors",
        "Slow design turnaround due to missing reusable component libraries",
      ],
      howPanaceaHelps:
        "Panacea's design studio pairs visual polish with practical UX structure — crafting brand systems, responsive web/mobile interfaces, and developer-ready Figma libraries.",
    },
    offerings: [
      { title: "Web & Mobile UI/UX", desc: "Clean, intuitive interfaces designed around real user journeys across desktop and mobile.", icon: "layout" },
      { title: "Brand Identity & Visual Systems", desc: "Cohesive logos, color palettes, typography scales, and practical brand usage guides.", icon: "palette" },
      { title: "Interactive Prototyping", desc: "Clickable Figma flows that let teams validate navigation and layouts before engineering.", icon: "smartphone" },
      { title: "Design Systems & Tokens", desc: "Modular Figma component libraries keeping multi-page products visually consistent.", icon: "layers" },
      { title: "Marketing & Campaign Creative", desc: "High-clarity landing pages, ad creatives, and presentation graphics aligned with your brand.", icon: "sparkles" },
    ],
    capabilities: [
      { title: "End-to-End Visual Cohesion", desc: "Consistent typography, spacing, and color language across product and marketing.", tag: "Consistency" },
      { title: "Accessibility & Readability", desc: "Thoughtful contrast, clean hierarchy, and comfortable touch/click targets.", tag: "Usability" },
      { title: "Developer-Friendly Figma", desc: "Structured auto-layout frames and clear component states for accurate builds.", tag: "Handoff" },
      { title: "Conversion-Aware Layouts", desc: "Clear visual flow guiding visitors naturally toward key inquiries or sign-ups.", tag: "Impact" },
    ],
    industries: [
      { industry: "Startups & SaaS Products", useCase: "Complete brand identity, marketing website design, and core app UI/UX." },
      { industry: "Consumer & EdTech Apps", useCase: "Approachable, modern mobile interfaces and engaging visual storytelling." },
      { industry: "B2B Enterprises", useCase: "Modernizing legacy corporate sites and complex internal software dashboards." },
      { industry: "E-Commerce & Local Brands", useCase: "Clean storefront visual design, packaging/brand alignment, and campaign creatives." },
    ],
    technologies: [
      { category: "Design Suite", items: ["Figma", "FigJam", "Adobe Illustrator", "Adobe Photoshop"] },
      { category: "Deliverables", items: ["Design Systems", "Clickable Prototypes", "Brand Guidelines", "Responsive UI Specs"] },
    ],
    process: [
      { step: 1, name: "Brand & User Discovery", desc: "Clarify audience expectations, positioning, and key product or marketing goals." },
      { step: 2, name: "Concept & Visual Direction", desc: "Explore typography, color, and layout moodboards before scaling screens." },
      { step: 3, name: "UX Flows & Screen Design", desc: "Design responsive web, mobile, or brand deliverables with clear hierarchy." },
      { step: 4, name: "Review & Polish", desc: "Refine micro-details, states, and consistency with stakeholder feedback." },
      { step: 5, name: "System & Asset Handover", desc: "Deliver clean Figma libraries, brand guides, and production-ready exports." },
    ],
    whyChoose: [
      { title: "Design + Engineering Under One Roof", desc: "Designs are crafted to build cleanly and perform well in real browsers and apps." },
      { title: "Modern, Uncluttered Aesthetic", desc: "Balanced whitespace, crisp typography, and purposeful accents over noisy gimmicks." },
      { title: "Scalable Foundations", desc: "Reusable component systems make future pages and features faster to design." },
      { title: "Collaborative Process", desc: "Clear review checkpoints keep your team involved at every creative milestone." },
    ],
    relatedProjectSlugs: ["brain-buzz"],
    faqs: [
      { q: "Can we combine branding, website design, and app UI in one engagement?", a: "Yes. Designing brand foundations alongside your website or app ensures total visual consistency across every touchpoint." },
      { q: "What formats do we receive at project handover?", a: "You receive organized Figma design files, reusable component libraries, exported SVG/PNG/WebP assets, and brand style guides." },
      { q: "Can you refresh our existing design without a complete rebrand?", a: "Yes. We frequently modernize typography, layouts, and UI polish while keeping your recognizable brand colors and logo intact." },
      { q: "Will your designers collaborate directly with our developers?", a: "Yes. We provide clean specs, walk developers through component states, and support visual QA during implementation." },
    ],
    cta: {
      title: "Craft a Clear, Memorable Digital Design",
      description: "Share your product or brand goals with our design studio to plan a cohesive visual upgrade.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=design-services",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "website-designing": {
    slug: "website-designing",
    title: "Website Designing",
    subtitle: "Clean, responsive, conversion-oriented website designs tailored to your brand",
    heroDescription:
      "Shape a modern, trustworthy website experience with clear messaging hierarchy, crisp responsive layouts, and thoughtful visual storytelling designed to turn visitors into inquiries.",
    heroHighlights: ["Responsive Web UI", "Clear Conversion Flow", "Developer-Ready Specs"],
    overview: {
      whatItIs:
        "Website designing focuses on information architecture, visual direction, responsive page layouts, and interactive UI design for corporate websites, landing pages, and online storefronts.",
      whyNeeded:
        "Visitors decide in seconds whether a business looks modern and reliable. A clean, intentional website design communicates your value immediately and guides users smoothly to take action.",
      problemsSolved: [
        "Dated, cramped page layouts that undermine credibility with prospective clients",
        "Confusing navigation making it hard to find services, pricing, or contact options",
        "Desktop-only designs that break or stack awkwardly on mobile phones",
        "Cookie-cutter templates that fail to highlight what makes your business distinct",
      ],
      howPanaceaHelps:
        "Panacea designs bespoke, mobile-first website layouts in Figma — combining clean visual hierarchy, accessible typography, subtle motion direction, and effortless developer handoff.",
    },
    offerings: [
      { title: "Corporate Website Design", desc: "Authoritative multi-page layouts built to present services, expertise, and credibility clearly.", icon: "globe" },
      { title: "High-Conversion Landing Pages", desc: "Focused campaign and service pages structured around clear value propositions and CTAs.", icon: "zap" },
      { title: "Website Redesigns", desc: "Transform outdated sites into crisp, modern responsive experiences while preserving navigation clarity.", icon: "palette" },
      { title: "Responsive Mobile-First Grids", desc: "Tailored desktop, tablet, and smartphone layouts ensuring comfortable reading on every screen.", icon: "smartphone" },
      { title: "Web UI Kits & Style Guides", desc: "Consistent buttons, cards, forms, and typography tokens ready for future pages.", icon: "layers" },
    ],
    capabilities: [
      { title: "Scannable Visual Hierarchy", desc: "Clear headings, concise sections, and visual rhythm that respect busy readers' time.", tag: "Clarity" },
      { title: "Accessible Typography & Contrast", desc: "Readable font pairings and WCAG-friendly contrast across light and accented surfaces.", tag: "Accessibility" },
      { title: "Interactive Figma Previews", desc: "Review clickable page layouts and hover/menu states before development begins.", tag: "Preview" },
      { title: "Seamless Dev Transition", desc: "Clean Tailwind/CSS-ready spacing, responsive breakpoints, and optimized asset specs.", tag: "Build Ready" },
    ],
    industries: [
      { industry: "Technology & B2B Services", useCase: "Clean service showcases, solution architecture visuals, and lead-capture flows." },
      { industry: "E-Commerce & Local Businesses", useCase: "Inviting catalog layouts, service area pages, and frictionless booking/inquiry forms." },
      { industry: "Education & Institutions", useCase: "Structured program pages, parent resources, and clear admissions journeys." },
      { industry: "Startups & Product Launches", useCase: "Story-driven product websites highlighting features, workflows, and demo CTAs." },
    ],
    technologies: [
      { category: "Design Tools", items: ["Figma", "Auto Layout", "Responsive Breakpoints", "Interactive Prototypes"] },
      { category: "Design Systems", items: ["Typography Scales", "Color Tokens", "SVG Iconography", "WebP Media Specs"] },
    ],
    process: [
      { step: 1, name: "Sitemap & Messaging Alignment", desc: "Define key pages, audience questions, and primary conversion goals." },
      { step: 2, name: "Wireframes & Layout Flow", desc: "Establish section order and visual rhythm before diving into final styling." },
      { step: 3, name: "Visual Direction & Homepage Design", desc: "Set the look, palette, and typography on the flagship page first." },
      { step: 4, name: "Inner Pages & Mobile Views", desc: "Extend the approved design system cleanly across all inner pages and mobile sizes." },
      { step: 5, name: "Review & Handoff", desc: "Deliver clickable Figma prototypes and clean specs ready for frontend build." },
    ],
    whyChoose: [
      { title: "Original, Brand-Aligned Layouts", desc: "Custom page compositions built around your real content rather than generic themes." },
      { title: "Built for Conversion & Readability", desc: "Clear headings, focused CTAs, and clean forms guide visitors smoothly." },
      { title: "Mobile-First Precision", desc: "Designed for smartphones and tablets alongside widescreen desktops." },
      { title: "Optional End-to-End Build", desc: "Move directly from approved Figma designs into Next.js development with our team." },
    ],
    relatedProjectSlugs: ["stox-11", "hyderabad-party-rentals"],
    faqs: [
      { q: "Do you design both desktop and mobile versions of every page?", a: "Yes. We design responsive layouts so navigation, cards, forms, and typography look sharp on desktop, tablet, and mobile screens." },
      { q: "Can you also develop the website after we approve the design?", a: "Yes. Our web development team can build the approved Figma designs cleanly in Next.js/React or your preferred CMS." },
      { q: "Will we be able to review and give feedback before the design is finalized?", a: "Yes. We share interactive Figma links at wireframing, visual concept, and full-page milestones so feedback is easy and visual." },
      { q: "Can you redesign just our homepage or key landing pages?", a: "Yes. We can design a full multi-page website or focus on flagship landing pages and a reusable UI kit." },
    ],
    cta: {
      title: "Design a Website Visitors Trust Immediately",
      description: "Share your current site or new website goals with our designers to craft a crisp, modern layout.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=website-designing",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },
};
