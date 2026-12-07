import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outputRoot = path.join(root, "public", "portfolio", "website-screens");

const projects = [
  {
    slug: "stox-11", brand: "STOX 11", accent: "#147D9B", pale: "#E8F7FA", ink: "#102C42",
    nav: ["Markets", "Watchlist", "Portfolio", "Insights"],
    pages: [
      { layout: "dashboard", title: "Market overview", subtitle: "Tuesday, 24 September 2024 · Markets are open", stats: [["NIFTY 50", "22,481.35", "+0.82%"], ["SENSEX", "73,982.44", "+0.64%"], ["BANK NIFTY", "47,228.10", "-0.18%"], ["Market breadth", "1,842 / 916", "Advancing"]], chart: "Index performance · Today", rows: [["NIFTY 50", "NSE · Large cap", "22,481.35", "+0.82%"], ["SENSEX", "BSE · Broad market", "73,982.44", "+0.64%"], ["BANK NIFTY", "NSE · Banking", "47,228.10", "-0.18%"]] },
      { layout: "workflow", title: "My watchlist", subtitle: "Keep an eye on the companies that matter to you.", stats: [["Tracked stocks", "18", "Across 6 sectors"], ["Gainers", "12", "Today"], ["Alerts", "04", "Price levels"], ["Last updated", "09:42 AM", "Live market"]], rows: [["Reliance Industries", "RELIANCE · Energy", "₹2,941.20", "+1.42%"], ["HDFC Bank", "HDFCBANK · Banking", "₹1,684.75", "+0.86%"], ["Tata Consultancy", "TCS · Technology", "₹4,012.10", "+0.54%"], ["Infosys", "INFY · Technology", "₹1,932.60", "-0.22%"]] },
      { layout: "detail", title: "Reliance Industries", subtitle: "RELIANCE · NSE · Energy · Large cap", stats: [["Last traded", "₹2,941.20", "+1.42% today"], ["Market cap", "₹19.9T", "Large cap"], ["52 week range", "₹2,220–3,024", "High ₹3,024"], ["Volume", "4.82M", "Above average"]], chart: "Price history · 1M", rows: [["Open", "₹2,901.00", "Day range", "₹2,886–2,956"], ["P/E ratio", "28.4", "Dividend yield", "0.34%"], ["Sector", "Energy", "Exchange", "NSE"]] },
      { layout: "dashboard", title: "Portfolio summary", subtitle: "Your investments, clearly in view.", stats: [["Portfolio value", "₹8,42,650", "+8.24% overall"], ["Invested amount", "₹7,78,200", "Since Jan 2023"], ["Today's change", "+₹6,480", "+0.77% today"], ["Holdings", "14", "Across 5 sectors"]], chart: "Portfolio value · 6 months", rows: [["Reliance Industries", "12 shares · Energy", "₹35,294", "+4.2%"], ["HDFC Bank", "20 shares · Banking", "₹33,695", "+2.8%"], ["Infosys", "16 shares · Technology", "₹30,922", "-0.6%"]] },
    ],
  },
  {
    slug: "hyderabad-party-rentals", brand: "HPR", photoUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?fm=webp&fit=crop&w=1600&h=900&q=85", cardPhotoUrls: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?fm=webp&fit=crop&w=900&h=560&q=84",
    ], accent: "#C76A43", pale: "#FFF1E9", ink: "#3D302A",
    nav: ["Collections", "How it works", "Our work", "Contact"],
    pages: [
      { layout: "landing", title: "Make room for a little more celebration.", subtitle: "Thoughtfully selected event furniture, statement decor, and the details that bring everyone together.", stats: [["Curated pieces", "240+", "Ready for your event"], ["On-time delivery", "98%", "Across Hyderabad"], ["Events styled", "1,200+", "And counting"]], cards: [["The garden party", "Outdoor · From ₹18,500"], ["A table to remember", "Dining · From ₹6,200"], ["Little celebrations", "Birthday · From ₹9,800"]] },
      { layout: "catalog", title: "Furniture & decor", subtitle: "Find the pieces that make your gathering feel like yours.", chips: ["All rentals", "Seating", "Tables", "Decor", "Lighting"], cards: [["The Willow sofa", "3 seater · Natural linen", "₹3,200 / event"], ["Rattan lounge chair", "Woven cane · Set of 2", "₹2,400 / event"], ["Gathering table", "Seats 8 · Solid wood", "₹4,800 / event"]] },
      { layout: "workflow", title: "Plan your booking", subtitle: "Tell us when and where. We’ll help make the setup effortless.", stats: [["Event date", "12 Oct 2024", "Saturday"], ["Guest count", "80 guests", "Garden dinner"], ["Selected pieces", "08 items", "₹18,450 estimate"], ["Delivery window", "10:00–12:00", "Setup included"]], rows: [["Willow sofa", "Living · Qty 2", "₹6,400", "Available"], ["Gathering table", "Dining · Qty 4", "₹4,800", "Available"], ["Amber glass set", "Tableware · Qty 8", "₹2,240", "Available"], ["Brass lanterns", "Lighting · Qty 6", "₹1,800", "Confirming"]] },
      { layout: "dashboard", title: "Event orders", subtitle: "A clear view of what’s going out and coming back.", stats: [["This week", "24 orders", "+6 vs last week"], ["To prepare", "08 orders", "Next 48 hours"], ["In delivery", "03 orders", "Live today"], ["Returns due", "11 items", "Tomorrow"]], chart: "Bookings by event date · September", rows: [["HPR-24108", "Meera S. · 12 Oct", "Garden dinner", "Preparing"], ["HPR-24107", "Arjun R. · 11 Oct", "Engagement", "Confirmed"], ["HPR-24106", "Nisha K. · 10 Oct", "Birthday brunch", "Out for delivery"]] },
    ],
  },
  {
    slug: "digi-akshara", brand: "digi akshara", photoUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?fm=webp&fit=crop&w=1600&h=900&q=85", cardPhotoUrls: [
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?fm=webp&fit=crop&w=900&h=560&q=84",
    ], accent: "#277F91", pale: "#E8F6F5", ink: "#163948",
    nav: ["Explore courses", "For schools", "Our approach", "Sign in"],
    pages: [
      { layout: "landing", title: "Curiosity opens every door.", subtitle: "Small steps, bright ideas, and joyful learning — wherever your day takes you.", stats: [["Courses to explore", "36", "Across core subjects"], ["Learning paths", "12", "Built for every age"], ["Learner progress", "On track", "One lesson at a time"]], cards: [["Numbers in nature", "Mathematics · 8 lessons"], ["The living world", "Science · 12 lessons"], ["Stories & meaning", "Language · 10 lessons"]] },
      { layout: "catalog", title: "Your learning library", subtitle: "Pick up where you left off, or find something new to explore.", chips: ["All subjects", "Mathematics", "Science", "Language", "Social studies"], cards: [["Fractions all around", "Mathematics · Chapter 04", "6 lessons · 72% complete"], ["Plants & their parts", "Science · Chapter 02", "8 lessons · New"], ["Reading for meaning", "Language · Chapter 06", "5 lessons · 3 to go"]] },
      { layout: "detail", title: "Fractions in everyday life", subtitle: "Mathematics · Chapter 04 · Lesson 03 of 06", stats: [["Your progress", "72%", "Chapter complete"], ["Lesson time", "08 min", "At your pace"], ["Knowledge check", "4 questions", "After the lesson"], ["Next lesson", "Equivalent parts", "Up next"]], chart: "Lesson outline", rows: [["01", "What is a fraction?", "Complete", "5 min"], ["02", "Parts of a whole", "Complete", "7 min"], ["03", "Fractions around us", "In progress", "08 min"], ["04", "Equivalent parts", "Locked next", "6 min"]] },
      { layout: "dashboard", title: "Class learning progress", subtitle: "Grade 5 · Section A · Updated just now", stats: [["Learners", "28", "In this class"], ["Lessons complete", "84%", "+8% this week"], ["Quiz average", "86 / 100", "+4 points"], ["Needs a check-in", "03", "Learners"]], chart: "Lesson completion · This term", rows: [["Aarav Mehta", "Fractions · Chapter 4", "92%", "On track"], ["Ira Reddy", "Plants · Chapter 2", "78%", "On track"], ["Kabir Shah", "Reading · Chapter 6", "42%", "Check in"]] },
    ],
  },
  {
    slug: "bov", brand: "BOV", accent: "#4269B1", pale: "#EDF2FF", ink: "#202C49",
    nav: ["Overview", "Orders", "Customers", "Reports"],
    pages: [
      { layout: "dashboard", title: "Good morning, team", subtitle: "Here’s what’s happening across your operations today.", stats: [["Gross revenue", "₹8.42L", "+12.8% this month"], ["Open orders", "128", "18 need attention"], ["Active customers", "2,481", "+6.4% this month"], ["Fulfilment rate", "96.8%", "+1.2% this week"]], chart: "Revenue & order volume · 30 days", rows: [["New orders", "42 orders received", "09:38 AM", "On track"], ["Payment review", "3 items to review", "09:12 AM", "Needs review"], ["Stock update", "Inventory synced", "08:54 AM", "Complete"]] },
      { layout: "workflow", title: "Order operations", subtitle: "Review and move every order through its next step.", stats: [["All orders", "128", "This month"], ["Processing", "36", "In progress"], ["Needs review", "18", "Priority"], ["Completed", "74", "This month"]], rows: [["#BOV-10842", "R. Nair · 3 items", "₹18,450", "Processing"], ["#BOV-10841", "M. Shah · 1 item", "₹6,200", "Review"], ["#BOV-10840", "S. Rao · 5 items", "₹24,890", "Ready"], ["#BOV-10839", "A. Khan · 2 items", "₹9,750", "Complete"]] },
      { layout: "workflow", title: "Customer directory", subtitle: "A complete view of customer relationships and recent activity.", stats: [["Customer accounts", "2,481", "+6.4%"], ["New this month", "184", "Across 12 days"], ["Repeat customers", "64%", "+3.1%"], ["Follow-ups", "22", "Due this week"]], rows: [["Riya Nair", "riya.nair@email.com · Hyderabad", "₹84,200", "Active"], ["Manish Shah", "manish.s@email.com · Pune", "₹62,450", "Active"], ["Sara Rao", "sara.rao@email.com · Bengaluru", "₹41,800", "Follow-up"], ["Adeel Khan", "adeel.k@email.com · Chennai", "₹28,600", "Active"]] },
      { layout: "dashboard", title: "Business performance", subtitle: "Measure momentum across revenue, fulfilment, and customer growth.", stats: [["Revenue", "₹32.8L", "+14.2% vs prior"], ["Orders fulfilled", "1,284", "+8.1% vs prior"], ["Avg. order value", "₹2,554", "+4.8% vs prior"], ["Customer return", "64%", "+3.1% vs prior"]], chart: "Revenue performance · Quarter to date", rows: [["Revenue target", "Quarter goal ₹36L", "91%", "On track"], ["Order fulfilment", "Target 95%", "96.8%", "Ahead"], ["Customer retention", "Target 68%", "64%", "In progress"]] },
    ],
  },
  {
    slug: "baba-car-wash", brand: "BABA car care", photoUrl: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?fm=webp&fit=crop&w=1600&h=900&q=85", cardPhotoUrls: [
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?fm=webp&fit=crop&w=900&h=560&q=84",
    ], accent: "#28769B", pale: "#EAF6FB", ink: "#163449",
    nav: ["Services", "Locations", "Membership", "Book now"],
    pages: [
      { layout: "landing", title: "A better kind of clean.", subtitle: "Thoughtful car care, professional hands, and a little more shine in your day.", stats: [["Rated by drivers", "4.9 / 5", "From 2,400+ visits"], ["Care specialists", "18", "Trained & trusted"], ["Easy booking", "60 sec", "Pick a time that works"]], cards: [["The Everyday Clean", "A careful exterior wash"], ["Inside & Out", "A full cabin refresh"], ["The Detail Session", "Finishing touches, done right"]] },
      { layout: "catalog", title: "Find your kind of clean", subtitle: "Care that fits your car, your day, and the way you drive.", chips: ["All services", "Exterior", "Interior", "Detailing", "Add-ons"], cards: [["Signature wash", "Exterior · 35 minutes", "From ₹499"], ["Cabin refresh", "Interior · 50 minutes", "From ₹899"], ["Complete detail", "Full care · 2 hours", "From ₹2,499"]] },
      { layout: "workflow", title: "Choose an appointment", subtitle: "A few details and your car’s in good hands.", stats: [["Your vehicle", "Honda City", "Sedan · White"], ["Selected care", "Inside & Out", "50 minutes"], ["Service point", "Jubilee Hills", "1.8 km away"], ["Appointment", "Today · 2:30 PM", "Next available"]], rows: [["10:30 AM", "Morning", "Open", "Select"], ["12:00 PM", "Midday", "Open", "Select"], ["02:30 PM", "Afternoon", "Recommended", "Selected"], ["04:00 PM", "Afternoon", "Open", "Select"]] },
      { layout: "dashboard", title: "Today at Jubilee Hills", subtitle: "A clear schedule keeps every car moving smoothly.", stats: [["Appointments", "28", "Today"], ["Checked in", "11", "On schedule"], ["In service", "06", "Across 4 bays"], ["Ready for pickup", "03", "Notify customer"]], chart: "Appointments by hour · Today", rows: [["BC-2048", "Honda City · Inside & Out", "2:30 PM", "In service"], ["BC-2047", "Kia Seltos · Signature wash", "2:15 PM", "Ready"], ["BC-2046", "Hyundai i20 · Complete detail", "2:00 PM", "Checked in"]] },
    ],
  },
  {
    slug: "brain-buzz", brand: "brainbuzz", accent: "#7452B8", pale: "#F3EEFF", ink: "#302347",
    nav: ["Foundations", "Components", "Patterns", "Guidelines"],
    pages: [
      { layout: "dashboard", title: "A system built for ideas.", subtitle: "The shared foundations behind a more coherent product experience.", stats: [["Color tokens", "42", "Semantic & brand"], ["Components", "68", "Ready to use"], ["Patterns", "16", "Across 5 journeys"], ["Accessibility", "AA", "Contrast checked"]], chart: "System coverage by product area", rows: [["Account & access", "12 components · 4 patterns", "Complete", "Reviewed"], ["Discovery", "18 components · 5 patterns", "In review", "Updated"], ["Learning flow", "24 components · 7 patterns", "Complete", "Reviewed"]] },
      { layout: "catalog", title: "Color foundations", subtitle: "Color has a job. These tokens make it clear and consistent.", chips: ["All tokens", "Brand", "Surface", "Feedback", "Data"], cards: [["Electric violet", "Brand · Primary action", "#7452B8"], ["Soft lilac", "Surface · Selected state", "#F3EEFF"], ["Deep ink", "Text · Primary content", "#302347"]] },
      { layout: "catalog", title: "Component library", subtitle: "Considered building blocks for everyday product moments.", chips: ["All components", "Buttons", "Forms", "Navigation", "Feedback"], cards: [["Primary button", "Action · Default / hover / disabled", "3 states"], ["Text field", "Form · Label / hint / error", "4 states"], ["Status badge", "Feedback · Success / warning", "5 variants"]] },
      { layout: "detail", title: "Responsive patterns", subtitle: "A consistent experience from the first breakpoint to the last.", stats: [["Small screens", "320–639 px", "Single column"], ["Tablet", "640–1023 px", "Flexible grid"], ["Desktop", "1024+ px", "12-column layout"], ["Touch targets", "44 × 44 px", "Minimum size"]], chart: "A layout that adapts with intent", rows: [["Navigation", "Compact menu → full navigation", "Adaptive", "Documented"], ["Content grid", "1 → 2 → 3 columns", "Fluid", "Documented"], ["Dialogs", "Full screen → anchored modal", "Contextual", "Documented"]] },
    ],
  },
  {
    slug: "mutual-funds", brand: "MINT / invest", accent: "#16866D", pale: "#E9F7F1", ink: "#153B34",
    nav: ["Discover", "My portfolio", "Learn", "Support"],
    pages: [
      { layout: "dashboard", title: "Your money, in perspective.", subtitle: "A considered view of your investments and where they’re headed.", stats: [["Portfolio value", "₹12,48,620", "+11.42% overall"], ["Invested amount", "₹11,20,000", "Across 8 funds"], ["Today's change", "+₹4,820", "+0.39% today"], ["SIP this month", "₹24,000", "Next date · 05 Oct"]], chart: "Portfolio growth · 1 year", rows: [["Large cap equity", "3 funds · 42% allocation", "₹5,24,420", "+12.8%"], ["Flexi cap equity", "2 funds · 31% allocation", "₹3,87,072", "+14.2%"], ["Short duration debt", "2 funds · 18% allocation", "₹2,24,752", "+6.4%"]] },
      { layout: "catalog", title: "Explore mutual funds", subtitle: "Compare by goal, risk, and the time you have to invest.", chips: ["All funds", "Equity", "Debt", "Hybrid", "Index"], cards: [["Parag Parikh Flexi Cap", "Flexi cap · Very high risk", "3Y return +18.4%"], ["HDFC Top 100 Fund", "Large cap · Very high risk", "3Y return +16.1%"], ["Mirae Asset Hybrid", "Aggressive hybrid · High risk", "3Y return +13.8%"]] },
      { layout: "detail", title: "Parag Parikh Flexi Cap Fund", subtitle: "Direct · Growth · Equity · Very high risk", stats: [["NAV", "₹78.42", "As of 23 Sep 2024"], ["3 year return", "+18.4%", "Annualised"], ["Fund size", "₹68,240 Cr", "Large cap"], ["Min. SIP", "₹1,000", "Monthly"]], chart: "Fund performance · 3 years", rows: [["Benchmark", "Nifty 500 TRI", "+16.2%", "3 year"], ["Expense ratio", "0.63%", "Direct plan", "Annual"], ["Riskometer", "Very high", "Equity fund", "Long term"]] },
      { layout: "dashboard", title: "Portfolio allocation", subtitle: "Understand how your investments are distributed.", stats: [["Equity", "73%", "₹9,11,493"], ["Debt", "18%", "₹2,24,752"], ["Gold", "06%", "₹74,917"], ["Cash", "03%", "₹37,458"]], chart: "Allocation & performance · 1 year", rows: [["Large cap equity", "42% of portfolio", "₹5,24,420", "+12.8%"], ["Flexi cap equity", "31% of portfolio", "₹3,87,072", "+14.2%"], ["Short duration debt", "18% of portfolio", "₹2,24,752", "+6.4%"]] },
    ],
  },
  {
    slug: "omr-sheet", brand: "OMR studio", photoUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?fm=webp&fit=crop&w=1600&h=900&q=85", accent: "#5572A0", pale: "#EFF3FA", ink: "#273A58",
    nav: ["Overview", "Exams", "Answer keys", "Reports"],
    pages: [
      { layout: "dashboard", title: "Exam processing overview", subtitle: "Your evaluation workspace · Updated 2 minutes ago", stats: [["Sheets processed", "12,480", "Across 8 exams"], ["In review", "32", "Confidence flags"], ["Results ready", "06 exams", "Publish when ready"], ["Scan accuracy", "99.2%", "This month"]], chart: "Processing volume · This week", rows: [["Grade 10 · Science", "3,240 sheets · Set A", "Complete", "Results ready"], ["Grade 8 · Mathematics", "1,860 sheets · Set B", "Processing", "72% done"], ["Scholarship test", "4,120 sheets · Set A", "In review", "32 flagged"]] },
      { layout: "workflow", title: "Add an exam batch", subtitle: "Upload scanned answer sheets and match them to the right answer key.", stats: [["Exam", "Grade 10 Science", "Term assessment"], ["Answer key", "Set A · 40 questions", "Verified"], ["Sheets added", "240 files", "PDF / JPG"], ["Processing", "Ready to start", "Est. 4 minutes"]], rows: [["Scan batch 01", "120 answer sheets · 34 MB", "Uploaded", "Ready"], ["Scan batch 02", "80 answer sheets · 28 MB", "Uploaded", "Ready"], ["Scan batch 03", "40 answer sheets · 12 MB", "Validating", "Review"]] },
      { layout: "detail", title: "Sheet review · Candidate 0842", subtitle: "Grade 10 Science · Batch 01 · Page 1 of 2", stats: [["Candidate ID", "G10-0842", "Roll number"], ["Detected answers", "38 / 40", "2 need review"], ["Confidence score", "96.8%", "High confidence"], ["Current score", "34 / 40", "Provisional"]], chart: "Response scan & answer key", rows: [["Question 12", "Selected C · Key C", "Correct", "98%"], ["Question 18", "Multiple marks detected", "Review", "62%"], ["Question 27", "No response detected", "Blank", "99%"]] },
      { layout: "dashboard", title: "Results & reports", subtitle: "A clear read on learner performance across your assessments.", stats: [["Candidates", "1,842", "Across 6 exams"], ["Average score", "72.4%", "+4.8% vs last term"], ["Pass rate", "86.2%", "+2.1% vs last term"], ["Sheets flagged", "32", "Awaiting review"]], chart: "Score distribution · Grade 10 Science", rows: [["80–100%", "High mastery", "482 learners", "26.2%"], ["60–79%", "On track", "794 learners", "43.1%"], ["40–59%", "Developing", "412 learners", "22.4%"], ["Below 40%", "Needs support", "154 learners", "8.3%"]] },
    ],
  },
  {
    slug: "child-care-management", brand: "little steps", photoUrl: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?fm=webp&fit=crop&w=1600&h=900&q=85", accent: "#C65E84", pale: "#FFF0F5", ink: "#442C3B",
    nav: ["Today", "Children", "Attendance", "Billing"],
    pages: [
      { layout: "dashboard", title: "Good morning, Ananya", subtitle: "Little Steps · Jubilee Hills · Tuesday, 24 September", stats: [["Children present", "42 / 48", "6 yet to arrive"], ["Staff on site", "12 / 14", "All rooms covered"], ["Open balance", "₹48,200", "8 family accounts"], ["Parent updates", "16", "Ready to share"]], chart: "Daily attendance · This week", rows: [["Sunflower room", "12 children · 3 staff", "10 / 12", "In session"], ["Bluebird room", "16 children · 4 staff", "15 / 16", "In session"], ["Little Oaks", "20 children · 5 staff", "17 / 20", "In session"]] },
      { layout: "workflow", title: "Attendance · Sunflower room", subtitle: "Monday, 23 September · Pre-K · 12 enrolled", stats: [["Checked in", "10 children", "By 9:15 AM"], ["Expected", "12 children", "2 not yet arrived"], ["Staff ratio", "1 : 4", "Within guideline"], ["Pickup notes", "03 notes", "Review today"]], rows: [["Aarav Mehta", "Drop-off · 8:42 AM · R. Mehta", "Present", "Pickup: 3:00"], ["Ira Reddy", "Drop-off · 8:51 AM · S. Reddy", "Present", "Pickup: 3:30"], ["Kabir Shah", "Not checked in · Family notified", "Expected", "Pickup: 3:00"], ["Mira Iyer", "Drop-off · 9:06 AM · A. Iyer", "Present", "Pickup: 4:00"]] },
      { layout: "detail", title: "Aarav Mehta", subtitle: "Sunflower room · Pre-K · Enrolled 12 June 2023", stats: [["Attendance", "94%", "This term"], ["Family account", "Up to date", "No open balance"], ["Emergency contacts", "02 contacts", "Verified"], ["Pickup plan", "Rohan Mehta", "Authorised"]], chart: "Today’s family updates", rows: [["Morning arrival", "Checked in at 8:42 AM", "Today", "Shared"], ["Learning note", "Explored patterns in nature", "Yesterday", "Shared"], ["Pickup note", "Rohan Mehta · Photo ID verified", "This week", "Confirmed"]] },
      { layout: "workflow", title: "Family billing", subtitle: "Keep tuition, receipts, and follow-ups in one thoughtful place.", stats: [["Collected this month", "₹4.82L", "Across 42 families"], ["Due this week", "₹68,400", "11 invoices"], ["Overdue", "₹12,600", "3 accounts"], ["Next billing run", "01 Oct", "In 7 days"]], rows: [["INV-2048 · Mehta family", "September tuition · Aarav", "₹12,000", "Paid"], ["INV-2047 · Reddy family", "September tuition · Ira", "₹12,000", "Due 28 Sep"], ["INV-2046 · Shah family", "September tuition · Kabir", "₹12,000", "Follow-up"], ["INV-2045 · Iyer family", "September tuition · Mira", "₹12,000", "Paid"]] },
    ],
  },
  {
    slug: "evergreen", brand: "evergreen", photoUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?fm=webp&fit=crop&w=1600&h=900&q=85", cardPhotoUrls: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?fm=webp&fit=crop&w=900&h=560&q=84",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?fm=webp&fit=crop&w=900&h=560&q=84",
    ], accent: "#43815C", pale: "#EEF7EF", ink: "#233D2D",
    nav: ["Properties", "Requests", "Schedule", "Reports"],
    pages: [
      { layout: "dashboard", title: "Your properties, in good hands.", subtitle: "A calm, current view of the places and people you look after.", stats: [["Properties", "24", "Across 3 communities"], ["Open requests", "18", "4 high priority"], ["Completed this month", "47", "+12 vs last month"], ["On-time visits", "92%", "+5% this quarter"]], chart: "Maintenance activity · This month", rows: [["Sunrise Apartments", "12 units · Jubilee Hills", "03 open", "Good standing"], ["Cedar Grove Homes", "8 units · Kondapur", "07 open", "Needs attention"], ["Lakeview Residences", "4 units · Gachibowli", "02 open", "Good standing"]] },
      { layout: "catalog", title: "Property directory", subtitle: "Every building, unit, and open request — easy to find.", chips: ["All properties", "Apartments", "Residential", "Needs attention"], cards: [["Sunrise Apartments", "Jubilee Hills · 12 units", "3 open requests"], ["Cedar Grove Homes", "Kondapur · 8 units", "7 open requests"], ["Lakeview Residences", "Gachibowli · 4 units", "2 open requests"]] },
      { layout: "detail", title: "Water leak · Unit 302", subtitle: "Sunrise Apartments · Plumbing · Request EV-2841", stats: [["Priority", "High", "Reported 9:14 AM"], ["Assigned to", "Ramesh Kumar", "Plumbing team"], ["Resident", "Priya Menon", "Unit 302"], ["Target visit", "Today · 11:30 AM", "Confirmed"]], chart: "Request timeline", rows: [["Request received", "Resident submitted a water leak", "9:14 AM", "Complete"], ["Team assigned", "Ramesh Kumar · Plumbing", "9:32 AM", "Complete"], ["Visit scheduled", "Today · 11:30 AM", "9:41 AM", "Upcoming"]] },
      { layout: "workflow", title: "Maintenance schedule", subtitle: "Today’s visits, assignments, and what needs attention next.", stats: [["Visits today", "12", "Across 3 properties"], ["In progress", "04", "Teams on site"], ["Waiting on parts", "02", "Follow up today"], ["Completed", "06", "Since 8:00 AM"]], rows: [["09:30 AM", "Cedar Grove · Lift inspection", "S. Kumar", "In progress"], ["10:45 AM", "Sunrise · Unit 302 leak", "R. Kumar", "On the way"], ["12:00 PM", "Lakeview · AC service", "A. Das", "Confirmed"], ["02:30 PM", "Sunrise · Hallway lighting", "M. Rao", "Scheduled"]] },
    ],
  },
];

