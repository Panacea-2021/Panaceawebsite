import type { ReactNode } from "react";
import {
    ArrowLeft,
    Check,
    ChevronDown,
    ChevronRight,
    Clock3,
    CreditCard,
    Heart,
    Home,
    MapPin,
    Minus,
    Plus,
    Search,
    ShoppingBag,
    ShoppingCart,
    Star,
    UserRound,
} from "lucide-react";
import { foodDeliveryImageAssets } from "./ProductAppScreenAssets";
import styles from "./FoodDeliveryAppScreens.module.css";

function FoodImage({ asset, alt, className = "" }: { asset: string; alt: string; className?: string }) {
    const image = foodDeliveryImageAssets[asset];
    if (!image) throw new Error(`Food delivery gallery image is not configured for "${asset}".`);

    return (
        <div
            aria-label={alt}
            className={`${styles.foodImage} ${className}`}
            role="img"
            style={{ backgroundImage: `url("${image.src}")` }}
        />
    );
}

function PhoneFrame({ label, children }: { label: string; children: ReactNode }) {
    return (
        <article className={styles.phoneFrame} aria-label={label} role="listitem">
            <div className={styles.phoneScreen}>
                <div className={styles.statusBar}>
                    <span aria-hidden="true" />
                    <span className={styles.dynamicIsland} aria-hidden="true" />
                    <span className={styles.statusIcons} aria-hidden="true">● ▰</span>
                </div>
                {children}
            </div>
        </article>
    );
}

function BottomNav({ active = "Home" }: { active?: string }) {
    return (
        <div className={styles.bottomNav}>
            <div className={active === "Home" ? styles.navActive : ""}><Home /><span>Home</span></div>
            <div className={active === "Orders" ? styles.navActive : ""}><ShoppingBag /><span>Orders</span></div>
            <div><Heart /><span>Saved</span></div>
            <div className={active === "Profile" ? styles.navActive : ""}><UserRound /><span>Profile</span></div>
        </div>
    );
}

function HomeScreen() {
    return (
        <PhoneFrame label="Food delivery app home screen">
            <div className={styles.appScreen}>
                <div className={styles.locationHeader}>
                    <div><small>DELIVER TO</small><strong><MapPin /> Hyderabad <ChevronDown /></strong></div>
                    <span className={styles.cartButton}><ShoppingCart /></span>
                </div>
                <div className={styles.searchBar}><Search /><span>Restaurants, dishes...</span></div>
                <div className={styles.categoryRow}>
                    <span><i className={styles.categoryOrange}>🍔</i>Burgers</span>
                    <span><i className={styles.categoryRed}>🍕</i>Pizza</span>
                    <span><i className={styles.categoryGreen}>🥗</i>Healthy</span>
                    <span><i className={styles.categoryPurple}>🍜</i>More</span>
                </div>
                <FoodImage asset="meal-bowl" alt="Freshly prepared meal" className={styles.homePromo} />
                <div className={styles.promoLabel}><b>Good food, delivered</b><span>Up to 30% off today</span></div>
                <div className={styles.sectionTitle}><b>Popular near you</b><span>See all</span></div>
                <div className={styles.restaurantRow}>
                    <FoodImage asset="pizza" alt="Fresh pizza" />
                    <div><b>Crust & Co.</b><span>Pizza · Italian</span><small><Star /> 4.8 <em>· 25 min</em></small></div>
                </div>
                <BottomNav />
            </div>
        </PhoneFrame>
    );
}

function RestaurantScreen() {
    return (
        <PhoneFrame label="Restaurant details and menu screen">
            <div className={styles.appScreen}>
                <div className={styles.restaurantHero}>
                    <FoodImage asset="restaurant-meal" alt="Restaurant signature meal" />
                    <span className={styles.floatingBack}><ArrowLeft /></span>
                    <span className={styles.floatingHeart}><Heart /></span>
                </div>
                <div className={styles.restaurantIntro}>
                    <div className={styles.titleRow}><b>Saffron Kitchen</b><span><Star /> 4.8</span></div>
                    <p>Indian · North Indian · Biryani</p>
                    <div className={styles.deliveryInfo}><Clock3 /> 25–35 min <i>•</i> Free delivery over $25</div>
                </div>
                <div className={styles.searchBar}><Search /><span>Search in menu</span></div>
                <div className={styles.menuTabs}><b>Popular</b><span>Main course</span><span>Desserts</span></div>
                <div className={styles.menuItem}>
                    <div><b>House special biryani</b><span>Slow cooked, aromatic rice</span><strong>$14.50</strong></div>
                    <FoodImage asset="meal-bowl" alt="Biryani rice dish" />
                    <button aria-label="Add biryani"><Plus /></button>
                </div>
                <div className={styles.menuItem}>
                    <div><b>Paneer tikka</b><span>Smoky, tandoor grilled</span><strong>$11.00</strong></div>
                    <FoodImage asset="fresh-salad" alt="Fresh paneer and greens" />
                    <button aria-label="Add paneer tikka"><Plus /></button>
                </div>
            </div>
        </PhoneFrame>
    );
}

