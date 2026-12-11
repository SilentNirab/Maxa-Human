"use client";

import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FooterLinkItem {
  label: string;
  href?: string;
}

const FOOTER_COLUMNS: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Blood tests", href: "#packages" },
      { label: "Peptide therapy", href: "#treatments" },
      { label: "TRT (soon)", href: "#treatments" },
      { label: "Sexual health (soon)", href: "#treatments" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Biomarker guide", href: "#biomarkers" },
      { label: "Peptide library", href: "#treatments" },
      { label: "Health Score", href: "#health-score" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#how-it-works" },
      { label: "Medical team", href: "#how-it-works" },
      { label: "Careers", href: "#faq" },
      { label: "Contact", href: "#faq" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "WhatsApp", href: "#faq" },
      { label: "hello@maxahuman.com", href: "mailto:hello@maxahuman.com" },
      { label: "Dubai, UAE" },
    ],
  },
];

function FooterLink({ item }: { item: FooterLinkItem }) {
  const inner = (
    <span className="relative inline-flex items-center py-0.5 text-[16px] md:text-[18px] leading-[1.5] text-white/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white group-hover:translate-x-1">
      <span>{item.label}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </span>
  );

  if (!item.href) {
    return (
      <span className="text-[16px] md:text-[18px] leading-[1.5] text-white/70">
        {item.label}
      </span>
    );
  }

  return (
    <a
      href={item.href}
      className="group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1259b0] rounded-sm"
    >
      {inner}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#030405] text-white pt-14 md:pt-20 pb-10 md:pb-12">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
        {/* Top CTA Banner (289:26688) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <h2 className="text-[44px] sm:text-[64px] xl:text-[84px] font-medium leading-[1.1] tracking-[-0.035em]">
            <span className="block text-white">Your health,</span>
            <span className="block text-white/70">finally clear.</span>
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href="#packages"
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
              iconRight={
                <img
                  src="/images/figma/0ead6cc5287e427d.svg"
                  alt=""
                  className="h-5 w-5"
                />
              }
            >
              Book your blood test
            </Button>
            <Button
              href="#faq"
              variant="glass"
              size="lg"
              className="w-full sm:w-auto"
              iconRight={
                <img
                  src="/images/figma/e4b76628a07e4a68.svg"
                  alt=""
                  className="h-5 w-5"
                />
              }
            >
              Chat on WhatsApp
            </Button>
          </div>
        </motion.div>

        {/* Middle Links Row (289:26693) */}
        <div className="border-t border-white/[0.16] pt-12 md:pt-16 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-10">
          {/* Brand Column (289:26694) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col gap-8 md:gap-[50px] shrink-0"
          >
            <div className="flex flex-col gap-5">
              <img
                src="/images/figma/896d7cefd233d2ef.svg"
                alt="Maxa Human"
                width={97}
                height={40}
                className="h-10 w-[97px] self-start"
              />
              <p className="text-[16px] md:text-[18px] leading-[1.5] text-white/70 max-w-[380px]">
                Home blood tests, doctor-reviewed treatments and a personal
                health plan — across the UAE.
              </p>
            </div>
            <img
              src="/images/figma/8f9a3f93df503f2c.png"
              alt="LegitScript Certified"
              width={93}
              height={100}
              className="h-[100px] w-[93px] self-start object-contain transition-transform duration-300 hover:scale-105"
            />
          </motion.div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 lg:gap-16 xl:gap-24 lg:flex-1 lg:max-w-[960px] lg:justify-between">
            {FOOTER_COLUMNS.map((col, idx) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: 0.05 + idx * 0.06,
                  ease: EASE,
                }}
                className="flex flex-col gap-3.5"
              >
                <p className="text-[16px] md:text-[18px] font-medium leading-[1.5] text-white">
                  {col.title}
                </p>
                <div className="flex flex-col gap-3">
                  {col.links.map((item) => (
                    <FooterLink key={item.label} item={item} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Regulatory Bar (289:26731) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="border-t border-white/[0.16] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] md:text-[16px] leading-[1.5] text-white/70"
        >
          <p>© 2026 Maxa Human. UAE MOH Licence No. XXXXXX</p>
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <a
              href="#faq"
              className="group relative py-0.5 transition-colors duration-300 hover:text-white"
            >
              <span>Privacy Policy</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#faq"
              className="group relative py-0.5 transition-colors duration-300 hover:text-white"
            >
              <span>Terms of Service</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#faq"
              className="group relative py-0.5 transition-colors duration-300 hover:text-white"
            >
              <span>Refund Policy</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
