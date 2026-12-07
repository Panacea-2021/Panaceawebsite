"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock3, Code2, Headphones, MessageCircleQuestion } from "lucide-react";

function faqIconForQuestion(question: string) {
    const text = question.toLowerCase();

    if (text.includes("how long") || text.includes("timeline")) return Clock3;
    if (text.includes("support") || text.includes("maintenance")) return Headphones;
    if (text.includes("technolog") || text.includes("tech stack")) return Code2;
    return MessageCircleQuestion;
}

export default function ProductFAQ({ faqs }: { faqs?: { q: string; a: string }[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    if (!faqs || faqs.length === 0) return null;

    return (
        <section
            className="relative overflow-hidden bg-transparent px-4 py-20 sm:px-5 lg:px-6"
        >
            <style jsx>{`
                @keyframes productFaqParticleDriftOne {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(12px, -17px, 0); }
                }
                @keyframes productFaqParticleDriftTwo {
                    0%, 100% { opacity: 0.45; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.85; transform: translate3d(-14px, 12px, 0); }
                }
                @keyframes productFaqParticleDriftThree {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-12px, -15px, 0); }
                }
                @keyframes productFaqParticleDriftFour {
                    0%, 100% { opacity: 0.45; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.85; transform: translate3d(11px, 13px, 0); }
                }
                @keyframes productFaqParticleDriftFive {
                    0%, 100% { opacity: 0.45; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.85; transform: translate3d(8px, -13px, 0); }
                }
                @keyframes productFaqParticleDriftSix {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-5px, -18px, 0); }
                }
                @keyframes productFaqParticleDriftSeven {
                    0%, 100% { opacity: 0.45; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.85; transform: translate3d(14px, 5px, 0); }
                }
                @keyframes productFaqParticleDriftEight {
                    0%, 100% { opacity: 0.5; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.9; transform: translate3d(-10px, 15px, 0); }
                }
                @keyframes productFaqParticleDriftNine {
                    0%, 100% { opacity: 0.45; transform: translate3d(0, 0, 0); }
                    50% { opacity: 0.85; transform: translate3d(7px, -12px, 0); }
                }
                .product-faq-particle-one { animation: productFaqParticleDriftOne 11s ease-in-out infinite; }
                .product-faq-particle-two { animation: productFaqParticleDriftTwo 14s ease-in-out infinite 1s; }
                .product-faq-particle-three { animation: productFaqParticleDriftThree 16s ease-in-out infinite 2s; }
                .product-faq-particle-four { animation: productFaqParticleDriftFour 13s ease-in-out infinite 0.5s; }
                .product-faq-particle-five { animation: productFaqParticleDriftFive 17s ease-in-out infinite 1.5s; }
                .product-faq-particle-six { animation: productFaqParticleDriftSix 12s ease-in-out infinite 2.5s; }
                .product-faq-particle-seven { animation: productFaqParticleDriftSeven 18s ease-in-out infinite 0.75s; }
                .product-faq-particle-eight { animation: productFaqParticleDriftEight 15s ease-in-out infinite 1.25s; }
                .product-faq-particle-nine { animation: productFaqParticleDriftNine 13.5s ease-in-out infinite 1.75s; }
                @media (prefers-reduced-motion: reduce) {
                    .product-faq-particle-one,
                    .product-faq-particle-two,
                    .product-faq-particle-three,
                    .product-faq-particle-four,
                    .product-faq-particle-five,
                    .product-faq-particle-six,
                    .product-faq-particle-seven,
                    .product-faq-particle-eight,
                    .product-faq-particle-nine {
                        animation: none !important;
                    }
                }
            `}</style>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <span className="product-faq-particle-one absolute left-[8%] top-[17%] h-1.5 w-1.5 rounded-full bg-sky-400/85 shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
                <span className="product-faq-particle-two absolute left-[36%] bottom-[24%] h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                <span className="product-faq-particle-three absolute right-[10%] top-[28%] h-1.5 w-1.5 rounded-full bg-blue-400/85 shadow-[0_0_14px_rgba(96,165,250,0.75)]" />
                <span className="product-faq-particle-four absolute right-[38%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-sky-300/85 shadow-[0_0_13px_rgba(125,211,252,0.75)]" />
                <span className="product-faq-particle-five absolute left-[58%] top-[52%] h-1 w-1 rounded-full bg-cyan-300/85 shadow-[0_0_12px_rgba(103,232,249,0.7)]" />
                <span className="product-faq-particle-six absolute left-[7%] bottom-[19%] h-2 w-2 rounded-full bg-cyan-400/80 shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
                <span className="product-faq-particle-seven absolute left-[27%] top-[14%] h-1 w-1 rounded-full bg-blue-400/85 shadow-[0_0_12px_rgba(96,165,250,0.75)]" />
                <span className="product-faq-particle-eight absolute right-[7%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-sky-400/85 shadow-[0_0_14px_rgba(56,189,248,0.75)]" />
                <span className="product-faq-particle-nine absolute right-[29%] top-[13%] h-1 w-1 rounded-full bg-cyan-300/85 shadow-[0_0_12px_rgba(103,232,249,0.7)]" />
            </div>
            <div className="relative z-10 mx-auto w-full max-w-[920px]">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-[#0B1536] tracking-tight mb-4">
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="w-full space-y-4 md:space-y-5">
                    {faqs.map((faq, idx) => {
                        const Icon = faqIconForQuestion(faq.q);
                        const isCodeQuestion = Icon === Code2;

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`group relative w-full overflow-hidden rounded-2xl border bg-white shadow-[0_8px_24px_rgba(27,65,112,0.08)] transition-[border-color,box-shadow] duration-300 ${openIndex === idx
                                    ? 'border-blue-200 shadow-[0_14px_36px_rgba(37,99,235,0.12)]'
                                    : 'border-blue-100/80 hover:border-blue-200 hover:shadow-[0_14px_36px_rgba(37,99,235,0.12)]'
                                    }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-blue-400 via-blue-600 to-violet-500"
                                />
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="flex min-h-[76px] w-full items-center gap-2 px-2 py-3 text-left focus:outline-none sm:gap-3 sm:px-4 md:min-h-[80px] md:gap-4 md:px-5 md:py-4"
                                >
                                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${isCodeQuestion ? 'bg-violet-50 text-violet-600' : 'bg-blue-50 text-blue-600'}`}>
                                        <Icon size={20} aria-hidden="true" />
                                    </span>
                                    <span aria-hidden="true" className="h-10 w-px shrink-0 bg-blue-100" />
                                    <span className="min-w-0 flex-1 text-base font-bold leading-snug text-[#0B1536] md:pr-1 md:text-lg">
                                        {faq.q}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: openIndex === idx ? 180 : 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full md:h-9 md:w-9 ${openIndex === idx ? 'bg-blue-100 text-blue-700' : 'bg-blue-50 text-blue-600'}`}
                                    >
                                        <ChevronDown size={18} strokeWidth={2.75} />
                                    </motion.div>
                                </button>

                                <AnimatePresence>
                                    {openIndex === idx && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 pt-0 text-slate-500 font-medium leading-relaxed border-t border-slate-100/50 mt-2">
                                                <div className="pt-4">{faq.a}</div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}