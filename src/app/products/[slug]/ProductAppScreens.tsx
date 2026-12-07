"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import {
    Activity,
    ArrowUpRight,
    BatteryFull,
    Bell,
    Bike,
    CalendarDays,
    CarFront,
    Check,
    ChevronRight,
    CreditCard,
    FileText,
    Home,
    MapPin,
    MessageCircle,
    Package,
    Play,
    Search,
    ShieldCheck,
    Signal,
    Sparkles,
    Star,
    Ticket,
    Truck,
    UserRound,
    Video,
    Wifi,
} from "lucide-react";
import type { productsContent } from "@/data/companyContent";
import {
    productShowcaseAssets,
    type ProductShowcaseImage,
} from "./ProductAppScreenAssets";
import styles from "./ProductAppScreens.module.css";
import {
    productScreenPalettes,
    productShowcaseStories,
    type ProductShowcaseStory,
} from "./ProductAppScreenStories";

type ScreenLayout =
    | "overview"
    | "catalog"
    | "detail"
    | "seat-selection"
    | "schedule"
    | "tracking"
    | "checkout"
    | "workflow"
    | "chat"
    | "analytics"
    | "records"
    | "media"
    | "confirmation";

type ScreenDefinition = {
    title: string;
    layout: ScreenLayout;
};

type ProductScreenFlow = {
    brand: string;
    galleryBrand?: string;
    metric: string;
    metricLabel: string;
    screens: [ScreenDefinition, ScreenDefinition, ScreenDefinition, ScreenDefinition];
    galleryScreen: ScreenDefinition;
    galleryScreens?: ScreenDefinition[];
    navigation: [string, string, string, string];
    asset?: {
        src: string;
        alt: string;
    };
};

export type ProductFeature = {
    title: string;
    desc: string;
};

function AppGalleryImage({
    image,
    className,
}: {
    image: ProductShowcaseImage;
    className: string;
}) {
    return (
        <span className={`${styles.showcasePhotoFrame} ${className}`}>
            <Image src={image.src} alt={image.alt} fill sizes="160px" loading="eager" />
        </span>
    );
}

const screen = (title: string, layout: ScreenLayout): ScreenDefinition => ({ title, layout });

const ticketQrPattern = [
    "1111100111110",
    "1000100100010",
    "1010100101010",
    "1000100100010",
    "1111100111110",
    "0000000000000",
    "1101011010101",
    "0010110101100",
    "1011001110010",
    "0000000000000",
    "1111101010111",
    "1000100010001",
    "1010101011101",
];

