"use client";

import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const FLOATING_CHECKS = [
  "At-home blood testing",
  "Doctor-reviewed peptide therapy",
  "Support on WhatsApp",
];

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#061830] text-white pt-24 md:pt-28 pb-12 lg:pb-16 min-h-[820px] xl:min-h-[960px] 2xl:min-h-[1040px] flex flex-col justify-between">
      {/* Background Photo (already includes Figma navy/black gradient) */}
      <motion.div
        initial={{ scale: 1.03, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: HERO_EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/images/hero-bg.webp"
          alt="At-home healthcare consultation"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle top scrim for navbar legibility */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#030405]/35 to-transparent" />
      </motion.div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1760px] px-5 md:px-10 xl:px-20 flex-1 flex flex-col justify-between gap-12 lg:gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pt-4 lg:pt-10">
          {/* Left Column: Headline, Copy, CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: HERO_EASE }}
              className="inline-flex items-center gap-2 rounded-[40px] bg-white/10 backdrop-blur-md pl-3 pr-4 py-2"
            >
              <img
                src="/images/figma/e0408a6c0ebd6973.svg"
                alt=""
                className="h-5 w-5 shrink-0"
              />
              <span className="text-[14px] md:text-[16px] font-medium leading-[1.5] text-white">
                Licensed by UAE Ministry of Health
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: HERO_EASE }}
              className="text-[44px] sm:text-[60px] xl:text-[76px] 2xl:text-[84px] font-medium leading-[1.08] tracking-[-0.035em]"
            >
              <span className="block text-white">Know your body.</span>
              <span className="block text-white/70">Fix what matters.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: HERO_EASE }}
              className="max-w-[548px] text-[17px] md:text-[20px] leading-[1.5] text-white/75"
            >
              Home blood tests with 100+ biomarkers, a doctor-made health plan,
              and treatments delivered to your door — all in one place.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: HERO_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button
                href="#packages"
                variant="white"
                size="lg"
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
              <Button href="#treatments" variant="glass" size="lg">
                Explore treatments
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Framed Clinical Card + Floating Checklist Pills */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end xl:pr-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: HERO_EASE }}
              className="relative w-full max-w-[580px] xl:max-w-[645px]"
            >
              {/* Floating Checklist Pills overlapping left edge */}
              <div className="hidden md:flex flex-col gap-1 items-start absolute -left-10 xl:-left-[91px] top-[48%] -translate-y-1/2 z-20">
                {FLOATING_CHECKS.map((label, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.35 + idx * 0.08,
                      ease: HERO_EASE,
                    }}
                    className="inline-flex items-center gap-2 rounded-[12px] bg-white px-3 py-2 shadow-[0_8px_24px_rgba(3,4,5,0.16)]"
                  >
                    <img
                      src="/images/figma/a38c8886f29b0a2f.svg"
                      alt=""
                      className="h-5 w-5 shrink-0"
                    />
                    <span className="text-[16px] xl:text-[18px] font-medium leading-[1.5] text-[#030405] whitespace-nowrap">
                      {label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Framed Window Card (Figma 373:2570) */}
              <div className="relative h-[480px] sm:h-[600px] xl:h-[760px] 2xl:h-[824px] w-full overflow-hidden rounded-[24px] bg-transparent shadow-2xl">
                <img
                  src="/images/hero-card-bg.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-fill"
                />

                {/* Top-left white notched badge */}
                <div className="absolute left-0 top-0 z-10 inline-flex items-center gap-1.5 rounded-br-[22px] bg-white px-5 py-2">
                  <img
                    src="/images/figma/07cb25b0a36226fe.svg"
                    alt=""
                    className="h-5 w-5 shrink-0"
                  />
                  <span className="text-[16px] md:text-[18px] font-medium leading-[1.5] text-[#030405]">
                    Testing &amp; Treatment
                  </span>
                </div>

                {/* Bottom caption */}
                <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8 xl:px-[34px] xl:pb-[50px]">
                  <p className="text-[20px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.5px] text-white">
                    Know your health. Know what&apos;s next.
                  </p>
                  <p className="mt-2 max-w-[520px] text-[16px] md:text-[20px] leading-[1.5] text-white/70">
                    Book a nurse visit, get your lab results, and explore
                    treatment options with a doctor.
                  </p>
                </div>
              </div>

              {/* Mobile checklist pills below card */}
              <div className="mt-4 flex md:hidden flex-wrap gap-2">
                {FLOATING_CHECKS.map((label) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-[12px] bg-white px-3 py-1.5"
                  >
                    <img
                      src="/images/figma/a38c8886f29b0a2f.svg"
                      alt=""
                      className="h-4 w-4 shrink-0"
                    />
                    <span className="text-[14px] font-medium text-[#030405]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom-left LegitScript / UAE Doctor Trust Highlight (289:25437) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: HERO_EASE }}
          className="flex items-center gap-[20px] pt-4 lg:pt-0"
        >
          <img
            src="/images/figma/19b12d036f477cfd.png"
            alt="LegitScript Certified"
            width={68}
            height={74}
            className="h-[74px] w-[68px] shrink-0 object-cover"
          />
          <div className="flex flex-col gap-[6px] items-start">
            <p className="text-[16px] md:text-[18px] font-medium leading-[1.5] text-white">
              Your care, guided by UAE-licensed doctors
            </p>
            <div className="max-w-[399px] text-[14px] md:text-[16px] leading-[1.5]">
              <p className="mb-0">
                <span className="text-white/70">Licensed in all 50 states • </span>
                <span className="font-medium text-white">
                  LegitScript Certified
                </span>
              </p>
              <p>
                <span className="text-white/70">• 2,000+ patients served{"  "}</span>
                <a
                  href="#how-it-works"
                  className="text-white underline underline-offset-4 hover:text-white/80 transition-colors"
                >
                  Learn More
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
