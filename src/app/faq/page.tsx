import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import { generalFaqs } from "@/data/generalFaqs";

export const metadata = {
    title: 'Frequently Asked Questions | Panacea IT Services',
    description: 'Find answers to common questions about our software development, design, and digital marketing services.'
};

export default function FAQPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-500/30">
            <HeroSection
                title="Frequently Asked Questions"
                subtitle="We're Here to Help"
                overview="Find comprehensive answers to common questions about our services, methodologies, pricing, and how we partner with our clients for success."
            />

            <div className="py-12 bg-white">
                <FAQSection faqs={generalFaqs} />
            </div>

            <CTASection title="Still have questions?" />
        </div>
    );
}