const screenFlows: Record<string, ProductScreenFlow> = {
    "car-wash": {
        brand: "Baba Car Wash",
        metric: "18",
        metricLabel: "Bookings today",
        screens: [
            screen("Service overview", "overview"),
            screen("Choose a wash", "catalog"),
            screen("Select your time", "schedule"),
            screen("Technician en route", "tracking"),
        ],
        galleryScreen: screen("Booking confirmed", "confirmation"),
        galleryScreens: [
            screen("Choose your vehicle", "detail"),
            screen("Choose wash package", "catalog"),
            screen("Schedule your wash", "schedule"),
            screen("Confirm booking & payment", "checkout"),
            screen("Track technician", "tracking"),
            screen("Booking confirmation", "confirmation"),
            screen("Booking history", "records"),
        ],
        navigation: ["Home", "Services", "Bookings", "Account"],
    },
    grocery: {
        brand: "FreshCart",
        metric: "32 min",
        metricLabel: "Next delivery",
        screens: [
            screen("Fresh picks nearby", "catalog"),
            screen("Product details", "detail"),
            screen("Basket & checkout", "checkout"),
            screen("Delivery progress", "tracking"),
        ],
        galleryScreen: screen("Delivery preferences", "records"),
        navigation: ["Shop", "Search", "Orders", "Account"],
    },
    "courier-logistics": {
        brand: "RouteDesk",
        metric: "126",
        metricLabel: "Shipments today",
        asset: {
            src: "/portfolio/screens/on-demand-delivery-screen.svg",
            alt: "Delivery operations dashboard with shipment and route tracking",
        },
        screens: [
            screen("Dispatch overview", "overview"),
            screen("Create a shipment", "checkout"),
            screen("Route in progress", "tracking"),
            screen("Delivery confirmation", "records"),
        ],
        galleryScreen: screen("Proof of delivery", "confirmation"),
        galleryScreens: [
            screen("Create shipment", "checkout"),
            screen("Pickup & delivery addresses", "detail"),
            screen("Live parcel tracking", "tracking"),
            screen("Delivery status", "workflow"),
            screen("Proof of delivery", "confirmation"),
            screen("Shipment history", "records"),
        ],
        navigation: ["Shipments", "Track", "History", "Account"],
    },
    tickets: {
        brand: "PassPort",
        galleryBrand: "Panacea Pass",
        metric: "4",
        metricLabel: "Upcoming events",
        screens: [
            screen("Find an event", "catalog"),
            screen("Choose your seats", "detail"),
            screen("Secure ticket checkout", "checkout"),
            screen("Your digital tickets", "records"),
        ],
        galleryScreen: screen("Booking confirmed", "confirmation"),
        galleryScreens: [
            screen("Discover events", "catalog"),
            screen("Event details & venue", "detail"),
            screen("Select date & showtime", "schedule"),
            screen("Select your seats", "seat-selection"),
            screen("Ticket checkout", "checkout"),
            screen("Booking confirmed", "confirmation"),
            screen("My Bookings & Digital Ticket", "records"),
        ],
        navigation: ["Explore", "Tickets", "Saved", "Account"],
    },
    "party-rentals": {
        brand: "Gather Rentals",
        metric: "3",
        metricLabel: "Active reservations",
        screens: [
            screen("Rental collection", "catalog"),
            screen("Check availability", "schedule"),
            screen("Build your event order", "checkout"),
            screen("Delivery & pickup plan", "tracking"),
        ],
        galleryScreen: screen("Reservation confirmed", "confirmation"),
        navigation: ["Browse", "Bookings", "Orders", "Account"],
    },
    "appointment-booking": {
        brand: "Slotwise",
        metric: "9:30 AM",
        metricLabel: "Next appointment",
        screens: [
            screen("Choose a service", "catalog"),
            screen("Staff availability", "schedule"),
            screen("Booking confirmation", "detail"),
            screen("Your appointments", "records"),
        ],
        galleryScreen: screen("Appointment reminders", "confirmation"),
        navigation: ["Services", "Schedule", "Bookings", "Account"],
    },
    "home-services": {
        brand: "HomeHelp",
        metric: "2",
        metricLabel: "Jobs this week",
        screens: [
            screen("Browse home services", "catalog"),
            screen("Professional profile", "detail"),
            screen("Choose a visit window", "schedule"),
            screen("Technician arrival", "tracking"),
        ],
        galleryScreen: screen("Service complete", "confirmation"),
        navigation: ["Services", "Jobs", "Messages", "Account"],
    },
    "multi-vendor-marketplace": {
        brand: "MarketSquare",
        metric: "24",
        metricLabel: "New orders",
        screens: [
            screen("Explore independent stores", "catalog"),
            screen("Seller storefront", "detail"),
            screen("Unified marketplace cart", "checkout"),
            screen("Seller order center", "workflow"),
        ],
        galleryScreen: screen("Seller delivery status", "tracking"),
        navigation: ["Stores", "Search", "Orders", "Account"],
    },
    "online-store": {
        brand: "Northstar Store",
        metric: "₹4,820",
        metricLabel: "Order total",
        screens: [
            screen("Shop the collection", "catalog"),
            screen("Product details", "detail"),
            screen("Order checkout", "checkout"),
            screen("Track your order", "tracking"),
        ],
        galleryScreen: screen("Order confirmed", "confirmation"),
        navigation: ["Shop", "Search", "Cart", "Account"],
    },
    "subscription-commerce": {
        brand: "Everbox",
        metric: "Active",
        metricLabel: "Monthly plan",
        screens: [
            screen("Discover a subscription", "catalog"),
            screen("Plan details", "detail"),
            screen("Manage your delivery", "schedule"),
            screen("Billing & invoices", "records"),
        ],
        galleryScreen: screen("Renewal confirmed", "confirmation"),
        galleryScreens: [
            screen("Browse subscription plans", "catalog"),
            screen("Compare plans", "detail"),
            screen("Subscription details", "detail"),
            screen("Payment & recurring billing", "checkout"),
            screen("Active subscription", "overview"),
            screen("Manage or cancel subscription", "records"),
        ],
        navigation: ["Discover", "Deliveries", "Billing", "Account"],
    },
    "b2b-marketplace": {
        brand: "TradeLane",
        metric: "12",
        metricLabel: "Open purchase orders",
        screens: [
            screen("Wholesale catalog", "catalog"),
            screen("Request a quote", "workflow"),
            screen("Compare supplier quotes", "detail"),
            screen("Purchase order & invoice", "checkout"),
        ],
        galleryScreen: screen("Purchase order status", "tracking"),
        navigation: ["Catalog", "Quotes", "Orders", "Account"],
    },
    school: {
        brand: "CampusConnect",
        metric: "92%",
        metricLabel: "Attendance this week",
        screens: [
            screen("School day overview", "overview"),
            screen("Class timetable", "schedule"),
            screen("Homework & report card", "records"),
            screen("School bus location", "tracking"),
        ],
        galleryScreen: screen("Family updates", "chat"),
        navigation: ["Home", "Schedule", "Messages", "Account"],
    },
    "child-care": {
        brand: "LittleSteps",
        metric: "38 / 42",
        metricLabel: "Children checked in",
        asset: {
            src: "/portfolio/screens/child-care-management-screen.svg",
            alt: "Child care center attendance, classroom and billing management dashboard",
        },
        screens: [
            screen("Center dashboard", "overview"),
            screen("Child check-in", "workflow"),
            screen("Today's family update", "chat"),
            screen("Daily care report", "records"),
        ],
        galleryScreen: screen("Authorized pickup", "detail"),
        navigation: ["Today", "Children", "Updates", "Account"],
    },
    omr: {
        brand: "OMR Evaluate",
        metric: "1,248",
        metricLabel: "Sheets processed",
        asset: {
            src: "/portfolio/screens/omr-sheet-screen.svg",
            alt: "OMR answer sheet scanner and evaluation results interface",
        },
        screens: [
            screen("Evaluation dashboard", "overview"),
            screen("Answer sheet scan", "records"),
            screen("Review detected marks", "detail"),
            screen("Exam results & audit", "analytics"),
        ],
        galleryScreen: screen("Score report", "analytics"),
        navigation: ["Exams", "Scan", "Results", "Account"],
    },
    elearning: {
        brand: "Digi Akshara",
        metric: "70%",
        metricLabel: "Course progress",
        asset: {
            src: "/portfolio/screens/digi-akshara-screen.svg",
            alt: "Mobile learning app with course chapters and learner progress",
        },
        screens: [
            screen("My learning dashboard", "overview"),
            screen("Course lesson", "media"),
            screen("Knowledge check", "detail"),
            screen("Learning progress", "analytics"),
        ],
        galleryScreen: screen("Lesson notes", "records"),
        navigation: ["Learn", "Courses", "Notes", "Account"],
    },
    "interactive-media": {
        brand: "Playwave",
        metric: "Live",
        metricLabel: "Audience session",
        screens: [
            screen("Discover shows", "catalog"),
            screen("Interactive player", "media"),
            screen("Live audience poll", "detail"),
            screen("Creator studio", "analytics"),
        ],
        galleryScreen: screen("Audience chat", "chat"),
        navigation: ["Discover", "Live", "Shows", "Account"],
    },
    "patient-management": {
        brand: "CareDesk",
        metric: "14",
        metricLabel: "Patients in queue",
        screens: [
            screen("Clinical dashboard", "overview"),
            screen("Patient health record", "records"),
            screen("Appointment schedule", "schedule"),
            screen("Billing & claims", "checkout"),
        ],
        galleryScreen: screen("Care plan", "records"),
        navigation: ["Patients", "Schedule", "Records", "Account"],
    },
    telemedicine: {
        brand: "CareConnect",
        metric: "2:30 PM",
        metricLabel: "Next consultation",
        screens: [
            screen("Find a specialist", "catalog"),
            screen("Book a video visit", "schedule"),
            screen("Secure consultation", "media"),
            screen("Prescription & follow-up", "records"),
        ],
        galleryScreen: screen("Follow-up plan", "records"),
        navigation: ["Home", "Visits", "Messages", "Account"],
    },
    "clinic-booking": {
        brand: "ClinicTime",
        metric: "6",
        metricLabel: "Open appointments",
        screens: [
            screen("Find a clinic", "catalog"),
            screen("Doctor availability", "schedule"),
            screen("Patient intake", "records"),
            screen("Appointment confirmed", "detail"),
        ],
        galleryScreen: screen("Visit confirmed", "confirmation"),
        navigation: ["Clinics", "Bookings", "Records", "Account"],
    },
    "fitness-wellness": {
        brand: "Form & Flow",
        metric: "4",
        metricLabel: "Workouts this week",
        screens: [
            screen("Wellness dashboard", "overview"),
            screen("Book a studio class", "schedule"),
            screen("Today's training plan", "workflow"),
            screen("Progress & milestones", "analytics"),
        ],
        galleryScreen: screen("Workout history", "records"),
        navigation: ["Today", "Classes", "Progress", "Account"],
    },
    influencers: {
        brand: "CreatorLoop",
        metric: "₹84k",
        metricLabel: "Campaign reach value",
        screens: [
            screen("Discover creators", "catalog"),
            screen("Creator campaign profile", "detail"),
            screen("Review campaign deliverables", "workflow"),
            screen("Campaign performance", "analytics"),
        ],
        galleryScreen: screen("Creator messages", "chat"),
        navigation: ["Discover", "Campaigns", "Messages", "Account"],
    },
    "community-platform": {
        brand: "CommonGround",
        metric: "128",
        metricLabel: "Members active today",
        screens: [
            screen("Community activity", "overview"),
            screen("Groups & conversations", "chat"),
            screen("Member event calendar", "schedule"),
            screen("Moderation queue", "workflow"),
        ],
        galleryScreen: screen("Member directory", "catalog"),
        navigation: ["Feed", "Groups", "Events", "Account"],
    },
    "content-sharing": {
        brand: "FrameSocial",
        metric: "2.4k",
        metricLabel: "Creator followers",
        screens: [
            screen("Personalized discovery", "catalog"),
            screen("Watch & respond", "media"),
            screen("Publish new content", "workflow"),
            screen("Creator earnings", "analytics"),
        ],
        galleryScreen: screen("Draft preview", "media"),
        navigation: ["Feed", "Create", "Saved", "Account"],
    },
    "messaging-app": {
        brand: "Threadline",
        metric: "8",
        metricLabel: "Unread conversations",
        screens: [
            screen("Your conversations", "chat"),
            screen("Project group chat", "chat"),
            screen("Shared files & media", "records"),
            screen("Privacy & notifications", "detail"),
        ],
        galleryScreen: screen("Voice call", "media"),
        navigation: ["Chats", "Calls", "Contacts", "Account"],
    },
    "ai-assistant": {
        brand: "Atlas AI",
        metric: "98.4%",
        metricLabel: "Grounded responses",
        screens: [
            screen("Ask your AI assistant", "chat"),
            screen("Answer sources", "records"),
            screen("Connected business tools", "workflow"),
            screen("Safety & usage monitor", "analytics"),
        ],
        galleryScreen: screen("Conversation history", "chat"),
        navigation: ["Chat", "Sources", "Tools", "Account"],
    },
    "rag-knowledge-base": {
        brand: "Sourcewise",
        metric: "12,480",
        metricLabel: "Indexed passages",
        screens: [
            screen("Knowledge workspace", "overview"),
            screen("Search company documents", "catalog"),
            screen("Answer with citations", "records"),
            screen("Document access controls", "workflow"),
        ],
        galleryScreen: screen("Citation details", "records"),
        navigation: ["Search", "Library", "Sources", "Account"],
    },
    "ai-automation": {
        brand: "FlowPilot",
        metric: "86%",
        metricLabel: "Tasks automated",
        screens: [
            screen("Automation workspace", "overview"),
            screen("Build a workflow", "workflow"),
            screen("Review an exception", "records"),
            screen("Run performance", "analytics"),
        ],
        galleryScreen: screen("Run history", "records"),
        navigation: ["Flows", "Runs", "Alerts", "Account"],
    },
    "predictive-analytics": {
        brand: "ForecastIQ",
        metric: "94.2%",
        metricLabel: "Forecast accuracy",
        screens: [
            screen("Executive insights", "overview"),
            screen("Demand forecast", "analytics"),
            screen("Anomaly alert details", "records"),
            screen("Model health monitor", "analytics"),
        ],
        galleryScreen: screen("Forecast alert", "records"),
        navigation: ["Overview", "Reports", "Alerts", "Account"],
    },
} satisfies Record<Exclude<keyof typeof productsContent, "food-delivery">, ProductScreenFlow>;

const layoutLabels: Record<ScreenLayout, string> = {
    overview: "Workspace overview",
    catalog: "Browse & discover",
    detail: "Details & selection",
    "seat-selection": "Choose your seats",
    schedule: "Schedule & availability",
    tracking: "Live status",
    checkout: "Order & payment",
    workflow: "Workflow",
    chat: "Messages",
    analytics: "Insights",
    records: "Records",
    media: "Now playing",
    confirmation: "Confirmation",
};