function ItemScreen() {
    return (
        <PhoneFrame label="Food item details and customization screen">
            <div className={styles.appScreen}>
                <div className={styles.itemHero}>
                    <FoodImage asset="burger" alt="Gourmet cheeseburger" />
                    <span className={styles.floatingBack}><ArrowLeft /></span>
                    <span className={styles.floatingHeart}><Heart /></span>
                </div>
                <div className={styles.itemIntro}>
                    <div className={styles.titleRow}><b>Classic Smash Burger</b><span><Star /> 4.9</span></div>
                    <p>Angus beef, aged cheddar, crisp lettuce &amp; house sauce.</p>
                    <strong>$12.90</strong>
                </div>
                <div className={styles.optionBlock}>
                    <div className={styles.optionHeading}><b>Choose your size</b><span>Required</span></div>
                    <div className={styles.optionRow}><i className={styles.radioSelected} /> Regular <b>$12.90</b></div>
                    <div className={styles.optionRow}><i className={styles.radio} /> Double patty <b>+$3.50</b></div>
                    <div className={styles.optionHeading}><b>Make it a meal</b><span>Optional</span></div>
                    <div className={styles.optionRow}><i className={styles.checkbox} /> Add fries &amp; drink <b>+$4.00</b></div>
                </div>
                <div className={styles.addButton}><Plus /> Add to order <b>$12.90</b></div>
            </div>
        </PhoneFrame>
    );
}

function CartScreen() {
    return (
        <PhoneFrame label="Shopping cart and order summary screen">
            <div className={styles.appScreen}>
                <div className={styles.pageHeader}><ArrowLeft /><b>Your cart</b><span>2 items</span></div>
                <div className={styles.cartRestaurant}><span className={styles.restaurantMark}>S</span><div><b>Saffron Kitchen</b><span>Delivery in 25–35 min</span></div><ChevronRight /></div>
                <div className={styles.cartItem}>
                    <FoodImage asset="meal-bowl" alt="Biryani meal" />
                    <div><b>House special biryani</b><span>Medium · Mild</span><strong>$14.50</strong></div>
                    <div className={styles.quantity}><Minus /><b>1</b><Plus /></div>
                </div>
                <div className={styles.cartItem}>
                    <FoodImage asset="fresh-salad" alt="Fresh salad bowl" />
                    <div><b>Garden salad bowl</b><span>Avocado · Feta</span><strong>$9.00</strong></div>
                    <div className={styles.quantity}><Minus /><b>1</b><Plus /></div>
                </div>
                <div className={styles.promoCode}>＋ <span>Add a promo code</span><ChevronRight /></div>
                <div className={styles.totals}>
                    <span>Subtotal <b>$23.50</b></span><span>Delivery fee <b>$2.00</b></span><span>Service fee <b>$1.50</b></span>
                    <strong>Total <b>$27.00</b></strong>
                </div>
                <div className={styles.addButton}>Go to checkout <b>$27.00</b></div>
            </div>
        </PhoneFrame>
    );
}

function CheckoutScreen() {
    return (
        <PhoneFrame label="Food delivery checkout and payment screen">
            <div className={styles.appScreen}>
                <div className={styles.pageHeader}><ArrowLeft /><b>Checkout</b><span /></div>
                <div className={styles.checkoutSection}>
                    <div className={styles.sectionTitle}><b>Delivery address</b><span>Edit</span></div>
                    <div className={styles.addressCard}><MapPin /><div><b>Home</b><span>12 Lakeview Road, Banjara Hills</span></div><Check /></div>
                    <div className={styles.deliveryNote}><Clock3 /><span>Deliver now · 25–35 min</span><ChevronRight /></div>
                </div>
                <div className={styles.checkoutSection}>
                    <div className={styles.sectionTitle}><b>Payment method</b><span>Change</span></div>
                    <div className={styles.paymentCard}><CreditCard /><div><b>Visa ending in 4242</b><span>Default payment method</span></div><i className={styles.radioSelected} /></div>
                    <div className={styles.paymentCard}><span className={styles.walletIcon}>W</span><div><b>Digital wallet</b><span>Fast and secure</span></div><i className={styles.radio} /></div>
                </div>
                <div className={styles.checkoutSection}>
                    <div className={styles.sectionTitle}><b>Order total</b><span>$27.00</span></div>
                    <div className={styles.deliveryNote}><span>Includes taxes and fees</span><ChevronRight /></div>
                </div>
                <div className={styles.addButton}>Place order <b>$27.00</b></div>
                <p className={styles.secureNote}><Check /> Secure payment protected by encryption</p>
            </div>
        </PhoneFrame>
    );
}

