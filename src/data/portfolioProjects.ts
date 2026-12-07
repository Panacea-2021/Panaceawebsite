export type PortfolioProject = {
  name: string;
  slug: string;
  category: string;
  image?: string;
  heroImage: string;
  aboutImage: string;
  cardImage?: string;
  overview?: string;
  industry?: string;
  solution?: string;
  role?: string;
  technologies?: string[];
  developmentPartner?: string;
  website?: string;
  features?: string[];
  problem?: string;
  problemDetail?: string;
  solutionDetail?: string;
  challenges?: { title: string; desc: string }[];
  solutionHighlights?: { title: string; desc: string }[];
  screens?: { src: string; caption: string }[];
  businessContext?: string;
  objectives?: string[];
  approach?: string;
  architecture?: string;
  uiux?: string;
  development?: string;
  security?: string;
  results?: string;
  futureScope?: string[];
  panaceaRole?: string;
  faqs?: { q: string; a: string }[];
};

export const portfolioProjects: PortfolioProject[] = [
  {
    name: "STOX 11",
    slug: "stox-11",
    category: "Web Development",
    image: "/portfolio/stox-11.svg",
    heroImage: "/portfolio/hero-photos/stox-11.webp",
    aboutImage: "/portfolio/about-photos/stox-11.webp",
    cardImage: "/portfolio/card-visuals/stox-11.png",
    overview: "STOX 11 is a web-based project delivered by Panacea IT Services in the financial and trading domain. It represents Panacea's work on stock market and trading-focused digital products, with an emphasis on presenting financial data through a clean, usable web interface.",
    industry: "Finance",
    solution: "Panacea designed and delivered a web development solution for STOX 11.",
    problem: "Investors and traders need a reliable way to view market information, track portfolios, and make informed decisions without switching between multiple tools.",
    problemDetail: "Financial users often struggle with fragmented market data, delayed updates, and cluttered interfaces that make it difficult to monitor investments efficiently. A dedicated web platform is useful to consolidate market overview, portfolio tracking, and watchlist management into a single, readable experience.",
    solutionDetail: "Panacea approached STOX 11 as a web development engagement focused on clarity and usability. The solution centers on presenting market data, portfolio summaries, and watchlists in a structured dashboard layout, helping users access the information they need without unnecessary complexity.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Portfolio and watchlist views (illustrative)", "Market data presentation (illustrative)", "Responsive web interface (illustrative)", "User authentication and account management (illustrative)"],
    challenges: [
      { title: "Fragmented Market Data", desc: "Users needed a single place to view market information instead of juggling multiple tools." },
      { title: "Cluttered Interfaces", desc: "Existing tools were difficult to read, making it hard to monitor investments efficiently." },
      { title: "Multi-Device Access", desc: "The platform needed to remain usable across desktop and mobile browsers." },
      { title: "Timely Updates", desc: "Market information needed to be presented in a timely and readable manner." },
    ],
    solutionHighlights: [
      { title: "Unified Dashboard", desc: "Consolidates market overview, portfolio summaries, and watchlists in one place." },
      { title: "Clean Data Presentation", desc: "Structured layouts that make financial information easier to read." },
      { title: "Responsive Design", desc: "Works across desktop and mobile browsers." },
      { title: "User Accounts", desc: "Supports authenticated access for personalized views." },
    ],
    screens: [{ src: "/portfolio/screens/stox-11-home.svg", caption: "Illustrative dashboard concept for STOX 11" }],
  },
  {
    name: "Hyderabad Party Rentals",
    slug: "hyderabad-party-rentals",
    category: "Web Development",
    image: "/portfolio/hyderabad-party-rentals.svg",
    heroImage: "/portfolio/hero-photos/hyderabad-party-rentals.webp",
    aboutImage: "/portfolio/about-photos/hyderabad-party-rentals.webp",
    cardImage: "/portfolio/card-visuals/hyderabad-party-rentals.png",
    overview: "Hyderabad Party Rentals is a web-based project delivered by Panacea IT Services for the event rentals domain. It reflects Panacea's work on platforms that support event furniture rental, party decorations, and event setup services.",
    solution: "Panacea designed and delivered a web development solution for Hyderabad Party Rentals.",
    problem: "Customers looking for event rentals need an easy way to browse items, check availability, and book them online.",
    problemDetail: "Event rental businesses often rely on manual inquiries and phone calls, which slow down bookings and make it difficult for customers to compare options. A dedicated web platform helps showcase rental inventory, simplify the booking process, and reduce back-and-forth communication.",
    solutionDetail: "Panacea approached this as a web development engagement focused on catalog browsing and booking convenience. The solution centers on presenting rental items clearly, allowing customers to explore options and initiate bookings through a straightforward web interface.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Product catalog and category browsing (illustrative)", "Booking and availability checks (illustrative)", "Cart and checkout flow (illustrative)", "Admin management panel (illustrative)"],
    challenges: [
      { title: "Manual Booking Process", desc: "Rentals were handled through calls and messages, slowing down bookings." },
      { title: "Inventory Visibility", desc: "Customers could not easily browse or compare available rental items." },
      { title: "Availability Tracking", desc: "Checking item availability required manual coordination." },
      { title: "Order Management", desc: "Managing orders and deliveries needed a centralized view." },
    ],
    solutionHighlights: [
      { title: "Online Catalog", desc: "Showcases rental items with categories and pricing." },
      { title: "Booking Flow", desc: "Simplifies the reservation and checkout process." },
      { title: "Availability Checks", desc: "Helps confirm item availability during booking." },
      { title: "Admin Panel", desc: "Supports management of inventory and orders." },
    ],
    screens: [{ src: "/portfolio/screens/hyderabad-party-rentals-screen.svg", caption: "Illustrative booking platform concept for Hyderabad Party Rentals" }],
  },
  {
    name: "Digi Akshara",
    slug: "digi-akshara",
    category: "Mobile Applications",
    image: "/portfolio/digi-akshara.svg",
    heroImage: "/portfolio/hero-photos/digi-akshara.webp",
    aboutImage: "/portfolio/about-photos/digi-akshara.webp",
    cardImage: "/portfolio/card-visuals/digi-akshara.png",
    overview: "Digi Akshara is a mobile application project delivered by Panacea IT Services in the education domain. It represents Panacea's work on digital learning and education-focused applications, aimed at supporting accessible learning experiences through a mobile platform.",
    industry: "Education",
    solution: "Panacea designed and delivered a mobile application solution for Digi Akshara.",
    problem: "Learners need accessible, structured digital content and assessments that can be used on mobile devices.",
    problemDetail: "Traditional learning materials are often not optimized for mobile consumption, making it harder for students to access lessons, quizzes, and progress information on the go. A dedicated mobile application helps deliver structured educational content in a convenient format.",
    solutionDetail: "Panacea approached Digi Akshara as a mobile application engagement focused on learning accessibility. The solution centers on organizing educational content into chapters and lessons, providing quizzes for assessment, and tracking learner progress through an intuitive mobile interface.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Course and chapter navigation (illustrative)", "Lesson content and video playback (illustrative)", "Quiz and assessment flows (illustrative)", "Progress tracking (illustrative)"],
    challenges: [
      { title: "Content Accessibility", desc: "Learning materials needed to be accessible on mobile devices." },
      { title: "Structured Learning", desc: "Content needed clear organization into chapters and lessons." },
      { title: "Assessment Needs", desc: "Learners needed quizzes to test understanding." },
      { title: "Progress Visibility", desc: "Learners needed to track their own progress." },
    ],
    solutionHighlights: [
      { title: "Mobile-First Learning", desc: "Delivers educational content in a mobile-friendly format." },
      { title: "Chapter Navigation", desc: "Organizes lessons into clear, navigable chapters." },
      { title: "Assessments", desc: "Includes quizzes for knowledge checks." },
      { title: "Progress Tracking", desc: "Helps learners monitor their advancement." },
    ],
    screens: [{ src: "/portfolio/screens/digi-akshara-screen.svg", caption: "Illustrative mobile learning app concept for Digi Akshara" }],
  },
  {
    name: "BOV",
    slug: "bov",
    category: "Enterprise Solutions",
    image: "/portfolio/bov.svg",
    heroImage: "/portfolio/hero-photos/bov.webp",
    aboutImage: "/portfolio/about-photos/bov.webp",
    cardImage: "/portfolio/card-visuals/bov.png",
    overview: "BOV is an enterprise solution project delivered by Panacea IT Services. It reflects Panacea's work on business and operations management software, with a focus on structured data, dashboards, and enterprise workflows.",
    solution: "Panacea designed and delivered an enterprise solution for BOV.",
    problem: "Businesses need a centralized system to manage operations, orders, customers, and performance data.",
    problemDetail: "Without a unified enterprise platform, operations data is scattered across tools, making it difficult to monitor revenue, orders, and customer activity. A centralized console helps consolidate key business metrics and operational workflows.",
    solutionDetail: "Panacea approached BOV as an enterprise software engagement focused on dashboards and operational visibility. The solution centers on presenting key business metrics, managing orders and customers, and providing a modular console for day-to-day operations.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Revenue and order dashboards (illustrative)", "Customer and order management (illustrative)", "Module-based navigation (illustrative)", "Activity logging (illustrative)"],
    challenges: [
      { title: "Scattered Data", desc: "Operations data was spread across multiple tools." },
      { title: "Limited Visibility", desc: "Revenue and order trends were hard to monitor." },
      { title: "Manual Workflows", desc: "Order and customer management needed streamlining." },
      { title: "Scalability", desc: "The system needed to support growing business volume." },
    ],
    solutionHighlights: [
      { title: "Centralized Console", desc: "Brings revenue, orders, and customers into one view." },
      { title: "KPI Dashboards", desc: "Presents key business metrics at a glance." },
      { title: "Modular Design", desc: "Supports different business functions." },
      { title: "Activity Tracking", desc: "Logs operational activity for review." },
    ],
    screens: [{ src: "/portfolio/screens/bov-screen.svg", caption: "Illustrative enterprise console concept for BOV" }],
  },
  {
    name: "Baba Car Wash",
    slug: "baba-car-wash",
    category: "Mobile Applications",
    image: "/portfolio/baba-car-wash.svg",
    heroImage: "/portfolio/website-screens/baba-car-wash/baba-car-wash-visual.webp",
    aboutImage: "/portfolio/about-photos/baba-car-wash.webp",
    cardImage: "/portfolio/card-visuals/baba-car-wash.png",
    overview: "Baba Car Wash is a mobile application project delivered by Panacea IT Services for the car wash and vehicle detailing domain. It represents Panacea's work on on-demand service booking applications, supporting premium car wash and detailing services.",
    solution: "Panacea designed and delivered a mobile application solution for Baba Car Wash.",
    problem: "Customers need a convenient way to book car wash and detailing services without phone calls or walk-ins.",
    problemDetail: "Booking car wash services traditionally requires phone calls or in-person visits, which is inconvenient for customers. A mobile application helps customers browse services, schedule appointments, and track their bookings from their phones.",
    solutionDetail: "Panacea approached Baba Car Wash as a mobile application engagement focused on convenience and booking. The solution centers on service browsing, slot selection, booking confirmation, and booking history, providing a smooth experience for customers.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Service selection and booking (illustrative)", "Time slot scheduling (illustrative)", "Payment and confirmation (illustrative)", "Booking history (illustrative)"],
    challenges: [
      { title: "Inconvenient Booking", desc: "Customers relied on calls or walk-ins to book." },
      { title: "Service Discovery", desc: "Customers needed to compare available wash packages." },
      { title: "Scheduling", desc: "Coordinating time slots manually was inefficient." },
      { title: "Customer Retention", desc: "A smoother experience was needed to encourage repeat bookings." },
    ],
    solutionHighlights: [
      { title: "Mobile Booking", desc: "Lets customers book washes from their phones." },
      { title: "Service Packages", desc: "Presents wash and detailing options clearly." },
      { title: "Slot Selection", desc: "Supports convenient time scheduling." },
      { title: "Booking History", desc: "Keeps a record of past bookings." },
    ],
    screens: [{ src: "/portfolio/screens/baba-car-wash-screen.svg", caption: "Illustrative booking app concept for Baba Car Wash" }],
  },
  {
    name: "Brain Buzz",
    slug: "brain-buzz",
    category: "UI/UX Design",
    image: "/portfolio/brain-buzz.svg",
    heroImage: "/portfolio/hero-photos/brain-buzz.webp",
    aboutImage: "/portfolio/about-photos/brain-buzz.webp",
    cardImage: "/portfolio/card-visuals/brain-buzz.png",
    overview: "Brain Buzz is a UI/UX design project delivered by Panacea IT Services. It represents Panacea's work on modern, creative digital product design, focusing on intuitive interfaces and engaging user experiences.",
    solution: "Panacea delivered a UI/UX design solution for Brain Buzz.",
    problem: "Digital products need a consistent, modern design system to deliver a cohesive user experience.",
    problemDetail: "Without a unified design system, interfaces become inconsistent and harder to maintain. A well-structured UI/UX design provides reusable components, clear typography, and a consistent color palette that improves usability and development efficiency.",
    solutionDetail: "Panacea approached Brain Buzz as a UI/UX design engagement focused on consistency and usability. The solution centers on defining design tokens, component libraries, and responsive layouts that create a cohesive visual language across the product.",
    role: "Design Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Design system and color tokens (illustrative)", "Typography scale (illustrative)", "Component library (illustrative)", "Responsive layouts (illustrative)"],
    challenges: [
      { title: "Inconsistent UI", desc: "Interfaces lacked a unified visual language." },
      { title: "Maintainability", desc: "Designs were hard to scale and update." },
      { title: "Usability", desc: "User flows needed clearer visual hierarchy." },
      { title: "Responsiveness", desc: "Designs needed to adapt across screen sizes." },
    ],
    solutionHighlights: [
      { title: "Design System", desc: "Establishes reusable components and tokens." },
      { title: "Typography Scale", desc: "Defines clear heading and body styles." },
      { title: "Color Tokens", desc: "Provides a consistent color palette." },
      { title: "Responsive Layouts", desc: "Adapts designs across devices." },
    ],
    screens: [{ src: "/portfolio/screens/brain-buzz-screen.svg", caption: "Illustrative design system concept for Brain Buzz" }],
  },
  {
    name: "Mutual Funds",
    slug: "mutual-funds",
    category: "Web Development",
    image: "/portfolio/mutual-funds.svg",
    heroImage: "/portfolio/hero-photos/mutual-funds.webp",
    aboutImage: "/portfolio/about-photos/mutual-funds.webp",
    cardImage: "/portfolio/card-visuals/mutual-funds.png",
    overview: "Mutual Funds is a web development project delivered by Panacea IT Services in the financial investment domain. It reflects Panacea's work on investment and mutual fund platforms, with an emphasis on financial data presentation and analytics.",
    industry: "Finance",
    solution: "Panacea designed and delivered a web development solution for Mutual Funds.",
    problem: "Investors need a clear way to view mutual fund data, track portfolio allocation, and monitor performance.",
    problemDetail: "Investment information is often complex and hard to interpret. A web platform helps present fund data, allocation breakdowns, and performance trends in a readable format, making it easier for users to understand their investments.",
    solutionDetail: "Panacea approached Mutual Funds as a web development engagement focused on data visualization. The solution centers on presenting portfolio allocation, performance charts, and fund holdings in a structured dashboard layout.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Portfolio overview and allocation (illustrative)", "Performance charts and trends (illustrative)", "Holdings table (illustrative)", "Fund comparison (illustrative)"],
    challenges: [
      { title: "Complex Data", desc: "Investment data needed clear presentation." },
      { title: "Allocation Visibility", desc: "Users needed to understand portfolio breakdowns." },
      { title: "Performance Tracking", desc: "Users needed to monitor fund performance over time." },
      { title: "Readability", desc: "Financial information needed to be easy to interpret." },
    ],
    solutionHighlights: [
      { title: "Portfolio Dashboard", desc: "Presents allocation and value at a glance." },
      { title: "Performance Charts", desc: "Visualizes fund performance trends." },
      { title: "Holdings Table", desc: "Lists fund holdings clearly." },
      { title: "Allocation Breakdown", desc: "Shows investment distribution." },
    ],
    screens: [{ src: "/portfolio/screens/mutual-funds-screen.svg", caption: "Illustrative investment portal concept for Mutual Funds" }],
  },
  {
    name: "OMR Sheet",
    slug: "omr-sheet",
    category: "Web Development",
    image: "/portfolio/omr-sheet.svg",
    heroImage: "/products/omr-exam.webp",
    aboutImage: "/portfolio/about-photos/omr-sheet.webp",
    cardImage: "/portfolio/card-visuals/omr-sheet.png",
    overview: "OMR Sheet is a web development project delivered by Panacea IT Services in the education and examination domain. It reflects Panacea's work on optical mark recognition and examination evaluation systems, supporting automated answer sheet processing.",
    industry: "Education",
    solution: "Panacea designed and delivered a web development solution for OMR Sheet.",
    problem: "Manual evaluation of OMR answer sheets is time-consuming and error-prone.",
    problemDetail: "Evaluating large volumes of OMR answer sheets by hand is slow and can introduce errors. A web-based evaluation system helps automate bubble detection, score calculation, and result reporting, saving time and improving accuracy.",
    solutionDetail: "Panacea approached OMR Sheet as a web development engagement focused on automation. The solution centers on uploading scanned sheets, detecting marked answers, calculating scores, and generating result reports.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Sheet upload and scanning (illustrative)", "Automated bubble detection (illustrative)", "Score calculation and reporting (illustrative)", "Result distribution charts (illustrative)"],
    challenges: [
      { title: "Manual Evaluation", desc: "Hand-grading OMR sheets was slow and error-prone." },
      { title: "Volume Handling", desc: "Large numbers of sheets needed efficient processing." },
      { title: "Accuracy", desc: "Bubble detection needed to be reliable." },
      { title: "Reporting", desc: "Results needed clear presentation and distribution." },
    ],
    solutionHighlights: [
      { title: "Automated Scanning", desc: "Processes uploaded OMR sheets." },
      { title: "Bubble Detection", desc: "Identifies marked answers automatically." },
      { title: "Score Calculation", desc: "Computes results efficiently." },
      { title: "Result Reports", desc: "Presents score distributions clearly." },
    ],
    screens: [{ src: "/portfolio/screens/omr-sheet-screen.svg", caption: "Illustrative evaluation system concept for OMR Sheet" }],
  },
  {
    name: "Child Care Management",
    slug: "child-care-management",
    category: "Enterprise Solutions",
    image: "/portfolio/child-care-management.svg",
    heroImage: "/portfolio/hero-photos/child-care-management.webp",
    aboutImage: "/portfolio/about-photos/child-care-management.webp",
    cardImage: "/portfolio/card-visuals/child-care-management.png",
    overview: "Child Care Management is an enterprise solution project delivered by Panacea IT Services in the childcare domain. It reflects Panacea's work on childcare centre management and administration software, supporting day-to-day childcare operations.",
    industry: "Childcare",
    solution: "Panacea designed and delivered an enterprise solution for Child Care Management.",
    problem: "Childcare centres need an efficient way to manage attendance, billing, and parent communication.",
    problemDetail: "Managing childcare operations manually is time-consuming and can lead to errors in attendance tracking and billing. An enterprise solution helps centralize child records, attendance, invoicing, and parent communication in one place.",
    solutionDetail: "Panacea approached Child Care Management as an enterprise software engagement focused on operations. The solution centers on attendance tracking, billing and invoicing, parent portals, and staff and room management.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Attendance tracking (illustrative)", "Billing and invoicing (illustrative)", "Parent portal (illustrative)", "Staff and room management (illustrative)"],
    challenges: [
      { title: "Manual Operations", desc: "Attendance and billing were handled manually." },
      { title: "Parent Communication", desc: "Keeping parents informed was difficult." },
      { title: "Record Keeping", desc: "Child and staff records needed centralization." },
      { title: "Billing Accuracy", desc: "Invoicing needed to be accurate and efficient." },
    ],
    solutionHighlights: [
      { title: "Attendance Tracking", desc: "Records daily child attendance." },
      { title: "Billing & Invoicing", desc: "Generates invoices efficiently." },
      { title: "Parent Portal", desc: "Keeps parents informed and connected." },
      { title: "Staff Management", desc: "Organizes staff and room assignments." },
    ],
    screens: [{ src: "/portfolio/screens/child-care-management-screen.svg", caption: "Illustrative childcare management concept for Child Care Management" }],
  },
  {
    name: "Evergreen",
    slug: "evergreen",
    category: "Mobile Applications",
    image: "/portfolio/evergreen.svg",
    heroImage: "/portfolio/website-screens/evergreen/evergreen-visual.webp",
    aboutImage: "/portfolio/about-photos/evergreen.webp",
    cardImage: "/portfolio/card-visuals/evergreen.png",
    overview: "Evergreen is a mobile application project delivered by Panacea IT Services in the property and facility management domain. It reflects Panacea's work on service and facility management applications, supporting property maintenance and related operations.",
    industry: "Property Management",
    solution: "Panacea designed and delivered a mobile application solution for Evergreen.",
    problem: "Property managers need an efficient way to track maintenance requests and facility operations.",
    problemDetail: "Managing property maintenance through calls and paperwork is slow and hard to track. A mobile application helps submit service requests, track maintenance status, and manage properties on the go.",
    solutionDetail: "Panacea approached Evergreen as a mobile application engagement focused on facility management. The solution centers on service request submission, maintenance tracking, property overviews, and notifications.",
    role: "Development Partner",
    developmentPartner: "Panacea IT Services",
    features: ["Service request submission (illustrative)", "Maintenance tracking (illustrative)", "Property overview and status (illustrative)", "Notifications and scheduling (illustrative)"],
    challenges: [
      { title: "Manual Tracking", desc: "Maintenance requests were tracked manually." },
      { title: "Status Visibility", desc: "Request status was hard to monitor." },
      { title: "On-the-Go Access", desc: "Managers needed mobile access to operations." },
      { title: "Scheduling", desc: "Coordinating maintenance schedules was inefficient." },
    ],
    solutionHighlights: [
      { title: "Service Requests", desc: "Lets users submit maintenance requests." },
      { title: "Maintenance Tracking", desc: "Tracks request status and progress." },
      { title: "Property Overview", desc: "Shows property and request summaries." },
      { title: "Notifications", desc: "Keeps users informed of updates." },
    ],
    screens: [{ src: "/portfolio/screens/evergreen-screen.svg", caption: "Illustrative facility management concept for Evergreen" }],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}