function getScreenVisual(
    layout: ScreenLayout,
    metric: string,
    metricLabel: string,
    features: ProductFeature[],
    index: number,
) {
    const firstFeature = features[index % features.length];
    const secondFeature = features[(index + 1) % features.length];
    const thirdFeature = features[(index + 2) % features.length];

    if (layout === "tracking") {
        return (
            <div className={styles.mapVisual}>
                <span className={styles.mapRoadOne} />
                <span className={styles.mapRoadTwo} />
                <span className={styles.mapRoute} />
                <span className={styles.mapStart}><MapPin /></span>
                <span className={styles.mapEnd}><MapPin /></span>
                <div className={styles.mapEta}><small>LIVE UPDATE</small><b>{metric}</b></div>
            </div>
        );
    }

    if (layout === "schedule") {
        return (
            <div className={styles.scheduleVisual}>
                <div className={styles.calendarHead}><CalendarDays /><b>{metricLabel}</b><ChevronRight /></div>
                <div className={styles.dateStrip}>
                    {["MON", "TUE", "WED", "THU"].map((day, dayIndex) => (
                        <span className={dayIndex === 1 ? styles.dateActive : ""} key={day}>
                            <small>{day}</small><b>{12 + dayIndex}</b>
                        </span>
                    ))}
                </div>
                <div className={styles.timeSlots}>
                    <span>09:30</span><span className={styles.slotSelected}>10:15</span><span>11:00</span>
                </div>
            </div>
        );
    }

    if (layout === "checkout") {
        return (
            <div className={styles.checkoutVisual}>
                <div className={styles.checkoutItem}>
                    <span className={styles.visualIcon}><Package /></span>
                    <span><b>{firstFeature.title}</b><small>{firstFeature.desc}</small></span>
                    <b>{metric}</b>
                </div>
                <div className={styles.checkoutItem}>
                    <span className={styles.visualIcon}><CreditCard /></span>
                    <span><b>Payment method</b><small>Secure payment selected</small></span>
                    <Check />
                </div>
                <div className={styles.checkoutTotal}><span>{metricLabel}</span><b>{metric}</b></div>
            </div>
        );
    }

    if (layout === "workflow") {
        return (
            <div className={styles.workflowVisual}>
                {[firstFeature, secondFeature, thirdFeature].map((feature, rowIndex) => (
                    <div className={styles.workflowStep} key={feature.title}>
                        <span className={rowIndex === 0 ? styles.stepDone : ""}>
                            {rowIndex === 0 ? <Check /> : rowIndex + 1}
                        </span>
                        <div><b>{feature.title}</b><small>{feature.desc}</small></div>
                        {rowIndex === 0 && <Check className={styles.stepCheck} />}
                    </div>
                ))}
            </div>
        );
    }

    if (layout === "chat") {
        return (
            <div className={styles.chatVisual}>
                <div className={styles.chatMessage}><span>{firstFeature.title}</span><small>{firstFeature.desc}</small></div>
                <div className={`${styles.chatMessage} ${styles.chatReply}`}><span>Update received</span><small>{secondFeature.desc}</small></div>
                <div className={styles.chatCompose}><MessageCircle /><span>Write a message</span><ArrowUpRight /></div>
            </div>
        );
    }

    if (layout === "media") {
        return (
            <div className={styles.mediaVisual}>
                <div className={styles.mediaPlayer}><Video /><span className={styles.playButton}><Play /></span></div>
                <div className={styles.mediaProgress}><span /></div>
                <div className={styles.mediaMeta}><b>{firstFeature.title}</b><small>{firstFeature.desc}</small></div>
            </div>
        );
    }

    if (layout === "records") {
        return (
            <div className={styles.recordsVisual}>
                <div className={styles.recordsMeta}><FileText /><span><b>{firstFeature.title}</b><small>Updated just now</small></span><ChevronRight /></div>
                <div className={styles.recordMetric}><small>{metricLabel}</small><b>{metric}</b><span><Activity /> Within expected range</span></div>
                <div className={styles.recordRow}><ShieldCheck /><span>{secondFeature.title}</span><Check /></div>
            </div>
        );
    }

    if (layout === "catalog") {
        return (
            <div className={styles.catalogVisual}>
                <div className={styles.searchBox}><Search /><span>Search {firstFeature.title.toLowerCase()}</span></div>
                <div className={styles.categoryChips}><span>For you</span><span>Popular</span><span>Nearby</span></div>
                <div className={styles.catalogTiles}>
                    {[firstFeature, secondFeature].map((feature, tileIndex) => (
                        <div className={styles.catalogTile} key={feature.title}>
                            <span className={tileIndex === 0 ? styles.tileArtBlue : styles.tileArtLilac}>
                                {tileIndex === 0 ? <Sparkles /> : <Star />}
                            </span>
                            <b>{feature.title}</b>
                            <small>{feature.desc}</small>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (layout === "detail") {
        return (
            <div className={styles.detailVisual}>
                <div className={styles.detailHero}>
                    <span><Sparkles /></span>
                    <div><b>{firstFeature.title}</b><small>{firstFeature.desc}</small></div>
                    <span className={styles.rating}><Star /> 4.9</span>
                </div>
                <div className={styles.detailInfo}><span>FEATURES</span><b>{secondFeature.title}</b><small>{secondFeature.desc}</small></div>
                <div className={styles.detailAction}>Continue <ChevronRight /></div>
            </div>
        );
    }

    const isAnalytics = layout === "analytics";
    return (
        <div className={styles.metricVisual}>
            <div className={styles.metricCard}>
                <span><small>{metricLabel}</small><b>{metric}</b></span>
                <span className={styles.metricTrend}><ArrowUpRight /> 12.8%</span>
            </div>
            <div className={styles.chartVisual} aria-hidden="true">
                {[38, 58, 46, 75, 54, 88, 66, 96, 72].map((height, barIndex) => (
                    <span
                        key={barIndex}
                        className={barIndex === 7 ? styles.chartBarActive : ""}
                        style={{ height: `${height}%` }}
                    />
                ))}
            </div>
            <div className={styles.metricFooter}><span>{isAnalytics ? thirdFeature.title : firstFeature.title}</span><b>{isAnalytics ? "↑ 18.6%" : "On track"}</b></div>
        </div>
    );
}

function ProductPhone({
    brand,
    screen: screenDefinition,
    features,
    metric,
    metricLabel,
    index,
    asset,
}: {
    brand: string;
    screen: ScreenDefinition;
    features: ProductFeature[];
    metric: string;
    metricLabel: string;
    index: number;
    asset?: ProductScreenFlow["asset"];
}) {
    const firstFeature = features[index % features.length];
    const secondFeature = features[(index + 1) % features.length];

    return (
        <article className={styles.phoneFrame} role="listitem" aria-label={`${brand} ${screenDefinition.title} screen`}>
            <div className={styles.phoneScreen}>
                <div className={styles.statusBar}>
                    <span>•••</span><span className={styles.dynamicIsland} /><span>● ▰</span>
                </div>
                <div className={styles.appScreen}>
                    <div className={styles.appToolbar}>
                        <span className={styles.brandMark}>{brand.slice(0, 1)}</span>
                        <b>{brand}</b>
                        <Bell />
                    </div>
                    <div className={styles.screenHeading}>
                        <small>{layoutLabels[screenDefinition.layout]}</small>
                        <h3>{screenDefinition.title}</h3>
                    </div>
                    {asset && index === 0 ? (
                        <div className={styles.assetPreview}>
                            <Image src={asset.src} alt={asset.alt} fill sizes="220px" />
                        </div>
                    ) : (
                        getScreenVisual(screenDefinition.layout, metric, metricLabel, features, index)
                    )}
                    <div className={styles.featureRows}>
                        {[firstFeature, secondFeature].map((feature, rowIndex) => (
                            <div className={styles.featureRow} key={feature.title}>
                                <span className={styles.featureRowIcon}>{rowIndex === 0 ? <Check /> : <ChevronRight />}</span>
                                <span><b>{feature.title}</b><small>{feature.desc}</small></span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.bottomNav}>
                        <span className={styles.navActive}><Activity />Home</span>
                        <span><Search />Explore</span>
                        <span><FileText />Activity</span>
                        <span><ShieldCheck />Account</span>
                    </div>
                </div>
            </div>
        </article>
    );
}

function getProductSpecificScreen(
    slug: string,
    title: string,
    images: ProductShowcaseImage[],
) {
    if (slug === "car-wash") {
        if (title === "Choose wash package") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Packages for your sedan</b><span>3 options</span></div>
                    <div className={styles.showcaseChoiceCard}>
                        <AppGalleryImage image={images[0]} className={styles.showcaseChoiceImage} />
                        <span className={styles.showcaseChoiceCopy}><b>Essential Wash</b><small>Exterior clean · 25 min</small></span>
                        <strong>₹399</strong>
                    </div>
                    <div className={`${styles.showcaseChoiceCard} ${styles.showcaseChoiceSelected}`}>
                        <AppGalleryImage image={images[1]} className={styles.showcaseChoiceImage} />
                        <span className={styles.showcaseChoiceCopy}><b>Premium Detail</b><small>Interior + exterior · 60 min</small></span>
                        <strong>₹999</strong>
                    </div>
                    <div className={styles.showcaseInfoCard}>
                        <small>POPULAR ADD-ON</small><b>Tyre polish · +₹149</b><span>Added to your selected package</span>
                    </div>
                    <div className={styles.showcasePrimaryAction}>Continue to schedule <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Confirm booking & payment") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Booking summary</b><span>Edit</span></div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>VEHICLE</small><b>Honda City · Sedan</b></div>
                        <div><small>PACKAGE</small><b>Premium Detail · Tyre polish</b></div>
                        <div><small>APPOINTMENT</small><b>Tue, 18 Jun · 10:15 AM</b></div>
                    </div>
                    <div className={styles.showcasePaymentRow}><CreditCard /><span>Visa ending in 4242</span><Check /></div>
                    <div className={styles.showcaseTotal}><span>Total due</span><b>₹1,148</b></div>
                    <div className={styles.showcasePrimaryAction}>Confirm &amp; pay <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Track technician") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseMap}>
                        <span className={styles.showcaseMapRoadOne} /><span className={styles.showcaseMapRoadTwo} />
                        <span className={styles.showcaseMapRoute} /><span className={styles.showcaseMapStart}><MapPin /></span>
                        <span className={styles.showcaseMapEnd}><MapPin /></span>
                        <span className={styles.showcaseMapLabel}><small>ARRIVING IN</small><b>8 minutes</b></span>
                    </div>
                    <div className={styles.showcaseStatusCard}>
                        <span className={styles.showcaseStatusDot} />
                        <span><b>Arjun is on the way</b><small>Technician · 1.2 km away</small></span>
                        <ChevronRight />
                    </div>
                    <div className={styles.showcaseRouteStep}><Check /><span>Service bay prepared</span><small>Complete</small></div>
                    <div className={styles.showcasePrimaryAction}>Message technician <MessageCircle /></div>
                </div>
            );
        }

        if (title === "Booking confirmation") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseConfirmation}>
                        <span className={styles.showcaseConfirmationIcon}><Check /></span>
                        <b>Wash booked successfully</b>
                        <small>Booking #BW-2841 · Payment received</small>
                    </div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>WHEN</small><b>Tue, 18 Jun · 10:15 AM</b></div>
                        <div><small>WHERE</small><b>12 Lakeview Road, Banjara Hills</b></div>
                        <div><small>SERVICE</small><b>Premium Detail · Honda City</b></div>
                    </div>
                    <div className={styles.showcasePrimaryAction}>View booking <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Booking history") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Your bookings</b><span>Past 90 days</span></div>
                    <div className={styles.showcaseHistoryRow}>
                        <span className={styles.showcaseHistoryIcon}><Check /></span>
                        <span><b>Premium Detail</b><small>Honda City · 18 Jun</small></span>
                        <strong>₹999</strong>
                    </div>
                    <div className={styles.showcaseHistoryRow}>
                        <span className={styles.showcaseHistoryIcon}><CarFront /></span>
                        <span><b>Essential Wash</b><small>Maruti Swift · 02 Jun</small></span>
                        <strong>₹399</strong>
                    </div>
                    <div className={styles.showcaseHistoryRow}>
                        <span className={styles.showcaseHistoryIcon}><Check /></span>
                        <span><b>Interior refresh</b><small>Honda City · 19 May</small></span>
                        <strong>₹599</strong>
                    </div>
                    <div className={styles.showcaseInfoCard}><small>LOYALTY REWARDS</small><b>240 points available</b><span>Redeem on your next wash</span></div>
                </div>
            );
        }
    }

    if (slug === "tickets") {
        if (title === "Discover events") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSearch}><Search /><span>Artists, events, venues</span><MapPin /></div>
                    <div className={styles.showcaseCategoryChips}><span>Events</span><span>Movies</span><span>Travel</span></div>
                    <div className={styles.showcaseEventCard}>
                        <AppGalleryImage image={images[0]} className={styles.showcaseEventImage} />
                        <div className={styles.showcaseEventCopy}><small>LIVE MUSIC · HYDERABAD</small><b>Indie Nights Festival</b><span>HITEX Exhibition Center</span></div>
                        <ChevronRight />
                    </div>
                    <div className={styles.showcaseEventCard}>
                        <AppGalleryImage image={images[1]} className={styles.showcaseEventImage} />
                        <div className={styles.showcaseEventCopy}><small>MOVIES · PRASADS</small><b>Friday Film Night</b><span>Showtimes from 6:20 PM</span></div>
                        <ChevronRight />
                    </div>
                    <div className={styles.showcaseEventCard}>
                        <AppGalleryImage image={images[2]} className={styles.showcaseEventImage} />
                        <div className={styles.showcaseEventCopy}><small>TRAVEL · WEEKEND ESCAPES</small><b>Araku Valley Express</b><span>Hyderabad · Sat, 29 Jun</span></div>
                        <ChevronRight />
                    </div>
                    <div className={styles.showcaseSectionTitle}><b>Popular this week</b><span>See all</span></div>
                </div>
            );
        }

        if (title === "Event details & venue") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseEventHero}>
                        <AppGalleryImage image={images[0]} className={styles.showcaseEventBackdrop} />
                        <span><Ticket /></span><small>LIVE MUSIC · ALL AGES</small><b>Indie Nights Festival</b>
                    </div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>DATE &amp; TIME</small><b>Fri, 24 Jun · 7:30 PM</b></div>
                        <div><small>VENUE</small><b>HITEX Exhibition Center</b></div>
                        <div><small>DOORS OPEN</small><b>6:30 PM · Hyderabad</b></div>
                    </div>
                    <div className={styles.showcaseInfoCard}><small>ABOUT THE EVENT</small><b>One night of live indie music</b><span>Entry from ₹1,200 · Limited seats</span></div>
                    <div className={styles.showcasePrimaryAction}>Choose tickets <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Select your seats") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Choose your seats</b><span>2 selected</span></div>
                    <div className={styles.showcaseStage}>STAGE</div>
                    <div className={styles.showcaseSeatGrid} role="grid" aria-label="Interactive seat selection preview">
                        {Array.from({ length: 30 }, (_, seatIndex) => (
                            <span
                                key={seatIndex}
                                className={`${styles.showcaseSeat} ${[8, 9].includes(seatIndex) ? styles.showcaseSeatSelected : ""} ${[3, 17, 24].includes(seatIndex) ? styles.showcaseSeatTaken : ""}`}
                                role="gridcell"
                                aria-label={`Seat ${seatIndex + 1} ${[8, 9].includes(seatIndex) ? "selected" : [3, 17, 24].includes(seatIndex) ? "reserved" : "available"}`}
                            />
                        ))}
                    </div>
                    <div className={styles.showcaseSeatLegend}><span><i /> Available</span><span><i className={styles.showcaseLegendSelected} /> Selected</span><span><i className={styles.showcaseLegendTaken} /> Sold</span></div>
                    <div className={styles.showcaseTotal}><span>Section B · B12, B13</span><b>₹2,800</b></div>
                    <div className={styles.showcasePrimaryAction}>Continue to checkout <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Ticket checkout") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Order summary</b><span>Edit seats</span></div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>EVENT</small><b>Indie Nights Festival</b></div>
                        <div><small>SEATS</small><b>Section B · Row 4 · Seats 12–13</b></div>
                        <div><small>DATE</small><b>Fri, 24 Jun · 7:30 PM</b></div>
                    </div>
                    <div className={styles.showcasePaymentRow}><CreditCard /><span>Visa ending in 4242</span><Check /></div>
                    <div className={styles.showcaseTotal}><span>2 tickets + fees</span><b>₹2,980</b></div>
                    <div className={styles.showcasePrimaryAction}>Pay securely <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Booking confirmed") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseConfirmation}>
                        <span className={styles.showcaseConfirmationIcon}><Check /></span>
                        <b>Your tickets are confirmed</b>
                        <small>Order #PP-2841 · 2 tickets</small>
                    </div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>EVENT</small><b>Indie Nights Festival</b></div>
                        <div><small>WHEN</small><b>Fri, 24 Jun · 7:30 PM</b></div>
                        <div><small>SEATS</small><b>Section B · B12–B13</b></div>
                    </div>
                    <div className={styles.showcasePrimaryAction}>Open digital tickets <ChevronRight /></div>
                </div>
            );
        }

        if (title === "My Bookings & Digital Ticket") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>My bookings</b><span>Upcoming · Past</span></div>
                    <div className={styles.showcaseDigitalTicket}>
                        <div className={styles.showcaseTicketCopy}><small>ADMISSION PASS · 2 TICKETS</small><b>Indie Nights Festival</b><span>Fri, 24 Jun · 7:30 PM</span></div>
                        <div className={styles.showcaseQrBox}>
                            <div className={styles.showcaseQrPattern} role="img" aria-label="Illustrative ticket QR code">
                                {ticketQrPattern.flatMap((row, rowIndex) =>
                                    Array.from(row).map((cell, columnIndex) => (
                                        <span
                                            className={cell === "1" ? styles.showcaseQrModule : ""}
                                            key={`${rowIndex}-${columnIndex}`}
                                        />
                                    )),
                                )}
                            </div>
                            <span>SCAN AT ENTRY</span>
                        </div>
                        <div className={styles.showcaseTicketFooter}><span>SECTION B</span><b>Row 4 · Seats 12–13</b></div>
                    </div>
                    <div className={styles.showcaseHistoryRow}>
                        <span className={styles.showcaseHistoryIcon}><Check /></span>
                        <span><b>Saturday Laugh Club</b><small>29 May · 2 tickets · Used</small></span>
                        <ChevronRight />
                    </div>
                    <div className={styles.showcasePrimaryAction}>Add ticket to wallet <ChevronRight /></div>
                </div>
            );
        }
    }

    if (slug === "courier-logistics") {
        if (title === "Create shipment") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Parcel details</b><span>Step 1 of 3</span></div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>PARCEL TYPE</small><b>Small package · 2.0 kg</b></div>
                        <div><small>DELIVERY SPEED</small><b>Standard · 1–2 business days</b></div>
                    </div>
                    <div className={styles.showcaseFormField}><AppGalleryImage image={images[0]} className={styles.showcaseFormImage} /><span><small>CONTENTS</small><b>Documents &amp; accessories</b></span><ChevronRight /></div>
                    <div className={styles.showcaseFormField}><CreditCard /><span><small>PAYMENT</small><b>Charge sender · Visa •• 4242</b></span><ChevronRight /></div>
                    <div className={styles.showcasePrimaryAction}>Continue to addresses <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Pickup & delivery addresses") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Route details</b><span>Edit</span></div>
                    <div className={styles.showcaseAddressStack}>
                        <div><span className={styles.showcaseAddressPickup}><MapPin /></span><span><small>PICKUP FROM</small><b>12 Lakeview Road</b><em>Banjara Hills, Hyderabad</em></span></div>
                        <span className={styles.showcaseAddressConnector} />
                        <div><span className={styles.showcaseAddressDrop}><MapPin /></span><span><small>DELIVER TO</small><b>48 Jubilee Hills Road</b><em>Jubilee Hills, Hyderabad</em></span></div>
                    </div>
                    <div className={styles.showcaseInfoCard}><small>PICKUP WINDOW</small><b>Today · 2:00–4:00 PM</b><span>Recipient: A. Patel · Contact confirmed</span></div>
                    <div className={styles.showcasePrimaryAction}>Confirm addresses <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Live parcel tracking") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseMap}>
                        <span className={styles.showcaseMapRoadOne} /><span className={styles.showcaseMapRoadTwo} />
                        <span className={styles.showcaseMapRoute} /><span className={styles.showcaseMapStart}><MapPin /></span>
                        <span className={styles.showcaseMapEnd}><MapPin /></span>
                        <span className={styles.showcaseMapLabel}><small>ESTIMATED DELIVERY</small><b>Today · 4:20 PM</b></span>
                    </div>
                    <div className={styles.showcaseStatusCard}>
                        <AppGalleryImage image={images[1]} className={styles.showcaseStatusImage} />
                        <span><b>Out for delivery</b><small>Shipment RT-8472 · 2 stops away</small></span>
                        <Truck />
                    </div>
                    <div className={styles.showcaseRouteStep}><Check /><span>Parcel scanned at local hub</span><small>1:42 PM</small></div>
                </div>
            );
        }

        if (title === "Delivery status") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseStatusBanner}><span><Truck /></span><span><small>IN TRANSIT</small><b>Shipment RT-8472</b></span><ChevronRight /></div>
                    <div className={styles.showcaseDeliveryTimeline}>
                        <div className={styles.showcaseTimelineComplete}><i><Check /></i><span><b>Shipment booked</b><small>Today · 9:05 AM</small></span></div>
                        <div className={styles.showcaseTimelineComplete}><i><Check /></i><span><b>Picked up</b><small>Today · 10:20 AM</small></span></div>
                        <div className={styles.showcaseTimelineCurrent}><i>3</i><span><b>At local hub</b><small>Today · 1:42 PM</small></span></div>
                        <div><i>4</i><span><b>Delivered</b><small>Estimated 4:20 PM</small></span></div>
                    </div>
                    <div className={styles.showcaseInfoCard}><small>DELIVERY ADDRESS</small><b>48 Jubilee Hills Road</b><span>Recipient: A. Patel</span></div>
                </div>
            );
        }

        if (title === "Proof of delivery") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseConfirmation}>
                        <span className={styles.showcaseConfirmationIcon}><Check /></span>
                        <b>Delivered successfully</b>
                        <small>Shipment RT-8472 · Today at 4:18 PM</small>
                    </div>
                    <div className={styles.showcaseProofPhoto}>
                        <AppGalleryImage image={images[2]} className={styles.showcaseProofImage} />
                        <span><small>RECEIVED BY</small><b>A. Patel</b><small>Signature and delivery photo · 4:18 PM</small></span>
                    </div>
                    <div className={styles.showcaseInfoCard}><small>DROP-OFF LOCATION</small><b>48 Jubilee Hills Road</b><span>Delivery confirmed by recipient</span></div>
                    <div className={styles.showcasePrimaryAction}>View receipt <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Shipment history") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Recent shipments</b><span>View all</span></div>
                    <div className={styles.showcaseHistoryRow}><span className={styles.showcaseHistoryIcon}><Check /></span><span><b>RT-8472 · Delivered</b><small>Jubilee Hills · Today, 4:18 PM</small></span><strong>₹180</strong></div>
                    <div className={styles.showcaseHistoryRow}><span className={styles.showcaseHistoryIcon}><Package /></span><span><b>RT-8390 · In transit</b><small>Gachibowli · Yesterday</small></span><strong>₹240</strong></div>
                    <div className={styles.showcaseHistoryRow}><span className={styles.showcaseHistoryIcon}><Check /></span><span><b>RT-8214 · Delivered</b><small>Secunderabad · 12 Jun</small></span><strong>₹160</strong></div>
                    <div className={styles.showcasePrimaryAction}>Create shipment <ChevronRight /></div>
                </div>
            );
        }
    }

    if (slug === "subscription-commerce") {
        if (title === "Browse subscription plans") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Choose your plan</b><span>Monthly</span></div>
                    <div className={styles.showcasePlanCard}><AppGalleryImage image={images[0]} className={styles.showcasePlanImage} /><span><b>Starter Box</b><small>3 curated items · monthly</small></span><strong>₹799 <small>/mo</small></strong></div>
                    <div className={`${styles.showcasePlanCard} ${styles.showcasePlanSelected}`}><AppGalleryImage image={images[1]} className={styles.showcasePlanImage} /><span><b>Everyday Plus</b><small>5 curated items · free delivery</small></span><strong>₹1,299 <small>/mo</small></strong></div>
                    <div className={styles.showcasePlanCard}><AppGalleryImage image={images[2]} className={styles.showcasePlanImage} /><span><b>Family Pack</b><small>8 curated items · shared account</small></span><strong>₹1,899 <small>/mo</small></strong></div>
                    <div className={styles.showcasePrimaryAction}>Compare plans <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Compare plans") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Plan comparison</b><span>Monthly</span></div>
                    <div className={styles.showcaseCompareHeader}><span>Included</span><b>Starter</b><b>Plus</b></div>
                    <div className={styles.showcaseCompareRow}><span>Items per box</span><b>3</b><b>5</b></div>
                    <div className={styles.showcaseCompareRow}><span>Free delivery</span><b>—</b><b><Check /></b></div>
                    <div className={styles.showcaseCompareRow}><span>Skip a delivery</span><b><Check /></b><b><Check /></b></div>
                    <div className={styles.showcaseComparePrice}><span>Monthly total</span><b>₹799</b><b>₹1,299</b></div>
                    <div className={styles.showcasePrimaryAction}>Select Everyday Plus <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Subscription details") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcasePlanHero}><span><Package /></span><small>EVERYDAY PLUS</small><b>Monthly essentials box</b><strong>₹1,299 <small>/ month</small></strong></div>
                    <div className={styles.showcaseInfoCard}><small>YOUR PLAN INCLUDES</small><b>5 selected items + free delivery</b><span>Next box ships on 24 Jun. Change items any time before dispatch.</span></div>
                    <div className={styles.showcaseSectionTitle}><b>Delivery cadence</b><span>Every month <ChevronRight /></span></div>
                    <div className={styles.showcasePrimaryAction}>Continue with this plan <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Payment & recurring billing") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Billing details</b><span>Secure</span></div>
                    <div className={styles.showcasePaymentRow}><CreditCard /><span>Visa ending in 4242</span><Check /></div>
                    <div className={styles.showcaseSummaryCard}>
                        <div><small>PLAN</small><b>Everyday Plus · ₹1,299 / month</b></div>
                        <div><small>NEXT RENEWAL</small><b>24 Jun 2026</b></div>
                        <div><small>RECURRING BILLING</small><b>Monthly · cancel any time</b></div>
                    </div>
                    <div className={styles.showcaseTotal}><span>Due today</span><b>₹1,299</b></div>
                    <div className={styles.showcasePrimaryAction}>Start subscription <ChevronRight /></div>
                </div>
            );
        }

        if (title === "Active subscription") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSubscriptionStatus}><span><Check /></span><small>SUBSCRIPTION ACTIVE</small><b>Everyday Plus</b><strong>₹1,299 / month</strong></div>
                    <div className={styles.showcaseMetricCard}><span><small>NEXT DELIVERY</small><b>24 Jun · 9 AM–1 PM</b></span><span className={styles.showcaseMetricIcon}><CalendarDays /></span></div>
                    <div className={styles.showcaseSectionTitle}><b>Next box</b><span>5 items <ChevronRight /></span></div>
                    <div className={styles.showcaseListRow}><span className={styles.showcaseListIcon}><Package /></span><span><b>Essentials selected</b><small>Review or swap items before 20 Jun</small></span><ChevronRight /></div>
                </div>
            );
        }

        if (title === "Manage or cancel subscription") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Manage your plan</b><span>Active</span></div>
                    <div className={styles.showcaseInfoCard}><small>EVERYDAY PLUS</small><b>Renews 24 Jun · ₹1,299</b><span>Visa ending in 4242 · Monthly billing</span></div>
                    <div className={styles.showcaseManageOption}><span><CalendarDays /></span><b>Skip next delivery</b><ChevronRight /></div>
                    <div className={styles.showcaseManageOption}><span><CreditCard /></span><b>Update payment method</b><ChevronRight /></div>
                    <div className={styles.showcaseManageOption}><span><UserRound /></span><b>Change or pause plan</b><ChevronRight /></div>
                    <div className={styles.showcaseCancelAction}>Cancel subscription</div>
                </div>
            );
        }
    }

    return null;
}