const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const text = (x, y, value, size = 14, color = "#334155", weight = 400, extra = "") =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="Inter, Arial, sans-serif" font-size="${size}" font-weight="${weight}" ${extra}>${escape(value)}</text>`;
const rect = (x, y, w, h, fill, r = 0, stroke = "none") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line = (x1, y1, x2, y2, color = "#E8EDF2", width = 1) =>
  `<path d="M${x1} ${y1}H${x2}" stroke="${color}" stroke-width="${width}"/>`;
const circle = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
let photoSequence = 0;

function photo(project, x, y, width, height, radius = 14, source = project.photoData[0]) {
  const clipId = `photo-${project.slug}-${photoSequence++}`;
  return `<defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath></defs>
    <image xlink:href="data:image/jpeg;base64,${source}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"/>`;
}

function browser(project, page, body) {
  const pageSlug = page.layout === "landing" ? "home" : page.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const address = `preview.panacea.example/${project.slug}/${pageSlug}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="1000" viewBox="0 0 1600 1000">
    <defs>
      <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${project.pale}"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${project.ink}"/><stop offset="1" stop-color="${project.accent}"/></linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#142d46" flood-opacity=".12"/></filter>
      <clipPath id="window"><rect x="0" y="0" width="1600" height="1000" rx="22"/></clipPath>
    </defs>
    ${rect(0, 0, 1600, 1000, "#fff", 22, "#DDE5EC")}
    <g clip-path="url(#window)">
      ${rect(0, 0, 1600, 58, "#F7F9FB")}
      ${circle(28, 29, 7, "#F16D6D")}${circle(50, 29, 7, "#F5C25D")}${circle(72, 29, 7, "#62BD85")}
      ${rect(110, 12, 340, 34, "#E9EEF3", 9)}
      ${text(126, 34, project.brand, 13, "#617285", 600)}
      <path d="M428 22a5 5 0 0 1-10 0" fill="none" stroke="#9AA7B4" stroke-width="1.5"/>
      ${circle(468, 29, 12, "#F0F3F6")}${text(464, 34, "+", 16, "#75869A", 500)}
      ${rect(500, 11, 875, 36, "#fff", 10, "#E2E8EE")}
      <path d="M518 27v-3a5 5 0 0 1 10 0v3" fill="none" stroke="#8A99A8" stroke-width="1.4"/>
      <rect x="516" y="27" width="14" height="11" rx="2.5" fill="#8A99A8"/>
      ${text(540, 35, `https://${address}`, 13, "#718096", 400)}
      ${circle(1428, 29, 14, "#E4EAF0")}${text(1423, 34, "↻", 16, "#75869A", 600)}
      ${circle(1490, 29, 14, project.pale)}${text(1486, 34, "✦", 14, project.accent, 700)}
      ${circle(1540, 29, 14, "#DCE7F4")}${text(1536, 34, "A", 12, "#426282", 700)}
      ${body}
    </g>
  </svg>`;
}

function brandMark(project, x, y, dark = false) {
  const fill = dark ? "#fff" : project.ink;
  return `${rect(x, y - 22, 38, 38, project.accent, 11)}${text(x + 11, y + 3, project.brand.slice(0, 1).toUpperCase(), 18, "#fff", 800)}${text(x + 50, y + 2, project.brand, 18, fill, 750)}`;
}

function header(project, y = 58, admin = false) {
  const content = [];
  content.push(rect(0, y, 1600, 76, "#fff"));
  content.push(line(0, y + 75, 1600, y + 75, "#E9EEF2"));
  content.push(brandMark(project, 58, y + 39));
  const nav = admin ? ["Workspace", "Tasks", "Messages"] : project.nav;
  const start = 820;
  nav.forEach((item, index) => content.push(text(start + index * 138, y + 44, item, 13, index === 0 ? project.accent : "#607080", index === 0 ? 700 : 500)));
  content.push(rect(1392, y + 19, 146, 38, project.accent, 10));
  content.push(text(1420, y + 43, admin ? "New entry  +" : "Get started", 13, "#fff", 700));
  return content.join("");
}

function sidebar(project, page, activeIndex = 0) {
  const labels = project.nav;
  const out = [rect(0, 58, 252, 942, "#fff"), line(251, 58, 251, 1000, "#E8EDF2")];
  out.push(brandMark(project, 26, 102));
  out.push(text(30, 165, "WORKSPACE", 10, "#9AA7B4", 800, 'letter-spacing="1.8"'));
  labels.forEach((label, index) => {
    const y = 190 + index * 50;
    if (index === activeIndex) out.push(rect(16, y - 25, 220, 40, project.pale, 10));
    out.push(rect(31, y - 11, 14, 14, index === activeIndex ? project.accent : "#CBD5DF", 4));
    out.push(text(57, y, label, 13, index === activeIndex ? project.ink : "#64748B", index === activeIndex ? 700 : 500));
  });
  out.push(line(26, 418, 226, 418));
  out.push(text(30, 448, "YOUR ACCOUNT", 10, "#9AA7B4", 800, 'letter-spacing="1.8"'));
  out.push(rect(28, 475, 34, 34, project.pale, 10));
  out.push(text(39, 497, "A", 14, project.accent, 800));
  out.push(text(74, 490, "Aarav Mehta", 13, "#334155", 700));
  out.push(text(74, 507, "Workspace owner", 11, "#94A3B8", 400));
  return out.join("");
}

function topbar(project, title) {
  return `${rect(252, 58, 1348, 72, "#fff")}${line(252, 129, 1600, 129, "#E8EDF2")}${rect(286, 77, 272, 35, "#F7F9FB", 9, "#E9EEF2")}${text(302, 100, "Search workspace", 12, "#9AA7B4", 400)}${text(1190, 100, title, 12, "#718096", 500)}${circle(1508, 94, 19, project.pale)}${text(1503, 99, "AM", 10, project.accent, 800)}`;
}

function heading(x, y, project, title, subtitle) {
  return `${text(x, y, title, 27, project.ink, 750, 'letter-spacing="-0.6"')}${text(x, y + 28, subtitle, 13, "#718096", 400)}`;
}

function button(x, y, label, color, width = 148) {
  return `${rect(x, y, width, 42, color, 10)}${text(x + 20, y + 26, label, 13, "#fff", 700)}`;
}

function metricCards(project, stats, x = 292, y = 238, cardWidth = 294, gap = 16) {
  const items = [];
  stats.slice(0, 4).forEach(([label, value, foot], index) => {
    const left = x + index * (cardWidth + gap);
    items.push(rect(left, y, cardWidth, 112, "#fff", 14, "#E8EDF2"));
    items.push(text(left + 18, y + 27, label, 12, "#8492A1", 500));
    items.push(text(left + 18, y + 65, value, 23, project.ink, 750));
    items.push(text(left + 18, y + 91, foot, 11, index === 1 ? project.accent : "#8392A2", 600));
    items.push(circle(left + cardWidth - 27, y + 26, 4, project.accent));
  });
  return items.join("");
}

function chart(project, title, x, y, w, h) {
  const values = [34, 41, 37, 49, 45, 59, 52, 69, 64, 77, 72, 88, 82, 94, 91, 108, 102, 120, 115, 137, 130, 148, 143, 166];
  const top = y + 50, left = x + 24, width = w - 48, height = h - 85;
  const points = values.map((value, index) => `${left + index * width / (values.length - 1)},${top + height - value * .72}`).join(" ");
  const area = `${left},${top + height} ${points} ${left + width},${top + height}`;
  const marks = [0, 1, 2, 3].map((index) => line(left, top + index * (height / 3), left + width, top + index * (height / 3), "#EFF2F5")).join("");
  return `${rect(x, y, w, h, "#fff", 15, "#E8EDF2")}${text(x + 22, y + 29, title, 14, project.ink, 700)}${text(x + w - 104, y + 29, "Last 30 days  ⌄", 10, "#8794A2", 500)}${marks}<polygon points="${area}" fill="${project.pale}" opacity=".95"/><polyline points="${points}" fill="none" stroke="${project.accent}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>${text(left, y + h - 17, "01 Sep", 10, "#A0AAB5", 400)}${text(left + width * .44, y + h - 17, "15 Sep", 10, "#A0AAB5", 400)}${text(left + width - 34, y + h - 17, "30 Sep", 10, "#A0AAB5", 400)}`;
}

