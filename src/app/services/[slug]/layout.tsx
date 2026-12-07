import React from "react";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sd-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sd-body",
  display: "swap",
});

export default function ServiceDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${sora.variable} ${plusJakarta.variable}`}>
      {children}
    </div>
  );
}