function ProductStoryVisual({
    slug,
    brand,
    screen: screenDefinition,
    story,
    metric,
    metricLabel,
    images,
}: {
    slug: string;
    brand: string;
    screen: ScreenDefinition;
    story: ProductShowcaseStory;
    metric: string;
    metricLabel: string;
    images: ProductShowcaseImage[];
}) {
    const [firstItem, secondItem] = story.items;

    if (screenDefinition.layout === "overview") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMetricCard}>
                    <span><small>{metricLabel}</small><b>{metric}</b></span>
                    <span className={styles.showcaseMetricIcon}><Activity /></span>
                </div>
                <div className={styles.showcaseSectionTitle}><b>{story.section}</b><small>Today</small></div>
                <div className={styles.showcaseListRow}>
                    <span className={styles.showcaseListIcon}><Check /></span>
                    <span><b>{firstItem.title}</b><small>{firstItem.detail}</small></span>
                    <ChevronRight />
                </div>
                <div className={styles.showcaseInfoCard}>
                    <small>{story.status}</small><b>{story.selection}</b><span>{story.selectionDetail}</span>
                </div>
            </div>
        );
    }

    if (screenDefinition.layout === "catalog") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSearch}><Search /><span>{story.search}</span><Activity /></div>
                <div className={styles.showcaseCategoryChips}>
                    {story.filters.map((filter) => <span key={filter}>{filter}</span>)}
                </div>
                <div className={styles.showcaseSectionTitle}><b>{story.section}</b><span>View all</span></div>
                {story.items.map((entry, entryIndex) => (
                    <div className={`${styles.showcaseChoiceCard} ${entryIndex === 0 ? styles.showcaseChoiceSelected : ""}`} key={entry.title}>
                        <AppGalleryImage image={images[entryIndex % images.length]} className={styles.showcaseChoiceImage} />
                        <span className={styles.showcaseChoiceCopy}><b>{entry.title}</b><small>{entry.detail}</small></span>
                        <strong>{entry.value}</strong>
                    </div>
                ))}
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "detail") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseDetailCard}>
                    <AppGalleryImage image={images[2 % images.length]} className={styles.showcaseDetailImage} />
                    <span className={styles.showcaseDetailCopy}>
                        <small>{story.section}</small><b>{firstItem.title}</b><span>{firstItem.detail}</span>
                    </span>
                    <span className={styles.showcaseRating}><Star /> 4.9</span>
                </div>
                <div className={styles.showcaseInfoCard}>
                    <small>{story.selection}</small><b>{story.selectionDetail}</b><span>{secondItem.title} · {secondItem.detail}</span>
                </div>
                <div className={styles.showcaseTotal}><span>{firstItem.value}</span><b>{story.amount}</b></div>
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "schedule") {
        if (slug === "tickets" && screenDefinition.title === "Select date & showtime") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseEventSummary}>
                        <Ticket />
                        <span><b>Indie Nights Festival</b><small>HITEX · Hyderabad</small></span>
                    </div>
                    <div className={styles.showcaseSectionTitle}><b>Choose a date</b><CalendarDays /></div>
                    <div className={styles.showcaseDateStrip}>
                        {["THU", "FRI", "SAT", "SUN"].map((day, dayIndex) => (
                            <span className={dayIndex === 1 ? styles.showcaseDateSelected : ""} key={day}>
                                <small>{day}</small><b>{23 + dayIndex}</b>
                            </span>
                        ))}
                    </div>
                    <div className={styles.showcaseSectionTitle}><b>Showtime</b><small>Fri, 24 Jun</small></div>
                    <div className={styles.showcaseTimeSlots}>
                        <span>5:00 PM</span><span className={styles.showcaseTimeSelected}>7:30 PM</span>
                    </div>
                    <div className={styles.showcasePrimaryAction}>Choose seats <ChevronRight /></div>
                </div>
            );
        }

        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSectionTitle}><b>{screenDefinition.title}</b><CalendarDays /></div>
                <div className={styles.showcaseInfoCard}>
                    <small>SELECTED WINDOW</small><b>{story.schedule}</b><span>{story.location}</span>
                </div>
                <div className={styles.showcaseSectionTitle}><b>Available times</b><small>3 slots</small></div>
                <div className={styles.showcaseTimeSlots}>
                    <span>09:30</span><span className={styles.showcaseTimeSelected}>{story.selectedTime}</span><span>11:00</span>
                </div>
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "tracking") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMap}>
                    <span className={styles.showcaseMapRoadOne} /><span className={styles.showcaseMapRoadTwo} />
                    <span className={styles.showcaseMapRoute} /><span className={styles.showcaseMapStart}><MapPin /></span>
                    <span className={styles.showcaseMapEnd}><MapPin /></span>
                    <span className={styles.showcaseMapLabel}><small>LIVE UPDATE</small><b>{story.status}</b></span>
                </div>
                <div className={styles.showcaseStatusCard}>
                    <span className={styles.showcaseStatusDot} />
                    <span><b>{story.selection}</b><small>{story.location}</small></span>
                    <ChevronRight />
                </div>
                <div className={styles.showcaseRouteStep}><Check /><span>{story.schedule}</span><small>Updated</small></div>
            </div>
        );
    }

    if (screenDefinition.layout === "checkout") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSectionTitle}><b>Review your details</b><span>Edit</span></div>
                <div className={styles.showcaseSummaryCard}>
                    <div><small>SELECTION</small><b>{story.selection}</b></div>
                    <div><small>WHEN</small><b>{story.schedule}</b></div>
                    <div><small>DELIVER TO</small><b>{story.location}</b></div>
                </div>
                <div className={styles.showcasePaymentRow}><CreditCard /><span>Visa ending in 4242</span><Check /></div>
                <div className={styles.showcaseTotal}><span>Total</span><b>{story.amount}</b></div>
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "seat-selection") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSeatEvent}>
                <AppGalleryImage image={images[0]} className={styles.showcaseSeatImage} />
                    <span><b>Indie Nights Festival</b><small>Fri, 24 Jun · 7:30 PM</small></span>
                    <small>Change</small>
                </div>
                <div className={styles.showcaseStage}>STAGE</div>
                <div className={styles.showcaseSeatGrid} role="grid" aria-label="Seat map with available, selected, and reserved seats">
                    {Array.from({ length: 48 }, (_, seatIndex) => (
                        <span
                            key={seatIndex}
                            className={`${styles.showcaseSeat} ${[18, 19].includes(seatIndex) ? styles.showcaseSeatSelected : ""} ${[3, 10, 15, 23, 31, 42].includes(seatIndex) ? styles.showcaseSeatTaken : ""}`}
                            role="gridcell"
                            aria-label={`Seat ${seatIndex + 1} ${[18, 19].includes(seatIndex) ? "selected" : [3, 10, 15, 23, 31, 42].includes(seatIndex) ? "reserved" : "available"}`}
                        />
                    ))}
                </div>
                <div className={styles.showcaseSeatLegend}>
                    <span><i /> Available</span>
                    <span><i className={styles.showcaseLegendSelected} /> Selected</span>
                    <span><i className={styles.showcaseLegendTaken} /> Reserved</span>
                </div>
                <div className={styles.showcaseTotal}><span>Section B · Seats B12–B13</span><b>₹2,800</b></div>
                <div className={styles.showcasePrimaryAction}>Continue to checkout <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "confirmation") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseConfirmation}>
                    <span className={styles.showcaseConfirmationIcon}><Check /></span>
                    <b>{screenDefinition.title}</b>
                    <small>{story.reference}</small>
                </div>
                <div className={styles.showcaseSummaryCard}>
                    <div><small>DETAILS</small><b>{story.selection}</b></div>
                    <div><small>WHEN</small><b>{story.schedule}</b></div>
                    <div><small>LOCATION</small><b>{story.location}</b></div>
                </div>
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "workflow") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseStatusBanner}>
                    <span><Activity /></span>
                    <span><small>{story.status}</small><b>{screenDefinition.title}</b></span>
                    <ArrowUpRight />
                </div>
                {[firstItem, secondItem].map((entry, entryIndex) => (
                    <div className={styles.showcaseWorkflowRow} key={entry.title}>
                        <span className={entryIndex === 0 ? styles.showcaseStepComplete : ""}>
                            {entryIndex === 0 ? <Check /> : "2"}
                        </span>
                        <span><b>{entry.title}</b><small>{entry.detail}</small></span>
                        {entryIndex === 0 && <Check />}
                    </div>
                ))}
                <div className={styles.showcasePrimaryAction}>{story.action} <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "chat") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseChatContact}>
                    <span className={styles.showcaseAvatar}>{brand.slice(0, 1)}</span>
                    <span><b>{firstItem.title}</b><small>{story.status}</small></span>
                    <MessageCircle />
                </div>
                <div className={styles.showcaseChatBubble}>
                    <small>{firstItem.detail}</small><span>9:40 AM</span>
                </div>
                <div className={`${styles.showcaseChatBubble} ${styles.showcaseChatReply}`}>
                    <small>{story.selectionDetail}</small><span>9:41 AM <Check /></span>
                </div>
                <div className={styles.showcaseMessageInput}><span>Write a message</span><ArrowUpRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "media") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMediaPreview}>
                    <div className={styles.showcaseMediaArtIcon}><Video /></div>
                    <span><Play /></span>
                    <small>{screenDefinition.title.toUpperCase()}</small>
                </div>
                <div className={styles.showcaseMediaProgress}><span /></div>
                <div className={styles.showcaseMediaCopy}><b>{firstItem.title}</b><small>{firstItem.detail}</small></div>
                <div className={styles.showcaseListRow}>
                    <span className={styles.showcaseListIcon}><FileText /></span>
                    <span><b>{story.selection}</b><small>{story.selectionDetail}</small></span>
                    <ChevronRight />
                </div>
            </div>
        );
    }

    if (screenDefinition.layout === "records") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseRecordMetric}>
                    <span><small>{story.reference}</small><b>{screenDefinition.title}</b></span>
                    <span><Activity /> Updated today</span>
                </div>
                {[firstItem, secondItem].map((entry) => (
                    <div className={styles.showcaseRecordRow} key={entry.title}>
                        <span className={styles.showcaseRecordIcon}><FileText /></span>
                        <span><b>{entry.title}</b><small>{entry.detail}</small></span>
                        <ChevronRight />
                    </div>
                ))}
                <div className={styles.showcaseInfoCard}><small>STATUS</small><b>{story.status}</b><span>{story.location}</span></div>
            </div>
        );
    }

    return (
        <div className={styles.showcaseContent}>
            <div className={styles.showcaseMetricCard}>
                <span><small>{metricLabel}</small><b>{metric}</b></span>
                <span className={styles.showcaseMetricIcon}><Activity /></span>
            </div>
            <div className={styles.showcaseChart}>
                {[42, 63, 52, 75, 58, 88, 69, 96].map((height, barIndex) => (
                    <span key={barIndex} className={barIndex === 7 ? styles.showcaseChartActive : ""} style={{ height: `${height}%` }} />
                ))}
            </div>
            <div className={styles.showcaseSectionTitle}><b>{story.section}</b><small>Recent activity</small></div>
            <div className={styles.showcaseListRow}>
                <span className={styles.showcaseListIcon}><Check /></span>
                <span><b>{firstItem.title}</b><small>{firstItem.detail}</small></span>
                <ChevronRight />
            </div>
        </div>
    );
}

