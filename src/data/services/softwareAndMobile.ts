import type { ServiceDetailData } from "./types";

export const softwareAndMobileServices: Record<string, ServiceDetailData> = {
  mobile: {
    slug: "mobile",
    title: "Mobile App Development",
    subtitle: "Reliable iOS, Android, and cross-platform apps engineered for real-world usage",
    heroDescription:
      "Design, build, and launch mobile applications that deliver responsive interfaces, secure transactions, and dependable offline and online performance across phones and tablets.",
    heroHighlights: ["iOS & Android", "Cross-Platform Architecture", "Store-Ready Delivery"],
    overview: {
      whatItIs:
        "Mobile app development encompasses product strategy, interface design, native or cross-platform engineering, backend API integration, and store publishing for smartphones and tablets.",
      whyNeeded:
        "Customers and field teams expect fast, mobile-first access to bookings, accounts, payments, and live updates. A well-structured mobile app shortens workflows and keeps your brand within a single tap.",
      problemsSolved: [
        "Slow mobile web experiences that cause drop-offs during onboarding and checkout",
        "Disconnected customer communications without timely push notifications",
        "Manual field or booking operations that lack real-time status visibility",
        "High maintenance overhead from poorly structured legacy mobile codebases",
      ],
      howPanaceaHelps:
        "Panacea plans mobile products around clear user journeys, clean modular architectures, and secure backend APIs. We handle UI/UX prototyping, native or cross-platform development, automated QA across real devices, store submission, and ongoing OS updates.",
    },
    offerings: [
      {
        title: "Native iOS & Android Apps",
        desc: "Platform-specific Swift and Kotlin applications built for deep hardware integration, smooth animations, and strict OS compliance.",
        icon: "smartphone",
      },
      {
        title: "Cross-Platform Development",
        desc: "Shared Flutter and React Native codebases that reach both iOS and Android users faster without sacrificing interface polish.",
        icon: "layers",
      },
      {
        title: "Push Notifications & Messaging",
        desc: "Targeted alerts, in-app messaging, and deep links that bring users back to key actions at the right moment.",
        icon: "zap",
      },
      {
        title: "Payment Gateway Integration",
        desc: "Secure checkout flows supporting cards, UPI, digital wallets, and recurring subscriptions with encrypted tokenization.",
        icon: "lock",
      },
      {
        title: "Offline-First Sync & APIs",
        desc: "Local caching and background synchronization so users can view data and submit actions even on unstable networks.",
        icon: "database",
      },
      {
        title: "App Store Deployment & Care",
        desc: "Release management, crash diagnostics, performance monitoring, and OS compatibility updates after launch.",
        icon: "rocket",
      },
    ],
    capabilities: [
      {
        title: "Biometric & Token Security",
        desc: "Face ID, Touch ID, encrypted local storage, SSL pinning, and role-based API authentication to protect user accounts and sensitive records.",
        tag: "Security",
      },
      {
        title: "Real-Time Tracking & Live State",
        desc: "WebSocket and geolocation integrations for live order status, fleet dispatch, chat updates, and instant dashboard refreshes.",
        tag: "Real-Time",
      },
      {
        title: "Modular Design Systems",
        desc: "Reusable UI components adhering to Apple Human Interface Guidelines and Material Design for consistent, accessible screens.",
        tag: "UI/UX",
      },
      {
        title: "Analytics & Crash Telemetry",
        desc: "Event tracking, funnel visibility, and automated crash reporting so product teams can prioritize improvements using real usage data.",
        tag: "Observability",
      },
      {
        title: "Automated CI/CD Builds",
        desc: "Repeatable TestFlight and Play Console pipelines that speed up QA cycles and reduce manual release errors.",
        tag: "Release Ops",
      },
    ],
    industries: [
      {
        industry: "Education & E-Learning",
        useCase: "Structured chapter navigation, video lessons, interactive quizzes, and student progress tracking on mobile devices.",
      },
      {
        industry: "On-Demand Services & Local Commerce",
        useCase: "Instant service booking, slot scheduling, live technician or delivery tracking, and digital payments.",
      },
      {
        industry: "Property & Facility Management",
        useCase: "Resident portals, maintenance requests, visitor logs, and mobile inspection checklists for on-site teams.",
      },
      {
        industry: "Healthcare & Wellness",
        useCase: "Appointment scheduling, teleconsultation flows, digital records access, and medication reminders.",
      },
      {
        industry: "Retail & Logistics",
        useCase: "Barcode scanning, mobile inventory updates, proof-of-delivery capture, and loyalty shopping apps.",
      },
    ],
    technologies: [
      { category: "Native Mobile", items: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose"] },
      { category: "Cross-Platform", items: ["Flutter", "Dart", "React Native", "TypeScript"] },
      { category: "Backend & Sync", items: ["Node.js", "REST APIs", "GraphQL", "WebSockets", "Firebase"] },
      { category: "Payments & Push", items: ["Stripe", "Razorpay", "FCM", "APNs", "Sentry"] },
    ],
    process: [
      { step: 1, name: "Requirement Analysis", desc: "Define core user journeys, target devices, integrations, and release scope." },
      { step: 2, name: "Planning & Architecture", desc: "Select native or cross-platform stack, API contracts, and data synchronization strategy." },
      { step: 3, name: "UI/UX Prototyping", desc: "Design interactive mobile flows tailored to touch ergonomics and platform conventions." },
      { step: 4, name: "Agile App Engineering", desc: "Build features in milestone sprints with regular testable builds via TestFlight and internal tracks." },
      { step: 5, name: "Device & Security QA", desc: "Verify layouts, offline behavior, payments, and performance across screen sizes and OS versions." },
      { step: 6, name: "Store Launch & Support", desc: "Handle App Store and Google Play submission, telemetry monitoring, and iterative updates." },
    ],
    whyChoose: [
      { title: "Product-First Engineering", desc: "We focus on clean navigation, fast startup times, and practical workflows rather than bloated features." },
      { title: "Security Built In", desc: "Encrypted storage, secure authentication, and hardened API boundaries are planned from day one." },
      { title: "Transparent Sprint Delivery", desc: "Regular clickable builds keep stakeholders aligned on progress before every release milestone." },
      { title: "End-to-End Ownership", desc: "From mobile UI and backend APIs to store publishing and post-launch maintenance under one team." },
    ],
    relatedProjectSlugs: ["digi-akshara", "baba-car-wash", "evergreen"],
    faqs: [
      {
        q: "Should we build native apps or choose Flutter or React Native?",
        a: "Cross-platform frameworks like Flutter and React Native are ideal when you want a single codebase for both iOS and Android with faster iteration. Native Swift and Kotlin are preferred when an app relies heavily on platform-specific hardware APIs or complex OS-level integrations.",
      },
      {
        q: "Do you handle both the mobile app and its backend APIs?",
        a: "Yes. We can build the complete backend, database, and admin dashboard alongside the mobile app, or integrate cleanly with your existing APIs and third-party services.",
      },
      {
        q: "Will you manage Apple App Store and Google Play submissions?",
        a: "Yes. We prepare store builds, guide you through review checklist requirements, configure signing certificates, and support the review process until publication.",
      },
      {
        q: "How do you support the app after launch?",
        a: "We offer structured post-launch maintenance covering crash monitoring, OS version compatibility updates, security patches, and incremental feature releases.",
      },
    ],
    cta: {
      title: "Ready to Build Your Mobile Application?",
      description: "Share your app concept, target audience, and timeline with our mobile engineering team to map out a practical build plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=mobile",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  ios: {
    slug: "ios",
    title: "iOS App Development",
    subtitle: "Refined Swift and SwiftUI applications crafted for iPhone and the Apple ecosystem",
    heroDescription:
      "Build fast, responsive native iOS applications engineered to align with Apple Human Interface Guidelines, strict App Store privacy standards, and smooth hardware performance.",
    heroHighlights: ["Swift & SwiftUI", "Apple HIG Native UX", "App Store Ready"],
    overview: {
      whatItIs:
        "iOS app development focuses on designing and engineering native applications for iPhone devices using Apple's official frameworks, security APIs, and distribution tools.",
      whyNeeded:
        "iOS users expect fluid gestures, crisp typography, reliable privacy controls, and tight integration with Apple services such as Face ID, Apple Pay, and iCloud.",
      problemsSolved: [
        "Generic cross-platform screens that feel out of place on iOS devices",
        "App Store rejections caused by privacy, entitlement, or guideline gaps",
        "Sluggish scrolling, memory leaks, or battery drain on older iPhone models",
        "Complex integration with Apple Pay, PushKit, HealthKit, or CoreLocation",
      ],
      howPanaceaHelps:
        "Panacea builds clean Swift and SwiftUI architectures backed by automated XCTest suites, TestFlight beta distribution, and thorough App Store review preparation.",
    },
    offerings: [
      { title: "Swift & SwiftUI Engineering", desc: "Modern declarative interfaces and modular MVVM architectures built for long-term maintainability.", icon: "smartphone" },
      { title: "Apple Pay & In-App Purchases", desc: "Compliant StoreKit 2 subscriptions, consumables, and Apple Pay checkout flows.", icon: "lock" },
      { title: "Biometrics & Keychain Security", desc: "Face ID, Touch ID, and Keychain credential protection aligned with Apple privacy standards.", icon: "shield" },
      { title: "CoreData & Offline Caching", desc: "Fast local persistence with seamless background sync when connectivity returns.", icon: "database" },
      { title: "TestFlight & Release Automation", desc: "Automated Xcode Cloud or Fastlane pipelines for rapid beta distribution and clean App Store rollouts.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Native Gesture & Motion Fidelity", desc: "60fps transitions, haptic feedback, Dynamic Type scaling, and VoiceOver accessibility.", tag: "UX Craft" },
      { title: "Apple Ecosystem Integrations", desc: "Support for Sign in with Apple, Push Notifications (APNs), Universal Links, and Widgets.", tag: "Ecosystem" },
      { title: "Performance Profiling", desc: "Instruments-based memory, CPU, and network profiling to prevent crashes and thermal throttling.", tag: "Performance" },
      { title: "App Store Compliance", desc: "Privacy nutrition labels, permission prompts, and guideline verification before submission.", tag: "Compliance" },
    ],
    industries: [
      { industry: "Fintech & Consumer Banking", useCase: "Biometric-protected account dashboards, instant transfers, and real-time spending alerts." },
      { industry: "Healthcare & Telemedicine", useCase: "Patient booking apps, encrypted video visits, and wearable health metric tracking." },
      { industry: "Education & Publishing", useCase: "Interactive lesson players, offline study packs, and subscription content access." },
      { industry: "Retail & Hospitality", useCase: "Apple Pay mobile checkout, digital loyalty passes, and reservation management." },
    ],
    technologies: [
      { category: "Language & UI", items: ["Swift", "SwiftUI", "UIKit", "Combine", "Swift Concurrency"] },
      { category: "Apple Frameworks", items: ["StoreKit 2", "CoreData", "CoreLocation", "APNs", "MapKit"] },
      { category: "Testing & Release", items: ["XCTest", "XCUITest", "TestFlight", "Fastlane", "Xcode Instruments"] },
    ],
    process: [
      { step: 1, name: "Product & HIG Discovery", desc: "Map user flows, Apple service requirements, and supported iOS versions." },
      { step: 2, name: "Native UI/UX Design", desc: "Craft iPhone-first screens with clean navigation bars, sheets, and accessibility support." },
      { step: 3, name: "Swift Architecture & Build", desc: "Develop modular SwiftUI/UIKit views, networking layers, and local storage." },
      { step: 4, name: "Device QA & Profiling", desc: "Test across iPhone sizes, dark mode, slow networks, and Instruments performance traces." },
      { step: 5, name: "TestFlight & App Store Launch", desc: "Run stakeholder beta testing and manage App Store Connect review through approval." },
    ],
    whyChoose: [
      { title: "Apple Guideline Fluency", desc: "We structure privacy prompts, sign-in flows, and subscriptions cleanly to avoid review delays." },
      { title: "Clean Swift Codebases", desc: "Readable, testable Swift architectures that internal or external teams can easily extend." },
      { title: "Focus on Speed & Polish", desc: "Smooth scrolling, quick launch times, and responsive feedback on every screen." },
      { title: "Ongoing iOS Readiness", desc: "Proactive SDK updates ahead of annual iOS releases so your app stays stable." },
    ],
    relatedProjectSlugs: ["digi-akshara", "baba-car-wash"],
    faqs: [
      { q: "Do you build with SwiftUI or UIKit?", a: "We primarily use SwiftUI for modern greenfield apps and combine it with UIKit where fine-grained legacy compatibility or specialized controls are needed." },
      { q: "Which iOS versions do you support?", a: "Typically the latest major iOS release plus two prior versions, ensuring broad user coverage while taking advantage of modern Swift APIs." },
      { q: "Can you modernize an older Objective-C or legacy Swift app?", a: "Yes. We can incrementally migrate legacy modules to modern Swift and SwiftUI while keeping your live app shipping." },
      { q: "Do you support Apple Pay and recurring subscriptions?", a: "Yes, we implement Apple Pay and StoreKit 2 subscription flows with server-side receipt verification." },
    ],
    cta: {
      title: "Launch a Polished Native iOS App",
      description: "Talk to our iOS engineers about your product roadmap, technical requirements, and App Store release goals.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ios",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  android: {
    slug: "android",
    title: "Android App Development",
    subtitle: "High-performance Kotlin and Jetpack Compose apps built for diverse Android devices",
    heroDescription:
      "Engineer dependable native Android applications designed to run smoothly across phone tiers, screen sizes, and network conditions while meeting Google Play security and quality standards.",
    heroHighlights: ["Kotlin & Jetpack Compose", "Multi-Device Compatibility", "Google Play Ready"],
    overview: {
      whatItIs:
        "Android app development covers native architecture, Material Design UI engineering, hardware and Play Services integration, and Google Play release management.",
      whyNeeded:
        "Android powers the broadest range of consumer and enterprise mobile devices globally. Native engineering ensures consistent performance even on mid-range hardware and varying network speeds.",
      problemsSolved: [
        "Layout distortion across dozens of Android screen densities and aspect ratios",
        "High crash or ANR rates that hurt Google Play visibility and user retention",
        "Unreliable background sync, GPS tracking, or push delivery on battery-restricted OEMs",
        "Complex integrations with UPI, NFC, camera scanners, or Bluetooth peripherals",
      ],
      howPanaceaHelps:
        "Panacea builds modern Kotlin applications using Jetpack libraries, clean offline caching, thorough multi-device testing, and structured Play Console release tracks.",
    },
    offerings: [
      { title: "Kotlin & Jetpack Compose UI", desc: "Declarative Material 3 interfaces with smooth transitions, dark theme support, and adaptive layouts.", icon: "smartphone" },
      { title: "Hardware & Sensor Integration", desc: "Reliable camera scanning, GPS location services, Bluetooth/BLE, and biometric authentication.", icon: "cpu" },
      { title: "Offline Storage & WorkManager", desc: "Room database caching and reliable background sync that respects Android battery constraints.", icon: "database" },
      { title: "Payments & Play Billing", desc: "Seamless integration with Google Play Billing, UPI, cards, and regional payment gateways.", icon: "lock" },
      { title: "Play Store Release & Monitoring", desc: "Staged rollouts, Android App Bundle optimization, and Crashlytics stability tracking.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Adaptive Multi-Screen Layouts", desc: "Responsive UI grids that scale cleanly across compact phones, large displays, and foldables.", tag: "Responsive" },
      { title: "Low-Latency Networking", desc: "Retrofit, OkHttp, and smart pagination for fast loading over 4G and intermittent connections.", tag: "Performance" },
      { title: "Android Security Hardening", desc: "EncryptedSharedPreferences, Play Integrity checks, ProGuard/R8 obfuscation, and secure tokens.", tag: "Security" },
      { title: "Automated Testing & CI", desc: "Unit tests, Espresso/Compose UI tests, and automated Play Console internal builds.", tag: "Quality" },
    ],
    industries: [
      { industry: "On-Demand Delivery & Mobility", useCase: "Driver dispatch apps, turn-by-turn navigation handoffs, and live order tracking." },
      { industry: "Education & Assessment", useCase: "Offline-capable mobile learning apps, quiz modules, and video playback across budget devices." },
      { industry: "Field Operations & Logistics", useCase: "Barcode/QR scanning, digital proof-of-delivery capture, and offline job sheets." },
      { industry: "Consumer Commerce & Services", useCase: "Fast catalog browsing, UPI/card checkout, and real-time order notifications." },
    ],
    technologies: [
      { category: "Core Stack", items: ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Hilt DI"] },
      { category: "Data & Services", items: ["Room DB", "Retrofit", "WorkManager", "Firebase FCM", "Google Maps SDK"] },
      { category: "Quality & Distribution", items: ["JUnit", "Compose Testing", "Play Console", "Crashlytics", "Gradle"] },
    ],
    process: [
      { step: 1, name: "Requirements & Device Matrix", desc: "Identify target Android versions, hardware features, and user workflows." },
      { step: 2, name: "Material 3 Design", desc: "Create intuitive Android interfaces with familiar navigation patterns and responsive breakpoints." },
      { step: 3, name: "Kotlin Engineering", desc: "Implement clean MVVM/MVI modules, local caching, and API integrations." },
      { step: 4, name: "Multi-Device QA", desc: "Test across real OEM devices, varying screen sizes, and offline/reconnection edge cases." },
      { step: 5, name: "Staged Play Store Launch", desc: "Publish via internal, closed, and staged production tracks with live crash monitoring." },
    ],
    whyChoose: [
      { title: "Built for Real-World Devices", desc: "Optimized memory footprint and bundle sizes so apps run reliably beyond flagship phones." },
      { title: "Modern Kotlin Standards", desc: "Clean Coroutines, Flow, and Jetpack Compose codebases that stay easy to maintain." },
      { title: "Play Policy Readiness", desc: "Careful handling of background permissions, data safety declarations, and target API updates." },
      { title: "Reliable Post-Launch Support", desc: "Continuous monitoring of Android Vitals, crash-free rates, and OS updates." },
    ],
    relatedProjectSlugs: ["digi-akshara", "baba-car-wash", "evergreen"],
    faqs: [
      { q: "Do you build Android apps in Kotlin or Java?", a: "We build new Android applications in Kotlin with Jetpack Compose, and we also maintain or incrementally migrate existing Java codebases." },
      { q: "How do you handle compatibility across so many Android devices?", a: "We use adaptive Material 3 layouts, standard Jetpack libraries, and test across representative screen sizes, Android versions, and OEM battery profiles." },
      { q: "Can the app work when users temporarily lose internet access?", a: "Yes. We use Room local persistence and WorkManager to cache data and sync queued actions automatically once connectivity returns." },
      { q: "Do you help keep up with Google Play target API requirements?", a: "Yes, our maintenance plans include annual Android target SDK upgrades and Play Console compliance updates." },
    ],
    cta: {
      title: "Build a Dependable Native Android App",
      description: "Discuss your Android product goals with our engineers and get a clear architecture and delivery roadmap.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=android",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  ipad: {
    slug: "ipad",
    title: "iPad App Development",
    subtitle: "Large-canvas iPadOS applications built for productivity, collaboration, and field teams",
    heroDescription:
      "Create purpose-built iPadOS applications that take full advantage of spacious tablet displays, split-screen multitasking, Apple Pencil input, and enterprise workflows.",
    heroHighlights: ["iPadOS Split View", "Apple Pencil & Keyboard", "Enterprise Tablet UX"],
    overview: {
      whatItIs:
        "iPad app development designs and builds native tablet experiences specifically tailored for larger screens, multi-column navigation, and high-density professional workflows.",
      whyNeeded:
        "Simply stretching an iPhone app onto an iPad wastes valuable screen real estate. Dedicated iPadOS interfaces dramatically speed up point-of-sale, medical charting, classroom instruction, and field inspections.",
      problemsSolved: [
        "Stretched phone interfaces that feel cramped or awkward on tablet screens",
        "Slow multi-step forms that could be completed in a single split-pane view",
        "Lack of Apple Pencil annotation, drag-and-drop, or keyboard shortcut support",
        "Offline reliability gaps during on-site retail, clinic, or warehouse usage",
      ],
      howPanaceaHelps:
        "Panacea crafts native iPadOS layouts with adaptive sidebars, multi-window support, offline sync, and enterprise MDM readiness so teams work faster on tablets.",
    },
    offerings: [
      { title: "Multi-Column iPadOS Interfaces", desc: "Sidebar navigation, split views, and master-detail layouts designed specifically for landscape and portrait tablets.", icon: "layout" },
      { title: "Apple Pencil & Markup Flows", desc: "PencilKit drawing, signature capture, and document annotation for clinics, design reviews, and inspections.", icon: "palette" },
      { title: "Kiosk & Point-of-Sale Apps", desc: "Dedicated reception check-in, retail POS, and interactive showroom catalogs with peripheral connectivity.", icon: "smartphone" },
      { title: "Offline Enterprise Sync", desc: "Local CoreData storage with conflict-safe cloud sync for field technicians and site supervisors.", icon: "database" },
      { title: "MDM & Private Distribution", desc: "Support for Apple Business Manager, custom B2B distribution, and managed device configurations.", icon: "shield" },
    ],
    capabilities: [
      { title: "Multitasking & Stage Manager", desc: "Full support for Split View, Slide Over, and external keyboard navigation.", tag: "Productivity" },
      { title: "Peripheral & Hardware Hooks", desc: "Bluetooth receipt printers, barcode scanners, card readers, and camera capture.", tag: "Hardware" },
      { title: "Rich Data Visualization", desc: "Interactive charts, floor plans, and high-density tables readable at a glance.", tag: "Dashboards" },
      { title: "Role-Based Enterprise Access", desc: "SSO integration, session locking, and encrypted local records for shared tablets.", tag: "Security" },
    ],
    industries: [
      { industry: "Healthcare & Clinics", useCase: "Chairside patient intake, consent signatures with Apple Pencil, and chart reviews." },
      { industry: "Retail & Hospitality", useCase: "Assisted selling tablets, tableside ordering, and interactive product configurators." },
      { industry: "Education & Training", useCase: "Interactive classroom workbooks, media-rich lessons, and teacher grading dashboards." },
      { industry: "Real Estate & Field Services", useCase: "On-site property walkthroughs, annotated floor plans, and instant quote generation." },
    ],
    technologies: [
      { category: "iPadOS Stack", items: ["Swift", "SwiftUI", "UIKit", "PencilKit", "PDFKit"] },
      { category: "Data & Sync", items: ["CoreData", "CloudKit", "REST / GraphQL", "SQLite"] },
      { category: "Enterprise", items: ["Apple Business Manager", "MDM Config", "SSO / OAuth 2.0", "TestFlight"] },
    ],
    process: [
      { step: 1, name: "Workflow & Canvas Mapping", desc: "Analyze how users interact with tablets in landscape, portrait, and on-the-move environments." },
      { step: 2, name: "Tablet-First UX Design", desc: "Design split-pane layouts, touch targets, and Apple Pencil or keyboard interactions." },
      { step: 3, name: "Native iPadOS Development", desc: "Build responsive SwiftUI views, offline storage, and hardware/API integrations." },
      { step: 4, name: "Tablet QA & Multitasking Tests", desc: "Verify iPad mini, Air, and Pro display sizes, Split View states, and offline resilience." },
      { step: 5, name: "App Store or B2B Rollout", desc: "Deploy to the public App Store or privately via Apple Business Manager." },
    ],
    whyChoose: [
      { title: "True Tablet Ergonomics", desc: "Interfaces built around two-handed tablet use, sidebars, and dense information clarity." },
      { title: "Built for Shared & Field Use", desc: "Fast user switching, offline resilience, and secure data handling for operational teams." },
      { title: "Clean Apple Ecosystem Integration", desc: "Native support for PencilKit, Files, AirPrint, and keyboard shortcuts." },
      { title: "Long-Term Maintainability", desc: "Modular Swift architecture that can share business logic with companion iPhone apps." },
    ],
    faqs: [
      { q: "Can one codebase power both our iPhone and iPad apps?", a: "Yes. We can share core business logic and networking layers in Swift while delivering adaptive layouts tailored specifically to iPad screens." },
      { q: "Can you distribute our iPad app privately to internal staff only?", a: "Yes. We support private B2B distribution through Apple Business Manager and enterprise MDM tools." },
      { q: "Do you support Apple Pencil signatures and PDF annotation?", a: "Yes. Using PencilKit and PDFKit, we build smooth signature capture, diagram markup, and annotated report exports." },
      { q: "Will the iPad app keep working without Wi-Fi?", a: "Yes. We design offline-first storage so field or clinic staff can complete tasks without connectivity and sync automatically later." },
    ],
    cta: {
      title: "Design a Purpose-Built iPad Experience",
      description: "Tell us how your customers or teams use tablets and let us architect an intuitive iPadOS solution.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=ipad",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  flutter: {
    slug: "flutter",
    title: "Flutter App Development",
    subtitle: "Expressive, high-speed iOS and Android applications from a single Dart codebase",
    heroDescription:
      "Accelerate multi-platform product launches with Flutter — delivering consistent visual fidelity, smooth 60fps rendering, and unified feature velocity across iOS and Android.",
    heroHighlights: ["Single Dart Codebase", "Consistent UI Fidelity", "Faster Time to Market"],
    overview: {
      whatItIs:
        "Flutter app development uses Google's open-source UI toolkit and Dart language to compile natively-rendered applications for iOS, Android, and web from one shared codebase.",
      whyNeeded:
        "Maintaining two separate native mobile teams doubles engineering time and often causes feature drift between iOS and Android. Flutter lets startups and enterprises ship cohesive experiences simultaneously.",
      problemsSolved: [
        "Slow release cycles caused by building every feature twice for iOS and Android",
        "Visual inconsistencies between platforms and older OS versions",
        "High engineering costs for MVPs and fast-evolving consumer products",
        "UI jank when rendering custom animations, charts, or media feeds",
      ],
      howPanaceaHelps:
        "Panacea builds clean, layered Flutter architectures using Riverpod or BLoC state management, native platform channels when hardware access is required, and automated multi-platform CI/CD.",
    },
    offerings: [
      { title: "End-to-End Flutter Apps", desc: "Complete iOS and Android consumer or business apps engineered from a unified, cleanly structured Dart codebase.", icon: "smartphone" },
      { title: "Custom Branded UI & Motion", desc: "Bespoke widgets, micro-interactions, and responsive layouts that look consistent across every screen.", icon: "palette" },
      { title: "Native Platform Channels", desc: "Custom Swift and Kotlin bridges for specialized SDKs, payment terminals, Bluetooth, or background services.", icon: "code" },
      { title: "Flutter Migration & Audits", desc: "Performance tuning, state-management refactoring, and migration from legacy hybrid frameworks to Flutter.", icon: "wrench" },
      { title: "Multi-Platform Expansion", desc: "Extend existing Flutter mobile apps to tablet and web companions while reusing core business logic.", icon: "layers" },
    ],
    capabilities: [
      { title: "Predictable State Management", desc: "Structured BLoC, Riverpod, or Provider patterns that keep complex flows testable and bug-resistant.", tag: "Architecture" },
      { title: "High-Frame-Rate Rendering", desc: "Compiled ARM binaries and Impeller rendering for crisp animations and responsive scrolling.", tag: "Performance" },
      { title: "Offline Caching & Sync", desc: "Hive, Drift/SQLite, and resilient API layers for reliable usage in low-connectivity areas.", tag: "Offline" },
      { title: "Automated Multi-Platform QA", desc: "Widget tests, integration tests, and automated builds for both App Store and Google Play.", tag: "Testing" },
    ],
    industries: [
      { industry: "Startups & SaaS Products", useCase: "Fast MVP launches and rapid feature iteration across both mobile ecosystems simultaneously." },
      { industry: "On-Demand Services & Delivery", useCase: "Customer booking apps and partner apps with live maps, chat, and instant payments." },
      { industry: "EdTech & Learning Platforms", useCase: "Interactive courses, quizzes, media playback, and unified student experiences." },
      { industry: "E-Commerce & Retail", useCase: "Rich visual storefronts, personalized feeds, and streamlined multi-gateway checkout." },
    ],
    technologies: [
      { category: "Flutter & Dart", items: ["Flutter", "Dart", "Riverpod", "BLoC", "GoRouter"] },
      { category: "Storage & APIs", items: ["Dio", "GraphQL", "Drift / SQLite", "Hive", "Firebase"] },
      { category: "Native Bridges & CI", items: ["Swift Channels", "Kotlin Channels", "Codemagic", "Fastlane", "Sentry"] },
    ],
    process: [
      { step: 1, name: "Product Scope & Feasibility", desc: "Validate feature requirements, third-party SDKs, and any native bridge needs." },
      { step: 2, name: "Widget System & UX Design", desc: "Design reusable components and responsive screens tailored for iOS and Android." },
      { step: 3, name: "Flutter Architecture & Sprints", desc: "Implement state management, APIs, local storage, and UI in iterative milestones." },
      { step: 4, name: "Cross-Device Verification", desc: "Run widget tests and real-device QA across iPhones and Android devices." },
      { step: 5, name: "Dual-Store Launch & Support", desc: "Publish simultaneously to Apple App Store and Google Play with ongoing updates." },
    ],
    whyChoose: [
      { title: "Clean Modular Dart Code", desc: "Feature-first folder structures and clear separation between UI, state, and data layers." },
      { title: "Native Depth When Needed", desc: "Our team writes Swift and Kotlin platform channels whenever an integration requires native APIs." },
      { title: "Simultaneous iOS & Android Delivery", desc: "Ship new features and fixes to all users at the same time without platform lag." },
      { title: "Performance-Minded Builds", desc: "Careful widget rebuild control, image caching, and bundle optimization from day one." },
    ],
    relatedProjectSlugs: ["digi-akshara", "baba-car-wash", "evergreen"],
    faqs: [
      { q: "Is Flutter suitable for production enterprise apps, not just MVPs?", a: "Yes. Flutter compiles directly to native machine code and supports clean modular architectures, automated testing, and native platform channels for complex enterprise requirements." },
      { q: "Can Flutter integrate with native device features like cameras, GPS, and biometrics?", a: "Yes. Most hardware features are supported via well-maintained plugins, and we build custom Swift/Kotlin platform channels whenever specialized SDKs are needed." },
      { q: "How much faster is Flutter compared to building two native apps?", a: "Sharing UI and business logic typically cuts multi-platform development and ongoing maintenance effort significantly while keeping feature parity between iOS and Android." },
      { q: "Can you take over and improve an existing Flutter codebase?", a: "Yes. We conduct code and performance audits, upgrade Flutter/Dart versions, fix state-management bottlenecks, and ship new features cleanly." },
    ],
    cta: {
      title: "Accelerate Your Launch with Flutter",
      description: "Share your app requirements with us to plan a fast, scalable Flutter build for iOS and Android.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=flutter",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "react-native": {
    slug: "react-native",
    title: "React Native App Development",
    subtitle: "JavaScript and TypeScript mobile applications with native performance and shared web velocity",
    heroDescription:
      "Build scalable iOS and Android mobile apps using React Native and TypeScript — ideal for teams that want native UI components, rapid iteration, and shared engineering patterns with modern React web apps.",
    heroHighlights: ["TypeScript & React Native", "Native UI Components", "Shared Web Logic"],
    overview: {
      whatItIs:
        "React Native app development builds cross-platform mobile applications using React and TypeScript while rendering real native iOS and Android UI components.",
      whyNeeded:
        "Organizations already running React or Next.js web platforms can share business logic, API types, and engineering workflows across web and mobile without maintaining disconnected tech stacks.",
      problemsSolved: [
        "Siloed web and mobile teams duplicating validation, API models, and business rules",
        "Slow mobile release cycles waiting on separate native feature implementations",
        "Aging hybrid WebView apps that feel sluggish and unresponsive",
        "Difficulty scaling mobile teams across JavaScript/TypeScript talent pools",
      ],
      howPanaceaHelps:
        "Panacea engineers type-safe React Native applications using modern architecture, Expo or bare workflows as appropriate, smooth native navigation, and reliable OTA/store release pipelines.",
    },
    offerings: [
      { title: "TypeScript React Native Apps", desc: "End-to-end iOS and Android apps built with strict TypeScript, React Navigation, and clean API layers.", icon: "smartphone" },
      { title: "Web-to-Mobile Shared Monorepos", desc: "Share types, validation schemas, and API hooks seamlessly between your Next.js web app and React Native mobile app.", icon: "layers" },
      { title: "Native Module Integration", desc: "Custom Swift and Kotlin native modules for payments, biometrics, maps, and third-party hardware SDKs.", icon: "code" },
      { title: "Performance Optimization", desc: "List virtualization, Reanimated gestures, Hermes profiling, and bundle cleanup for existing React Native apps.", icon: "zap" },
      { title: "EAS / CI-CD Release Pipelines", desc: "Automated builds, staged testing, and compliant over-the-air hotfix workflows.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Native Gesture & Animation Smoothness", desc: "React Native Reanimated and Gesture Handler running fluidly on the native UI thread.", tag: "UI Fluidity" },
      { title: "Offline & Caching Resilience", desc: "TanStack Query persistence and MMKV/SQLite local storage for snappy repeat loads.", tag: "Data Layer" },
      { title: "Unified Type Safety", desc: "End-to-end TypeScript contracts with your backend APIs to catch integration bugs early.", tag: "Reliability" },
      { title: "Automated Testing Suite", desc: "Jest unit tests, React Native Testing Library, and Detox/Maestro E2E flows.", tag: "QA" },
    ],
    industries: [
      { industry: "SaaS & B2B Platforms", useCase: "Mobile companion apps that mirror web dashboards, notifications, and approval workflows." },
      { industry: "E-Commerce & Marketplaces", useCase: "High-converting mobile shopping apps with saved carts, search filters, and wallet checkout." },
      { industry: "Fintech & Portfolio Tracking", useCase: "Real-time account views, watchlists, biometric login, and instant transaction alerts." },
      { industry: "Social & Community Apps", useCase: "Content feeds, media uploads, messaging, and push re-engagement." },
    ],
    technologies: [
      { category: "Core Stack", items: ["React Native", "TypeScript", "Expo / Bare RN", "Hermes Engine"] },
      { category: "UI & State", items: ["React Navigation", "Reanimated", "TanStack Query", "Zustand", "MMKV"] },
      { category: "Testing & Release", items: ["Jest", "Maestro", "EAS Build", "Fastlane", "Sentry"] },
    ],
    process: [
      { step: 1, name: "Architecture & Workflow Choice", desc: "Choose Expo or bare React Native setup, navigation structure, and shared web packages." },
      { step: 2, name: "Mobile UX & Design System", desc: "Translate user journeys into clean mobile screens with native platform touches." },
      { step: 3, name: "Iterative TypeScript Delivery", desc: "Build features, state management, and native integrations in transparent sprints." },
      { step: 4, name: "Real-Device QA & Profiling", desc: "Audit frame rates, memory usage, deep links, and offline edge cases on iOS and Android." },
      { step: 5, name: "Store Release & Maintenance", desc: "Publish to both stores and maintain dependencies, OS upgrades, and new features." },
    ],
    whyChoose: [
      { title: "Full-Stack TypeScript Synergy", desc: "Seamless coordination between React/Next.js web apps, Node.js APIs, and React Native mobile apps." },
      { title: "Native-Grade Polish", desc: "We tune gestures, keyboard handling, and navigation transitions so the app feels genuinely native." },
      { title: "Clean Upgrade Path", desc: "Disciplined dependency management so React Native and OS upgrades stay smooth." },
      { title: "Transparent Engineering", desc: "Clear documentation, clean pull requests, and regular testable builds." },
    ],
    relatedProjectSlugs: ["evergreen", "baba-car-wash"],
    faqs: [
      { q: "Do you use Expo or bare React Native?", a: "We recommend Expo with custom development builds for most modern apps because it streamlines native configuration and CI/CD, while supporting bare workflows whenever custom native setups demand it." },
      { q: "Can we share code with our existing React or Next.js website?", a: "Yes. We frequently structure shared TypeScript types, API clients, and business utilities across web and mobile repositories." },
      { q: "Can you upgrade or stabilize an older React Native app?", a: "Yes. We audit dependency compatibility, upgrade React Native safely, resolve performance bottlenecks, and modernize navigation and state management." },
      { q: "Does React Native support native payments and push notifications?", a: "Yes. We integrate Stripe, Razorpay, Apple Pay, Google Pay, FCM, and APNs cleanly with native modules." },
    ],
    cta: {
      title: "Build Your React Native App with Confidence",
      description: "Connect with our engineering team to plan a fast, maintainable React Native mobile application.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=react-native",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "cross-platform": {
    slug: "cross-platform",
    title: "Cross-Platform App Development",
    subtitle: "Reach iOS, Android, and web users efficiently from one unified architecture",
    heroDescription:
      "Deliver consistent, high-performing mobile applications across multiple operating systems without duplicating engineering budgets or slowing down your product roadmap.",
    heroHighlights: ["Unified Codebase", "iOS & Android Parity", "Lower Total Ownership Cost"],
    overview: {
      whatItIs:
        "Cross-platform app development uses modern frameworks like Flutter and React Native to build applications that deploy natively to both iOS and Android from a shared codebase.",
      whyNeeded:
        "Businesses need to serve customers on both iOS and Android from day one without managing fragmented roadmaps, mismatched designs, or double maintenance overhead.",
      problemsSolved: [
        "Long delays waiting for Android or iOS versions to catch up after a launch",
        "Double QA, bug-fixing, and feature development costs across separate native teams",
        "Inconsistent user experiences and branding between platforms",
        "Difficulty choosing the right cross-platform framework for long-term scale",
      ],
      howPanaceaHelps:
        "Panacea objectively evaluates whether Flutter or React Native best fits your team and product goals, then engineers a modular, native-feeling cross-platform app backed by automated testing and dual-store publishing.",
    },
    offerings: [
      { title: "Framework Advisory & Architecture", desc: "Unbiased technical selection between Flutter and React Native based on your UI needs, integrations, and team stack.", icon: "compass" },
      { title: "Unified Mobile Engineering", desc: "Shared business logic, API integrations, and adaptive UI components targeting iOS and Android simultaneously.", icon: "layers" },
      { title: "Platform-Specific Refinements", desc: "Native navigation patterns, permission flows, and hardware bridges so each OS feels natural.", icon: "smartphone" },
      { title: "Legacy Hybrid Modernization", desc: "Migrate outdated Cordova, Ionic, or WebView apps to modern compiled cross-platform architectures.", icon: "wrench" },
      { title: "Shared CI/CD & Store Ops", desc: "Single pipeline producing signed builds for TestFlight, App Store, and Google Play.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Adaptive Design Systems", desc: "Responsive components that adjust gracefully to iOS and Android conventions and screen sizes.", tag: "Design" },
      { title: "Native SDK Interoperability", desc: "Direct integration with maps, cameras, biometrics, payments, and push notifications.", tag: "Integrations" },
      { title: "Offline-Capable Data Layers", desc: "Local persistence and background synchronization for uninterrupted user workflows.", tag: "Resilience" },
      { title: "Unified Analytics & Monitoring", desc: "Consistent event schemas and crash diagnostics across both platforms in one dashboard.", tag: "Insights" },
    ],
    industries: [
      { industry: "Startups & Digital Ventures", useCase: "Simultaneous iOS and Android launches to validate product-market fit without doubling cost." },
      { industry: "Education & Community Platforms", useCase: "Consistent learning, quiz, and communication tools across student and parent devices." },
      { industry: "Retail & On-Demand Booking", useCase: "Unified ordering, booking, and loyalty apps with synchronized promotions." },
      { industry: "Enterprise Workforce Tools", useCase: "BYOD-friendly internal apps for field inspections, approvals, and inventory tracking." },
    ],
    technologies: [
      { category: "Frameworks", items: ["Flutter", "React Native", "TypeScript", "Dart"] },
      { category: "Backend & Cloud", items: ["Node.js", "REST APIs", "GraphQL", "Firebase", "AWS"] },
      { category: "Release & QA", items: ["Fastlane", "Codemagic", "EAS Build", "Sentry", "App Store & Play Console"] },
    ],
    process: [
      { step: 1, name: "Discovery & Stack Selection", desc: "Evaluate user requirements, native hardware needs, and ideal cross-platform framework." },
      { step: 2, name: "Cross-Platform UX Design", desc: "Design clean flows that respect both iOS and Android usability expectations." },
      { step: 3, name: "Shared Core Development", desc: "Build reusable UI, state management, APIs, and platform bridges in agile sprints." },
      { step: 4, name: "Dual-Platform Testing", desc: "Verify functionality, layouts, and performance on physical iOS and Android devices." },
      { step: 5, name: "Coordinated Store Launch", desc: "Release simultaneously to both stores with unified crash and performance monitoring." },
    ],
    whyChoose: [
      { title: "Right-Fit Framework Guidance", desc: "We recommend Flutter or React Native based on your actual product goals, not one-size-fits-all habits." },
      { title: "Feature Parity by Default", desc: "Every update ships to both iOS and Android users together." },
      { title: "Native Quality Standards", desc: "We pay attention to animations, startup speed, and platform polish." },
      { title: "Scalable Long-Term Maintenance", desc: "One clean repository makes ongoing enhancements faster and more predictable." },
    ],
    relatedProjectSlugs: ["digi-akshara", "baba-car-wash", "evergreen"],
    faqs: [
      { q: "How do I decide between Flutter and React Native?", a: "Flutter excels when you want highly custom visual design and uniform rendering across devices; React Native is a great fit when your team already uses React/TypeScript and wants to share code with a web app." },
      { q: "Will a cross-platform app feel slower than a native app?", a: "When architected cleanly with Flutter or modern React Native, business, commerce, and service apps deliver smooth 60fps performance comparable to native apps." },
      { q: "Can we still add native iOS or Android features later?", a: "Yes. Both frameworks support native Swift and Kotlin modules whenever you need specialized hardware or OS integrations." },
      { q: "Does cross-platform reduce ongoing maintenance costs?", a: "Yes. Fixing bugs, updating APIs, and adding features in one codebase avoids maintaining two parallel mobile apps." },
    ],
    cta: {
      title: "Launch Across iOS & Android Faster",
      description: "Talk with our team to choose the right cross-platform stack and plan a smooth multi-platform launch.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=cross-platform",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  web: {
    slug: "web",
    title: "Web Development",
    subtitle: "Fast, secure, SEO-ready websites and web applications built for modern businesses",
    heroDescription:
      "Engineer custom websites, web applications, and e-commerce platforms that combine clean frontend architecture, reliable backend APIs, and responsive performance across every device.",
    heroHighlights: ["Modern Frontend & Backend", "SEO & Core Web Vitals", "Secure API Integrations"],
    overview: {
      whatItIs:
        "Web development covers the architecture, frontend interface engineering, backend services, database design, and deployment of business websites, customer portals, e-commerce stores, and SaaS web applications.",
      whyNeeded:
        "Your web platform is often the primary touchpoint for discovery, conversion, and daily customer operations. Slow load times, fragile plugins, or clunky mobile layouts directly erode trust and revenue.",
      problemsSolved: [
        "Slow, bloated websites that struggle in search rankings and lose mobile visitors",
        "Disconnected booking, payment, or inventory tools that require manual workarounds",
        "Security vulnerabilities and frequent breakage in template-heavy sites",
        "Web applications that fail to scale cleanly as traffic and data grow",
      ],
      howPanaceaHelps:
        "Panacea builds custom web platforms using modern React, Next.js, and Node.js architectures — prioritizing fast page loads, clean semantic SEO, secure authentication, and effortless content or operations management.",
    },
    offerings: [
      { title: "Custom Website Development", desc: "Tailored, responsive corporate and brand websites engineered for speed, clarity, and search visibility.", icon: "globe" },
      { title: "Web Applications & Portals", desc: "Interactive dashboards, customer portals, booking engines, and SaaS platforms built for everyday workflows.", icon: "layout" },
      { title: "E-Commerce & Booking Platforms", desc: "Catalog browsing, real-time availability, cart and checkout flows, and secure payment gateway integration.", icon: "zap" },
      { title: "Frontend & Backend Engineering", desc: "Clean React/Next.js interfaces paired with structured REST or GraphQL APIs and relational databases.", icon: "code" },
      { title: "Third-Party API Integrations", desc: "Connect CRMs, payment processors, analytics, email automation, and ERP tools into one seamless flow.", icon: "workflow" },
      { title: "Performance & Security Hardening", desc: "Core Web Vitals optimization, HTTPS/CSP headers, role-based access control, and automated backups.", icon: "shield" },
    ],
    capabilities: [
      { title: "Responsive Multi-Device Craft", desc: "Fluid layouts tested across desktops, laptops, tablets, and mobile browsers without awkward clipping.", tag: "Responsive" },
      { title: "Technical SEO Foundations", desc: "Server-side rendering, structured metadata, clean URLs, and fast asset delivery built in from launch.", tag: "SEO Ready" },
      { title: "Scalable API & Database Design", desc: "Normalized PostgreSQL/MySQL schemas, indexed queries, and clean service boundaries.", tag: "Architecture" },
      { title: "Secure Authentication & Roles", desc: "Protected admin panels, JWT/session security, and granular permissions for staff and customers.", tag: "Security" },
      { title: "Observability & CI/CD", desc: "Automated deployments, staging previews, and error tracking for dependable updates.", tag: "DevOps" },
    ],
    industries: [
      { industry: "Finance & Trading", useCase: "Clean market data dashboards, portfolio summaries, watchlists, and authenticated investor portals." },
      { industry: "Event Rentals & Local Commerce", useCase: "Online rental catalogs, date availability checks, online booking, and order management panels." },
      { industry: "Education & Assessment", useCase: "Digital testing portals, OMR processing workflows, student dashboards, and result publishing." },
      { industry: "B2B Services & SaaS", useCase: "Multi-user web applications, subscription billing, reporting dashboards, and customer self-service." },
    ],
    technologies: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 / CSS3"] },
      { category: "Backend", items: ["Node.js", "Express", "Python", "REST APIs", "GraphQL"] },
      { category: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma"] },
      { category: "Hosting & Performance", items: ["AWS", "Vercel", "Cloudflare CDN", "Docker", "GitHub Actions"] },
    ],
    process: [
      { step: 1, name: "Requirement Analysis", desc: "Clarify business goals, user roles, integrations, and content structure." },
      { step: 2, name: "Information Architecture & UX", desc: "Map sitemaps, wireframes, and responsive UI prototypes before coding." },
      { step: 3, name: "Frontend & Backend Build", desc: "Develop modular UI components, APIs, database models, and admin controls." },
      { step: 4, name: "QA, SEO & Security Checks", desc: "Test cross-browser compatibility, page speed, accessibility, and security headers." },
      { step: 5, name: "Deployment & Ongoing Support", desc: "Launch cleanly to production with monitoring, backups, and iterative enhancements." },
    ],
    whyChoose: [
      { title: "Clean, Maintainable Code", desc: "Modern TypeScript and modular architectures instead of fragile, hard-to-edit templates." },
      { title: "Speed & SEO Built Together", desc: "Fast rendering, optimized images, and clean metadata help pages rank and convert." },
      { title: "End-to-End Delivery", desc: "UI/UX design, frontend, backend, database, and cloud deployment handled cohesively." },
      { title: "Reliable Post-Launch Care", desc: "Structured maintenance, security patches, and feature iterations as your business grows." },
    ],
    relatedProjectSlugs: ["stox-11", "hyderabad-party-rentals", "mutual-funds", "omr-sheet"],
    faqs: [
      { q: "Do you build both marketing websites and complex web applications?", a: "Yes. We build high-speed business websites as well as full-stack web applications, customer portals, booking platforms, and custom admin dashboards." },
      { q: "Will our website be mobile-friendly and SEO-ready?", a: "Yes. Every site is built mobile-first with clean semantic HTML, structured metadata, sitemap configuration, and optimized asset loading." },
      { q: "Can you integrate payment gateways and our existing CRM or ERP?", a: "Yes. We regularly integrate Stripe, Razorpay, Salesforce, HubSpot, and custom REST/webhook APIs." },
      { q: "Will we be able to update content ourselves after launch?", a: "Yes. Depending on your needs, we can integrate a headless CMS or custom admin panel so your team can update pages, catalogs, or posts easily." },
    ],
    cta: {
      title: "Build a Faster, Stronger Web Presence",
      description: "Share your website or web application goals with our team to plan a clean, scalable implementation.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=web",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "website-development": {
    slug: "website-development",
    title: "Website Development",
    subtitle: "Custom business websites engineered for clarity, speed, and conversion",
    heroDescription:
      "Create a responsive, search-friendly website tailored around your brand positioning, customer journey, and lead generation goals — without bloated templates.",
    heroHighlights: ["Custom Responsive Design", "Fast Page Load Speed", "SEO & Lead Ready"],
    overview: {
      whatItIs:
        "Website development combines visual design, clean frontend engineering, content management, and technical SEO to deliver a dependable online presence for your business.",
      whyNeeded:
        "Prospective customers evaluate your credibility within seconds of landing on your site. A slow, outdated, or confusing website costs inquiries before a conversation even starts.",
      problemsSolved: [
        "Generic templates that look identical to competitors and fail to communicate value",
        "Poor mobile readability, broken layouts, and slow load times",
        "Hard-to-manage pages that require developer intervention for routine text updates",
        "Weak lead capture forms lacking CRM routing or analytics visibility",
      ],
      howPanaceaHelps:
        "Panacea designs and builds lightweight, custom websites using Next.js and modern CMS tooling — giving you crisp visual polish, strong Core Web Vitals, and simple content control.",
    },
    offerings: [
      { title: "Corporate & Brand Websites", desc: "Clear, authoritative multi-page websites structured to showcase services, expertise, and trust.", icon: "globe" },
      { title: "Landing Pages & Funnels", desc: "Focused campaign pages engineered for clear messaging, fast loads, and high inquiry conversion.", icon: "zap" },
      { title: "CMS-Powered Websites", desc: "Easy-to-edit content architectures so your marketing team can publish pages and articles effortlessly.", icon: "layout" },
      { title: "E-Commerce & Booking Sites", desc: "Product catalogs, inquiry or booking flows, and secure online payment integration.", icon: "layers" },
      { title: "Website Redesign & Migration", desc: "Modernize legacy websites while preserving SEO equity, URL redirects, and analytics continuity.", icon: "wrench" },
    ],
    capabilities: [
      { title: "Core Web Vitals Optimization", desc: "Compressed WebP media, clean code splitting, and minimal layout shift for snappy browsing.", tag: "Speed" },
      { title: "Search Engine Readiness", desc: "Proper heading hierarchy, Open Graph tags, XML sitemaps, and schema markup.", tag: "SEO" },
      { title: "Lead Capture & Analytics", desc: "Validated inquiry forms, spam protection, CRM webhooks, and GA4 conversion tracking.", tag: "Conversion" },
      { title: "Accessibility & Cross-Browser QA", desc: "Readable contrast, keyboard navigation, and testing across Chrome, Safari, Edge, and mobile browsers.", tag: "Quality" },
    ],
    industries: [
      { industry: "Professional & B2B Services", useCase: "Service showcases, inquiry funnels, and downloadable capability briefs." },
      { industry: "Event & Local Businesses", useCase: "Online catalogs, service areas, instant booking requests, and local SEO pages." },
      { industry: "Education & Institutions", useCase: "Program directories, admissions portals, event calendars, and parent resources." },
      { industry: "Startups & Product Companies", useCase: "Product storytelling sites, interactive feature previews, and demo request flows." },
    ],
    technologies: [
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { category: "CMS & Content", items: ["Sanity", "Strapi", "WordPress (Headless)", "Markdown / MDX"] },
      { category: "SEO & Hosting", items: ["Vercel", "AWS", "Cloudflare", "Google Analytics 4", "Schema.org"] },
    ],
    process: [
      { step: 1, name: "Goals & Sitemap Planning", desc: "Define target audiences, key pages, messaging hierarchy, and conversion goals." },
      { step: 2, name: "Visual Design & Prototyping", desc: "Craft responsive desktop and mobile mockups aligned with your brand." },
      { step: 3, name: "Frontend & CMS Build", desc: "Develop fast, clean pages, interactive sections, forms, and content models." },
      { step: 4, name: "SEO, Speed & Device QA", desc: "Verify mobile layouts, form submissions, metadata, and load performance." },
      { step: 5, name: "Launch & Handover", desc: "Configure DNS, SSL, analytics, and guide your team on managing updates." },
    ],
    whyChoose: [
      { title: "Tailored to Your Brand", desc: "Clean, original layouts designed around your actual offerings rather than rigid templates." },
      { title: "Fast & Lightweight", desc: "Modern static and server-rendered builds that load quickly on desktop and mobile." },
      { title: "Built for Lead Generation", desc: "Clear calls to action, frictionless forms, and reliable tracking out of the box." },
      { title: "Smooth Ongoing Support", desc: "Easy to extend with new pages, languages, or integrations whenever you grow." },
    ],
    relatedProjectSlugs: ["hyderabad-party-rentals", "stox-11"],
    faqs: [
      { q: "How long does a custom business website take to launch?", a: "Focused corporate websites typically take 3 to 6 weeks depending on page count, custom visuals, and CMS or integration requirements." },
      { q: "Will our existing search rankings be protected during a redesign?", a: "Yes. We map existing URLs, configure 301 redirects where needed, and preserve or improve metadata and heading structure." },
      { q: "Can we edit text and images ourselves?", a: "Yes. We can connect a user-friendly CMS or admin panel so your team can update content without touching code." },
      { q: "Do you assist with hosting, domain, and SSL setup?", a: "Yes. We handle production deployment, SSL certificates, CDN caching, and basic monitoring setup." },
    ],
    cta: {
      title: "Ready for a Modern Website Redesign?",
      description: "Tell us about your business and goals so we can plan a fast, conversion-focused website.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=website-development",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  "application-development": {
    slug: "application-development",
    title: "Application Development",
    subtitle: "Full-lifecycle web, mobile, and cloud application engineering built around your workflows",
    heroDescription:
      "Turn complex operational needs or product ideas into dependable, scalable applications — uniting intuitive interfaces, robust backend services, and secure integrations.",
    heroHighlights: ["Web & Mobile Apps", "Scalable Cloud Backends", "Full-Lifecycle Delivery"],
    overview: {
      whatItIs:
        "Application development spans the complete engineering lifecycle for customer-facing and internal software applications across web, mobile, and cloud platforms.",
      whyNeeded:
        "Off-the-shelf tools rarely fit every operational rule, compliance need, or customer experience goal. Custom applications remove manual bottlenecks and create durable business capabilities.",
      problemsSolved: [
        "Manual spreadsheets and disconnected tools slowing down daily operations",
        "Customer workflows fragmented across incompatible web and mobile channels",
        "Legacy applications that are expensive to modify or unable to integrate with modern APIs",
        "Lack of real-time reporting and role-based operational visibility",
      ],
      howPanaceaHelps:
        "Panacea partners with you from discovery and architecture through UI/UX design, full-stack development, automated testing, cloud deployment, and long-term maintenance.",
    },
    offerings: [
      { title: "Customer-Facing Applications", desc: "Intuitive web and mobile apps built for high engagement, self-service workflows, and secure payments.", icon: "smartphone" },
      { title: "Internal Operations Platforms", desc: "Custom admin portals, scheduling tools, inventory dashboards, and approval workflows.", icon: "layout" },
      { title: "API & Microservices Backends", desc: "Structured, documented backend services designed for reliability, security, and third-party connectivity.", icon: "server" },
      { title: "Application Modernization", desc: "Re-architect legacy systems into modular, cloud-ready applications with minimal disruption.", icon: "wrench" },
      { title: "Continuous QA & Support", desc: "Automated test suites, observability, and structured post-launch release cycles.", icon: "shield" },
    ],
    capabilities: [
      { title: "Modular Full-Stack Architecture", desc: "Clean separation of frontend, APIs, and data layers so features evolve cleanly over time.", tag: "Scalability" },
      { title: "Role-Based Access & Auditability", desc: "Fine-grained user permissions, secure authentication, and traceable activity logs.", tag: "Governance" },
      { title: "Real-Time Data & Notifications", desc: "Live status updates, webhooks, email/SMS alerts, and push notifications.", tag: "Connectivity" },
      { title: "Automated CI/CD Delivery", desc: "Repeatable staging and production pipelines with automated checks before every release.", tag: "DevOps" },
    ],
    industries: [
      { industry: "Education & Childcare", useCase: "Attendance, parent communication, billing, and digital learning management applications." },
      { industry: "Finance & Investments", useCase: "Client portfolio portals, market dashboards, and reporting workflows." },
      { industry: "Property & Operations", useCase: "Multi-role management apps for staff, tenants, and service vendors." },
      { industry: "Events & Service Businesses", useCase: "End-to-end catalog, scheduling, dispatch, and billing applications." },
    ],
    technologies: [
      { category: "Frontend & Mobile", items: ["React", "Next.js", "Flutter", "React Native", "TypeScript"] },
      { category: "Backend", items: ["Node.js", "Python", "Java / Spring Boot", "REST", "GraphQL"] },
      { category: "Data & Cloud", items: ["PostgreSQL", "MongoDB", "Redis", "AWS", "Docker"] },
    ],
    process: [
      { step: 1, name: "Discovery & Scope", desc: "Map workflows, user roles, integrations, and prioritized MVP or release milestones." },
      { step: 2, name: "System Architecture", desc: "Design data models, API contracts, security controls, and cloud infrastructure." },
      { step: 3, name: "UI/UX Prototyping", desc: "Validate screens and user journeys with clickable prototypes before full build." },
      { step: 4, name: "Agile Engineering", desc: "Deliver working increments in structured sprints with regular reviews." },
      { step: 5, name: "QA, Launch & Evolution", desc: "Execute thorough testing, deploy cleanly, and support ongoing enhancements." },
    ],
    whyChoose: [
      { title: "Aligned to Real Workflows", desc: "We model software around how your users and teams actually operate." },
      { title: "Clean Engineering Discipline", desc: "Type-safe code, documented APIs, and automated testing reduce long-term technical debt." },
      { title: "Flexible Engagement", desc: "Launch an initial MVP fast and expand modules iteratively as adoption grows." },
      { title: "Unified Cross-Functional Team", desc: "Designers, frontend, mobile, backend, QA, and cloud engineers collaborating seamlessly." },
    ],
    relatedProjectSlugs: ["child-care-management", "bov", "omr-sheet", "evergreen"],
    faqs: [
      { q: "Can you build both the web admin portal and mobile apps together?", a: "Yes. We frequently build unified systems where web dashboards, customer portals, and mobile apps share one secure backend." },
      { q: "How do you keep a custom application project on schedule?", a: "We break delivery into clear milestone sprints with demos at every stage so priorities and progress remain transparent." },
      { q: "Will we own the source code and intellectual property?", a: "Yes. All custom code and project deliverables built for your engagement belong to you upon completion as per agreement." },
      { q: "Can you integrate our new application with existing databases or ERPs?", a: "Yes. We design clean API bridges, webhooks, or sync jobs to connect with your current systems." },
    ],
    cta: {
      title: "Turn Your Application Idea Into Production Software",
      description: "Share your operational goals or product concept with our engineering team to map out the right build.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=application-development",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  custom: {
    slug: "custom",
    title: "Custom Software Development",
    subtitle: "Bespoke software engineered around your exact business rules and operational scale",
    heroDescription:
      "Build tailored software platforms that eliminate manual workarounds, connect siloed systems, and give your organization complete control over features, security, and future evolution.",
    heroHighlights: ["Tailored Architecture", "System Integrations", "Full Code Ownership"],
    overview: {
      whatItIs:
        "Custom software development designs and builds dedicated applications specifically for your organization's processes, data models, compliance needs, and user roles.",
      whyNeeded:
        "Generic SaaS subscriptions often force teams to bend their processes around rigid templates while paying escalating per-seat fees. Custom software fits your operations directly.",
      problemsSolved: [
        "Error-prone spreadsheet workflows bridging gaps between off-the-shelf tools",
        "Rigid third-party software that cannot support unique pricing, approval, or reporting rules",
        "Data trapped in isolated legacy applications without modern API access",
        "Rising recurring license costs that scale poorly with team growth",
      ],
      howPanaceaHelps:
        "Panacea translates complex operational requirements into clean, modular custom software — combining thoughtful UX, resilient backend engineering, seamless integrations, and long-term support.",
    },
    offerings: [
      { title: "Bespoke Web & SaaS Systems", desc: "Custom multi-user platforms engineered around your exact domain logic and reporting needs.", icon: "code" },
      { title: "Workflow & Process Automation", desc: "Replace repetitive manual handoffs with rule-driven approvals, notifications, and audit trails.", icon: "workflow" },
      { title: "Legacy System Modernization", desc: "Incrementally rebuild outdated desktop or monolithic tools into secure, cloud-ready web applications.", icon: "wrench" },
      { title: "Custom API & Data Connectors", desc: "Unify accounting, CRM, ERP, payment, and logistics tools through reliable middleware.", icon: "database" },
      { title: "Reporting & Analytics Portals", desc: "Role-based dashboards that surface real-time operational KPIs without manual exports.", icon: "barChart" },
    ],
    capabilities: [
      { title: "Domain-Driven Data Modeling", desc: "Clean relational and document schemas designed around your real operational entities.", tag: "Data Design" },
      { title: "Granular Permissions & Security", desc: "Role-based access control, SSO support, encrypted storage, and detailed audit logs.", tag: "Security" },
      { title: "Extensible Modular Codebase", desc: "Well-documented services that allow new modules and integrations to be added cleanly.", tag: "Maintainability" },
      { title: "Automated Testing & CI/CD", desc: "Regression suites and staging environments that keep updates safe and predictable.", tag: "Reliability" },
    ],
    industries: [
      { industry: "Childcare & Education", useCase: "Unified enrollment, attendance tracking, staff scheduling, and automated parent billing systems." },
      { industry: "Finance & Brokerage", useCase: "Custom portfolio analytics, client reporting portals, and compliance workflow tools." },
      { industry: "Logistics & Rentals", useCase: "Inventory availability engines, dispatch scheduling, and automated invoicing platforms." },
      { industry: "Enterprise Operations", useCase: "Internal resource planning, vendor portals, and cross-department approval systems." },
    ],
    technologies: [
      { category: "Backend", items: ["Node.js", "Python", "Java / Spring Boot", ".NET", "GraphQL / REST"] },
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Data & Infra", items: ["PostgreSQL", "MySQL", "Redis", "AWS", "Docker", "Kubernetes"] },
    ],
    process: [
      { step: 1, name: "Operational Discovery", desc: "Shadow workflows, document pain points, and define measurable software goals." },
      { step: 2, name: "Architecture & Data Design", desc: "Plan system modules, integrations, security boundaries, and release phases." },
      { step: 3, name: "UX Wireframes & Validation", desc: "Verify screens and daily workflows with actual end users before coding." },
      { step: 4, name: "Iterative Engineering", desc: "Build and demo functional modules in structured sprints." },
      { step: 5, name: "UAT, Migration & Rollout", desc: "Execute user acceptance testing, safe data migration, and team onboarding." },
      { step: 6, name: "Support & Enhancement", desc: "Provide ongoing monitoring, maintenance, and phase-two feature delivery." },
    ],
    whyChoose: [
      { title: "Zero Unnecessary Bloat", desc: "Every module is built to solve an actual operational need cleanly and efficiently." },
      { title: "Seamless Integration Mindset", desc: "Designed to coexist and exchange data smoothly with your existing software stack." },
      { title: "Predictable Milestone Delivery", desc: "Phased rollouts let teams adopt value early instead of waiting for a monolithic release." },
      { title: "Long-Term Partnership", desc: "Clean documentation and ongoing support ensure your software stays reliable for years." },
    ],
    relatedProjectSlugs: ["bov", "child-care-management", "omr-sheet"],
    faqs: [
      { q: "When does custom software make more sense than off-the-shelf SaaS?", a: "Custom software pays off when your workflows are a competitive advantage, when you are stitching together multiple disconnected tools, or when per-seat SaaS costs and limitations hold your operations back." },
      { q: "Can we roll out custom software in phases?", a: "Yes. We recommend launching the highest-impact core modules first, gathering real team feedback, and expanding iteratively." },
      { q: "How do you handle migrating data from our spreadsheets or old system?", a: "We write validated migration scripts, run test imports in staging, and verify data integrity before production cutover." },
      { q: "Do you provide documentation and training for our team?", a: "Yes. We deliver technical documentation, admin guides, and onboarding walkthroughs so your staff can adopt the system smoothly." },
    ],
    cta: {
      title: "Engineer Software That Fits Your Business",
      description: "Tell us about the workflows you want to streamline and let our architects propose a clear custom solution.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=custom",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  cms: {
    slug: "cms",
    title: "CMS & E-Commerce Development",
    subtitle: "Flexible content platforms and conversion-focused online stores built to scale",
    heroDescription:
      "Empower your marketing and merchandising teams with fast, easy-to-manage CMS websites and custom e-commerce storefronts engineered for smooth checkout and clean catalog control.",
    heroHighlights: ["Headless & Classic CMS", "Custom Storefronts", "Secure Checkout Flows"],
    overview: {
      whatItIs:
        "CMS and e-commerce development combines intuitive content and catalog management with high-speed storefronts, inventory tracking, and secure payment processing.",
      whyNeeded:
        "Teams need to publish landing pages, update product catalogs, and run promotions quickly without waiting on developers — while shoppers expect instant page loads and frictionless checkout.",
      problemsSolved: [
        "Slow plugin-heavy storefronts that lose shoppers at product pages and checkout",
        "Rigid CMS templates that block marketing teams from launching new layouts",
        "Inventory, pricing, or order mismatches between online stores and back-office tools",
        "Security vulnerabilities from unmaintained third-party extensions",
      ],
      howPanaceaHelps:
        "Panacea builds clean Shopify, WooCommerce, and headless CMS/commerce architectures paired with modern Next.js storefronts, custom checkout integrations, and crisp editorial workflows.",
    },
    offerings: [
      { title: "Headless CMS Architecture", desc: "Structured content modeling in Sanity or Strapi paired with blazing-fast Next.js frontends.", icon: "layout" },
      { title: "Custom E-Commerce Storefronts", desc: "Fast product discovery, smart filtering, wishlists, and mobile-first shopping experiences.", icon: "globe" },
      { title: "Shopify & WooCommerce Solutions", desc: "Custom themes, app integrations, checkout optimization, and store migrations.", icon: "layers" },
      { title: "Payments, Tax & Shipping APIs", desc: "Reliable integration with Stripe, Razorpay, shipping carriers, and automated invoicing.", icon: "lock" },
      { title: "Catalog & ERP Synchronization", desc: "Keep stock levels, SKUs, pricing, and order status aligned with warehouse or ERP systems.", icon: "database" },
    ],
    capabilities: [
      { title: "Editorial Independence", desc: "Visual previews, scheduled publishing, and reusable content blocks for non-technical editors.", tag: "Content Ops" },
      { title: "High-Conversion Checkout", desc: "Streamlined guest checkout, saved addresses, promo codes, and multi-mode payments.", tag: "Commerce" },
      { title: "SEO-Friendly Product & Content URLs", desc: "Structured product schema, canonical tags, and fast image delivery for organic discovery.", tag: "SEO" },
      { title: "Security & PCI Hygiene", desc: "Tokenized payment gateways, hardened admin access, and minimal third-party plugin bloat.", tag: "Security" },
    ],
    industries: [
      { industry: "Direct-to-Consumer & Retail", useCase: "Branded online stores with variant catalogs, promotions, and streamlined checkout." },
      { industry: "Event & Equipment Rentals", useCase: "Online rental catalogs with availability calendars, deposit payments, and order management." },
      { industry: "Publishing & Media", useCase: "Multi-author editorial workflows, category hubs, and fast article rendering." },
      { industry: "B2B Wholesale & Distribution", useCase: "Tiered customer pricing, bulk ordering portals, and quote-to-order workflows." },
    ],
    technologies: [
      { category: "CMS Platforms", items: ["Sanity", "Strapi", "WordPress", "Contentful"] },
      { category: "E-Commerce", items: ["Shopify", "WooCommerce", "Medusa", "Custom Next.js Commerce"] },
      { category: "Payments & Search", items: ["Stripe", "Razorpay", "Algolia", "PostgreSQL", "Cloudflare"] },
    ],
    process: [
      { step: 1, name: "Catalog & Content Modeling", desc: "Define product types, content blocks, editorial roles, and checkout requirements." },
      { step: 2, name: "Storefront UX Design", desc: "Design clear navigation, product pages, cart drawers, and mobile checkout flows." },
      { step: 3, name: "CMS & Commerce Engineering", desc: "Configure CMS schemas, storefront UI, payments, shipping, and integrations." },
      { step: 4, name: "Checkout & Load QA", desc: "Test payments, tax/shipping rules, inventory updates, and mobile speed." },
      { step: 5, name: "Launch & Editor Training", desc: "Deploy to production and walk your team through daily catalog and content workflows." },
    ],
    whyChoose: [
      { title: "Speed Without Sacrificing Control", desc: "Editors get flexible publishing tools while visitors enjoy sub-second storefront speed." },
      { title: "Minimal Plugin Bloat", desc: "Clean native integrations reduce breakage and security maintenance." },
      { title: "Conversion-Focused UX", desc: "Clear product presentation, intuitive filters, and frictionless mobile checkout." },
      { title: "Built to Scale", desc: "Ready for growing SKU counts, multi-currency needs, and seasonal traffic spikes." },
    ],
    relatedProjectSlugs: ["hyderabad-party-rentals"],
    faqs: [
      { q: "Should we choose a headless CMS or a traditional platform like WordPress or Shopify?", a: "Shopify and WordPress work great for rapid standard setups, while a headless CMS with Next.js gives superior speed, custom design freedom, and omnichannel content reuse. We help you pick the right fit." },
      { q: "Can you migrate our products and blog posts from an older store?", a: "Yes. We migrate products, categories, customers, and content cleanly while preserving SEO URLs and redirects." },
      { q: "Which payment gateways can you integrate?", a: "We integrate Stripe, Razorpay, PayPal, UPI, and regional banking gateways based on your target markets." },
      { q: "Will our team be able to manage products and pages without developer help?", a: "Yes. We design clean editorial dashboards and provide hands-on handover guidance." },
    ],
    cta: {
      title: "Upgrade Your CMS or Online Storefront",
      description: "Let's discuss your catalog, content workflows, and conversion goals to build a faster platform.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=cms",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  enterprise: {
    slug: "enterprise",
    title: "Enterprise Solutions",
    subtitle: "Resilient, secure software systems built for multi-department scale and governance",
    heroDescription:
      "Architect and deliver mission-critical enterprise platforms that unify complex workflows, enforce role-based security, and integrate reliably across your existing IT landscape.",
    heroHighlights: ["High-Reliability Systems", "RBAC & Audit Governance", "Enterprise Integrations"],
    overview: {
      whatItIs:
        "Enterprise software development builds large-scale operational platforms, internal portals, and integrated business systems engineered for high concurrency, strict security, and long-term governance.",
      whyNeeded:
        "Growing organizations outgrow departmental spreadsheets and point solutions. Enterprise systems create a single source of truth across leadership, operations, finance, and field teams.",
      problemsSolved: [
        "Data silos across departments causing inconsistent reporting and delayed decisions",
        "Manual compliance tracking and lack of traceable approval audit trails",
        "Legacy software unable to support multi-branch operations or modern SSO security",
        "Fragile point-to-point scripts connecting ERP, CRM, and billing systems",
      ],
      howPanaceaHelps:
        "Panacea designs modular enterprise architectures with clear domain boundaries, automated testing, SSO and RBAC security, and structured rollout plans that minimize operational disruption.",
    },
    offerings: [
      { title: "Enterprise Web Portals", desc: "Centralized portals for employees, partners, vendors, and multi-branch operations.", icon: "layout" },
      { title: "Multi-Tenant Platforms", desc: "Isolated, configurable workspaces supporting multiple business units, regions, or enterprise clients.", icon: "layers" },
      { title: "Enterprise System Integration", desc: "Reliable API gateways, event queues, and connectors across ERP, CRM, HR, and finance tools.", icon: "workflow" },
      { title: "Identity, Security & Compliance", desc: "SSO (SAML/OIDC), granular RBAC, encryption at rest and in transit, and full audit logging.", icon: "shield" },
      { title: "Legacy Re-Architecture", desc: "Phased modernization of monolithic systems into maintainable cloud-native services.", icon: "server" },
    ],
    capabilities: [
      { title: "High-Availability Architecture", desc: "Redundant cloud deployments, load balancing, and automated failover planning.", tag: "Reliability" },
      { title: "Audit Trails & Governance", desc: "Comprehensive change history, approval chains, and exportable compliance reports.", tag: "Compliance" },
      { title: "Executive Analytics & Reporting", desc: "Cross-branch operational dashboards with role-scoped visibility and scheduled exports.", tag: "Visibility" },
      { title: "Zero-Disruption Rollouts", desc: "Phased deployment, staging validation, and structured UAT for smooth organizational adoption.", tag: "Delivery" },
    ],
    industries: [
      { industry: "Multi-Center Education & Childcare", useCase: "Centralized administration across branches with unified attendance, billing, and compliance tracking." },
      { industry: "Financial Services", useCase: "Secure client portals, portfolio oversight, and governed approval workflows." },
      { industry: "Real Estate & Property Groups", useCase: "Portfolio-wide maintenance, lease operations, and vendor management systems." },
      { industry: "Manufacturing & Distribution", useCase: "Order orchestration, inventory visibility, and dealer/partner self-service portals." },
    ],
    technologies: [
      { category: "Architecture & Backend", items: ["Node.js", "Java / Spring Boot", ".NET", "Python", "Microservices"] },
      { category: "Frontend", items: ["Next.js", "React", "TypeScript", "Design Systems"] },
      { category: "Data & Messaging", items: ["PostgreSQL", "SQL Server", "Redis", "Kafka / SQS"] },
      { category: "Cloud & Identity", items: ["AWS", "Azure", "Docker", "Kubernetes", "OAuth 2.0 / SAML"] },
    ],
    process: [
      { step: 1, name: "Stakeholder & Systems Audit", desc: "Map organizational workflows, legacy systems, security policies, and integration points." },
      { step: 2, name: "Enterprise Blueprint", desc: "Define modular architecture, data governance, SSO/RBAC model, and phased roadmap." },
      { step: 3, name: "UX & Role Prototyping", desc: "Validate tailored interfaces for admins, managers, and operational staff." },
      { step: 4, name: "Modular Development & Integration", desc: "Build services and connectors with continuous automated testing." },
      { step: 5, name: "Security Review & UAT", desc: "Conduct load testing, security verification, and department-level UAT." },
      { step: 6, name: "Phased Launch & SLA Support", desc: "Execute controlled rollout, staff enablement, and ongoing enterprise support." },
    ],
    whyChoose: [
      { title: "Built for Governance & Scale", desc: "Security, auditability, and multi-role access are foundational rather than afterthoughts." },
      { title: "Pragmatic Phased Delivery", desc: "Deliver usable milestones early to reduce organizational risk and speed up ROI." },
      { title: "Clean Integration Architecture", desc: "Well-documented APIs and resilient data flows keep connected systems dependable." },
      { title: "Dedicated Engineering Support", desc: "Clear SLAs, observability, and structured release management post-launch." },
    ],
    relatedProjectSlugs: ["bov", "child-care-management"],
    faqs: [
      { q: "Can you integrate with our existing ERP, CRM, or Active Directory / SSO?", a: "Yes. We regularly integrate with SAML/OIDC identity providers, Salesforce, SAP/ERP APIs, and internal enterprise databases." },
      { q: "How do you avoid disrupting ongoing operations during modernization?", a: "We use phased rollouts and strangler-fig migration patterns so legacy systems keep running safely while new modules go live incrementally." },
      { q: "How do you approach data security and access control?", a: "We implement role-based permissions, encrypted transit and storage, audit logging, and regular dependency and vulnerability checks." },
      { q: "Do you provide long-term post-launch support?", a: "Yes. We offer structured maintenance, monitoring, and continuous enhancement retainers." },
    ],
    cta: {
      title: "Modernize Your Enterprise Systems",
      description: "Connect with our solution architects to discuss your integration, governance, and scalability roadmap.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=enterprise",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  testing: {
    slug: "testing",
    title: "Software Testing & QA",
    subtitle: "Structured manual and automated quality assurance that protects every release",
    heroDescription:
      "Catch defects before your users do. Our QA engineers combine automated test suites, cross-device verification, API validation, and performance testing so every deployment ships with confidence.",
    heroHighlights: ["Automated E2E & API QA", "Cross-Device Verification", "Performance & Security Checks"],
    overview: {
      whatItIs:
        "Software testing and quality assurance systematically validates functionality, usability, API contracts, performance under load, and security hygiene across web and mobile applications.",
      whyNeeded:
        "Production bugs erode customer trust, disrupt revenue flows like checkout or onboarding, and consume expensive emergency engineering hours.",
      problemsSolved: [
        "Recurring regressions whenever new features are shipped to production",
        "Broken layouts or crashes on specific mobile devices and browsers",
        "Slowdowns and timeouts during peak traffic or heavy data loads",
        "Slow manual release sign-offs that bottleneck agile sprint velocity",
      ],
      howPanaceaHelps:
        "Panacea embeds structured test planning and CI-integrated automation directly into your delivery workflow — combining exploratory human testing with repeatable automated regression suites.",
    },
    offerings: [
      { title: "Functional & Regression QA", desc: "Thorough test cases covering critical user journeys, edge cases, and release-to-release stability.", icon: "checkCircle" },
      { title: "Test Automation Engineering", desc: "Maintainable Playwright, Cypress, and Appium suites wired directly into your CI/CD pipeline.", icon: "zap" },
      { title: "API & Integration Testing", desc: "Automated contract, payload, auth, and error-handling validation across REST and GraphQL services.", icon: "code" },
      { title: "Performance & Load Testing", desc: "Simulated concurrency and stress testing to identify database and API bottlenecks before launch.", icon: "barChart" },
      { title: "Mobile & Cross-Browser Testing", desc: "Verification across iOS, Android, Chrome, Safari, Edge, and responsive screen sizes.", icon: "smartphone" },
      { title: "Security & Accessibility Audits", desc: "OWASP baseline checks, auth boundary testing, and WCAG usability verification.", icon: "shield" },
    ],
    capabilities: [
      { title: "CI-Integrated Automation", desc: "Automated smoke and regression checks running on every pull request and staging deploy.", tag: "Automation" },
      { title: "Clear Defect Reporting", desc: "Reproducible bug reports with steps, environment details, network logs, and severity prioritization.", tag: "Clarity" },
      { title: "Shift-Left Test Planning", desc: "Reviewing acceptance criteria early in sprint planning to prevent ambiguity before coding starts.", tag: "Prevention" },
      { title: "Release Readiness Sign-Off", desc: "Structured go/no-go test coverage summaries so stakeholders launch with full visibility.", tag: "Confidence" },
    ],
    industries: [
      { industry: "Fintech & E-Commerce", useCase: "Zero-tolerance validation of checkout, payments, balances, and transactional integrity." },
      { industry: "SaaS & Enterprise Platforms", useCase: "Automated multi-role regression suites protecting rapid weekly or bi-weekly releases." },
      { industry: "Healthcare & EdTech", useCase: "Cross-device accessibility, data privacy checks, and reliable assessment/booking flows." },
      { industry: "Mobile Consumer Apps", useCase: "Real-device compatibility, offline recovery, push notification, and OS upgrade QA." },
    ],
    technologies: [
      { category: "Web Automation", items: ["Playwright", "Cypress", "Selenium", "Jest", "Vitest"] },
      { category: "Mobile QA", items: ["Appium", "Maestro", "XCUITest", "Espresso", "BrowserStack"] },
      { category: "API & Load", items: ["Postman", "Newman", "k6", "JMeter", "OWASP ZAP"] },
    ],
    process: [
      { step: 1, name: "QA Audit & Test Strategy", desc: "Review product architecture, critical user flows, risk areas, and release cadence." },
      { step: 2, name: "Test Plan & Case Design", desc: "Author clear functional, boundary, and negative test scenarios." },
      { step: 3, name: "Manual & Exploratory Execution", desc: "Validate UX polish, real-device behavior, and edge cases humans catch best." },
      { step: 4, name: "Automation & CI Wiring", desc: "Automate high-value regression and API suites into your build pipeline." },
      { step: 5, name: "Performance & Sign-Off Reporting", desc: "Deliver clear coverage metrics, resolved defect tracking, and release readiness reports." },
    ],
    whyChoose: [
      { title: "Balanced Manual + Automated QA", desc: "Automation guards speed and regressions while skilled QA engineers catch subtle UX issues." },
      { title: "Developer-Friendly Reports", desc: "Crisp reproduction steps and logs help engineers fix defects quickly without back-and-forth." },
      { title: "Seamless Team Integration", desc: "Works smoothly inside your Jira, GitHub, GitLab, or Slack workflows." },
      { title: "Flexible QA Engagement", desc: "Available for pre-launch audits, ongoing sprint QA, or building automation from scratch." },
    ],
    faqs: [
      { q: "Can you test an application built by another team?", a: "Yes. We frequently perform independent QA audits, pre-launch verification, and ongoing regression testing for existing products." },
      { q: "Should everything be automated from day one?", a: "No. We prioritize automating stable, high-impact core flows (auth, checkout, APIs) while using manual exploratory testing for fast-changing UI and visual polish." },
      { q: "Do you test on real mobile devices?", a: "Yes. We verify mobile apps across physical devices and device clouds covering major iOS and Android screen sizes and OS versions." },
      { q: "How do you report bugs and test coverage?", a: "We log structured tickets directly in your issue tracker with screenshots, videos, steps to reproduce, and severity ratings." },
    ],
    cta: {
      title: "Ship Every Release with Higher Confidence",
      description: "Talk to our QA team to set up structured testing, automation, or a pre-launch quality audit.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=testing",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },

  maintenance: {
    slug: "maintenance",
    title: "Maintenance & Support",
    subtitle: "Proactive application care, security updates, and continuous improvements after launch",
    heroDescription:
      "Keep your websites, mobile apps, and cloud platforms fast, secure, and up to date with structured monitoring, timely bug resolution, dependency upgrades, and planned enhancements.",
    heroHighlights: ["Proactive Monitoring", "Security & OS Updates", "Ongoing Enhancements"],
    overview: {
      whatItIs:
        "Software maintenance and support provides ongoing technical stewardship after launch — covering uptime monitoring, bug fixes, security patching, framework/OS upgrades, and incremental feature work.",
      whyNeeded:
        "Software degrades when left unattended. Browser updates, mobile OS releases, third-party API deprecations, and security advisories require steady, proactive attention.",
      problemsSolved: [
        "Unexpected downtime or broken integrations discovered by customers instead of alerts",
        "Security vulnerabilities accumulating in outdated packages and dependencies",
        "Mobile apps breaking or losing store compliance after annual iOS and Android releases",
        "Slow degradation in page speed and database query performance as data grows",
      ],
      howPanaceaHelps:
        "Panacea provides structured maintenance plans with clear response workflows, automated health alerts, regular dependency hygiene, and dedicated engineering hours for steady improvements.",
    },
    offerings: [
      { title: "Uptime & Error Monitoring", desc: "Automated health checks, crash diagnostics, and alert routing to catch issues early.", icon: "barChart" },
      { title: "Security & Dependency Patching", desc: "Routine framework, library, SSL, and server security updates verified in staging before release.", icon: "shield" },
      { title: "Bug Fixes & Root-Cause Resolution", desc: "Structured triage and clean fixes that resolve underlying causes rather than temporary patches.", icon: "wrench" },
      { title: "Performance Optimization", desc: "Database query tuning, caching improvements, and frontend asset optimization as usage grows.", icon: "zap" },
      { title: "Mobile OS & API Compatibility", desc: "Keep iOS, Android, and third-party gateway integrations compliant with latest platform changes.", icon: "smartphone" },
      { title: "Incremental Feature Delivery", desc: "Planned monthly enhancements, UX refinements, and new integrations on a predictable cadence.", icon: "rocket" },
    ],
    capabilities: [
      { title: "Staging-First Release Safety", desc: "Every patch and upgrade is tested in staging before touching your live environment.", tag: "Safety" },
      { title: "Backup & Recovery Verification", desc: "Scheduled database backups and periodic restore checks for operational peace of mind.", tag: "Resilience" },
      { title: "Transparent Monthly Reporting", desc: "Clear summaries of resolved tickets, uptime health, updates applied, and recommendations.", tag: "Visibility" },
      { title: "Smooth Codebase Onboarding", desc: "Structured takeover process even if your application was originally developed elsewhere.", tag: "Continuity" },
    ],
    industries: [
      { industry: "E-Commerce & Booking Platforms", useCase: "Peak-season reliability, payment gateway updates, and continuous checkout monitoring." },
      { industry: "SaaS & B2B Portals", useCase: "Predictable bug triage, dependency upgrades, and steady customer-requested enhancements." },
      { industry: "Education & Healthcare Apps", useCase: "Annual mobile OS compatibility updates, security patching, and uninterrupted term/clinic access." },
      { industry: "Corporate Websites", useCase: "CMS updates, uptime monitoring, speed tuning, and timely landing page updates." },
    ],
    technologies: [
      { category: "Platforms Supported", items: ["Next.js / React", "Node.js", "Flutter / React Native", "iOS / Android", "WordPress / Shopify"] },
      { category: "Monitoring & Ops", items: ["Sentry", "Datadog", "CloudWatch", "UptimeRobot", "GitHub Actions"] },
      { category: "Databases & Cloud", items: ["PostgreSQL", "MySQL", "MongoDB", "AWS", "Vercel"] },
    ],
    process: [
      { step: 1, name: "Technical Health Audit", desc: "Review repository structure, hosting, dependencies, backups, and open issues." },
      { step: 2, name: "Monitoring & Safeguards Setup", desc: "Configure uptime alerts, error tracking, staging pipelines, and backup verification." },
      { step: 3, name: "Stabilization & Patching", desc: "Clear priority backlog bugs and bring security dependencies up to date." },
      { step: 4, name: "Ongoing Triage & Updates", desc: "Handle incoming support tickets, OS/API updates, and scheduled enhancements." },
      { step: 5, name: "Periodic Health Reviews", desc: "Share regular performance, security, and roadmap recommendations." },
    ],
    whyChoose: [
      { title: "Proactive Over Reactive", desc: "We monitor health and update dependencies before small issues turn into outages." },
      { title: "Predictable Support Structure", desc: "Clear communication channels, ticket prioritization, and transparent monthly summaries." },
      { title: "Full-Stack Bench", desc: "Access to frontend, mobile, backend, QA, and cloud specialists under one maintenance plan." },
      { title: "Clean Handover & Documentation", desc: "We document fixes and infrastructure clearly so your business never loses institutional knowledge." },
    ],
    faqs: [
      { q: "Can you maintain an app or website that Panacea did not originally build?", a: "Yes. We start with a short technical audit to understand the codebase, hosting, and dependencies before transitioning into ongoing support." },
      { q: "Does maintenance include small feature updates as well as bug fixes?", a: "Yes. Our retainers can combine proactive monitoring, bug fixes, security updates, and allocated hours for ongoing feature improvements." },
      { q: "How do you prevent updates from breaking live features?", a: "We test dependency upgrades and code changes in a staging environment with regression checks before deploying to production." },
      { q: "How do we report issues or request changes?", a: "You get a dedicated communication channel and issue tracker where every request is logged, prioritized, and tracked through resolution." },
    ],
    cta: {
      title: "Keep Your Digital Products Reliable & Secure",
      description: "Discuss your current stack and support needs with our team to set up a dependable maintenance plan.",
      primaryLabel: "Get Started",
      primaryHref: "/contact?service=maintenance",
      secondaryLabel: "View All Services",
      secondaryHref: "/services",
    },
  },
};