function lessonOutline(project, page, x, y, w, h) {
  const body = [rect(x, y, w, h, "#fff", 15, "#E8EDF2")];
  body.push(text(x + 22, y + 30, page.chart, 14, project.ink, 700));
  body.push(text(x + w - 94, y + 30, "72% complete", 10, project.accent, 700));
  body.push(rect(x + 22, y + 46, w - 44, 5, "#EDF1F4", 3));
  body.push(rect(x + 22, y + 46, (w - 44) * .72, 5, project.accent, 3));
  page.rows.slice(0, 4).forEach((row, index) => {
    const rowY = y + 82 + index * 52;
    body.push(circle(x + 38, rowY - 5, 13, index === 2 ? project.pale : "#F5F7F9"));
    body.push(text(x + 34, rowY - 1, row[0], 9, project.accent, 700));
    body.push(text(x + 64, rowY, row[1], 12, project.ink, 650));
    body.push(text(x + w - 150, rowY, row[2], 10, index === 2 ? project.accent : "#8492A1", 600));
    body.push(text(x + w - 64, rowY, row[3], 10, "#8492A1", 500, 'text-anchor="end"'));
    if (index < 3) body.push(line(x + 64, rowY + 17, x + w - 22, rowY + 17, "#EDF1F4"));
  });
  return body.join("");
}

