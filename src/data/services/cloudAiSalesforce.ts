import type { ServiceDetailData } from "./types";

export const cloudAiSalesforceServices: Record<string, ServiceDetailData> = {
  "cloud-consulting": {
    slug: "cloud-consulting",
    title: "Cloud Consulting",
    subtitle: "Practical cloud architecture, cost clarity, and security strategy built for scale",
    heroDescription:
      "Design resilient cloud foundations across AWS, Azure, and Google Cloud — balancing high availability, predictable spend, and clean security governance.",
    heroHighlights: ["Multi-Cloud Architecture", "Cost & FinOps Clarity", "Security-First Design"],
    overview: {
      whatItIs:
        "Cloud consulting helps organizations plan, evaluate, and architect cloud infrastructure so applications scale reliably without runaway hosting costs or security gaps.",
      whyNeeded:
        "Unplanned cloud adoption often leads to over-provisioned servers, misconfigured permissions, and fragile manual deployments. Thoughtful architecture prevents expensive rework later.",
      problemsSolved: [
        "Escalating monthly cloud bills with little visibility into which workloads drive spend",
        "Single-point-of-failure setups that cause downtime during traffic spikes",
        "Overly permissive IAM roles, exposed buckets, or missing backup strategies",
        "Uncertainty around choosing serverless, containers, or managed cloud services",
      ],
      howPanaceaHelps:
        "Panacea reviews your workloads, traffic patterns, and compliance goals to deliver actionable architecture blueprints, Infrastructure-as-Code templates, and cost-optimized cloud designs.",
    },
    offerings: [
      { title: "Cloud Architecture Blueprints", desc: "Well-architected multi-AZ networks, compute sizing, caching layers, and disaster recovery plans.", icon: "cloud" },
      { title: "Cloud Readiness Assessment", desc: "Evaluate existing apps, databases, and dependencies to prioritize safe, high-ROI cloud adoption.", icon: "compass" },
      { title: "Cost & FinOps Optimization", desc: "Right-sizing instances, storage lifecycle policies, and reserved/spot planning to trim waste.", icon: "barChart" },
      { title: "Security & IAM Hardening", desc: "Least-privilege access controls, VPC isolation, secrets management, and audit logging.", icon: "shield" },
      { title: "Hybrid & Multi-Cloud Strategy", desc: "Pragmatic designs connecting on-premise systems with modern public cloud services.", icon: "server" },
    ],
    capabilities: [
      { title: "Infrastructure as Code", desc: "Repeatable Terraform and CloudFormation templates so environments stay consistent and versioned.", tag: "IaC" },
      { title: "High Availability & Failover", desc: "Multi-zone redundancy, automated backups, and tested recovery objectives (RTO/RPO).", tag: "Resilience" },
      { title: "Workload Cost Visibility", desc: "Tagging standards, budget alerts, and per-service cost breakdowns for leadership.", tag: "FinOps" },
      { title: "Compliance-Aware Controls", desc: "Encrypted data at rest and in transit, network segmentation, and centralized audit trails.", tag: "Governance" },
    ],
    industries: [
      { industry: "SaaS & Product Companies", useCase: "Multi-tenant cloud architectures that scale smoothly as customer onboarding grows." },
      { industry: "Fintech & Regulated Services", useCase: "Network-isolated environments with strict IAM, encryption, and centralized audit logging." },
      { industry: "E-Commerce & Events", useCase: "Auto-scaling web and database tiers engineered to handle seasonal and campaign surges." },
      { industry: "Enterprise IT", useCase: "Consolidating legacy servers into governed, cost-tracked cloud landing zones." },
    ],
    technologies: [
      { category: "Cloud Providers", items: ["AWS", "Microsoft Azure", "Google Cloud Platform"] },
      { category: "IaC & Networking", items: ["Terraform", "AWS CloudFormation", "VPC / Subnets", "Cloudflare"] },
      { category: "Security & Cost", items: ["IAM", "KMS / Secrets Manager", "AWS Cost Explorer", "CloudWatch"] },
    ],
    process: [
      { step: 1, name: "Infrastructure Audit", desc: "Inspect current workloads, traffic patterns, security posture, and monthly spend." },
      { step: 2, name: "Target Architecture Design", desc: "Define network topology, managed services, scaling rules, and security boundaries." },
      { step: 3, name: "Cost & Risk Modeling", desc: "Estimate operational spend, failover scenarios, and migration sequence." },
      { step: 4, name: "IaC & Landing Zone Setup", desc: "Codify environments cleanly so staging and production stay identical." },
      { step: 5, name: "Handover & Enablement", desc: "Deliver architecture diagrams, runbooks, and team walkthroughs." },
    ],
    whyChoose: [
      { title: "Pragmatic, Not Over-Engineered", desc: "We choose managed services that match your actual team size and traffic instead of unnecessary complexity." },
      { title: "Security & Cost Together", desc: "Every design balances reliability, strong access hygiene, and transparent operational spend." },
      { title: "Hands-On Engineers", desc: "Our consultants also implement Terraform, CI/CD, and production workloads — not just slide decks." },
      { title: "Clear Documentation", desc: "You receive clean diagrams, IaC repositories, and operational runbooks." },
    ],
    faqs: [
      { q: "Can you help reduce our current cloud hosting bill?", a: "Yes. We audit idle compute, oversized databases, unattached volumes, and data transfer patterns to identify immediate and sustainable savings." },
      { q: "Do we need Kubernetes for every cloud project?", a: "Not always. For many teams, managed containers (like ECS) or serverless architectures deliver high reliability with far lower operational overhead." },
      { q: "Do you work with AWS, Azure, and GCP?", a: "Yes. We help select the right provider based on your existing stack, licensing, and regional needs." },
      { q: "Will our team receive Infrastructure-as-Code and diagrams?", a: "Yes. All architectural blueprints, Terraform/IaC modules, and operational notes are handed over cleanly." },
    ],
    cta: {
      title: "Build a Smarter Cloud Foundation",
      description: "Share your current infrastructure challenges or upcoming product scale goals with our cloud architects.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=cloud-consulting",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  aws: {
    slug: "aws",
    title: "AWS Solutions",
    subtitle: "Scalable, secure architectures built on Amazon Web Services",
    heroDescription:
      "Design, deploy, and optimize production workloads on AWS — leveraging managed compute, serverless APIs, RDS databases, CloudFront CDN, and automated Terraform infrastructure.",
    heroHighlights: ["AWS Well-Architected", "ECS, Lambda & RDS", "Security & Cost Tuned"],
    overview: {
      whatItIs:
        "AWS solutions engineering builds and manages cloud-native applications and infrastructure using Amazon Web Services' compute, storage, database, networking, and security services.",
      whyNeeded:
        "AWS offers hundreds of services, and picking the right combination matters. Proper VPC design, IAM policies, auto-scaling, and RDS tuning keep applications fast and bills predictable.",
      problemsSolved: [
        "Fragile manual EC2 setups that break when traffic spikes or instances restart",
        "Slow global page loads due to uncached media and missing CloudFront distribution",
        "Over-broad AWS IAM permissions creating unnecessary security exposure",
        "Unexpected AWS billing spikes from unmonitored storage, logs, or NAT gateways",
      ],
      howPanaceaHelps:
        "Panacea builds clean, Infrastructure-as-Code AWS environments tailored to your workloads — combining ECS/EKS or Lambda, RDS/DynamoDB, S3/CloudFront, and CloudWatch observability.",
    },
    offerings: [
      { title: "AWS Landing Zones & VPCs", desc: "Segmented public/private subnets, NAT routing, WAF protection, and least-privilege IAM.", icon: "shield" },
      { title: "Serverless & Container Workloads", desc: "Production architectures using AWS Lambda, API Gateway, ECS Fargate, and EKS.", icon: "cloud" },
      { title: "Managed Databases & Storage", desc: "Multi-AZ Amazon RDS (PostgreSQL/MySQL), ElastiCache Redis, DynamoDB, and lifecycle-managed S3.", icon: "database" },
      { title: "Global Edge Delivery", desc: "Amazon CloudFront CDN, Route 53 DNS, and ACM SSL for low-latency worldwide access.", icon: "globe" },
      { title: "AWS Cost & Security Reviews", desc: "Well-Architected audits covering Security Hub, GuardDuty, right-sizing, and Savings Plans.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Automated Scaling", desc: "Target-tracking auto-scaling across ECS tasks, EC2 groups, and serverless functions.", tag: "Elasticity" },
      { title: "Terraform & CDK Automation", desc: "Version-controlled AWS environments enabling repeatable dev, staging, and prod stacks.", tag: "IaC" },
      { title: "Observability & Alerting", desc: "CloudWatch metrics, structured logs, alarms, and automated incident notifications.", tag: "Monitoring" },
      { title: "Automated Backups & DR", desc: "Scheduled RDS snapshots, cross-region S3 replication, and documented recovery steps.", tag: "Continuity" },
    ],
    industries: [
      { industry: "SaaS & Web Platforms", useCase: "ECS Fargate APIs, RDS PostgreSQL, Redis caching, and CloudFront static asset delivery." },
      { industry: "Mobile App Backends", useCase: "Scalable REST/GraphQL backends, S3 media uploads, Cognito auth, and SQS background jobs." },
      { industry: "Data & Analytics Teams", useCase: "S3 data lakes, Glue ETL jobs, Athena queries, and secure BI access." },
      { industry: "E-Commerce & Marketplaces", useCase: "WAF-protected storefronts with auto-scaling checkout tiers and automated backups." },
    ],
    technologies: [
      { category: "Compute & Edge", items: ["ECS Fargate", "EC2", "AWS Lambda", "API Gateway", "CloudFront"] },
      { category: "Data & Messaging", items: ["Amazon RDS", "DynamoDB", "ElastiCache", "S3", "SQS / SNS"] },
      { category: "Security & IaC", items: ["Terraform", "AWS CDK", "IAM", "AWS WAF", "Secrets Manager", "CloudWatch"] },
    ],
    process: [
      { step: 1, name: "Workload Assessment", desc: "Analyze app architecture, traffic profile, latency targets, and compliance needs." },
      { step: 2, name: "AWS Blueprinting", desc: "Design VPC isolation, compute tier, database HA, CDN, and IAM structure." },
      { step: 3, name: "IaC Implementation", desc: "Provision staging and production stacks cleanly with Terraform or AWS CDK." },
      { step: 4, name: "CI/CD & Observability", desc: "Wire automated deployments, CloudWatch alarms, and backup policies." },
      { step: 5, name: "Load Verification & Handover", desc: "Verify scaling, failover, and cost budgets before full production cutover." },
    ],
    whyChoose: [
      { title: "AWS Best-Practice Hygiene", desc: "Clean VPCs, encrypted secrets, least-privilege IAM, and automated backups by default." },
      { title: "Right-Sized Services", desc: "Balanced selection between serverless, containers, and managed databases to avoid waste." },
      { title: "Repeatable Infrastructure", desc: "Everything codified in Terraform/CDK so your team owns a transparent, auditable setup." },
      { title: "Full Application Context", desc: "We understand how Next.js, Node.js, Python, and mobile backends behave under real AWS load." },
    ],
    faqs: [
      { q: "Should we run our app on EC2, ECS Fargate, or AWS Lambda?", a: "ECS Fargate is a great default for containerized web APIs with predictable traffic, while Lambda shines for event-driven jobs and spiky workloads. We help pick the simplest, most cost-effective fit." },
      { q: "Will everything be deployed inside our own AWS account?", a: "Yes. We build directly inside your organization's AWS account so you maintain complete ownership and billing visibility." },
      { q: "Can you secure and clean up an existing AWS account?", a: "Yes. We audit IAM users/roles, public S3 buckets, security groups, backups, and cost waste, then remediate safely." },
      { q: "Do you set up separate staging and production environments?", a: "Yes. Using IaC modules, we keep staging and production structurally aligned for safer releases." },
    ],
    cta: {
      title: "Architect Your Next Workload on AWS",
      description: "Speak with our AWS engineers to design, optimize, or harden your cloud environment.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=aws",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  devops: {
    slug: "devops",
    title: "DevOps & CI/CD",
    subtitle: "Automated pipelines, containerized deployments, and reliable release engineering",
    heroDescription:
      "Replace manual deployments and fragile server scripts with automated CI/CD workflows, Docker/Kubernetes orchestration, Infrastructure as Code, and real-time observability.",
    heroHighlights: ["Automated CI/CD", "Docker & Kubernetes", "Zero-Downtime Releases"],
    overview: {
      whatItIs:
        "DevOps and CI/CD engineering unifies software build, automated testing, container packaging, infrastructure provisioning, and production monitoring into repeatable pipelines.",
      whyNeeded:
        "Manual SSH deployments, undocumented environment variables, and 'works on my machine' discrepancies slow teams down and turn every release into a risky event.",
      problemsSolved: [
        "Slow, error-prone manual deployments requiring late-night maintenance windows",
        "Environment drift between developer laptops, staging, and production servers",
        "Lack of automated rollback paths when a release introduces an unexpected bug",
        "Blind spots in server logs, latency spikes, and memory/CPU exhaustion",
      ],
      howPanaceaHelps:
        "Panacea builds clean GitHub Actions, GitLab CI, Docker, and Terraform workflows with automated lint/test gates, blue-green or rolling deployments, and centralized observability.",
    },
    offerings: [
      { title: "CI/CD Pipeline Automation", desc: "Automated build, lint, test, security scan, and deployment workflows on GitHub Actions or GitLab CI.", icon: "workflow" },
      { title: "Containerization & Orchestration", desc: "Production-hardened Docker images paired with ECS or Kubernetes clusters and health probes.", icon: "layers" },
      { title: "Infrastructure as Code (IaC)", desc: "Version-controlled Terraform modules for reproducible networks, databases, and compute tiers.", icon: "code" },
      { title: "Observability & Alerting", desc: "Centralized logs, APM traces, uptime checks, and actionable Slack/email alerts.", icon: "barChart" },
      { title: "DevSecOps Integration", desc: "Automated secret scanning, dependency vulnerability checks, and container image audits in CI.", icon: "shield" },
    ],
    capabilities: [
      { title: "Zero-Downtime Rollouts", desc: "Rolling updates, blue-green deployments, and fast one-click rollbacks.", tag: "Deployment" },
      { title: "Environment Parity", desc: "Containerized apps and IaC ensure staging accurately mirrors production.", tag: "Consistency" },
      { title: "Secrets & Config Management", desc: "Encrypted cloud secret stores replacing hardcoded credentials and manual .env edits.", tag: "Security" },
      { title: "Release Velocity Metrics", desc: "Faster build caching, parallel test jobs, and clear deployment audit histories.", tag: "Speed" },
    ],
    industries: [
      { industry: "SaaS & Tech Startups", useCase: "Fast, safe daily deployments with preview environments on every pull request." },
      { industry: "Fintech & E-Commerce", useCase: "Auditable release approvals, automated test gates, and instant rollback safety." },
      { industry: "Enterprise Engineering Teams", useCase: "Standardized multi-service CI/CD templates and centralized logging across squads." },
      { industry: "Agencies & Digital Products", useCase: "Consistent Dockerized hosting and automated staging links for client sign-off." },
    ],
    technologies: [
      { category: "CI/CD", items: ["GitHub Actions", "GitLab CI", "Jenkins", "ArgoCD"] },
      { category: "Containers & IaC", items: ["Docker", "Kubernetes", "AWS ECS", "Terraform", "Helm"] },
      { category: "Observability", items: ["Prometheus", "Grafana", "Datadog", "Sentry", "CloudWatch"] },
    ],
    process: [
      { step: 1, name: "Delivery Workflow Audit", desc: "Inspect current repositories, branching model, build times, and deployment pain points." },
      { step: 2, name: "Container & IaC Standardization", desc: "Create lean multi-stage Dockerfiles and codified infrastructure modules." },
      { step: 3, name: "CI/CD Pipeline Build", desc: "Wire automated builds, tests, security scans, and staging/production deployment stages." },
      { step: 4, name: "Monitoring & Rollback Setup", desc: "Configure health checks, centralized logs, alerts, and verified rollback steps." },
      { step: 5, name: "Team Enablement", desc: "Document workflows cleanly so developers deploy independently with confidence." },
    ],
    whyChoose: [
      { title: "Clean, Maintainable Pipelines", desc: "Readable YAML and Terraform modules your developers can understand without a black box." },
      { title: "Security Embedded in CI", desc: "Secret scanning and dependency checks catch risks automatically before merge." },
      { title: "Zero-Downtime Discipline", desc: "Health checks and staged rollouts protect live users during every update." },
      { title: "Right-Sized Tooling", desc: "We avoid bloated toolchains and select the cleanest stack for your team's scale." },
    ],
    faqs: [
      { q: "Can you automate deployments for our existing app without rewriting it?", a: "Yes. We containerize and wrap existing Node.js, Python, Java, PHP, or .NET applications into clean CI/CD pipelines with minimal code changes." },
      { q: "How do you protect secrets and API keys in CI/CD?", a: "We use encrypted secret managers (AWS Secrets Manager, GitHub Encrypted Secrets, Vault) with scoped role permissions and zero secrets committed to Git." },
      { q: "What happens if a deployment introduces a bug?", a: "Our pipelines support automated health-check verification and rapid rollback to the previous known-good container image or artifact." },
      { q: "Do you also configure monitoring and alerts?", a: "Yes. Every DevOps engagement includes structured logging, uptime checks, and alert routing for critical failures." },
    ],
    cta: {
      title: "Automate & Stabilize Your Release Pipeline",
      description: "Share your current deployment setup with our DevOps engineers to build faster, safer releases.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=devops",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "cloud-migration": {
    slug: "cloud-migration",
    title: "Cloud Migration",
    subtitle: "Structured, low-risk migration of applications and databases to modern cloud platforms",
    heroDescription:
      "Move legacy servers, monolithic databases, and aging hosting setups to AWS, Azure, or GCP with disciplined planning, data integrity checks, and minimal downtime.",
    heroHighlights: ["Minimal-Downtime Cutover", "Database Integrity Checks", "Post-Migration Tuning"],
    overview: {
      whatItIs:
        "Cloud migration transitions on-premise infrastructure, legacy VPS servers, or outdated hosting environments into scalable, managed cloud architectures.",
      whyNeeded:
        "Aging hardware, inflexible data centers, and legacy hosting limit scalability, complicate backups, and raise operational risk during traffic growth or remote work.",
      problemsSolved: [
        "Risk of data loss or prolonged outages during poorly planned server moves",
        "Legacy applications tightly coupled to local file storage or hardcoded IPs",
        "Unpredictable costs when lifting-and-shifting unoptimized workloads",
        "Missing rollback plans if production issues appear after DNS cutover",
      ],
      howPanaceaHelps:
        "Panacea executes migrations in structured waves — auditing dependencies, staging dry-run database syncs, validating performance, and performing controlled cutovers with verified rollback paths.",
    },
    offerings: [
      { title: "Migration Discovery & Readiness", desc: "Inventory apps, databases, cron jobs, integrations, and network dependencies before moving anything.", icon: "compass" },
      { title: "Rehost, Replatform & Refactor", desc: "Choose the right path per workload — from fast lift-and-shift to managed cloud databases and containers.", icon: "cloud" },
      { title: "Database Migration & Validation", desc: "Schema conversion, continuous replication (DMS), checksum validation, and near-zero-downtime cutover.", icon: "database" },
      { title: "Security & DNS Cutover", desc: "SSL provisioning, firewall/WAF rules, IAM policies, and low-TTL DNS transitions.", icon: "shield" },
      { title: "Post-Migration Cost Tuning", desc: "Right-size instances, archive cold data, and verify monitoring once live traffic stabilizes.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Dry-Run Staging Rehearsals", desc: "Full practice migrations in staging so cutover timings and edge cases are known in advance.", tag: "Risk Control" },
      { title: "Continuous Data Sync", desc: "Replication pipelines that minimize the freeze window during production switchover.", tag: "Zero Loss" },
      { title: "Verified Rollback Procedures", desc: "Clear fallback plans protecting business continuity throughout cutover.", tag: "Safety" },
      { title: "Cloud-Native Modernization", desc: "Replacing brittle local file mounts with S3/Blob storage and managed databases.", tag: "Modernization" },
    ],
    industries: [
      { industry: "Enterprise & B2B Operations", useCase: "Moving on-premise ERP companions, internal portals, and SQL databases to managed cloud." },
      { industry: "E-Commerce & Media", useCase: "Migrating legacy VPS stores to auto-scaling cloud tiers with CDN acceleration." },
      { industry: "Education & Healthcare", useCase: "Transitioning sensitive student or patient portals into encrypted, backed-up cloud VPCs." },
      { industry: "SaaS Providers", useCase: "Consolidating fragmented regional servers into unified IaC-managed cloud regions." },
    ],
    technologies: [
      { category: "Cloud & Migration", items: ["AWS DMS", "AWS Application Migration", "Azure Migrate", "Cloudflare"] },
      { category: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Amazon RDS"] },
      { category: "Automation", items: ["Terraform", "Docker", "GitHub Actions", "CloudWatch"] },
    ],
    process: [
      { step: 1, name: "Dependency Inventory", desc: "Map every application, database, third-party webhook, and storage volume." },
      { step: 2, name: "Migration Strategy & Plan", desc: "Select rehost vs. replatform approach, cutover window, and rollback criteria." },
      { step: 3, name: "Target Cloud Provisioning", desc: "Build clean VPC, compute, managed database, and security controls via IaC." },
      { step: 4, name: "Dry-Run & Validation", desc: "Rehearse data migration and run functional, integration, and load tests in staging." },
      { step: 5, name: "Controlled Cutover & Tuning", desc: "Execute live sync, switch DNS cleanly, monitor closely, and optimize spend." },
    ],
    whyChoose: [
      { title: "Zero-Surprise Rehearsals", desc: "Every critical cutover is rehearsed end-to-end in staging before production." },
      { title: "Data Integrity First", desc: "Row counts, checksums, and application verification ensure nothing is lost in transit." },
      { title: "Modernized, Not Just Moved", desc: "We eliminate fragile manual server habits as part of the transition." },
      { title: "Post-Cutover Hypercare", desc: "Close monitoring and performance tuning during the critical days following launch." },
    ],
    faqs: [
      { q: "Will our website or application go offline during migration?", a: "We minimize downtime using staging rehearsals and continuous database replication, scheduling final DNS cutover during low-traffic windows." },
      { q: "Can we migrate between cloud providers (e.g., from legacy hosting or Azure to AWS)?", a: "Yes. We handle on-premise-to-cloud, VPS-to-cloud, and cloud-to-cloud migrations." },
      { q: "How do you ensure no database records are lost?", a: "We run automated replication or staged snapshots, compare record counts and integrity checks, and verify application behavior before switching live traffic." },
      { q: "What happens after the migration finishes?", a: "We monitor performance and logs closely, tune resource sizes to control costs, and hand over clean documentation or transition into managed support." },
    ],
    cta: {
      title: "Plan a Smooth, Low-Risk Cloud Migration",
      description: "Tell us about your current hosting environment and databases to map out a safe migration roadmap.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=cloud-migration",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "cloud-managed": {
    slug: "cloud-managed",
    title: "Managed Cloud Services",
    subtitle: "Continuous cloud operations, security monitoring, patching, and cost control",
    heroDescription:
      "Keep your cloud infrastructure healthy, patched, backed up, and cost-efficient without pulling your product engineers away from building customer features.",
    heroHighlights: ["24/7 Health Monitoring", "Patching & Backups", "Ongoing Cost Control"],
    overview: {
      whatItIs:
        "Managed cloud services provide ongoing operational stewardship of your AWS, Azure, or GCP infrastructure — including monitoring, incident response, security patching, backup audits, and FinOps tuning.",
      whyNeeded:
        "Running production cloud workloads requires constant attention to OS patches, certificate renewals, disk growth, database health, and cloud spend. Neglecting operations leads to preventable outages.",
      problemsSolved: [
        "Product developers constantly interrupted by server alerts and infrastructure fires",
        "Silent backup failures or expired SSL certificates causing sudden outages",
        "Unchecked cloud bills creeping upward every quarter from idle resources",
        "Security misconfigurations creeping in as multiple engineers modify cloud consoles",
      ],
      howPanaceaHelps:
        "Panacea acts as your dedicated cloud operations partner — maintaining clean IaC, monitoring health metrics and logs, applying tested patches, and reviewing spend regularly.",
    },
    offerings: [
      { title: "Proactive Infrastructure Monitoring", desc: "Real-time CPU, memory, disk, database, and endpoint health checks with structured alert escalation.", icon: "barChart" },
      { title: "Security & Patch Management", desc: "Routine OS/runtime updates, IAM reviews, firewall audits, and vulnerability remediation.", icon: "shield" },
      { title: "Backup & Recovery Operations", desc: "Automated database snapshots, retention governance, and periodic restore drills.", icon: "database" },
      { title: "Cloud Cost Governance", desc: "Monthly spend reviews, idle resource cleanup, and compute/storage right-sizing.", icon: "zap" },
      { title: "Incident Response & RCA", desc: "Fast troubleshooting when issues arise followed by clear root-cause analysis and prevention.", icon: "wrench" },
    ],
    capabilities: [
      { title: "Structured Runbooks", desc: "Clear incident procedures and infrastructure documentation tailored to your workloads.", tag: "Operations" },
      { title: "Configuration Drift Control", desc: "Terraform/IaC enforcement preventing ad-hoc console changes from breaking environments.", tag: "Governance" },
      { title: "Performance Capacity Planning", desc: "Trend analysis on database IOPS, memory, and traffic so scaling happens ahead of bottlenecks.", tag: "Scalability" },
      { title: "Monthly Operations Reviews", desc: "Transparent summaries covering uptime health, patches applied, incidents, and cost savings.", tag: "Reporting" },
    ],
    industries: [
      { industry: "Growing SaaS Companies", useCase: "Reliable production cloud ops without needing to hire a full internal SRE team immediately." },
      { industry: "E-Commerce & Retail", useCase: "Continuous readiness for promotional campaigns, payment reliability, and zero-downtime patching." },
      { industry: "Healthcare & Education Portals", useCase: "Disciplined backups, access hygiene, and steady availability for daily users." },
      { industry: "Multi-App Enterprises", useCase: "Unified monitoring, cost tagging, and security governance across multiple cloud accounts." },
    ],
    technologies: [
      { category: "Clouds Managed", items: ["AWS", "Microsoft Azure", "Google Cloud"] },
      { category: "Monitoring & Alerting", items: ["CloudWatch", "Datadog", "Prometheus", "Grafana", "PagerDuty / Slack"] },
      { category: "Automation & Security", items: ["Terraform", "Docker", "Kubernetes", "AWS Security Hub", "Cloudflare"] },
    ],
    process: [
      { step: 1, name: "Cloud Onboarding Audit", desc: "Document accounts, workloads, IAM permissions, backups, and current alert gaps." },
      { step: 2, name: "Monitoring & Baseline Hardening", desc: "Deploy health alerts, centralized logs, backup verification, and security fixes." },
      { step: 3, name: "Runbook & Escalation Alignment", desc: "Establish clear incident response paths and maintenance windows with your team." },
      { step: 4, name: "Continuous Operations", desc: "Execute patching, scaling adjustments, alert triage, and cost hygiene." },
      { step: 5, name: "Monthly Health & Cost Reviews", desc: "Review uptime metrics, spend trends, and upcoming capacity needs together." },
    ],
    whyChoose: [
      { title: "Frees Up Your Product Team", desc: "Your developers focus on shipping features while we guard infrastructure reliability." },
      { title: "Security & Spend Discipline", desc: "Regular IAM audits, patching, and right-sizing keep risk and bills under control." },
      { title: "Full Transparency", desc: "Everything runs inside your cloud accounts with clear monthly operational reporting." },
      { title: "Seamless Escalation to Engineering", desc: "Direct collaboration with full-stack and DevOps specialists when application tuning is needed." },
    ],
    faqs: [
      { q: "Do we keep ownership and admin access to our cloud accounts?", a: "Yes. We operate via scoped IAM roles inside your own AWS, Azure, or GCP accounts with full audit visibility." },
      { q: "Can you manage infrastructure that was set up previously?", a: "Yes. We begin with a baseline audit to document existing resources, close critical security or backup gaps, and bring operations under structured monitoring." },
      { q: "How do you handle maintenance updates without interrupting users?", a: "We schedule updates during agreed maintenance windows, verify changes in staging, and use rolling deployments where supported." },
      { q: "Does managed cloud include cost optimization?", a: "Yes. Ongoing right-sizing, idle resource cleanup, and spend tracking are core parts of our managed operations." },
    ],
    cta: {
      title: "Keep Your Cloud Operations Running Smoothly",
      description: "Talk to our cloud operations team about monitoring, security patching, and cost control for your workloads.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=cloud-managed",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "ai-consulting": {
    slug: "ai-consulting",
    title: "AI Consulting",
    subtitle: "Practical AI strategy, readiness assessment, and high-value roadmap planning",
    heroDescription:
      "Cut through AI hype with grounded technical advisory — identifying realistic use cases, assessing data readiness, evaluating build-vs-buy options, and planning secure AI adoption.",
    heroHighlights: ["Use-Case Prioritization", "Data & Security Readiness", "Pragmatic AI Roadmaps"],
    overview: {
      whatItIs:
        "AI consulting guides organizations in evaluating where machine learning, automation, and generative AI can genuinely improve operations, customer experience, or decision speed.",
      whyNeeded:
        "Jumping straight into AI tools without clean data, clear success metrics, or privacy guardrails leads to expensive prototypes that never reach production.",
      problemsSolved: [
        "Uncertainty about which business processes will actually benefit from AI",
        "Fragmented, unstructured, or low-quality data blocking reliable model output",
        "Privacy, intellectual property, and hallucination concerns around LLM tools",
        "Wasted spend on disconnected AI proofs-of-concept with no path to production",
      ],
      howPanaceaHelps:
        "Panacea evaluates your workflows, data assets, and security policies to produce a prioritized AI roadmap, architecture blueprint, and focused pilot plan with measurable evaluation criteria.",
    },
    offerings: [
      { title: "AI Opportunity & ROI Discovery", desc: "Identify high-impact workflows across support, operations, analytics, and product features.", icon: "compass" },
      { title: "Data & Infrastructure Readiness", desc: "Assess data quality, pipelines, access controls, and cloud readiness for AI workloads.", icon: "database" },
      { title: "Build vs. Buy Advisory", desc: "Objective comparison of commercial APIs, open-weight models, and custom ML pipelines.", icon: "cpu" },
      { title: "AI Governance & Privacy Design", desc: "Guardrails for PII redaction, access boundaries, human-in-the-loop review, and audit logging.", icon: "shield" },
      { title: "Rapid Proof-of-Concept Scoping", desc: "Define lean, measurable pilots that validate accuracy before committing full engineering budgets.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Evaluation-Driven Frameworks", desc: "Define clear accuracy, latency, and cost benchmarks before selecting models.", tag: "Rigor" },
      { title: "Security & Data Privacy", desc: "Ensure sensitive business records stay governed and never leak into uncontrolled training pools.", tag: "Privacy" },
      { title: "Workflow Integration Design", desc: "Plan how AI fits cleanly into existing web apps, CRMs, or internal tools.", tag: "Adoption" },
      { title: "Cost & Token Modeling", desc: "Estimate inference, vector storage, and compute spend accurately before launch.", tag: "Economics" },
    ],
    industries: [
      { industry: "SaaS & Digital Products", useCase: "Evaluating intelligent search, document summarization, and workflow assistants inside existing apps." },
      { industry: "Customer Operations & Support", useCase: "Knowledge-base retrieval, ticket triage, and agent-assist workflows with human review." },
      { industry: "Finance & Professional Services", useCase: "Document extraction, structured reporting assistance, and compliance-aware internal search." },
      { industry: "Education & Healthcare", useCase: "Personalized study tools, intake summarization, and privacy-first knowledge assistants." },
    ],
    technologies: [
      { category: "Models & APIs", items: ["OpenAI API", "Google Gemini", "Anthropic Claude", "Open-Weight LLMs"] },
      { category: "AI Architecture", items: ["RAG Pipelines", "Vector Databases", "LangChain", "Python"] },
      { category: "Cloud & Governance", items: ["AWS Bedrock", "Vertex AI", "Azure OpenAI", "Evaluation Harnesses"] },
    ],
    process: [
      { step: 1, name: "Workflow & Pain-Point Audit", desc: "Interview stakeholders and identify repetitive, data-heavy, or decision-bottlenecked tasks." },
      { step: 2, name: "Data & Privacy Assessment", desc: "Review available data sources, cleanliness, permissions, and compliance constraints." },
      { step: 3, name: "Use-Case Prioritization", desc: "Rank opportunities by feasibility, operational impact, and implementation effort." },
      { step: 4, name: "Architecture & Pilot Plan", desc: "Recommend models, cloud hosting, guardrails, and clear pilot success criteria." },
      { step: 5, name: "Executive Roadmap Handover", desc: "Deliver a practical implementation blueprint ready for pilot execution." },
    ],
    whyChoose: [
      { title: "Grounded in Real Engineering", desc: "Practical advice focused on deployable systems, not buzzwords." },
      { title: "Security & Privacy First", desc: "Clear data boundaries and human oversight designed into every recommendation." },
      { title: "Vendor-Neutral Perspective", desc: "We recommend the best model and cloud setup for your budget and constraints." },
      { title: "Smooth Path From Strategy to Build", desc: "The same team can validate your pilot and integrate it into production software." },
    ],
    faqs: [
      { q: "Do we need huge datasets before exploring AI?", a: "Not necessarily. Many high-value workflows use pretrained models grounded on your existing documents, databases, or structured rules without training a model from scratch." },
      { q: "How do you keep our proprietary company data private?", a: "We design architectures using enterprise API endpoints with zero-data-retention policies, VPC-hosted cloud models (AWS Bedrock / Vertex AI), and role-based retrieval controls." },
      { q: "What do we receive at the end of an AI consulting engagement?", a: "You receive a prioritized use-case matrix, data readiness findings, target architecture diagram, cost estimate, and a concrete pilot execution plan." },
      { q: "Can you also build the pilot after the consulting phase?", a: "Yes. Our AI, data, and full-stack teams can build, evaluate, and deploy the pilot directly into your product or internal systems." },
    ],
    cta: {
      title: "Build a Practical, High-ROI AI Roadmap",
      description: "Discuss your workflows and data landscape with our AI consultants to identify the smartest place to start.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ai-consulting",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  ml: {
    slug: "ml",
    title: "Machine Learning",
    subtitle: "Predictive models, classification pipelines, and production ML engineering",
    heroDescription:
      "Turn historical operational data into actionable forecasts, smart recommendations, anomaly detection, and automated classification integrated cleanly into your applications.",
    heroHighlights: ["Predictive Modeling", "Custom ML Pipelines", "Production API Serving"],
    overview: {
      whatItIs:
        "Machine learning engineering builds, evaluates, and deploys statistical and deep-learning models that learn patterns from your business data to forecast, classify, or recommend.",
      whyNeeded:
        "Static business rules break down when dealing with thousands of variables across demand forecasting, churn risk, fraud signals, or document categorization.",
      problemsSolved: [
        "Manual forecasting and spreadsheet guesswork leading to stockouts or overstaffing",
        "High-volume classification or routing tasks consuming hours of staff time",
        "Notebooks and models stuck in experiments without reliable production APIs",
        "Silent model accuracy drift when real-world customer behavior shifts",
      ],
      howPanaceaHelps:
        "Panacea handles feature engineering, model experimentation, rigorous offline validation, containerized API serving, and ongoing drift monitoring so ML delivers steady business value.",
    },
    offerings: [
      { title: "Demand & Trend Forecasting", desc: "Time-series models for inventory planning, capacity forecasting, and revenue projections.", icon: "barChart" },
      { title: "Classification & Scoring Models", desc: "Lead scoring, churn risk prediction, ticket routing, and automated tagging pipelines.", icon: "cpu" },
      { title: "Recommendation Engines", desc: "Personalized product, content, and course suggestions tailored to user behavior.", icon: "sparkles" },
      { title: "Anomaly & Fraud Detection", desc: "Spot unusual transactions, operational spikes, or sensor faults early.", icon: "shield" },
      { title: "MLOps & Model Serving", desc: "FastAPI/container inference endpoints, versioned registries, and accuracy monitoring.", icon: "server" },
    ],
    capabilities: [
      { title: "Rigorous Model Evaluation", desc: "Holdout validation, precision/recall tradeoffs, and clear baselines against simple heuristics.", tag: "Validation" },
      { title: "Reproducible Training Pipelines", desc: "Versioned datasets, feature transforms, and tracked experiment metrics.", tag: "MLOps" },
      { title: "Low-Latency Inference APIs", desc: "Clean REST/batch prediction services integrated seamlessly into web and mobile apps.", tag: "Serving" },
      { title: "Explainability & Transparency", desc: "Feature importance insights so business teams understand why predictions are made.", tag: "Trust" },
    ],
    industries: [
      { industry: "Retail & E-Commerce", useCase: "SKU demand forecasting, personalized product recommendations, and basket analysis." },
      { industry: "Finance & Risk", useCase: "Transaction anomaly alerts, customer segmentation, and credit/risk scoring workflows." },
      { industry: "Logistics & Operations", useCase: "ETA estimation, route demand forecasting, and predictive maintenance alerts." },
      { industry: "SaaS & Subscriptions", useCase: "Usage-based churn risk scoring and prioritized customer success outreach." },
    ],
    technologies: [
      { category: "ML & Data Science", items: ["Python", "scikit-learn", "PyTorch", "XGBoost", "LightGBM", "Pandas"] },
      { category: "MLOps & Serving", items: ["FastAPI", "MLflow", "Docker", "AWS SageMaker", "Vertex AI"] },
      { category: "Data Storage", items: ["PostgreSQL", "BigQuery", "Snowflake", "Amazon S3"] },
    ],
    process: [
      { step: 1, name: "Problem Framing & Data Audit", desc: "Define target prediction metric and verify historical data volume and label quality." },
      { step: 2, name: "Feature Engineering & Baseline", desc: "Clean datasets, engineer domain features, and establish an interpretable baseline." },
      { step: 3, name: "Model Training & Tuning", desc: "Compare candidate algorithms using cross-validation and business-aligned metrics." },
      { step: 4, name: "API Packaging & Integration", desc: "Wrap the validated model in a fast, tested inference service connected to your app." },
      { step: 5, name: "Monitoring & Retraining", desc: "Track prediction quality, data drift, and scheduled model refreshes." },
    ],
    whyChoose: [
      { title: "Baseline-First Discipline", desc: "We prove a model meaningfully beats simple rules before investing in complex infrastructure." },
      { title: "Production-Ready Delivery", desc: "Models ship as clean, monitored APIs — never stranded in standalone notebooks." },
      { title: "Interpretable Results", desc: "Clear metrics and feature insights stakeholders can actually trust and act on." },
      { title: "Full-Stack Integration", desc: "Our engineers connect predictions directly into your dashboards, CRMs, or apps." },
    ],
    faqs: [
      { q: "How much historical data do we need for machine learning?", a: "It depends on the problem. Tabular forecasting or scoring models can often start effectively with clean historical records spanning months to years; we assess feasibility in week one." },
      { q: "How will our existing web or mobile app use the ML model?", a: "We expose predictions through a secure REST API or scheduled batch job that writes results directly to your database or dashboard." },
      { q: "How do you prevent model accuracy from degrading over time?", a: "We set up input distribution and prediction monitoring along with clean retraining pipelines when data patterns shift." },
      { q: "Can we inspect why a model made a specific prediction?", a: "Yes. We incorporate feature-importance and explainability reporting so business teams have clarity." },
    ],
    cta: {
      title: "Put Your Operational Data to Work with ML",
      description: "Share your data sources and prediction goals with our ML engineers to scope a practical solution.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ml",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "data-engineering": {
    slug: "data-engineering",
    title: "Data Engineering",
    subtitle: "Clean, reliable ETL pipelines, modern data warehouses, and analytics-ready architecture",
    heroDescription:
      "Unify scattered operational databases, SaaS tools, and event streams into governed, dependable data pipelines that power accurate BI dashboards and AI initiatives.",
    heroHighlights: ["Automated ETL / ELT", "Cloud Data Warehouses", "Data Quality Governance"],
    overview: {
      whatItIs:
        "Data engineering designs and builds the ingestion pipelines, transformation workflows, storage layers, and quality checks that turn raw operational records into trustworthy analytics.",
      whyNeeded:
        "When sales, finance, product, and marketing teams pull conflicting CSVs from separate tools, leadership loses confidence in reporting — and AI projects stall on messy data.",
      problemsSolved: [
        "Hours spent manually exporting and merging spreadsheets every week",
        "Conflicting KPIs across departments due to inconsistent metric definitions",
        "Slow reporting queries straining live production application databases",
        "Fragile scripts that fail silently and leave dashboards stale",
      ],
      howPanaceaHelps:
        "Panacea builds modular, tested ELT/ETL pipelines using modern cloud warehouses, dbt transformations, automated schema checks, and clean BI semantic layers.",
    },
    offerings: [
      { title: "ETL / ELT Pipeline Engineering", desc: "Automated, fault-tolerant ingestion from databases, CRMs, payment gateways, and REST APIs.", icon: "workflow" },
      { title: "Cloud Data Warehousing", desc: "Structured Snowflake, BigQuery, Redshift, or PostgreSQL analytical schemas built for fast queries.", icon: "database" },
      { title: "Data Transformation & Modeling", desc: "Version-controlled SQL/dbt models turning raw tables into clean business-ready marts.", icon: "layers" },
      { title: "BI & Executive Dashboards", desc: "Clear, role-scoped reporting in Power BI, Looker Studio, Metabase, or custom web dashboards.", icon: "barChart" },
      { title: "Data Quality & Observability", desc: "Automated freshness, null, duplicate, and schema-drift alerts so issues are caught immediately.", icon: "shield" },
    ],
    capabilities: [
      { title: "Production-Safe Ingestion", desc: "Incremental syncs and read-replica extraction that never slow down live customer apps.", tag: "Reliability" },
      { title: "Single Source of Truth", desc: "Standardized metric definitions documented and shared across every business unit.", tag: "Consistency" },
      { title: "Automated Lineage & Tests", desc: "Clear table dependencies and automated data tests running on every pipeline update.", tag: "Quality" },
      { title: "AI-Ready Data Foundations", desc: "Clean, structured datasets ready to feed forecasting models or RAG knowledge bases.", tag: "AI Readiness" },
    ],
    industries: [
      { industry: "E-Commerce & Retail", useCase: "Unified order, inventory, ad spend, and customer lifetime value reporting." },
      { industry: "Finance & SaaS", useCase: "Automated subscription metrics, revenue reconciliation, and cohort analytics." },
      { industry: "Operations & Logistics", useCase: "Consolidating fleet, booking, and branch performance into live management views." },
      { industry: "Healthcare & Education", useCase: "Governed institutional reporting with strict access controls and auditability." },
    ],
    technologies: [
      { category: "Warehouses & Lakes", items: ["BigQuery", "Snowflake", "Amazon Redshift", "PostgreSQL", "Amazon S3"] },
      { category: "Pipelines & Modeling", items: ["Python", "dbt", "Apache Airflow", "Airbyte", "AWS Glue"] },
      { category: "BI & Visualization", items: ["Power BI", "Looker Studio", "Metabase", "Apache Superset"] },
    ],
    process: [
      { step: 1, name: "Source & KPI Discovery", desc: "Map data sources, reporting pain points, refresh frequency, and key business metrics." },
      { step: 2, name: "Warehouse & Schema Design", desc: "Design bronze/silver/gold data layers, partitioning, and access policies." },
      { step: 3, name: "Pipeline & dbt Build", desc: "Implement automated ingestion, clean transformations, and data quality tests." },
      { step: 4, name: "BI & Validation", desc: "Connect dashboards and reconcile numbers carefully against source systems." },
      { step: 5, name: "Monitoring & Handover", desc: "Configure freshness/failure alerts and document models for your analysts." },
    ],
    whyChoose: [
      { title: "Trustworthy Numbers First", desc: "Automated reconciliation and data quality checks ensure leadership trusts every dashboard." },
      { title: "Modern Modular Stack", desc: "Clean SQL/dbt and Python pipelines that remain transparent and easy to extend." },
      { title: "Cost-Aware Queries", desc: "Partitioning, clustering, and incremental loads keep cloud warehouse bills predictable." },
      { title: "Bridges Ops, BI & AI", desc: "One clean foundation serves executive reporting today and ML/AI workloads tomorrow." },
    ],
    faqs: [
      { q: "Can you unify data from our custom app database, CRM, and payment gateway?", a: "Yes. We build automated connectors combining PostgreSQL/MySQL databases, Salesforce/HubSpot, Stripe/Razorpay, and marketing platforms into one warehouse." },
      { q: "Will analytics queries slow down our live website or app?", a: "No. We extract data incrementally from read replicas or snapshots into a dedicated analytical layer so live customer traffic stays fast." },
      { q: "Which BI dashboard tool should we use?", a: "We work with Power BI, Looker Studio, Metabase, and custom embedded web dashboards depending on your existing Microsoft/Google ecosystem and budget." },
      { q: "How do we know if a pipeline breaks?", a: "We configure automated job alerts and freshness tests that notify your team immediately if a sync fails or source schema changes." },
    ],
    cta: {
      title: "Build a Reliable Data Foundation",
      description: "Tell us which data sources and reports you want to unify and let our data engineers design a clean pipeline.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=data-engineering",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "gen-ai": {
    slug: "gen-ai",
    title: "Generative AI Solutions",
    subtitle: "Secure, grounded LLM assistants, RAG search, and intelligent workflow automation",
    heroDescription:
      "Integrate practical generative AI into your products and internal operations — combining Retrieval-Augmented Generation (RAG), structured tool calling, and strict privacy guardrails.",
    heroHighlights: ["Grounded RAG Search", "Custom AI Assistants", "Enterprise Guardrails"],
    overview: {
      whatItIs:
        "Generative AI engineering builds production-ready LLM features — such as knowledge assistants, semantic document search, drafting copilots, and structured extraction — grounded on your real business data.",
      whyNeeded:
        "Teams spend massive time searching scattered PDFs, tickets, and wikis or manually summarizing customer interactions. Grounded GenAI turns static knowledge into instant, cited answers.",
      problemsSolved: [
        "Generic public chatbots hallucinating answers or lacking your company context",
        "Hours lost manually searching contracts, SOPs, product manuals, or support logs",
        "Security risks from employees pasting confidential data into unmanaged AI tools",
        "Unpredictable LLM output formats that break downstream software integrations",
      ],
      howPanaceaHelps:
        "Panacea builds governed RAG pipelines, citation-backed assistants, structured JSON extraction workflows, and evaluation harnesses so GenAI features stay accurate, fast, and secure.",
    },
    offerings: [
      { title: "RAG Knowledge Assistants", desc: "Internal or customer-facing assistants that answer strictly from your indexed docs with source citations.", icon: "sparkles" },
      { title: "Document & Data Extraction", desc: "Convert PDFs, invoices, forms, and emails into validated structured JSON for your databases.", icon: "code" },
      { title: "Product AI Copilots", desc: "Embed natural-language search, drafting, and guided workflows directly inside your web or mobile app.", icon: "cpu" },
      { title: "Support & Ops Automation", desc: "Automated ticket summarization, intent routing, and draft reply suggestions with human approval.", icon: "workflow" },
      { title: "Evaluation & Safety Guardrails", desc: "Prompt versioning, hallucination checks, PII masking, and token-cost controls.", icon: "shield" },
    ],
    capabilities: [
      { title: "Permission-Aware Retrieval", desc: "Users only retrieve knowledge chunks they are authorized to access based on RBAC.", tag: "Access Control" },
      { title: "Source Citations & Grounding", desc: "Responses link back to exact source documents so users can verify facts instantly.", tag: "Trust" },
      { title: "Streaming UX & Low Latency", desc: "Token streaming, semantic caching, and smart model routing for snappy responses.", tag: "UX" },
      { title: "Automated Eval Suites", desc: "Golden test sets measuring answer accuracy and regressions whenever prompts or models update.", tag: "Quality" },
    ],
    industries: [
      { industry: "SaaS & Software Platforms", useCase: "In-app AI assistants, natural-language filters, and automated onboarding helpers." },
      { industry: "Legal, Finance & Operations", useCase: "Policy/contract Q&A with exact clause citations and structured document extraction." },
      { industry: "Customer Support & E-Commerce", useCase: "Catalog-grounded shopping assistants and agent reply copilots connected to order data." },
      { industry: "Education & Training", useCase: "Curriculum-grounded study assistants, quiz generation, and personalized explanations." },
    ],
    technologies: [
      { category: "LLM Providers", items: ["OpenAI API", "Google Gemini", "Anthropic Claude", "AWS Bedrock", "Vertex AI"] },
      { category: "RAG & Retrieval", items: ["pgvector", "Pinecone", "Qdrant", "LangChain", "Hybrid Search"] },
      { category: "Backend & Eval", items: ["Python / FastAPI", "Node.js / TypeScript", "Vercel AI SDK", "Structured Outputs"] },
    ],
    process: [
      { step: 1, name: "Use-Case & Risk Scoping", desc: "Define exact assistant tasks, allowed data sources, privacy rules, and human-review points." },
      { step: 2, name: "Ingestion & Retrieval Design", desc: "Design chunking, embeddings, hybrid search, and metadata/permission filters." },
      { step: 3, name: "Prompt & Tool Engineering", desc: "Build grounded prompts, structured outputs, and safe API tool integrations." },
      { step: 4, name: "Evaluation & Red-Teaming", desc: "Test accuracy, citations, edge cases, latency, and prompt-injection resistance." },
      { step: 5, name: "Production Integration & Monitoring", desc: "Deploy with streaming UI, usage/cost telemetry, and feedback loops." },
    ],
    whyChoose: [
      { title: "Grounded, Cited Outputs", desc: "We prioritize retrieval accuracy and citations over flashy but unreliable demos." },
      { title: "Enterprise Privacy Discipline", desc: "Zero-retention API configurations, RBAC filtering, and PII protection built in." },
      { title: "Seamless Product UX", desc: "GenAI integrated naturally into your real app interface with fast streaming responses." },
      { title: "Controlled Token Economics", desc: "Smart caching and right-sized model selection keep operating costs sustainable." },
    ],
    faqs: [
      { q: "How do you prevent the AI assistant from making up answers?", a: "We use Retrieval-Augmented Generation (RAG) with hybrid search, strict grounding instructions, source citations, and fallback responses when the answer is not present in your documents." },
      { q: "Will our private documents be used to train public AI models?", a: "No. We configure commercial enterprise APIs or cloud-hosted models (AWS Bedrock / Vertex AI / Azure OpenAI) where your prompts and data are excluded from model training." },
      { q: "Can the AI connect to our live database or CRM safely?", a: "Yes. Using scoped, read-only or approval-gated tool calls, assistants can look up live records while respecting user permissions." },
      { q: "How do you measure if the GenAI feature is working well?", a: "We build a curated test dataset of real user queries to score accuracy, citation fidelity, and latency before and after every update." },
    ],
    cta: {
      title: "Ship Useful, Grounded Generative AI",
      description: "Share the knowledge workflows or product features you want to enhance with secure GenAI.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=gen-ai",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "sf-consulting": {
    slug: "sf-consulting",
    title: "Salesforce Consulting",
    subtitle: "Strategic CRM architecture, process alignment, and roadmap planning for Salesforce",
    heroDescription:
      "Align Salesforce around how your sales, service, and operations teams actually work — improving adoption, data hygiene, reporting clarity, and long-term platform ROI.",
    heroHighlights: ["CRM Strategy & Audits", "Sales & Service Cloud", "Governance & Adoption"],
    overview: {
      whatItIs:
        "Salesforce consulting assesses your revenue and service processes, reviews existing org health, and creates a clean architectural plan for Salesforce configuration, automation, and integrations.",
      whyNeeded:
        "Many organizations underutilize Salesforce or accumulate tangled workflows, duplicate records, and unused fields that frustrate reps and distort leadership forecasts.",
      problemsSolved: [
        "Low user adoption caused by cluttered page layouts and excessive manual data entry",
        "Inaccurate pipeline reports due to duplicate accounts and inconsistent stage rules",
        "Over-customized Apex code and legacy workflows creating upgrade friction",
        "Unclear licensing strategy leading to unnecessary Salesforce seat and add-on costs",
      ],
      howPanaceaHelps:
        "Panacea conducts thorough org health checks and stakeholder workshops to design clean data models, streamlined automation, and phased Salesforce roadmaps.",
    },
    offerings: [
      { title: "Salesforce Org Health Audits", desc: "Review data model, security model, technical debt, automation overlaps, and governor limit risks.", icon: "compass" },
      { title: "Sales & Service Process Design", desc: "Map lead-to-cash, opportunity stages, case routing, and SLA escalations clearly.", icon: "workflow" },
      { title: "Data Governance & Hygiene", desc: "Deduplication rules, validation design, and clean account/contact hierarchies.", icon: "database" },
      { title: "License & Cloud Advisory", desc: "Right-size Sales Cloud, Service Cloud, Experience Cloud, and add-on licensing.", icon: "barChart" },
      { title: "Integration Architecture", desc: "Plan clean data flows between Salesforce, ERP, billing, marketing, and custom portals.", icon: "layers" },
    ],
    capabilities: [
      { title: "Declarative-First Philosophy", desc: "Prioritizing standard Salesforce Flow and configuration before writing custom Apex.", tag: "Best Practice" },
      { title: "Role & Sharing Security", desc: "Clean profiles, permission sets, and sharing rules protecting sensitive customer data.", tag: "Security" },
      { title: "Executive Reporting Design", desc: "Actionable pipeline, conversion, and SLA dashboards leadership can rely on.", tag: "Analytics" },
      { title: "Change & Adoption Planning", desc: "Simplified layouts and training plans that help reps actually enjoy using CRM.", tag: "Adoption" },
    ],
    industries: [
      { industry: "B2B Technology & SaaS", useCase: "Lead routing, opportunity forecasting, renewal tracking, and customer support SLAs." },
      { industry: "Financial & Advisory Services", useCase: "Client relationship hierarchies, compliance documentation, and advisor task automation." },
      { industry: "Manufacturing & Distribution", useCase: "Account management, distributor portals, quote approvals, and ERP order visibility." },
      { industry: "Healthcare & Education", useCase: "Inquiry management, structured onboarding workflows, and multi-channel communications." },
    ],
    technologies: [
      { category: "Salesforce Clouds", items: ["Sales Cloud", "Service Cloud", "Experience Cloud", "CPQ"] },
      { category: "Platform Tools", items: ["Salesforce Flow", "Reports & Dashboards", "Permission Sets", "Data Loader"] },
      { category: "Governance", items: ["Salesforce Optimizer", "Sandbox Strategy", "Metadata / SFDX"] },
    ],
    process: [
      { step: 1, name: "Stakeholder & Org Discovery", desc: "Interview sales/service leaders and audit current Salesforce configuration and data." },
      { step: 2, name: "Gap & Technical Debt Analysis", desc: "Identify adoption bottlenecks, redundant automations, and reporting blind spots." },
      { step: 3, name: "Target CRM Blueprint", desc: "Design clean objects, sharing rules, Flow automation, and integration architecture." },
      { step: 4, name: "Phased Implementation Roadmap", desc: "Prioritize quick wins and structured release milestones." },
      { step: 5, name: "Enablement & Governance Guide", desc: "Provide admin standards and adoption recommendations." },
    ],
    whyChoose: [
      { title: "Process Before Customization", desc: "We simplify business workflows first so Salesforce stays clean and maintainable." },
      { title: "Honest Licensing & Scope Advice", desc: "Focused on getting maximum value out of core Salesforce capabilities." },
      { title: "End-to-End Platform Fluency", desc: "Seamless transition from consulting into implementation, Lightning UI, and integrations." },
      { title: "Clear Documentation", desc: "Actionable blueprints your internal admins and leadership can immediately use." },
    ],
    faqs: [
      { q: "Can you audit our existing Salesforce org if it feels messy or slow?", a: "Yes. We review automations, custom objects, duplicate data, permissions, and reporting to give you a clear cleanup and optimization plan." },
      { q: "Do you prioritize Salesforce Flow over custom code?", a: "Yes. We follow Salesforce's declarative-first best practice, using Flow and standard features wherever possible and reserving Apex for complex logic." },
      { q: "How do you improve team adoption of Salesforce?", a: "By removing unnecessary required fields, streamlining page layouts by role, automating repetitive data entry, and building dashboards reps actually use." },
      { q: "Can you help us prepare before migrating from spreadsheets or another CRM?", a: "Yes. We map data fields, cleansing rules, and process workflows before implementation starts." },
    ],
    cta: {
      title: "Get More Value From Your Salesforce Org",
      description: "Connect with our Salesforce consultants for an org health review or CRM roadmap discussion.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=sf-consulting",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "sf-implementation": {
    slug: "sf-implementation",
    title: "Salesforce Implementation",
    subtitle: "Clean, structured Sales Cloud and Service Cloud deployments ready for daily adoption",
    heroDescription:
      "Configure, migrate, and launch Salesforce with clean data models, automated Flows, role-based security, and intuitive dashboards tailored to your revenue and support teams.",
    heroHighlights: ["Sales & Service Cloud", "Clean Data Migration", "Flow Automation & Training"],
    overview: {
      whatItIs:
        "Salesforce implementation translates your CRM strategy into a live, configured Salesforce org — covering objects, fields, Flow automations, security, data migration, and user onboarding.",
      whyNeeded:
        "A rushed default setup leaves teams struggling with unmapped fields, messy imported contacts, and broken lead assignments. Structured implementation ensures strong adoption from day one.",
      problemsSolved: [
        "Messy spreadsheets and legacy CRM data imported with duplicates and broken links",
        "Manual lead assignment, follow-up reminders, and case escalations",
        "Confusing page layouts showing irrelevant fields to sales or support reps",
        "Missing executive dashboards for pipeline velocity and support response times",
      ],
      howPanaceaHelps:
        "Panacea configures Salesforce in sandbox environments with clean metadata, validated test migrations, UAT sign-off, and role-based user training.",
    },
    offerings: [
      { title: "Sales Cloud Setup", desc: "Lead capture, qualification stages, opportunity pipelines, activity tracking, and forecasting.", icon: "barChart" },
      { title: "Service Cloud Setup", desc: "Omnichannel case routing, queues, entitlement SLAs, macros, and knowledge bases.", icon: "users" },
      { title: "Experience Cloud Portals", desc: "Branded customer or partner self-service portals connected directly to Salesforce records.", icon: "globe" },
      { title: "Flow & Approval Automation", desc: "Record-triggered Flows, discount approvals, automated task creation, and notifications.", icon: "workflow" },
      { title: "Data Cleansing & Migration", desc: "Structured mapping, deduplication, and validated import from legacy CRMs or spreadsheets.", icon: "database" },
    ],
    capabilities: [
      { title: "Sandbox-to-Production Discipline", desc: "All configuration and automations tested in sandboxes before controlled deployment.", tag: "Release Safety" },
      { title: "Role-Specific Page Layouts", desc: "Dynamic Forms and Lightning pages tailored to each team's daily tasks.", tag: "Usability" },
      { title: "Clean Security Architecture", desc: "Permission sets, org-wide defaults, and sharing rules aligned to organizational roles.", tag: "Security" },
      { title: "User Enablement & Guides", desc: "Practical walkthrough sessions and quick-reference guides for admins and end users.", tag: "Adoption" },
    ],
    industries: [
      { industry: "B2B Services & Consulting", useCase: "Lead-to-opportunity tracking, proposal approvals, and account management." },
      { industry: "SaaS & Technology", useCase: "Inbound lead routing, trial conversion tracking, and customer support case SLAs." },
      { industry: "Real Estate & Property", useCase: "Inquiry tracking, site visit scheduling, broker coordination, and deal pipelines." },
      { industry: "Education & Training", useCase: "Admissions pipelines, counselor assignments, and student engagement tracking." },
    ],
    technologies: [
      { category: "Salesforce Setup", items: ["Sales Cloud", "Service Cloud", "Experience Cloud", "Dynamic Forms"] },
      { category: "Automation & Data", items: ["Salesforce Flow", "Data Loader", "Duplicate Rules", "Validation Rules"] },
      { category: "Deployment", items: ["Sandboxes", "Change Sets", "Salesforce CLI (SFDX)", "Git"] },
    ],
    process: [
      { step: 1, name: "Requirements & Process Mapping", desc: "Document lead, opportunity, case, and reporting workflows with stakeholders." },
      { step: 2, name: "Org Configuration in Sandbox", desc: "Build custom objects, fields, Dynamic Forms, security roles, and Flows." },
      { step: 3, name: "Data Prep & Test Migration", desc: "Cleanse legacy data, verify field mappings, and run full test imports." },
      { step: 4, name: "UAT & Refinement", desc: "Walk key users through real scenarios and refine layouts and dashboards." },
      { step: 5, name: "Go-Live, Training & Hypercare", desc: "Deploy to production, train teams, and support early adoption closely." },
    ],
    whyChoose: [
      { title: "Clean, Scalable Configuration", desc: "Structured naming, Flow best practices, and clean permission sets from day one." },
      { title: "Validated Data Migrations", desc: "Thorough cleansing and sandbox test loads protect record accuracy." },
      { title: "Built for Daily Rep Speed", desc: "Decluttered Lightning pages and automated tasks reduce clicks per deal or case." },
      { title: "Post-Launch Hypercare", desc: "Hands-on support during the first weeks live to fine-tune workflows as teams settle in." },
    ],
    faqs: [
      { q: "How long does a standard Salesforce Sales or Service Cloud implementation take?", a: "Focused core implementations typically take 4 to 8 weeks, while multi-cloud or heavily integrated rollouts are delivered in structured phases." },
      { q: "Can you migrate our data from HubSpot, Zoho, or Excel sheets?", a: "Yes. We map fields, deduplicate records, validate relationships (accounts, contacts, opportunities), and test imports in a sandbox first." },
      { q: "Will our team be trained on how to use Salesforce after launch?", a: "Yes. We conduct live role-based walkthroughs and share concise guides for both end users and admins." },
      { q: "Can we start with Sales Cloud and add Service Cloud or integrations later?", a: "Yes. We structure the core data model cleanly so additional clouds and integrations plug in smoothly later." },
    ],
    cta: {
      title: "Launch Salesforce the Right Way",
      description: "Share your sales or service workflows with our Salesforce implementation team to plan a clean rollout.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=sf-implementation",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "sf-lightning": {
    slug: "sf-lightning",
    title: "Salesforce Lightning",
    subtitle: "Custom Lightning Web Components (LWC), Apex engineering, and modern Salesforce UX",
    heroDescription:
      "Extend Salesforce beyond standard screens with fast Lightning Web Components, clean Apex services, and tailored workspaces that simplify complex business workflows.",
    heroHighlights: ["Lightning Web Components", "Clean Apex & Triggers", "Classic-to-Lightning Migration"],
    overview: {
      whatItIs:
        "Salesforce Lightning development builds modern, responsive custom components (LWC), Apex backend logic, and Lightning App experiences inside the Salesforce platform.",
      whyNeeded:
        "When standard page layouts cannot handle specialized quoting screens, multi-step wizards, or live external data panels, Lightning Web Components deliver fast, native-feeling interfaces.",
      problemsSolved: [
        "Slow, outdated Visualforce pages or legacy Aura components hurting rep productivity",
        "Complex multi-object data entry requiring reps to jump across five separate tabs",
        "Hitting Salesforce governor limits due to poorly bulkified legacy Apex triggers",
        "Inconsistent UI styling across custom Salesforce extensions",
      ],
      howPanaceaHelps:
        "Panacea engineers standards-based Lightning Web Components using SLDS, bulkified Apex with high unit test coverage, and smooth Classic/Aura-to-LWC modernization.",
    },
    offerings: [
      { title: "Custom Lightning Web Components", desc: "Fast, reusable LWC interfaces styled with Salesforce Lightning Design System (SLDS).", icon: "layout" },
      { title: "Apex & Trigger Engineering", desc: "Bulkified Apex classes, trigger handlers, batch/queueable jobs, and thorough test coverage.", icon: "code" },
      { title: "Aura & Visualforce Modernization", desc: "Upgrade legacy Visualforce and Aura components to modern, faster LWC architecture.", icon: "wrench" },
      { title: "Custom Lightning Apps & Console", desc: "Tailored multi-tab workspaces, guided Screen Flow components, and utility bar tools.", icon: "layers" },
      { title: "Experience Cloud LWC Sites", desc: "Custom portal interfaces for customers and partners built cleanly on LWC.", icon: "globe" },
    ],
    capabilities: [
      { title: "Governor-Limit Safe Apex", desc: "Proper bulkification, SOQL optimization, and asynchronous processing for large datasets.", tag: "Performance" },
      { title: "SLDS & Accessibility Native", desc: "Components that match Salesforce's native look, responsive grids, and keyboard accessibility.", tag: "UI Fidelity" },
      { title: "High Unit Test Coverage", desc: "Meaningful Apex tests and Jest LWC tests protecting deployments and future upgrades.", tag: "Quality" },
      { title: "Flow-Ready Components", desc: "Configurable LWC blocks that admins can drop directly into Lightning App Builder and Flows.", tag: "Reusability" },
    ],
    industries: [
      { industry: "Financial Services & Lending", useCase: "Multi-step client onboarding wizards and unified portfolio summary components." },
      { industry: "Manufacturing & CPQ", useCase: "Interactive custom pricing, bundle configuration, and approval views inside Lightning." },
      { industry: "Customer Support Centers", useCase: "Consolidated Service Console sidebars pulling order and ticket history into one view." },
      { industry: "Partner & Customer Portals", useCase: "Branded Experience Cloud self-service dashboards built with LWC." },
    ],
    technologies: [
      { category: "Frontend", items: ["Lightning Web Components (LWC)", "SLDS", "JavaScript (ES6+)", "Lightning App Builder"] },
      { category: "Backend", items: ["Apex", "SOQL / SOSL", "Platform Events", "Batch & Queueable Apex"] },
      { category: "Testing & DevOps", items: ["Jest (LWC)", "Apex Test Framework", "Salesforce CLI (SFDX)", "Git"] },
    ],
    process: [
      { step: 1, name: "UX & Technical Scoping", desc: "Identify where standard Flow/Dynamic Forms suffice vs. where custom LWC adds real value." },
      { step: 2, name: "Component & Apex Design", desc: "Plan component hierarchy, SLDS layout, data queries, and governor-limit safety." },
      { step: 3, name: "LWC & Apex Development", desc: "Build modular components and bulkified Apex services in developer sandboxes." },
      { step: 4, name: "Automated & UAT Testing", desc: "Run Jest + Apex tests and validate responsiveness and permissions with real users." },
      { step: 5, name: "Controlled Production Deploy", desc: "Deploy via SFDX/CI with clean documentation for your admins." },
    ],
    whyChoose: [
      { title: "Native Salesforce Performance", desc: "Lightweight LWC architecture delivers noticeably faster page loads than legacy Visualforce or Aura." },
      { title: "Bulkified, Clean Apex", desc: "Engineered to respect Salesforce limits and maintain strong, meaningful test coverage." },
      { title: "Admin-Friendly Components", desc: "Exposed properties let your internal admins reuse and configure components easily." },
      { title: "Smooth Modernization", desc: "Incremental migration from Classic, Visualforce, or Aura without halting business teams." },
    ],
    faqs: [
      { q: "Why should we migrate from Aura or Visualforce to LWC?", a: "Lightning Web Components use modern web standards, load significantly faster, are easier to maintain, and represent Salesforce's current and future UI framework." },
      { q: "Can custom LWC components work inside Salesforce Flows?", a: "Yes. We build Flow-compatible LWC components so admins can combine declarative Flows with rich custom UI screens." },
      { q: "How do you make sure custom Apex won't break deployments?", a: "We write clean, bulkified Apex with meaningful unit tests well above Salesforce's minimum coverage requirement and validate in full/partial sandboxes." },
      { q: "Can you optimize slow Lightning pages we already have?", a: "Yes. We profile Lightning page load times, inefficient SOQL queries, and heavy components to restore snappy performance." },
    ],
    cta: {
      title: "Build Faster, Smarter Salesforce Lightning Experiences",
      description: "Tell us about the custom Lightning screens or Apex workflows you need to build or modernize.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=sf-lightning",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "sf-integration": {
    slug: "sf-integration",
    title: "Salesforce Integration",
    subtitle: "Reliable bi-directional sync connecting Salesforce with ERPs, web apps, and payment tools",
    heroDescription:
      "Eliminate manual copy-pasting between Salesforce and the rest of your stack — engineering resilient REST/Bulk API integrations, webhooks, and event-driven syncs.",
    heroHighlights: ["REST & Bulk APIs", "ERP, Billing & Web Sync", "Error Retry & Monitoring"],
    overview: {
      whatItIs:
        "Salesforce integration connects your CRM cleanly with external systems — including ERPs, accounting software, custom web/mobile apps, payment gateways, and marketing platforms.",
      whyNeeded:
        "When customer orders, invoices, or product usage live outside Salesforce, sales and support teams operate with incomplete information and waste hours re-entering data manually.",
      problemsSolved: [
        "Manual data entry between Salesforce, billing tools, and ERP systems causing errors",
        "API limit exhaustion from chatty, unbatched point-to-point scripts",
        "Silent sync failures leaving CRM records out of date with zero error visibility",
        "Duplicate accounts or mismatched IDs across disconnected business platforms",
      ],
      howPanaceaHelps:
        "Panacea designs idempotent, governor-limit-aware Salesforce integrations with clean external IDs, retry queues, dead-letter logging, and clear monitoring dashboards.",
    },
    offerings: [
      { title: "ERP & Accounting Integration", desc: "Sync accounts, quotes, orders, and invoice statuses between Salesforce and ERP/finance systems.", icon: "workflow" },
      { title: "Web & Mobile App Sync", desc: "Connect your custom customer portals and apps to Salesforce leads, cases, and accounts via REST APIs.", icon: "globe" },
      { title: "Payment & Billing Connectors", desc: "Surface Stripe, Razorpay, or subscription billing events directly on Salesforce account records.", icon: "lock" },
      { title: "Event-Driven & Webhook Flows", desc: "Platform Events, Change Data Capture (CDC), and outbound webhooks for real-time updates.", icon: "zap" },
      { title: "Bulk Data & Warehouse Sync", desc: "High-volume Bulk API 2.0 jobs syncing Salesforce data cleanly with analytics warehouses.", icon: "database" },
    ],
    capabilities: [
      { title: "API Limit Optimization", desc: "Batching, Composite APIs, and Bulk API 2.0 designed to stay well within Salesforce daily limits.", tag: "Efficiency" },
      { title: "Idempotent Upserts", desc: "External ID matching that prevents duplicate records even when retries occur.", tag: "Data Integrity" },
      { title: "Error Handling & Retry Queues", desc: "Structured failure logging, automatic retries, and alert notifications for broken payloads.", tag: "Resilience" },
      { title: "OAuth 2.0 & Named Credentials", desc: "Secure, token-managed authentication with zero hardcoded API credentials.", tag: "Security" },
    ],
    industries: [
      { industry: "SaaS & Subscription Businesses", useCase: "Syncing product sign-ups, usage signals, and Stripe billing status into Sales Cloud." },
      { industry: "Manufacturing & Wholesale", useCase: "Connecting Salesforce quotes and accounts with ERP inventory and fulfillment updates." },
      { industry: "E-Commerce & Services", useCase: "Feeding online orders, booking statuses, and customer support tickets into Service Cloud." },
      { industry: "Multi-System Enterprises", useCase: "Unifying marketing automation, data warehouses, and identity systems around Salesforce." },
    ],
    technologies: [
      { category: "Salesforce APIs", items: ["REST API", "Bulk API 2.0", "Composite API", "Platform Events", "Change Data Capture"] },
      { category: "Auth & Middleware", items: ["OAuth 2.0", "Named Credentials", "Node.js / Python Middleware", "AWS SQS / Lambda"] },
      { category: "Common Targets", items: ["Stripe / Razorpay", "HubSpot", "PostgreSQL / BigQuery", "Custom Web APIs"] },
    ],
    process: [
      { step: 1, name: "System & Field Mapping", desc: "Define source-of-truth rules, sync direction, external IDs, and data volume." },
      { step: 2, name: "Integration Architecture", desc: "Choose real-time REST/CDC vs. scheduled Bulk API and design retry/logging paths." },
      { step: 3, name: "Secure Connector Build", desc: "Implement OAuth/Named Credentials, payload transforms, and idempotent upsert logic." },
      { step: 4, name: "Sandbox & Edge-Case Testing", desc: "Test rate limits, partial failures, duplicates, and malformed payloads in staging." },
      { step: 5, name: "Launch & Sync Monitoring", desc: "Deploy with clear error alerts and runbooks for ongoing operational visibility." },
    ],
    whyChoose: [
      { title: "Resilient Error Recovery", desc: "Built with retries and clear error logs so sync issues are caught and replayed cleanly." },
      { title: "Respects Salesforce Limits", desc: "Smart batching and Bulk API usage prevent surprise API limit interruptions." },
      { title: "Clean Full-Stack Reach", desc: "We understand both Salesforce internals and the external Node.js, Python, or cloud APIs you connect to." },
      { title: "Zero Duplicate Chaos", desc: "Disciplined external IDs and source-of-truth rules keep CRM data trustworthy." },
    ],
    faqs: [
      { q: "Should we use real-time webhooks or scheduled batch syncs?", a: "Real-time APIs/Platform Events work best for immediate lead capture or order updates, while scheduled Bulk API jobs are cleaner and more efficient for large nightly datasets." },
      { q: "Do we need expensive middleware like MuleSoft for every integration?", a: "Not always. For many businesses, lightweight cloud middleware (AWS Lambda/SQS or Node.js) or native Salesforce Named Credentials provides reliable sync at a fraction of the license cost." },
      { q: "How do you prevent duplicate contacts or accounts during sync?", a: "We design strict External ID keys, upsert operations, and matching rules before enabling live bi-directional sync." },
      { q: "What happens if the external system goes temporarily offline?", a: "Failed sync payloads are queued and logged cleanly for automatic retry or manual replay once the target service recovers." },
    ],
    cta: {
      title: "Connect Salesforce Seamlessly Across Your Stack",
      description: "Tell us which systems you want to integrate with Salesforce and let us design a dependable sync architecture.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=sf-integration",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },
};
