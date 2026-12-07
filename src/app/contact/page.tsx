"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Contact from "@/components/Contact";
import { officesForRegion } from "@/data/offices";
import { useVisitorRegion } from "@/components/VisitorRegionProvider";
import LightGridBackground from "@/components/fx/LightGridBackground";

const SOCIALS = [
  {
    label: "Follow Panacea on Facebook",
    href: "https://www.facebook.com/people/Panacea-Itservices/pfbid02xyrubFZ9aJzH3pyxSHRhyMoUXDVmGXJWnU3uKffcqQT7Vk5gGH8t99QrE1NqobY2l/",
    Icon: Facebook,
  },
  {
    label: "Follow Panacea on Instagram",
    href: "https://www.instagram.com/panaceaitservices/?hl=en",
    Icon: Instagram,
  },
  {
    label: "Connect with Panacea on LinkedIn",
    href: "https://www.linkedin.com/company/107517525/",
    Icon: Linkedin,
  },
] as const;

export default function ContactPage() {
  const offices = officesForRegion(useVisitorRegion());
  const details = [
    ...offices.map((office) => ({
      label: office.id === "usa" ? "US phone" : "India phone",
      value: office.phoneDisplay,
      href: `tel:${office.phoneTel}`,
      Icon: Phone,
    })),
    {
      label: "Email",
      value: "contact@panaceaitservices.com",
      href: "mailto:contact@panaceaitservices.com",
      Icon: Mail,
    },
    ...offices.map((office) => ({
      label: office.id === "usa" ? "Manchester office" : "Hyderabad office",
      value: office.address,
      href:
        office.id === "usa"
          ? "https://maps.google.com/?q=Manchester,+New+Hampshire+03102"
          : "https://maps.google.com/?q=Panacea+IT+Services+Pvt+Ltd+Madhapur",
      Icon: MapPin,
    })),
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Clean white editorial background with subtle grid & soft glow */}
      <LightGridBackground />

      <section className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-4 pt-40 sm:px-6">
        <motion.header
          className="mx-auto mb-6 max-w-3xl text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="bg-clip-text py-1 text-4xl font-extrabold leading-[1.15] tracking-tight text-transparent sm:text-5xl md:text-6xl"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #3366ad 0%, #437ec0 48%, #5ea1d7 100%)",
            }}
          >
            Let&apos;s build something
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-base leading-relaxed text-[#476078] sm:text-lg">
            Tell us what you want to launch. We design, build, and market digital products from Hyderabad and the USA.
          </p>
        </motion.header>

        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
          <motion.article
            className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-sky-200/80 p-7 shadow-[0_18px_42px_rgba(37,99,235,0.12)] sm:p-8"
            style={{
              background:
                "linear-gradient(145deg, #dbeeff 0%, #ebf4ff 48%, #e9e5ff 100%)",
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {/* Animated light pastel ambient orbs + soft sheen */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <motion.span
                className="absolute -right-12 -top-12 h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(125,211,252,0.16) 55%, transparent 75%)",
                }}
                animate={{ x: [0, -26, 12, 0], y: [0, 22, -10, 0], scale: [1, 1.12, 0.96, 1] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute -bottom-14 -left-12 h-60 w-60 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(167,139,250,0.34) 0%, rgba(196,181,253,0.14) 55%, transparent 75%)",
                }}
                animate={{ x: [0, 28, -10, 0], y: [0, -20, 12, 0], scale: [1, 1.08, 0.95, 1] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
                }}
                animate={{ x: ["0%", "340%"] }}
                transition={{ duration: 7.5, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
              />
            </div>

            <div className="relative z-10 flex h-full flex-col">
              <h2 className="text-2xl font-bold tracking-tight text-[#0c2033]">Talk to the studio</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#476078]">
                Call, email, or send the form. We reply within one business day.
              </p>

              <ul className="mt-7 space-y-4">
                {details.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-4 rounded-2xl border border-white/90 bg-white/80 px-4 py-3.5 shadow-[0_6px_18px_rgba(37,99,235,0.06)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-[0_10px_24px_rgba(37,99,235,0.12)]"
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 text-[#1d6fb8]">
                        <Icon size={18} />
                      </span>
                      <span>
                        <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b859c]">
                          {label}
                        </span>
                        <span className="mt-0.5 block text-[15px] font-semibold text-[#0c2033]">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-3 pt-7">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/90 bg-white/85 text-[#1d6fb8] shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:text-[#0284c7]"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.article>

          <motion.div
            className="min-h-[420px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_18px_40px_rgba(54,125,181,0.12)]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
          >
            <iframe
              title="Panacea IT Services on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8272226612346!2d78.38157547516346!3d17.42008808347494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f5ada2ad11%3A0x89047701198f1f5!2sPanacea%20IT%20Services%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="h-full min-h-[420px] w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      <div className="relative z-10">
        <Contact transparentBg />
      </div>
    </div>
  );
}
