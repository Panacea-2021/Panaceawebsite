"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

export default function ResourceFAQ({ faqs }: { faqs?: { q: string; a: string }[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    if (!faqs || faqs.length === 0) return null;

    return (
        <section className="relative overflow-hidden py-24 px-6" style={{ background: "linear-gradient(135deg, #F8FBFF 0%, #EDF5FF 50%, #E5F1FF 100%)" }}>
            <style>{`
              @keyframes rf-float-a { 0%,100% { transform: translate(0,0); opacity: 0.5; } 50% { transform: translate(14px,-18px); opacity: 0.85; } }
              @keyframes rf-float-b { 0%,100% { transform: translate(0,0); opacity: 0.4; } 50% { transform: translate(-16px,12px); opacity: 0.75; } }
              @keyframes rf-float-c { 0%,100% { transform: translate(0,0); opacity: 0.35; } 50% { transform: translate(10px,16px); opacity: 0.7; } }
              @keyframes rf-pulse { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.75; transform: scale(1.1); } }
              .rf-p { position: absolute; border-radius: 9999px; pointer-events: none; }
              .rf-pa { animation: rf-float-a 6s ease-in-out infinite; }
              .rf-pb { animation: rf-float-b 7.5s ease-in-out infinite; }
              .rf-pc { animation: rf-float-c 9s ease-in-out infinite; }
              .rf-glow { animation: rf-pulse 5s ease-in-out infinite; }
              @media (prefers-reduced-motion: reduce) { .rf-pa,.rf-pb,.rf-pc,.rf-glow { animation: none !important; } }
            `}</style>
            {/* Subtle grid pattern */}
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(37,99,235,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.4)_1px,transparent_1px)] [background-size:40px_40px]" />
            {/* Soft radial glow */}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/15 blur-3xl rf-glow" />
            {/* Floating particles */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <span className="rf-p rf-pa" style={{ left: "10%", top: "15%", width: "6px", height: "6px", background: "rgba(34,211,238,0.7)", boxShadow: "0 0 12px rgba(34,211,238,0.6)" }} />
                <span className="rf-p rf-pb" style={{ left: "25%", top: "70%", width: "4px", height: "4px", background: "rgba(59,130,246,0.6)", boxShadow: "0 0 10px rgba(59,130,246,0.5)" }} />
                <span className="rf-p rf-pc" style={{ left: "45%", top: "25%", width: "8px", height: "8px", background: "rgba(34,211,238,0.5)", boxShadow: "0 0 14px rgba(34,211,238,0.5)" }} />
                <span className="rf-p rf-pa" style={{ left: "65%", top: "75%", width: "5px", height: "5px", background: "rgba(96,165,250,0.6)", boxShadow: "0 0 10px rgba(96,165,250,0.5)" }} />
                <span className="rf-p rf-pb" style={{ left: "80%", top: "20%", width: "7px", height: "7px", background: "rgba(34,211,238,0.55)", boxShadow: "0 0 12px rgba(34,211,238,0.5)" }} />
                <span className="rf-p rf-pc" style={{ left: "90%", top: "60%", width: "4px", height: "4px", background: "rgba(59,130,246,0.6)", boxShadow: "0 0 10px rgba(59,130,246,0.5)" }} />
                <span className="rf-p rf-pa" style={{ left: "15%", top: "45%", width: "5px", height: "5px", background: "rgba(34,211,238,0.5)", boxShadow: "0 0 10px rgba(34,211,238,0.4)" }} />
                <span className="rf-p rf-pb" style={{ left: "55%", top: "10%", width: "6px", height: "6px", background: "rgba(96,165,250,0.55)", boxShadow: "0 0 12px rgba(96,165,250,0.5)" }} />
                {/* Geometric symbols */}
                <span className="rf-p rf-pc" style={{ left: "30%", top: "80%", width: "10px", height: "10px", background: "transparent", border: "1.5px solid rgba(59,130,246,0.4)", boxShadow: "none" }} />
                <span className="rf-p rf-pa" style={{ left: "70%", top: "85%", width: "8px", height: "8px", background: "transparent", border: "1.5px solid rgba(34,211,238,0.4)", borderRadius: "2px", boxShadow: "none" }} />
            </div>

            <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10">
                <div className="w-full">
                    <div className="mx-auto w-full max-w-3xl">
                        <div className="mx-auto flex w-fit max-w-full items-center gap-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="flex h-16 w-16 shrink-0 items-center justify-center self-center rounded-2xl bg-blue-100 text-blue-600 shadow-inner"
                            >
                                <MessageCircleQuestion size={32} />
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="min-w-0 bg-gradient-to-r from-[#3366ad] via-[#437ec0] to-[#5ea1d7] bg-clip-text text-left text-3xl font-black leading-[1.08] tracking-tight text-transparent md:text-5xl"
                            >
                                Common Questions
                            </motion.h2>
                        </div>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto mt-4 w-full max-w-3xl text-center text-base font-medium leading-7 text-slate-500 lg:w-max lg:max-w-[calc(100vw_-_3rem)]"
                    >
                        Everything you need to know about our services and how we work. Still have questions? Feel free to contact us.
                    </motion.p>
                </div>

                <div className="w-full max-w-3xl space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === idx ? 'border-blue-500 shadow-lg shadow-blue-500/10' : 'border-slate-200 hover:border-blue-300'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-bold text-lg pr-4 ${openIndex === idx ? 'text-blue-600' : 'text-slate-800'}`}>
                                    {faq.q}
                                </span>
                                <motion.div
                                    animate={{ rotate: openIndex === idx ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${openIndex === idx ? 'bg-blue-100 text-blue-600' : 'bg-slate-50 text-slate-400'}`}
                                >
                                    <ChevronDown size={18} strokeWidth={3} />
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
                    ))}
                </div>
            </div>
        </section>
    );
}