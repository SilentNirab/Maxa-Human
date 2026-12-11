"use client";

import React from "react";
import { motion } from "motion/react";
import { useActionModal } from "./ActionModalContext";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const FLOATING_CHECKS = [
  "At-home blood testing",
  "Doctor-reviewed peptide therapy",
  "Support on WhatsApp",
];

export function HeroSection() {
  const { openModal } = useActionModal();

  return (
    <section className="relative w-full overflow-hidden bg-[#030405] text-white pt-24 md:pt-28 pb-12 lg:pb-16 min-h-[820px] xl:min-h-[960px] flex flex-col justify-between">
      {/* Background Photo & Clinical Navy/Black Gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/figma/e4a0116fe222de1c.png"
          alt="At-home healthcare consultation"
          className="h-full w-full object-cover object-center opacity-85"
        />
        {/* Left dark gradient for headline legibility */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-[55%] bg-gradient-to-r from-[#030405] via-[#030405]/80 to-transparent" />
        {/* Deep clinical navy ambient glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 72% 45%, rgba(18, 89, 176, 0.22), rgba(3, 4, 5, 0.65) 75%)",
          }}
        />
        {/* Top and right edge vignettes */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#030405]/90 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#030405] to-transparent hidden xl:block" />
      </div>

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
              <button
                type="button"
                onClick={() => openModal("book", "Home Blood Test")}
                className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-white pl-7 pr-6 text-[16px] md:text-[18px] font-medium text-[#030405] transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Book your blood test</span>
                <img
                  src="/images/figma/0ead6cc5287e427d.svg"
                  alt=""
                  className="h-5 w-5"
                />
              </button>
              <a
                href="#treatments"
                className="inline-flex h-[56px] md:h-[60px] items-center justify-center rounded-full bg-white/10 backdrop-blur-md px-7 text-[16px] md:text-[18px] font-medium text-white transition-all duration-200 hover:bg-white/20 hover:-translate-y-0.5"
              >
                Explore treatments
              </a>
            </motion.div>
          </div>

          {/* Right Column: Framed Clinical Card + Floating Checklist Pills */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.18, ease: HERO_EASE }}
              className="relative w-full max-w-[600px] xl:max-w-[645px]"
            >
              {/* Floating Checklist Pills overlapping left edge */}
              <div className="hidden md:flex flex-col gap-1.5 items-start absolute -left-10 xl:-left-20 top-[52%] -translate-y-1/2 z-20">
                {FLOATING_CHECKS.map((label, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.36 + idx * 0.08,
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

              {/* Framed Window Card */}
              <div className="relative h-[480px] sm:h-[600px] xl:h-[740px] w-full overflow-hidden rounded-[24px] border-[6px] border-[#c0d7f3]/90 bg-transparent shadow-2xl">
                {/* Top-left white notched badge */}
                <div className="absolute left-0 top-0 z-10 inline-flex items-center gap-1.5 rounded-br-[22px] bg-white px-5 py-2">
                  <img
                    src="/images/figma/07cb25b0a36226fe.svg"
                    alt=""
                    className="h-4 w-4 shrink-0"
                  />
                  <span className="text-[16px] md:text-[18px] font-medium leading-[1.5] text-[#030405]">
                    Testing &amp; Treatment
                  </span>
                </div>

                {/* Bottom frosted blue gradient caption */}
                <div className="absolute inset-x-0 bottom-0 h-[260px] md:h-[295px] bg-gradient-to-t from-[#144681] via-[#144681]/75 to-transparent backdrop-blur-[12px] flex flex-col justify-end p-6 md:p-8">
                  <p className="text-[20px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.5px] text-white">
                    Know your health. Know what&apos;s next.
                  </p>
                  <p className="mt-2 max-w-[520px] text-[16px] md:text-[20px] leading-[1.5] text-white/75">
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
          className="flex items-center gap-5 pt-4 lg:pt-0"
        >
          <img
            src="/images/figma/19b12d036f477cfd.png"
            alt="LegitScript Certified"
            width={68}
            height={74}
            className="h-[68px] w-auto shrink-0 object-contain"
          />
          <div className="flex flex-col gap-1">
            <p className="text-[16px] md:text-[18px] font-medium leading-[1.5] text-white">
              Your care, guided by UAE-licensed doctors
            </p>
            <p className="text-[14px] md:text-[16px] leading-[1.5] text-white/70">
              Licensed across the UAE •{" "}
              <span className="font-medium text-white">
                LegitScript Certified
              </span>{" "}
              • 2,000+ patients served{" "}
              <a
                href="#how-it-works"
                className="underline underline-offset-4 text-white/90 hover:text-white ml-1"
              >
                Learn More
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