function timelinePanel(project, page, x, y, w, h) {
  const body = [rect(x, y, w, h, "#fff", 15, "#E8EDF2")];
  body.push(text(x + 22, y + 30, page.chart, 14, project.ink, 700));
  page.rows.slice(0, 3).forEach((row, index) => {
    const rowY = y + 87 + index * 66;
    body.push(circle(x + 38, rowY - 4, 13, index === 0 ? project.pale : "#F5F7F9"));
    body.push(text(x + 34, rowY, String(index + 1), 9, project.accent, 800));
    if (index < 2) body.push(`<path d="M${x + 38} ${rowY + 11}V${rowY + 53}" stroke="#DDE5E9" stroke-width="2"/>`);
    body.push(text(x + 66, rowY - 3, row[0], 12, project.ink, 650));
    body.push(text(x + 66, rowY + 17, row[1], 10, "#7D8B98", 450));
    body.push(text(x + w - 24, rowY + 3, row[2], 10, project.accent, 650, 'text-anchor="end"'));
  });
  return body.join("");
}

function omrReviewPanel(project, page, x, y, w, h) {
  const body = [rect(x, y, w, h, "#fff", 15, "#E8EDF2")];
  body.push(text(x + 22, y + 30, page.chart, 14, project.ink, 700));
  body.push(text(x + 22, y + 53, "Candidate G10-0842 · Grade 10 Science · Page 1 of 2", 10, "#8794A2", 500));
  body.push(rect(x + 22, y + 70, 324, h - 92, "#FFFEFB", 10, "#E6E9EC"));
  body.push(text(x + 40, y + 94, "SCIENCE · RESPONSE SHEET", 9, "#657486", 800, 'letter-spacing="1"'));
  body.push(text(x + 40, y + 116, "Candidate ID  G10-0842", 9, "#8794A2", 500));
  ["A", "B", "C", "D"].forEach((option, optionIndex) => {
    body.push(text(x + 123 + optionIndex * 42, y + 136, option, 8, "#7D8B98", 700));
  });
  for (let row = 0; row < 10; row++) {
    const rowY = y + 151 + row * 13;
    const questionNumber = row === 9 ? 27 : row + 10;
    body.push(text(x + 40, rowY + 3, `Q${String(questionNumber).padStart(2, "0")}`, 8, "#617285", 600));
    ["A", "B", "C", "D"].forEach((option, optionIndex) => {
      const selected = (row === 2 && option === "C") || (row === 8 && ["B", "C"].includes(option));
      const cx = x + 126 + optionIndex * 42;
      body.push(circle(cx, rowY, 4, selected ? project.accent : "#fff"));
      body.push(`<circle cx="${cx}" cy="${rowY}" r="4" fill="none" stroke="${selected ? project.accent : "#BBC5CE"}" stroke-width="1"/>`);
    });
  }
  body.push(text(x + 374, y + 92, "REVIEW FLAGS", 9, "#8794A2", 800, 'letter-spacing="1"'));
  page.rows.slice(0, 3).forEach((row, index) => {
    const rowY = y + 126 + index * 54;
    body.push(text(x + 374, rowY, row[0], 10, project.ink, 700));
    body.push(text(x + 374, rowY + 17, row[1], 9, "#718096", 450));
    body.push(text(x + w - 22, rowY + 3, `${row[2]} · ${row[3]}`, 9, index === 1 ? "#C67B2D" : project.accent, 650, 'text-anchor="end"'));
    if (index < 2) body.push(line(x + 374, rowY + 27, x + w - 22, rowY + 27, "#EDF1F4"));
  });
  return body.join("");
}