function AppShowcaseVisual({
    slug,
    brand,
    screen: screenDefinition,
    features,
    metric,
    metricLabel,
    index,
    story,
}: {
    slug: string;
    brand: string;
    screen: ScreenDefinition;
    features: ProductFeature[];
    metric: string;
    metricLabel: string;
    index: number;
    story?: ProductShowcaseStory;
}) {
    const firstFeature = features[index % features.length];
    const secondFeature = features[(index + 1) % features.length];
    const thirdFeature = features[(index + 2) % features.length];
    const images = productShowcaseAssets[slug];
    if (!images || images.length < 3) {
        throw new Error(`Product App Screen images are not configured for "${slug}".`);
    }

    const productScreen = getProductSpecificScreen(slug, screenDefinition.title, images);
    if (productScreen) return productScreen;
    if (story) {
        return (
            <ProductStoryVisual
                slug={slug}
                brand={brand}
                screen={screenDefinition}
                story={story}
                metric={metric}
                metricLabel={metricLabel}
                images={images}
            />
        );
    }

    if (screenDefinition.layout === "overview") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMetricCard}>
                    <span><small>{metricLabel}</small><b>{metric}</b></span>
                    <span className={styles.showcaseMetricIcon}><Activity /></span>
                </div>
                <div className={styles.showcaseSectionTitle}><b>{screenDefinition.title}</b><small>Today</small></div>
                <div className={styles.showcaseListRow}>
                    <span className={styles.showcaseListIcon}><Check /></span>
                    <span><b>{secondFeature.title}</b><small>{secondFeature.desc}</small></span>
                    <ChevronRight />
                </div>
                <div className={styles.showcaseInfoCard}>
                    <small>UP NEXT</small><b>{firstFeature.title}</b><span>{firstFeature.desc}</span>
                </div>
            </div>
        );
    }

    if (screenDefinition.layout === "catalog") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSearch}><Search /><span>Search by name or category</span><Activity /></div>
                <div className={styles.showcaseCategoryChips}><span>For you</span><span>Popular</span><span>Nearby</span></div>
                <div className={styles.showcaseSectionTitle}><b>Recommended</b><span>View all</span></div>
                {[firstFeature, secondFeature].map((feature, featureIndex) => (
                    <div className={styles.showcaseChoiceCard} key={feature.title}>
                        <span className={styles.showcaseChoiceIcon}>{featureIndex === 0 ? <Sparkles /> : <Star />}</span>
                        <span className={styles.showcaseChoiceCopy}><b>{feature.title}</b><small>{feature.desc}</small></span>
                        <ChevronRight />
                    </div>
                ))}
            </div>
        );
    }

    if (screenDefinition.layout === "detail") {
        if (slug === "car-wash" && screenDefinition.title === "Choose your vehicle") {
            return (
                <div className={styles.showcaseContent}>
                    <div className={styles.showcaseSectionTitle}><b>Select vehicle type</b><span>Add new</span></div>
                    <div className={styles.showcaseVehicleGrid}>
                        <div className={`${styles.showcaseVehicleOption} ${styles.showcaseVehicleSelected}`}>
                            <CarFront />
                            <b>Car</b>
                        </div>
                        <div className={styles.showcaseVehicleOption}>
                            <Truck />
                            <b>SUV</b>
                        </div>
                        <div className={styles.showcaseVehicleOption}>
                            <Bike />
                            <b>2-wheeler</b>
                        </div>
                    </div>
                    <div className={styles.showcaseInfoCard}>
                        <small>VEHICLE CARE</small>
                        <b>Choose a wash for your ride</b>
                        <span>Compare packages and select a convenient time.</span>
                    </div>
                    <div className={styles.showcasePrimaryAction}>Continue <ChevronRight /></div>
                </div>
            );
        }

        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseDetailCard}>
                    <span className={styles.showcaseDetailIcon}><Sparkles /></span>
                    <span className={styles.showcaseDetailCopy}>
                        <small>SELECTED OPTION</small><b>{firstFeature.title}</b><span>{firstFeature.desc}</span>
                    </span>
                    <span className={styles.showcaseRating}><Star /> 4.9</span>
                </div>
                <div className={styles.showcaseInfoCard}>
                    <small>KEY DETAILS</small>
                    <b>{secondFeature.title}</b>
                    <span>{secondFeature.desc}</span>
                </div>
                <div className={styles.showcasePrimaryAction}>Continue <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "schedule") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSectionTitle}><b>Select a date</b><CalendarDays /></div>
                <div className={styles.showcaseDateStrip}>
                    {["MON", "TUE", "WED", "THU"].map((day, dayIndex) => (
                        <span className={dayIndex === 1 ? styles.showcaseDateSelected : ""} key={day}>
                            <small>{day}</small><b>{12 + dayIndex}</b>
                        </span>
                    ))}
                </div>
                <div className={styles.showcaseSectionTitle}><b>Available times</b><small>View all</small></div>
                <div className={styles.showcaseTimeSlots}>
                    <span>09:30</span><span className={styles.showcaseTimeSelected}>10:15</span><span>11:00</span>
                </div>
                <div className={styles.showcaseListRow}>
                    <span className={styles.showcaseListIcon}><Check /></span>
                    <span><b>{firstFeature.title}</b><small>{firstFeature.desc}</small></span>
                </div>
            </div>
        );
    }

    if (screenDefinition.layout === "tracking") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMap}>
                    <span className={styles.showcaseMapRoadOne} />
                    <span className={styles.showcaseMapRoadTwo} />
                    <span className={styles.showcaseMapRoute} />
                    <span className={styles.showcaseMapStart}><MapPin /></span>
                    <span className={styles.showcaseMapEnd}><MapPin /></span>
                    <span className={styles.showcaseMapLabel}><small>LIVE STATUS</small><b>{screenDefinition.title}</b></span>
                </div>
                <div className={styles.showcaseStatusCard}>
                    <span className={styles.showcaseStatusDot} />
                    <span><b>{firstFeature.title}</b><small>{firstFeature.desc}</small></span>
                    <ChevronRight />
                </div>
                <div className={styles.showcaseRouteStep}><Check /><span>{secondFeature.title}</span><small>Complete</small></div>
            </div>
        );
    }

    if (screenDefinition.layout === "checkout") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseSectionTitle}><b>Review details</b><span>2 details</span></div>
                {[firstFeature, secondFeature].map((feature, rowIndex) => (
                    <div className={styles.showcaseOrderRow} key={feature.title}>
                        <span className={styles.showcaseOrderIcon}>{rowIndex === 0 ? <Package /> : <Check />}</span>
                        <span><b>{feature.title}</b><small>{feature.desc}</small></span>
                        <b>{rowIndex === 0 ? "Selected" : "Included"}</b>
                    </div>
                ))}
                <div className={styles.showcasePaymentRow}><CreditCard /><span>Secure payment</span><Check /></div>
                <div className={styles.showcaseTotal}><span>Amount due</span><b>Review before payment</b></div>
                <div className={styles.showcasePrimaryAction}>Review &amp; pay <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "confirmation") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseConfirmation}>
                    <span className={styles.showcaseConfirmationIcon}><Check /></span>
                    <b>{screenDefinition.title}</b>
                    <small>{firstFeature.title}</small>
                </div>
                <div className={styles.showcaseInfoCard}>
                    <small>DETAILS</small>
                    <b>{secondFeature.title}</b>
                    <span>{secondFeature.desc}</span>
                </div>
                <div className={styles.showcasePrimaryAction}>View details <ChevronRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "workflow") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseStatusBanner}>
                    <span><Activity /></span>
                    <span><small>IN PROGRESS</small><b>{screenDefinition.title}</b></span>
                    <ArrowUpRight />
                </div>
                {[firstFeature, secondFeature, thirdFeature].map((feature, rowIndex) => (
                    <div className={styles.showcaseWorkflowRow} key={feature.title}>
                        <span className={rowIndex === 0 ? styles.showcaseStepComplete : ""}>
                            {rowIndex === 0 ? <Check /> : rowIndex + 1}
                        </span>
                        <span><b>{feature.title}</b><small>{feature.desc}</small></span>
                        {rowIndex === 0 && <Check />}
                    </div>
                ))}
            </div>
        );
    }

    if (screenDefinition.layout === "chat") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseChatContact}>
                    <span className={styles.showcaseAvatar}>{brand.slice(0, 1)}</span>
                    <span><b>{firstFeature.title}</b><small>Active now</small></span>
                    <Video />
                </div>
                <div className={styles.showcaseChatBubble}>
                    <small>{firstFeature.desc}</small><span>9:40 AM</span>
                </div>
                <div className={`${styles.showcaseChatBubble} ${styles.showcaseChatReply}`}>
                    <small>{secondFeature.desc}</small><span>9:41 AM <Check /></span>
                </div>
                <div className={styles.showcaseMessageInput}><span>Write a message</span><ArrowUpRight /></div>
            </div>
        );
    }

    if (screenDefinition.layout === "media") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseMediaPreview}>
                    <div className={styles.showcaseMediaArtIcon}><Video /></div>
                    <span><Play /></span>
                    <small>{screenDefinition.title.toUpperCase()}</small>
                </div>
                <div className={styles.showcaseMediaProgress}><span /></div>
                <div className={styles.showcaseMediaCopy}>
                    <b>{firstFeature.title}</b>
                    <small>{firstFeature.desc}</small>
                </div>
                <div className={styles.showcaseListRow}>
                    <span className={styles.showcaseListIcon}><FileText /></span>
                    <span><b>{secondFeature.title}</b><small>{secondFeature.desc}</small></span>
                    <ChevronRight />
                </div>
            </div>
        );
    }

    if (screenDefinition.layout === "records") {
        return (
            <div className={styles.showcaseContent}>
                <div className={styles.showcaseRecordMetric}>
                    <span><small>RECENT ACTIVITY</small><b>{screenDefinition.title}</b></span>
                    <span><Activity /> Updated today</span>
                </div>
                {[firstFeature, secondFeature, thirdFeature].map((feature, rowIndex) => (
                    <div className={styles.showcaseRecordRow} key={feature.title}>
                        <span className={styles.showcaseRecordIcon}>{rowIndex === 0 ? <FileText /> : <ShieldCheck />}</span>
                        <span><b>{feature.title}</b><small>{feature.desc}</small></span>
                        <ChevronRight />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className={styles.showcaseContent}>
            <div className={styles.showcaseMetricCard}>
                <span><small>{metricLabel}</small><b>{metric}</b></span>
                <span className={styles.showcaseMetricIcon}><Activity /></span>
            </div>
            <div className={styles.showcaseChart}>
                {[42, 63, 52, 75, 58, 88, 69, 96].map((height, barIndex) => (
                    <span key={barIndex} className={barIndex === 7 ? styles.showcaseChartActive : ""} style={{ height: `${height}%` }} />
                ))}
            </div>
            <div className={styles.showcaseSectionTitle}><b>{firstFeature.title}</b><small>Last 7 days</small></div>
            <div className={styles.showcaseListRow}>
                <span className={styles.showcaseListIcon}><Check /></span>
                <span><b>{secondFeature.title}</b><small>{secondFeature.desc}</small></span>
                <ChevronRight />
            </div>
        </div>
    );
}

function AppShowcasePhone({
    slug,
    brand,
    screen: screenDefinition,
    features,
    metric,
    metricLabel,
    index,
    navigation,
}: {
    slug: string;
    brand: string;
    screen: ScreenDefinition;
    features: ProductFeature[];
    metric: string;
    metricLabel: string;
    index: number;
    navigation: ProductScreenFlow["navigation"];
}) {
    const story = productShowcaseStories[slug];
    if (!story) throw new Error(`Product App Screen story is not configured for "${slug}".`);

    const palette = productScreenPalettes[slug];
    if (!palette) throw new Error(`Product App Screen palette is not configured for "${slug}".`);

    return (
        <article
            className={`${styles.phoneFrame} ${styles.showcasePhone}`}
            data-product={slug}
            style={{
                "--screen-accent": palette.accent,
                "--screen-accent-soft": palette.soft,
            } as CSSProperties & { "--screen-accent": string; "--screen-accent-soft": string }}
            role="listitem"
            aria-label={`${brand} ${screenDefinition.title} mobile app concept screen`}
        >
            <div className={styles.phoneScreen}>
                <div className={styles.statusBar}>
                    <span aria-hidden="true" /><span className={styles.dynamicIsland} />
                    <span className={styles.showcaseStatusIcons}><Signal /><Wifi /><BatteryFull /></span>
                </div>
                <div className={styles.appScreen}>
                    <div className={styles.appToolbar}>
                        <span className={styles.brandMark}>{brand.slice(0, 1)}</span>
                        <b>{brand}</b>
                        <Bell />
                    </div>
                    <div className={styles.screenHeading}>
                        <small>{layoutLabels[screenDefinition.layout]}</small>
                        <h3>{screenDefinition.title}</h3>
                    </div>
                    <AppShowcaseVisual
                        slug={slug}
                        brand={brand}
                        screen={screenDefinition}
                        features={features}
                        metric={metric}
                        metricLabel={metricLabel}
                        index={index}
                        story={story}
                    />
                    <div className={styles.bottomNav}>
                        <span className={styles.navActive}><Home />{navigation[0]}</span>
                        <span><Search />{navigation[1]}</span>
                        <span><FileText />{navigation[2]}</span>
                        <span><UserRound />{navigation[3]}</span>
                    </div>
                </div>
            </div>
        </article>
    );
}

function ScreenGroup({
    slug,
    flow,
    features,
    duplicate = false,
}: {
    slug: string;
    flow: ProductScreenFlow;
    features: ProductFeature[];
    duplicate?: boolean;
}) {
    const appName = flow.galleryBrand ?? flow.brand;

    return (
        <div
            className={styles.screenGroup}
            role="list"
            aria-label={duplicate ? undefined : `${appName} product UI concept screens`}
            aria-hidden={duplicate}
        >
            {(flow.galleryScreens ?? [...flow.screens, flow.galleryScreen]).map((screenDefinition, index) => (
                <AppShowcasePhone
                    key={screenDefinition.title}
                    slug={slug}
                    brand={appName}
                    screen={screenDefinition}
                    features={features}
                    metric={flow.metric}
                    metricLabel={flow.metricLabel}
                    index={index}
                    navigation={flow.navigation}
                />
            ))}
        </div>
    );
}

export function ProductAppPreview({
    slug,
    features,
    screenIndex = 0,
}: {
    slug: string;
    features: ProductFeature[];
    screenIndex?: number;
}) {
    const flow = screenFlows[slug];
    if (!flow) throw new Error(`Product App Preview is not configured for "${slug}".`);
    if (features.length === 0) throw new Error(`Product features are missing for "${slug}" App Preview.`);
    const previewIndex = screenIndex % flow.screens.length;

    return (
        <div className={styles.previewStage} role="list" aria-label={`${flow.brand} application preview`}>
            <ProductPhone
                brand={flow.brand}
                screen={flow.screens[previewIndex]}
                features={features}
                metric={flow.metric}
                metricLabel={flow.metricLabel}
                index={previewIndex}
                asset={flow.asset}
            />
        </div>
    );
}

export default function ProductAppScreens({
    slug,
    features,
}: {
    slug: string;
    features: ProductFeature[];
}) {
    const flow = screenFlows[slug];
    if (!flow) throw new Error(`Product App Screens are not configured for "${slug}".`);
    if (features.length === 0) throw new Error(`Product features are missing for "${slug}" App Screens.`);

    return (
        <section className={styles.appScreensSection} aria-labelledby={`product-app-screens-${slug}`}>
            <div className={styles.heading}>
                <span className={styles.eyebrow}>Product interface concepts</span>
                <h2 id={`product-app-screens-${slug}`}>App Screens</h2>
            </div>
            <div className={styles.carouselViewport}>
                <div className={styles.carouselTrack}>
                    <ScreenGroup slug={slug} flow={flow} features={features} />
                    <ScreenGroup slug={slug} flow={flow} features={features} duplicate />
                </div>
            </div>
        </section>
    );
}
