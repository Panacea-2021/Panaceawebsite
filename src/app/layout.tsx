import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/components/TrustedBySection.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGradient from "@/components/CursorGradient"; // Make sure to create this file!
import GoogleAnalytics from "@/components/GoogleAnalytics";
import HomeScrollReset from "@/components/HomeScrollReset";
import QuoteLeadProvider from "@/components/QuoteLeadProvider";
import PanaceaChatbot from "@/components/chatbot/PanaceaChatbot";
import { VisitorRegionProvider } from "@/components/VisitorRegionProvider";
import { resolveVisitorRegion } from "@/lib/resolveVisitorRegion";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.panaceaitservices.com"),
  title: {
    default: "Panacea IT Services | Software Development & Digital Solutions",
    template: "%s | Panacea IT Services",
  },
  description:
    "ISO-certified IT company in Hyderabad & USA. Custom software, mobile apps, web, SaaS, cloud, and digital marketing services.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Panacea IT Services",
    title: "Panacea IT Services | Software Development & Digital Solutions",
    description:
      "ISO-certified IT company delivering web, mobile, SaaS, and cloud solutions from Hyderabad and the USA.",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Panacea IT Services" }],
  },
  twitter: {
    card: "summary",
    title: "Panacea IT Services",
    description:
      "Custom software, mobile apps, web, SaaS, and digital growth services.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialRegion = await resolveVisitorRegion(await headers());

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;if(p!=="/"&&p!=="")return;if("scrollRestoration" in history)history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",p+location.search);window.scrollTo(0,0);if(document.documentElement)document.documentElement.scrollTop=0;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-[#f8fafd] relative`}
      >
        <span hidden data-panacea-release={process.env.NEXT_PUBLIC_RELEASE_SHA || "dev"} />
        <GoogleAnalytics />
        <HomeScrollReset />
        {/* The global cursor effect */}
        <CursorGradient />
        
        <VisitorRegionProvider initialRegion={initialRegion}>
          <QuoteLeadProvider>
            <Navbar />
            {children}
            <Footer />
            <PanaceaChatbot />
          </QuoteLeadProvider>
        </VisitorRegionProvider>
      </body>
    </html>
  );
}