function table(project, rows, x, y, w, columns = ["Name", "Details", "Value", "Status"]) {
  const output = [rect(x, y, w, 46, "#F8FAFC", 10)];
  const colWidth = w / columns.length;
  columns.forEach((column, index) => output.push(text(x + 18 + index * colWidth, y + 28, column, 10, "#8B98A6", 700, 'letter-spacing="0.8"')));
  rows.slice(0, 5).forEach((row, rowIndex) => {
    const rowY = y + 46 + rowIndex * 56;
    output.push(line(x + 1, rowY, x + w - 1, rowY, "#EDF1F4"));
    row.forEach((value, colIndex) => {
      const tone = colIndex === row.length - 1 && /active|complete|available|confirmed|ready|paid|on track|good standing|ahead|present|selected/i.test(value) ? project.accent : "#506174";
      output.push(text(x + 18 + colIndex * colWidth, rowY + 34, value, colIndex === 0 ? 12 : 11, colIndex === 0 ? project.ink : tone, colIndex === 0 ? 650 : 500));
    });
  });
  return output.join("");
}

function dashboard(project, page) {
  const body = [rect(0, 58, 1600, 942, "#F7F9FB"), sidebar(project, page, 0), topbar(project, "Overview")];
  body.push(heading(292, 184, project, page.title, page.subtitle));
  body.push(metricCards(project, page.stats, 292, 236, 304, 16));
  body.push(chart(project, page.chart, 292, 374, 850, 306));
  body.push(rect(1162, 374, 408, 306, "#fff", 15, "#E8EDF2"));
  body.push(text(1184, 407, "Recent activity", 14, project.ink, 700));
  page.rows.slice(0, 3).forEach((row, index) => {
    const y = 450 + index * 70;
    body.push(circle(1196, y - 3, 14, project.pale));
    body.push(text(1192, y + 1, String(index + 1), 10, project.accent, 800));
    body.push(text(1220, y - 6, row[0], 11, project.ink, 650));
    body.push(text(1220, y + 13, row[1], 10, "#8A97A4", 400));
    body.push(text(1220, y + 31, row[2], 10, project.accent, 650));
    if (index < 2) body.push(line(1196, y + 24, 1196, y + 67, "#E8EDF2"));
  });
  body.push(text(292, 720, "Latest updates", 15, project.ink, 700));
  body.push(table(project, page.rows, 292, 744, 1278, ["Item", "Description", "Status", "Next step"]));
  return body.join("");
}

