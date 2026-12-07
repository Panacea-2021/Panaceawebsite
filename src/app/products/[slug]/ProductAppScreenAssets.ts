export type ProductShowcaseImage = {
    src: string;
    alt: string;
    credit: string;
    sourceUrl: string;
    downloadUrl: string;
};

const image = (
    slug: string,
    index: number,
    photoId: number,
    alt: string,
): ProductShowcaseImage => ({
    src: `/products/app-screens/${slug}/${index}.webp`,
    alt,
    credit: "Pexels",
    sourceUrl: `https://www.pexels.com/photo/${photoId}/`,
    downloadUrl: `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?cs=srgb&fit=crop&w=800&h=600&fm=jpg`,
});

export const productShowcaseAssets: Record<string, ProductShowcaseImage[]> = {
    "car-wash": [
        image("car-wash", 1, 6872142, "Vehicle at a professional car wash"),
        image("car-wash", 2, 6872601, "Clean vehicle and detailing service"),
        image("car-wash", 3, 6873113, "Car interior and exterior cleaning"),
    ],
    grocery: [
        image("grocery", 1, 264537, "Fresh fruit and grocery produce"),
        image("grocery", 2, 2255935, "Fresh vegetables at a market"),
        image("grocery", 3, 533280, "Groceries ready for delivery"),
    ],
    "courier-logistics": [
        image("courier-logistics", 1, 5025635, "Couriers organizing parcels"),
        image("courier-logistics", 2, 5025517, "Delivery van and courier"),
        image("courier-logistics", 3, 5025513, "Packages being loaded for delivery"),
    ],
    tickets: [
        image("tickets", 1, 1190297, "Live concert and event audience"),
        image("tickets", 2, 7991579, "Cinema and movie experience"),
        image("tickets", 3, 1763075, "Crowd at a public event"),
    ],
    "party-rentals": [
        image("party-rentals", 1, 587741, "Decorated celebration venue"),
        image("party-rentals", 2, 169198, "Event tables and venue setup"),
        image("party-rentals", 3, 170436, "Party equipment and decorations"),
    ],
    "appointment-booking": [
        image("appointment-booking", 1, 3993449, "Spa treatment and appointment service"),
        image("appointment-booking", 2, 3997988, "Professional wellness consultation"),
        image("appointment-booking", 3, 3992870, "Relaxing service appointment"),
    ],
    "home-services": [
        image("home-services", 1, 6197112, "Professional home repair service"),
        image("home-services", 2, 8486972, "Technician completing a home task"),
        image("home-services", 3, 4792509, "Home maintenance tools"),
    ],
    "multi-vendor-marketplace": [
        image("multi-vendor-marketplace", 1, 5632399, "Independent seller merchandise"),
        image("multi-vendor-marketplace", 2, 6214478, "Online marketplace parcel"),
        image("multi-vendor-marketplace", 3, 6963011, "Local market products"),
    ],
    "online-store": [
        image("online-store", 1, 298863, "Fashion retail product"),
        image("online-store", 2, 994523, "Clothing collection"),
        image("online-store", 3, 1464625, "Customer shopping for products"),
    ],
    "subscription-commerce": [
        image("subscription-commerce", 1, 6347725, "Curated subscription box"),
        image("subscription-commerce", 2, 4465124, "Monthly wellness products"),
        image("subscription-commerce", 3, 4215110, "Subscription delivery package"),
    ],
    "b2b-marketplace": [
        image("b2b-marketplace", 1, 4481259, "Warehouse inventory"),
        image("b2b-marketplace", 2, 4483610, "Wholesale pallets and goods"),
        image("b2b-marketplace", 3, 6169658, "Packaging supplier inventory"),
    ],
    school: [
        image("school", 1, 5212345, "Students learning in a classroom"),
        image("school", 2, 5212348, "Teacher with school students"),
        image("school", 3, 5212703, "School class and lesson"),
    ],
    "child-care": [
        image("child-care", 1, 3662667, "Children in a daycare classroom"),
        image("child-care", 2, 296301, "Childcare play and learning"),
        image("child-care", 3, 3662669, "Child enjoying an educational activity"),
    ],
    omr: [
        image("omr", 1, 5905794, "Student completing an exam"),
        image("omr", 2, 5905702, "Exam answer sheet and study materials"),
        image("omr", 3, 5905709, "Students taking an assessment"),
    ],
    elearning: [
        image("elearning", 1, 5905878, "Student in an online lesson"),
        image("elearning", 2, 5905886, "Learner studying on a laptop"),
        image("elearning", 3, 5905945, "Virtual classroom interaction"),
    ],
    "interactive-media": [
        image("interactive-media", 1, 32538883, "Professional live media production"),
        image("interactive-media", 2, 6958511, "Creator broadcasting online"),
        image("interactive-media", 3, 6332437, "Live stream presenter"),
    ],
    "patient-management": [
        image("patient-management", 1, 6129444, "Doctor consulting a patient"),
        image("patient-management", 2, 6129441, "Healthcare professional with patient records"),
        image("patient-management", 3, 6129679, "Clinical patient discussion"),
    ],
    telemedicine: [
        image("telemedicine", 1, 7195319, "Doctor on an online consultation"),
        image("telemedicine", 2, 7195078, "Telehealth video appointment"),
        image("telemedicine", 3, 8376211, "Patient using virtual care"),
    ],
    "clinic-booking": [
        image("clinic-booking", 1, 7578797, "Clinic consultation appointment"),
        image("clinic-booking", 2, 7579823, "Doctor preparing a visit"),
        image("clinic-booking", 3, 7578806, "Medical professional at a clinic"),
    ],
    "fitness-wellness": [
        image("fitness-wellness", 1, 3768916, "Fitness training session"),
        image("fitness-wellness", 2, 841130, "Wellness workout"),
        image("fitness-wellness", 3, 416778, "Gym exercise and strength training"),
    ],
    influencers: [
        image("influencers", 1, 6802042, "Content creator in a campaign"),
        image("influencers", 2, 1183266, "Creator producing social media content"),
        image("influencers", 3, 1858471, "Influencer with a campaign audience"),
    ],
    "community-platform": [
        image("community-platform", 1, 3184418, "Community members meeting"),
        image("community-platform", 2, 3184423, "People sharing ideas in a group"),
        image("community-platform", 3, 3184292, "Community conversation"),
    ],
    "content-sharing": [
        image("content-sharing", 1, 3585091, "Creator publishing digital media"),
        image("content-sharing", 2, 7230726, "Photographer managing content"),
        image("content-sharing", 3, 5720566, "Audience viewing shared media"),
    ],
    "messaging-app": [
        image("messaging-app", 1, 3769021, "People communicating on mobile"),
        image("messaging-app", 2, 3769022, "Friends using a chat app"),
        image("messaging-app", 3, 3769024, "Mobile messaging conversation"),
    ],
    "ai-assistant": [
        image("ai-assistant", 1, 8386441, "AI assistant interface on a laptop"),
        image("ai-assistant", 2, 3861969, "Technology team using artificial intelligence"),
        image("ai-assistant", 3, 6153354, "Digital assistant at work"),
    ],
    "rag-knowledge-base": [
        image("rag-knowledge-base", 1, 5900167, "Researcher reviewing source documents"),
        image("rag-knowledge-base", 2, 5900165, "Business team searching information"),
        image("rag-knowledge-base", 3, 5900591, "Knowledge library and reference materials"),
    ],
    "ai-automation": [
        image("ai-automation", 1, 3862132, "Automated industrial workflow"),
        image("ai-automation", 2, 3862135, "Technology operations dashboard"),
        image("ai-automation", 3, 3862137, "Digital process automation"),
    ],
    "predictive-analytics": [
        image("predictive-analytics", 1, 5900412, "Analytics team reviewing forecasts"),
        image("predictive-analytics", 2, 5900452, "Business data and trend analysis"),
        image("predictive-analytics", 3, 5900455, "Executive reviewing predictive insights"),
    ],
};

const foodImage = (
    name: string,
    file: string,
    alt: string,
): ProductShowcaseImage => ({
    src: `/products/app-screens/food-delivery/${file}`,
    alt,
    credit: "Pexels collection",
    sourceUrl: "https://www.pexels.com/",
    downloadUrl: `https://www.pexels.com/search/${name}/`,
});

export const foodDeliveryImageAssets: Record<string, ProductShowcaseImage> = {
    "meal-bowl": foodImage("meal-bowl", "meal-bowl.webp", "Fresh meal bowl"),
    pizza: foodImage("pizza", "pizza.webp", "Fresh pizza"),
    "restaurant-meal": foodImage("restaurant-meal", "restaurant-meal.webp", "Restaurant signature meal"),
    "fresh-salad": foodImage("fresh-salad", "fresh-salad.webp", "Fresh salad bowl"),
    burger: foodImage("burger", "burger.webp", "Gourmet burger"),
};
