export type PortfolioWebsiteScreen = {
  title: string;
  description: string;
  src: string;
};

const websiteScreenTitles: Record<string, { title: string; description: string }[]> = {
  "stox-11": [
    { title: "Market Overview", description: "Live index movement, market breadth, and a focused daily brief." },
    { title: "Watchlist", description: "A personal market list with sector, price, and daily movement." },
    { title: "Stock Research", description: "Company performance, price history, and key trading statistics." },
    { title: "Portfolio Dashboard", description: "Holdings, allocation, and portfolio performance in one view." },
  ],
  "hyderabad-party-rentals": [
    { title: "Event Rental Homepage", description: "A warm storefront to discover furniture, decor, and event packages." },
    { title: "Rental Collection", description: "Filterable inventory with clear pricing and availability details." },
    { title: "Booking Planner", description: "An event date, delivery window, and item selection workflow." },
    { title: "Order Management", description: "An operations view for upcoming deliveries and rental orders." },
  ],
  "digi-akshara": [
    { title: "Learning Homepage", description: "A welcoming learning hub highlighting courses and learner outcomes." },
    { title: "Course Library", description: "Structured subjects, chapters, and progress at a glance." },
    { title: "Lesson Workspace", description: "Lesson content paired with a focused knowledge-check panel." },
    { title: "Learning Progress", description: "A teacher-facing view of completion, assessment, and learner activity." },
  ],
  bov: [
    { title: "Operations Overview", description: "A unified view of business health, orders, and daily activity." },
    { title: "Order Operations", description: "A prioritized queue for tracking and resolving active orders." },
    { title: "Customer Directory", description: "Customer records with account status and recent engagement." },
    { title: "Business Performance", description: "Revenue trends and operational metrics for decision makers." },
  ],
  "baba-car-wash": [
    { title: "Car Care Homepage", description: "A premium service introduction with a clear path to book a wash." },
    { title: "Wash Packages", description: "Compare exterior, interior, and detailing services side by side." },
    { title: "Appointment Booking", description: "Choose a vehicle, preferred service, location, and time slot." },
    { title: "Service Operations", description: "A team view of scheduled appointments and wash progress." },
  ],
  "brain-buzz": [
    { title: "Design System Overview", description: "A visual index of the product's design language and foundations." },
    { title: "Color Foundations", description: "Named color roles, accessible contrast, and usage examples." },
    { title: "Component Library", description: "Reusable buttons, fields, badges, and navigation patterns." },
    { title: "Responsive Patterns", description: "Layout and interaction guidance across desktop and mobile breakpoints." },
  ],
  "mutual-funds": [
    { title: "Investment Overview", description: "Portfolio value, return trends, and allocation at a glance." },
    { title: "Fund Explorer", description: "Explore funds by category, risk profile, and historical return." },
    { title: "Fund Profile", description: "A detailed fund view with performance, risk, and holdings." },
    { title: "Portfolio Analysis", description: "Compare holdings and review allocation across asset classes." },
  ],
  "omr-sheet": [
    { title: "Evaluation Overview", description: "Exam processing status, batch volumes, and result accuracy signals." },
    { title: "Scan Intake", description: "A structured upload queue for answer sheets and exam batches." },
    { title: "Sheet Review", description: "Review detected responses, confidence flags, and answer keys." },
    { title: "Results & Reports", description: "Score distributions and export-ready exam performance reports." },
  ],
  "child-care-management": [
    { title: "Centre Dashboard", description: "Daily attendance, room capacity, and parent updates at a glance." },
    { title: "Attendance Roster", description: "A room-based check-in view with child and pickup details." },
    { title: "Child & Family Profile", description: "Important child information alongside guardian contacts and notes." },
    { title: "Billing & Invoices", description: "Track tuition status, upcoming invoices, and recent payments." },
  ],
  evergreen: [
    { title: "Property Overview", description: "Portfolio health, open maintenance requests, and upcoming work." },
    { title: "Property Directory", description: "A searchable view of properties, units, occupancy, and service status." },
    { title: "Maintenance Request", description: "Issue details, priority, assignment, and a clear progress timeline." },
    { title: "Work Schedule", description: "Upcoming maintenance visits organized by date and assigned team." },
  ],
};

export function getPortfolioWebsiteScreens(slug: string): PortfolioWebsiteScreen[] {
  return (websiteScreenTitles[slug] ?? []).map((screen, index) => ({
    ...screen,
    src: `/portfolio/website-screens/${slug}/${slug}-${index + 1}.webp`,
  }));
}