function workflow(project, page) {
  const body = [rect(0, 58, 1600, 942, "#F7F9FB"), sidebar(project, page, 1), topbar(project, page.title)];
  body.push(heading(292, 184, project, page.title, page.subtitle));
  body.push(metricCards(project, page.stats, 292, 216, 304, 16));
  body.push(rect(292, 348, 1278, 54, "#fff", 12, "#E8EDF2"));
  body.push(text(314, 382, "Search by name, ID, or status", 12, "#98A4B1", 400));
  page.chips?.slice(0, 3).forEach((chip, index) => {
    const left = 1206 + index * 112;
    body.push(rect(left, 358, 102, 34, index === 0 ? project.pale : "#F8FAFC", 9, index === 0 ? project.pale : "#E8EDF2"));
    body.push(text(left + 14, 380, chip, 10, index === 0 ? project.accent : "#738294", 600));
  });
  body.push(rect(292, 420, 1278, 416, "#fff", 15, "#E8EDF2"));
  body.push(table(project, page.rows, 310, 438, 1242, page.columns ?? ["Item", "Details", "Value", "Status"]));
  body.push(rect(310, 803, 1242, 1, "#EDF1F4"));
  body.push(text(324, 828, `Showing ${page.rows.length} of ${page.stats[0][1]}`, 10, "#94A0AC", 400));
  body.push(text(1430, 828, "‹   1   2   3   ›", 11, project.accent, 700));
  return body.join("");
}