function TrackingScreen() {
    return (
        <PhoneFrame label="Live food order tracking screen">
            <div className={styles.appScreen}>
                <div className={styles.pageHeader}><ArrowLeft /><b>Track your order</b><span /></div>
                <div className={styles.mapPanel}>
                    <div className={styles.mapRoadOne} /><div className={styles.mapRoadTwo} />
                    <div className={styles.mapBlock} /><div className={styles.mapBlockAlt} />
                    <div className={styles.routeLine} />
                    <span className={styles.mapPinStart}><Home /></span>
                    <span className={styles.mapPinEnd}><MapPin /></span>
                    <span className={styles.riderDot}>✦</span>
                    <span className={styles.mapZoom}>＋<i>−</i></span>
                </div>
                <div className={styles.etaCard}>
                    <div><small>ARRIVING IN</small><strong>12–18 min</strong></div>
                    <span className={styles.etaIcon}>✦</span>
                    <p>Your order is on its way to you</p>
                </div>
                <div className={styles.trackingSteps}>
                    <span className={styles.stepDone}><i><Check /></i><b>Order confirmed</b><small>Restaurant received your order</small></span>
                    <span className={styles.stepDone}><i><Check /></i><b>Being prepared</b><small>Your meal is being made fresh</small></span>
                    <span className={styles.stepCurrent}><i>3</i><b>On the way</b><small>Ravi is bringing your order</small></span>
                </div>
                <div className={styles.riderCard}><span className={styles.riderAvatar}>R</span><div><b>Ravi Kumar</b><span>Your delivery partner</span></div><span className={styles.callButton}>Call</span></div>
            </div>
        </PhoneFrame>
    );
}

function OrdersScreen() {
    return (
        <PhoneFrame label="My food delivery orders screen">
            <div className={styles.appScreen}>
                <div className={styles.pageHeader}><b>My orders</b><span className={styles.helpLink}>Need help?</span></div>
                <div className={styles.orderTabs}><b>Ongoing</b><span>Past orders</span></div>
                <div className={styles.activeOrder}>
                    <div className={styles.activeOrderHead}><span className={styles.liveDot} /> <b>On its way</b><span>12–18 min</span></div>
                    <FoodImage asset="restaurant-meal" alt="Saffron Kitchen meal" className={styles.orderHero} />
                    <div className={styles.orderDetails}><b>Saffron Kitchen</b><span>2 items · $27.00</span><small>Order #FD-2841</small></div>
                    <div className={styles.trackButton}>Track order <ChevronRight /></div>
                </div>
                <div className={styles.sectionTitle}><b>Order again</b><span>See all</span></div>
                <div className={styles.previousOrder}>
                    <FoodImage asset="pizza" alt="Pizza from Crust and Co." />
                    <div><b>Crust &amp; Co.</b><span>Margherita pizza · 2 items</span><small>May 18 · $31.50</small></div>
                    <button aria-label="Order again"><ShoppingCart /></button>
                </div>
                <div className={styles.previousOrder}>
                    <FoodImage asset="burger" alt="Burger from Burger House" />
                    <div><b>Burger House</b><span>Classic smash burger · 1 item</span><small>May 12 · $18.40</small></div>
                    <button aria-label="Order again"><ShoppingCart /></button>
                </div>
                <BottomNav active="Orders" />
            </div>
        </PhoneFrame>
    );
}

function ScreenGroup({ duplicate = false }: { duplicate?: boolean }) {
    return (
        <div className={styles.screenGroup} role="list" aria-label={duplicate ? undefined : "Food delivery app screen mockups"} aria-hidden={duplicate}>
            <HomeScreen />
            <RestaurantScreen />
            <ItemScreen />
            <CartScreen />
            <CheckoutScreen />
            <TrackingScreen />
            <OrdersScreen />
        </div>
    );
}

export default function FoodDeliveryAppScreens() {
    return (
        <section className={styles.appScreensSection} aria-labelledby="food-app-screens-heading">
            <div className={styles.heading}>
                <span className={styles.eyebrow}>Food delivery interface concepts</span>
                <h2 id="food-app-screens-heading">App Screens</h2>
            </div>
            <div className={styles.carouselViewport}>
                <div className={styles.carouselTrack}>
                    <ScreenGroup />
                    <ScreenGroup duplicate />
                </div>
            </div>
        </section>
    );
}
