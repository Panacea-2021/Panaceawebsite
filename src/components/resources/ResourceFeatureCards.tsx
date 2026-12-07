"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { ContentSection } from "@/data/companyContent";

const waveColors = [
  { panel: "linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)", light: "#f5f3ff", shadow: "0 12px 32px rgba(139,92,246,0.2)", border: "#DDD0FF" },
  { panel: "linear-gradient(135deg, #f97316 0%, #fb923c 100%)", light: "#fff7ed", shadow: "0 12px 32px rgba(249,115,22,0.2)", border: "#FFD9B5" },
  { panel: "linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)", light: "#f0fdfa", shadow: "0 12px 32px rgba(20,184,166,0.2)", border: "#B8F0E5" },
  { panel: "linear-gradient(135deg, #ec4899 0%, #f472b6 100%)", light: "#fdf2f8", shadow: "0 12px 32px rgba(236,72,153,0.2)", border: "#FBCFE8" },
];

export default function ResourceFeatureCards({ section, centered = false }: { section: ContentSection; centered?: boolean }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  if (!section.features || section.features.length === 0) return null;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  const defaultIcons = [Icons.Monitor, Icons.Smartphone, Icons.Globe, Icons.Layers, Icons.Database, Icons.Server];

  return (
    <section className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-[#0B1536] tracking-tight mb-4"
          >
            {section.title ? section.title.split(" ")[0] : ""}{" "}
            <span className="text-blue-600">{section.title ? section.title.split(" ").slice(1).join(" ") : ""}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg max-w-3xl mx-auto font-medium"
          >
            {section.description}
          </motion.p>
        </div>

        <motion.div
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`grid gap-6 lg:gap-8 ${centered ? "md:grid-cols-2 lg:justify-center lg:grid-cols-2 max-w-3xl mx-auto" : "md:grid-cols-2 lg:grid-cols-3"}`}
        >
          {section.features.map((feature, idx) => {
            const IconComponent = defaultIcons[idx % defaultIcons.length];
            const c = waveColors[idx % waveColors.length];
            const isDedicatedSupport = idx === 2 && feature.title === "Dedicated Support";

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-2xl border shadow-md transition-all duration-300 hover:-translate-y-2"
                style={{ background: c.light, boxShadow: c.shadow, borderColor: c.border, borderWidth: "1px" }}
              >
                {/* Wave-shaped coloured bottom section */}
                <div className="relative">
                  <div className={`p-8 ${isDedicatedSupport ? "pb-32" : ""}`}>
                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 shadow-sm">
                      <IconComponent size={26} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
                  </div>

                  <div
                    className={`${isDedicatedSupport ? "absolute inset-x-0 bottom-0" : "relative"} h-24 w-full`}
                    style={{
                      background: c.panel,
                      clipPath: "polygon(0 35%, 100% 0, 100% 100%, 0 100%)",
                    }}
                    aria-hidden
                  >
                    <div className="absolute bottom-4 right-6 text-white/90 text-xs font-bold uppercase tracking-widest">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