function detail(project, page) {
  const body = [rect(0, 58, 1600, 942, "#F7F9FB"), sidebar(project, page, 1), topbar(project, page.title)];
  body.push(heading(292, 184, project, page.title, page.subtitle));
  body.push(metricCards(project, page.stats, 292, 218, 304, 16));
  const contentPanel = project.slug === "digi-akshara" ? lessonOutline(project, page, 292, 354, 850, 300)
    : project.slug === "omr-sheet" ? omrReviewPanel(project, page, 292, 354, 850, 300)
      : ["child-care-management", "evergreen"].includes(project.slug) ? timelinePanel(project, page, 292, 354, 850, 300)
        : chart(project, page.chart, 292, 354, 850, 300);
  body.push(contentPanel);
  body.push(rect(1162, 354, 408, 300, "#fff", 15, "#E8EDF2"));
  body.push(text(1186, 388, "At a glance", 14, project.ink, 700));
  const showPhoto = ["digi-akshara", "omr-sheet", "child-care-management", "evergreen"].includes(project.slug);
  if (showPhoto) body.push(photo(project, 1186, 405, 360, 92, 12));
  page.rows.slice(0, showPhoto ? 2 : 3).forEach((row, index) => {
    const y = (showPhoto ? 527 : 430) + index * (showPhoto ? 54 : 68);
    body.push(text(1186, y, row[0], 11, "#8A97A4", 500));
    body.push(text(1186, y + 23, row[1], 13, project.ink, 650));
    body.push(text(1538, y + 23, row[2], 10, project.accent, 650, 'text-anchor="end"'));
    if (index < 2) body.push(line(1186, y + 39, 1538, y + 39));
  });
  body.push(text(292, 702, "More details", 15, project.ink, 700));
  body.push(rect(292, 720, 1278, 120, "#fff", 14, "#E8EDF2"));
  page.rows.slice(0, 3).forEach((row, index) => {
    const x = 318 + index * 414;
    body.push(text(x, 756, row[0], 10, "#8996A4", 500));
    body.push(text(x, 784, row[1], 13, project.ink, 650));
    body.push(text(x, 812, `${row[2]}  ·  ${row[3]}`, 11, project.accent, 600));
    if (index < 2) body.push(`<path d="M${x + 380} 740v76" stroke="#E9EEF2"/>`);
  });
  return body.join("");
}

function catalog(project, page) {
  const body = [rect(0, 58, 1600, 942, "#FBFCFD"), header(project, 58, false)];
  body.push(rect(0, 134, 1600, 866, "#FBFCFD"));
  body.push(heading(94, 208, project, page.title, page.subtitle));
  body.push(rect(94, 238, 1412, 48, "#fff", 12, "#E9EEF2"));
  body.push(text(116, 268, "Search the collection", 12, "#99A5B0", 400));
  page.chips?.slice(0, 5).forEach((chip, index) => {
    const x = 94 + index * 165;
    body.push(rect(x, 310, 150, 36, index === 0 ? project.ink : "#fff", 18, index === 0 ? project.ink : "#E7ECF0"));
    body.push(text(x + 18, 333, chip, 11, index === 0 ? "#fff" : "#6F7D8B", 600));
  });
  page.cards.slice(0, 3).forEach((card, index) => {
    const x = 94 + index * 478;
    const tones = [project.pale, "#F2F4F7", "#F8F1EA"];
    body.push(rect(x, 374, 450, 294, "#fff", 17, "#E8EDF2"));
    if (project.cardPhotoData?.length) {
      body.push(photo(project, x, 374, 450, 168, 17, project.cardPhotoData[index] ?? project.cardPhotoData[0]));
      body.push(`<rect x="${x + 18}" y="390" width="116" height="29" rx="14" fill="#fff" fill-opacity=".94"/>`);
      body.push(text(x + 32, 409, ["Popular", "Handpicked", "Available"][index], 10, project.ink, 700));
    } else if (project.slug === "brain-buzz" && page.title === "Color foundations") {
      body.push(rect(x, 374, 450, 168, card[2], 17));
      body.push(`<rect x="${x + 30}" y="403" width="390" height="110" rx="12" fill="#fff" fill-opacity=".96"/>`);
      body.push(text(x + 52, 442, card[0], 16, project.ink, 700));
      body.push(text(x + 52, 470, card[1], 12, "#738293", 500));
      body.push(rect(x + 52, 486, 116, 10, card[2], 5));
      body.push(text(x + 180, 496, card[2], 11, "#738293", 600));
    } else {
      body.push(rect(x, 374, 450, 168, tones[index], 17));
      body.push(rect(x + 13, 386, 424, 144, tones[index], 13));
      body.push(`<circle cx="${x + 368}" cy="448" r="52" fill="${project.accent}" opacity=".10"/>`);
      body.push(`<circle cx="${x + 368}" cy="448" r="34" fill="${project.accent}" opacity=".16"/>`);
      body.push(rect(x + 35, 428, 144, 60, "#fff", 12, "#E7ECF0"));
      body.push(text(x + 52, 454, project.brand.slice(0, 12), 12, project.accent, 700));
      body.push(text(x + 52, 474, project.slug === "mutual-funds" ? "3 year return" : "Featured", 10, "#82909F", 500));
      if (project.slug === "mutual-funds") {
        body.push(text(x + 284, 461, card[2].match(/\+\d+\.\d+%/)?.[0] ?? "+12.4%", 17, project.accent, 750));
        body.push(`<polyline points="${x + 273},496 ${x + 303},480 ${x + 332},488 ${x + 358},454 ${x + 388},468 ${x + 420},432" fill="none" stroke="${project.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
      }
    }
    body.push(text(x + 22, 578, card[0], 17, project.ink, 700));
    body.push(text(x + 22, 605, card[1], 11, "#7C8997", 450));
    body.push(text(x + 22, 642, card[2], 12, project.accent, 700));
    body.push(`<path d="M${x + 408} 620l10 0m-5-5 5 5-5 5" fill="none" stroke="${project.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  });
  body.push(rect(94, 710, 1412, 174, "url(#wash)", 18));
  body.push(text(128, 758, page.chart ?? "A considered collection, made easy to explore.", 17, project.ink, 700));
  body.push(text(128, 788, "Clear details, thoughtful choices, and everything you need to make the right decision.", 12, "#6E7D8C", 400));
  body.push(button(128, 813, page.cta ?? "Explore the collection", project.accent, 180));
  body.push(text(1170, 770, "Curated for you", 13, project.accent, 700));
  body.push(text(1170, 800, "A little inspiration goes a long way.", 11, "#778694", 400));
  return body.join("");
}

function landing(project, page) {
  const body = [rect(0, 58, 1600, 942, "#fff"), header(project, 58, false)];
  body.push(rect(0, 134, 1600, 430, "url(#wash)"));
  body.push(rect(94, 204, 72, 27, project.pale, 13));
  body.push(text(109, 222, "MADE FOR YOU", 9, project.accent, 800, 'letter-spacing="1"'));
  body.push(text(94, 278, page.title, 38, project.ink, 760, 'letter-spacing="-1.1"'));
  body.push(text(94, 314, page.subtitle, 15, "#697989", 400));
  body.push(button(94, 350, page.cta ?? "Explore the experience", project.accent, 190));
  body.push(text(94, 430, page.stats[0][1], 23, project.accent, 750));
  body.push(text(94, 452, page.stats[0][0], 11, "#758494", 500));
  body.push(text(228, 430, page.stats[1][1], 23, project.accent, 750));
  body.push(text(228, 452, page.stats[1][0], 11, "#758494", 500));
  body.push(rect(882, 176, 620, 334, "#fff", 22, "#E6EBEF"));
  body.push(photo(project, 904, 198, 576, 290, 17));
  body.push(rect(956, 244, 208, 164, "#fff", 14));
  body.push(text(976, 276, page.cards[0][0], 14, project.ink, 700));
  body.push(text(976, 302, page.cards[0][1], 10, "#738293", 400));
  body.push(line(976, 322, 1144, 322, "#E8EDF2"));
  body.push(text(976, 357, page.stats[2][1], 21, project.accent, 750));
  body.push(text(976, 382, page.stats[2][0], 10, "#8794A0", 500));
  body.push(rect(1186, 395, 232, 60, "#fff", 13));
  body.push(text(1204, 420, page.cards[1][0], 11, project.ink, 650));
  body.push(text(1204, 439, page.cards[1][1], 9, "#82909D", 400));
  body.push(text(94, 618, "A few good places to start", 20, project.ink, 720));
  body.push(text(94, 642, "Find the details, inspiration, or next step you came looking for.", 12, "#7C8997", 400));
  page.cards.slice(0, 3).forEach((card, index) => {
    const x = 94 + index * 478;
    body.push(rect(x, 674, 450, 164, "#fff", 15, "#E7ECF0"));
    body.push(rect(x + 18, 692, 56, 56, [project.pale, "#F4F0E9", "#EDF2F8"][index], 13));
    body.push(circle(x + 46, 720, 10, project.accent));
    body.push(text(x + 92, 714, card[0], 15, project.ink, 700));
    body.push(text(x + 92, 739, card[1], 11, "#7B8997", 400));
    body.push(text(x + 20, 790, card[2] ?? "Explore what’s possible", 11, project.accent, 650));
    body.push(`<path d="M${x + 411} 790h12m-5-5 5 5-5 5" fill="none" stroke="${project.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  });
  return body.join("");
}

function render(project, page) {
  const body = page.layout === "landing" ? landing(project, page)
    : page.layout === "catalog" ? catalog(project, page)
      : page.layout === "workflow" ? workflow(project, page)
        : page.layout === "detail" ? detail(project, page)
          : dashboard(project, page);
  return browser(project, page, body);
}

async function loadPhoto(url, file, width) {
  if (!existsSync(file)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not download preview image (${response.status}): ${url}`);
    const image = Buffer.from(await response.arrayBuffer());
    await sharp(image)
      .resize(width, Math.round(width * 9 / 16), { fit: "cover" })
      .webp({ quality: 84, effort: 6 })
      .toFile(file);
  }
  return (await sharp(await readFile(file)).resize(900, 506, { fit: "cover" }).jpeg({ quality: 80 }).toBuffer()).toString("base64");
}

for (const project of projects) {
  if (project.pages.length !== 4) throw new Error(`${project.slug} must define four screens.`);
  const projectDir = path.join(outputRoot, project.slug);
  await mkdir(projectDir, { recursive: true });
  project.photoData = project.photoUrl
    ? [await loadPhoto(project.photoUrl, path.join(projectDir, `${project.slug}-visual.webp`), 1600)]
    : [];
  if (project.cardPhotoUrls) {
    project.cardPhotoData = [];
    for (const [index, url] of project.cardPhotoUrls.entries()) {
      project.cardPhotoData.push(
        await loadPhoto(url, path.join(projectDir, `${project.slug}-listing-${index + 1}.webp`), 900),
      );
    }
  }

  for (const [index, page] of project.pages.entries()) {
    const file = path.join(projectDir, `${project.slug}-${index + 1}.webp`);
    const svg = Buffer.from(render(project, page));
    await sharp(svg).webp({ quality: 88, effort: 6 }).toFile(file);
    console.log(`Generated ${path.relative(root, file)}`);
  }
}
