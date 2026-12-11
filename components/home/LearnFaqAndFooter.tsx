"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useActionModal } from "./ActionModalContext";

const EASE = [0.22, 1, 0.36, 1] as const;

const PACKAGES = [
  {
    name: "Essential",
    monthlyPrice: "9.99",
    yearlyPrice: "8.49",
    description:
      "The key markers everyone should check once a year for a clearer health baseline.",
    cta: "Select Essential Plan",
    featured: false,
    features: [
      "50+ biomarkers",
      "Heart, liver, kidney & blood sugar",
      "Home nurse visit",
      "Results on your phone",
      "Doctor-made health plan",
      "Secure digital report",
    ],
  },
  {
    name: "Advanced",
    monthlyPrice: "19.99",
    yearlyPrice: "16.99",
    description:
      "Our most complete view of your hormones, daily energy and physical recovery through blood testing.",
    cta: "Select Advanced Plan",
    featured: true,
    features: [
      "80+ biomarkers",
      "Everything in Essential",
      "Hormones & thyroid",
      "Vitamins & minerals",
      "1:1 results call with a doctor",
      "Personal peptide recommendations",
    ],
  },
  {
    name: "Complete",
    monthlyPrice: "49.99",
    yearlyPrice: "42.49",
    description:
      "Full-body check with follow-up testing during the year to track changes over time.",
    cta: "Select Complete Plan",
    featured: false,
    features: [
      "100+ biomarkers",
      "Everything in Advanced",
      "Inflammation & longevity markers",
      "Mid-year re-test",
      "Priority WhatsApp support",
      "Year-on-year comparison",
    ],
  },
];

const SCORE_AREAS = [
  {
    title: "Sleep",
    subtitle: "Hours, quality, recovery",
    icon: "/images/figma/7f843594147bca48.svg",
    status: "Optimal",
    statusBg: "bg-[#e3f6ec]",
    statusText: "text-[#12b86b]",
    dotColor: "bg-[#12b86b]",
    scoreToday: 82,
    scorePlan: 91,
    activeSegment: 1,
    markerPct: 54,
  },
  {
    title: "Hormones",
    subtitle: "Testosterone, cortisol, thyroid",
    icon: "/images/figma/21f71d35df7c401e.svg",
    status: "Low",
    statusBg: "bg-[#fbe5e3]",
    statusText: "text-[#d93d30]",
    dotColor: "bg-[#d93d30]",
    scoreToday: 54,
    scorePlan: 86,
    activeSegment: 0,
    markerPct: 18,
  },
  {
    title: "Metabolism",
    subtitle: "Glucose, HbA1c, insulin",
    icon: "/images/figma/d79bf5130d1b9c63.svg",
    status: "Average",
    statusBg: "bg-[#fbf0e0]",
    statusText: "text-[#c7811f]",
    dotColor: "bg-[#c7811f]",
    scoreToday: 71,
    scorePlan: 89,
    activeSegment: 1,
    markerPct: 42,
  },
  {
    title: "Your potential",
    subtitle: "76 today → 92 with your plan",
    icon: "/images/figma/c71e76056717565b.svg",
    status: "Optimal",
    statusBg: "bg-[#e3f6ec]",
    statusText: "text-[#12b86b]",
    dotColor: "bg-[#12b86b]",
    scoreToday: 92,
    scorePlan: 96,
    activeSegment: 1,
    markerPct: 68,
  },
];

const BIOMARKER_CATEGORIES = [
  {
    title: "Heart health",
    subtitle: "Spot early signs of heart disease risk.",
    count: "10 markers",
    icon: "/images/figma/6f9ba03959eb82e2.svg",
    image: "/images/figma/d1153c35dd4bce60.png",
    tags: ["ApoB", "LDL", "HDL", "Triglycerides", "Lp(a)"],
  },
  {
    title: "Hormones",
    subtitle: "Energy, mood, strength, and recovery.",
    count: "12 markers",
    icon: "/images/figma/6a726270c1af9a89.svg",
    image: "/images/figma/63099f96fc68f2b7.png",
    tags: ["Testosterone", "Estradiol", "Cortisol", "DHEA-S", "SHBG"],
  },
  {
    title: "Metabolism & energy",
    subtitle: "How well your body turns food into fuel.",
    count: "14 markers",
    icon: "/images/figma/b3057d4da43dce7b.svg",
    image: "/images/figma/6fe6f86ce5d7b01d.png",
    tags: ["Glucose", "HbA1c", "Insulin", "Uric acid"],
  },
  {
    title: "Liver & kidney",
    subtitle: "How your body clears toxins and filters fluid.",
    count: "14 markers",
    icon: "/images/figma/cd5ea801fa8bac92.svg",
    image: "/images/figma/095ee6aa7b2ff9f5.png",
    tags: ["ALT", "AST", "GGT", "Creatinine", "eGFR"],
  },
  {
    title: "Thyroid",
    subtitle: "The gland that controls your pace.",
    count: "5 markers",
    icon: "/images/figma/074f4148d26d3cdb.svg",
    image: "/images/figma/870477e4c2d2a5c0.png",
    tags: ["TSH", "Free T3", "Free T4", "TPO Antibodies"],
  },
  {
    title: "Vitamins & minerals",
    subtitle: "What keeps your cells and energy running.",
    count: "10 markers",
    icon: "/images/figma/fb9772619f92f974.svg",
    image: "/images/figma/2fe1c8a25beeb89d.png",
    tags: ["Vitamin D", "B12", "Iron", "Ferritin", "Magnesium"],
  },
];

const FAQS = [
  {
    q: "How does the home blood test work?",
    a: "After you book, pick a time slot. A licensed nurse visits your home or office, takes a small blood sample in about 15 minutes, and sends it to our accredited lab partner. Your results and doctor-made plan arrive on your phone.",
  },
  {
    q: "Do I need to fast before my test?",
    a: "For most panels, we recommend fasting (water only) for 8–10 hours before your morning nurse visit so glucose, insulin, and lipid markers are as accurate as possible. Your confirmation message will include exact instructions.",
  },
  {
    q: "Do I need a prescription for peptides?",
    a: "Yes. Peptide therapy on Maxa Human is prescription-only and requires a clinical intake reviewed by a UAE-licensed physician before any medication is dispensed by our pharmacy partner.",
  },
  {
    q: "What if the doctor doesn't approve my treatment?",
    a: "If a doctor determines that a requested treatment is not clinically appropriate for you, they will recommend safe alternatives in your health plan and any medication fee is refunded in full.",
  },
  {
    q: "Is my medical data private?",
    a: "Yes. All lab records, medical forms, and doctor consultations are encrypted and handled in strict compliance with UAE Ministry of Health (MOH) and healthcare data privacy standards.",
  },
  {
    q: "Which areas in the UAE do you cover?",
    a: "Our mobile nursing team currently covers Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah with 7-day-a-week morning and evening home visit slots.",
  },
];

export function PackagesAndScoreSection() {
  const { openModal } = useActionModal();
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [scoreTab, setScoreTab] = useState<"today" | "plan">("today");

  const activeScore = scoreTab === "today" ? 71 : 92;

  return (
    <>
      {/* Packages / Pricing Section (289:26010) */}
      <section
        id="packages"
        className="w-full bg-[#f6f6f6] py-20 md:py-32 xl:py-40"
      >
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col items-center gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col items-center text-center gap-7 max-w-[751px]"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/552723f3b608e235.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>Packages</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                Pick the test that best fits{" "}
                <span className="text-[#030405]/50">your goals and body.</span>
              </h2>
              <p className="max-w-[666px] text-[16px] md:text-[18px] leading-[1.5] text-[#030405]/50">
                One yearly membership. Every package includes a nurse visit at
                home, a full lab report, and a personalized doctor-made plan.
              </p>
            </div>

            {/* Monthly / Yearly Toggle */}
            <div className="inline-flex items-center rounded-full bg-white p-1 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-full px-5 py-2 text-[15px] md:text-[16px] font-medium transition-colors cursor-pointer ${
                  billing === "monthly"
                    ? "bg-[#030405] text-white"
                    : "text-[#030405]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[15px] md:text-[16px] font-medium transition-colors cursor-pointer ${
                  billing === "yearly"
                    ? "bg-[#030405] text-white"
                    : "text-[#030405]"
                }`}
              >
                <span>Yearly</span>
                <span
                  className={
                    billing === "yearly" ? "text-[#8cbcf7]" : "text-[#1259b0]"
                  }
                >
                  Save 15%
                </span>
              </button>
            </div>
          </motion.div>

          {/* 3-Column Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch">
            {PACKAGES.map((pkg, idx) => {
              const price =
                billing === "monthly" ? pkg.monthlyPrice : pkg.yearlyPrice;
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                  className={`relative rounded-[32px] p-7 sm:p-8 pb-10 flex flex-col justify-between gap-10 overflow-hidden bg-white text-[#030405] ${
                    pkg.featured
                      ? "shadow-[0_24px_48px_rgba(18,89,176,0.18)] border border-white"
                      : ""
                  }`}
                >
                  {pkg.featured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[370px]"
                      style={{
                        background:
                          "radial-gradient(120% 95% at 50% 0%, #3d82d6 0%, #1259b0 52%, rgba(255,255,255,0) 100%)",
                      }}
                    />
                  )}
                  <div
                    className={`relative z-10 flex flex-col gap-8 ${
                      pkg.featured ? "text-white" : "text-[#030405]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[22px] md:text-[24px] font-medium tracking-[-0.5px]">
                        {pkg.name}
                      </h3>
                      {pkg.featured && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-4 py-1.5 text-[15px] md:text-[17px] font-medium text-white">
                          <img
                            src="/images/figma/df75dc436a77866c.svg"
                            alt=""
                            className="h-4 w-4"
                          />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[36px] md:text-[44px] font-medium leading-[1.2] tracking-[-2px]">
                          AED {price}
                        </span>
                        <span
                          className={`text-[18px] md:text-[20px] ${
                            pkg.featured ? "text-white/75" : "text-[#030405]/50"
                          }`}
                        >
                          / month
                        </span>
                      </div>
                      <p
                        className={`text-[17px] md:text-[20px] leading-[1.5] ${
                          pkg.featured ? "text-white/80" : "text-[#030405]/50"
                        }`}
                      >
                        {pkg.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal("book", `${pkg.name} Plan`)}
                      className={`inline-flex h-[56px] md:h-[60px] w-full items-center justify-center gap-2 rounded-full px-6 text-[17px] md:text-[18px] font-medium transition-all duration-200 cursor-pointer ${
                        pkg.featured
                          ? "bg-white text-[#030405] hover:bg-white/90"
                          : "bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10"
                      }`}
                    >
                      <span>{pkg.cta}</span>
                      <img
                        src="/images/figma/0ead6cc5287e427d.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </button>
                  </div>

                  <ul className="relative z-10 flex flex-col gap-4 pt-2">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3.5 text-[17px] md:text-[20px] font-medium text-[#030405]"
                      >
                        <img
                          src="/images/figma/27dd9074f486b393.svg"
                          alt=""
                          className="h-6 w-6 shrink-0"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Health Score Dashboard Preview Section (289:26147) */}
      <section
        id="health-score"
        className="w-full py-20 md:py-32 xl:py-40 text-white"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #00070d 0%, #091d36 55%, #6d85a3 145%)",
        }}
      >
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col items-center gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col items-center text-center gap-7 max-w-[751px]"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-white">
                <img
                  src="/images/figma/8750cd9618fde2e9.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>Free · 2 minutes</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px]">
                What&apos;s your Health Score?
                <span className="block text-white/70">
                  Find out in 2 minutes.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => openModal("score")}
              className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-white pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-[#030405] transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Get my free score</span>
              <img
                src="/images/figma/0ead6cc5287e427d.svg"
                alt=""
                className="h-5 w-5"
              />
            </button>
          </motion.div>

          {/* 2-Card Dashboard Preview */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 w-full items-stretch">
            {/* Left Score Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="xl:col-span-5 rounded-[24px] bg-white p-6 sm:p-8 text-[#030405] flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.5px]">
                  Your report, in 2 minutes
                </h3>
                <span className="rounded-full bg-[#030405]/5 px-4 py-1.5 text-[14px] sm:text-[16px] font-medium">
                  Example result
                </span>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScoreTab("today")}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    scoreTab === "today"
                      ? "bg-[#f4f4f4] text-[#030405]"
                      : "bg-white text-[#030405]/50 hover:text-[#030405]"
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setScoreTab("plan")}
                  className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    scoreTab === "plan"
                      ? "bg-[#f4f4f4] text-[#030405]"
                      : "bg-white text-[#030405]/50 hover:text-[#030405]"
                  }`}
                >
                  With your plan
                </button>
              </div>

              {/* Big Score + Gauge */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[16px] flex items-baseline gap-1.5">
                    <span className="font-medium text-[#1259b0] text-[18px]">
                      {scoreTab === "today" ? "+5" : "+21"}
                    </span>
                    <span className="text-[#030405]/50">pts this quarter</span>
                  </p>
                  <div className="flex items-end gap-3.5 mt-1">
                    <span className="text-[88px] sm:text-[120px] font-medium leading-none tracking-[-4.5px]">
                      {activeScore}
                    </span>
                    <div className="pb-3 text-[14px]">
                      <p className="font-medium text-[#030405]">
                        {scoreTab === "today" ? "Optimizing" : "Optimal"}
                      </p>
                      <p className="text-[#030405]/50">Checked quarterly</p>
                    </div>
                  </div>
                </div>
                <img
                  src="/images/figma/4bc83bd8284a560f.svg"
                  alt="Health score gauge"
                  className="h-[110px] sm:h-[126px] w-auto"
                />
              </div>

              {/* Mini Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[20px] bg-[#f4f4f4] p-5 flex flex-col justify-between gap-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                      <img
                        src="/images/figma/1c7015494d439b03.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal("score")}
                      aria-label="Explore biological age"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#030405] text-white cursor-pointer"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between">
                    <p className="text-[16px] font-medium leading-[1.4]">
                      Biological
                      <br />
                      age
                    </p>
                    <p className="flex items-baseline gap-1">
                      <span className="text-[48px] sm:text-[56px] font-medium leading-none tracking-[-1.12px]">
                        {scoreTab === "today" ? "34" : "29"}
                      </span>
                      <span className="text-[18px] text-[#030405]/50">yrs</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-[#f4f4f4] p-5 flex flex-col justify-between gap-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                      <img
                        src="/images/figma/979e0b897156b8e1.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal("score")}
                      aria-label="Explore your potential"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#030405] text-white cursor-pointer"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between">
                    <p className="text-[16px] font-medium leading-[1.4]">
                      Your
                      <br />
                      potential
                    </p>
                    <p className="flex items-baseline gap-0.5">
                      <span className="text-[48px] sm:text-[56px] font-medium leading-none tracking-[-1.12px]">
                        92
                      </span>
                      <span className="text-[18px] text-[#030405]/50">
                        /100
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Score by Area Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="xl:col-span-7 rounded-[24px] bg-white p-6 sm:p-8 text-[#030405] flex flex-col gap-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.5px]">
                  Your score by area
                </h3>
                <span className="rounded-full bg-[#030405]/5 px-4 py-1.5 text-[14px] sm:text-[16px] font-medium">
                  Out of 100
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {SCORE_AREAS.map((area) => {
                  const displayScore =
                    scoreTab === "today" ? area.scoreToday : area.scorePlan;
                  const isPlan = scoreTab === "plan";
                  return (
                    <div
                      key={area.title}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] bg-[#f8f9fb] px-4 sm:px-6 py-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                          <img src={area.icon} alt="" className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[18px] md:text-[20px] font-medium leading-[1.4]">
                            {area.title}
                          </p>
                          <p className="text-[15px] md:text-[18px] text-[#030405]/50 truncate">
                            {area.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6">
                        {/* Range bar */}
                        <div className="relative flex w-[130px] sm:w-[155px] gap-1 items-center">
                          {[0, 1, 2].map((seg) => (
                            <div
                              key={seg}
                              className={`h-1 flex-1 rounded-full ${
                                isPlan
                                  ? seg === 1
                                    ? "bg-[#12b86b]"
                                    : "bg-[#e3f6ec]"
                                  : seg === area.activeSegment
                                  ? area.dotColor
                                  : area.statusBg
                              }`}
                            />
                          ))}
                          <div
                            className="absolute top-1/2 -translate-y-1/2 h-3 w-1 rounded-[2px] bg-[#030405] transition-all duration-300"
                            style={{
                              left: `${isPlan ? 72 : area.markerPct}%`,
                            }}
                          />
                        </div>

                        <div className="flex items-center gap-3 min-w-[130px] justify-end">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[14px] md:text-[16px] font-medium ${
                              isPlan
                                ? "bg-[#e3f6ec] text-[#12b86b]"
                                : `${area.statusBg} ${area.statusText}`
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isPlan ? "bg-[#12b86b]" : area.dotColor
                              }`}
                            />
                            {isPlan ? "Optimal" : area.status}
                          </span>
                          <span className="w-9 text-right text-[18px] md:text-[20px] font-medium">
                            {displayScore}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export function BiomarkersSection() {
  return (
    <section
      id="biomarkers"
      className="w-full bg-white py-20 md:py-32 xl:py-40"
    >
      <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
              <img
                src="/images/figma/711fb262b4fde63b.svg"
                alt=""
                className="h-5 w-5"
              />
              <span>What we test</span>
            </div>
            <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
              See your health
              <span className="block text-[#030405]/50">
                from the inside out.
              </span>
            </h2>
          </div>

          <a
            href="#packages"
            className="inline-flex w-fit h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-[#030405] pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-white transition-all duration-200 hover:bg-[#1a1d21] hover:-translate-y-0.5"
          >
            <span>See all biomarkers</span>
            <img
              src="/images/figma/e4b76628a07e4a68.svg"
              alt=""
              className="h-5 w-5"
            />
          </a>
        </div>

        {/* 6 Biomarker Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {BIOMARKER_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: EASE }}
              className="group relative h-[440px] sm:h-[494px] overflow-hidden rounded-[24px] bg-[#f4f4f4]"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Top Bar */}
              <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                  <img src={cat.icon} alt="" className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-white px-3.5 py-1.5 text-[15px] md:text-[16px] font-medium text-[#030405]">
                  {cat.count}
                </span>
              </div>

              {/* Bottom Frosted Gradient Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-[270px] bg-gradient-to-b from-transparent via-[#f4f4f4]/80 to-[#f4f4f4] backdrop-blur-[4px]" />

              {/* Bottom Content */}
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-4">
                <div>
                  <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-[16px] md:text-[18px] leading-[1.5] text-[#030405]/55">
                    {cat.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3.5 py-1.5 text-[14px] md:text-[15px] font-medium text-[#030405]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LearnFaqAndFooter() {
  const { openModal } = useActionModal();

  return (
    <>
      {/* FAQ Section (289:26632) */}
      <section id="faq" className="w-full bg-[#f6f6f6] py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 items-start">
            {/* Left Intro */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-5 flex flex-col items-start gap-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/c42579bc3f42d9b9.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>FAQ</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                Questions,
                <span className="block text-[#030405]/50">answered.</span>
              </h2>
              <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50 max-w-[520px]">
                Can&apos;t find what you need? Our medical team replies on
                WhatsApp, usually within minutes.
              </p>
              <button
                type="button"
                onClick={() => openModal("whatsapp")}
                className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-[#030405] pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-white transition-all duration-200 hover:bg-[#1a1d21] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Chat on WhatsApp</span>
                <img
                  src="/images/figma/e4b76628a07e4a68.svg"
                  alt=""
                  className="h-5 w-5"
                />
              </button>
            </motion.div>

            {/* Right Accordion */}
            <div className="lg:col-span-7">
              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="flex flex-col gap-3"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`item-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section (289:26687) */}
      <footer className="w-full bg-[#030405] text-white pt-16 md:pt-20 pb-12">
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col gap-16 md:gap-20">
          {/* CTA Banner */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="text-[44px] sm:text-[64px] xl:text-[84px] font-medium leading-[1.1] tracking-[-0.035em]">
              <span className="block text-white">Your health,</span>
              <span className="block text-white/70">finally clear.</span>
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openModal("book", "Home Blood Test")}
                className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-white pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-[#030405] transition-all duration-200 hover:bg-white/90 cursor-pointer"
              >
                <span>Book your blood test</span>
                <img
                  src="/images/figma/0ead6cc5287e427d.svg"
                  alt=""
                  className="h-5 w-5"
                />
              </button>
              <button
                type="button"
                onClick={() => openModal("whatsapp")}
                className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-white/10 pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-white transition-all duration-200 hover:bg-white/20 cursor-pointer"
              >
                <span>Chat on WhatsApp</span>
                <img
                  src="/images/figma/e4b76628a07e4a68.svg"
                  alt=""
                  className="h-5 w-5"
                />
              </button>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="border-t border-white/15 pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-10">
              <div className="flex flex-col gap-5">
                <img
                  src="/images/figma/896d7cefd233d2ef.svg"
                  alt="Maxa Human"
                  width={97}
                  height={40}
                  className="h-10 w-auto self-start"
                />
                <p className="text-[17px] md:text-[18px] leading-[1.5] text-white/70 max-w-[380px]">
                  Home blood tests, doctor-reviewed treatments and a personal
                  health plan — across the UAE.
                </p>
              </div>
              <img
                src="/images/figma/8f9a3f93df503f2c.png"
                alt="LegitScript Certified"
                width={93}
                height={100}
                className="h-[92px] w-auto self-start object-contain"
              />
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3.5 text-[17px] md:text-[18px]">
              <p className="font-medium text-white">Services</p>
              <a
                href="#packages"
                className="text-white/70 hover:text-white transition-colors"
              >
                Blood tests
              </a>
              <a
                href="#treatments"
                className="text-white/70 hover:text-white transition-colors"
              >
                Peptide therapy
              </a>
              <span className="text-white/50">TRT (soon)</span>
              <span className="text-white/50">Sexual health (soon)</span>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3.5 text-[17px] md:text-[18px]">
              <p className="font-medium text-white">Learn</p>
              <a
                href="#biomarkers"
                className="text-white/70 hover:text-white transition-colors"
              >
                Biomarker guide
              </a>
              <a
                href="#treatments"
                className="text-white/70 hover:text-white transition-colors"
              >
                Peptide library
              </a>
              <a
                href="#health-score"
                className="text-white/70 hover:text-white transition-colors"
              >
                Health Score
              </a>
              <a
                href="#faq"
                className="text-white/70 hover:text-white transition-colors"
              >
                FAQ
              </a>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3.5 text-[17px] md:text-[18px]">
              <p className="font-medium text-white">Company</p>
              <a
                href="#how-it-works"
                className="text-white/70 hover:text-white transition-colors"
              >
                About us
              </a>
              <a
                href="#how-it-works"
                className="text-white/70 hover:text-white transition-colors"
              >
                Medical team
              </a>
              <span className="text-white/70">Careers</span>
              <button
                type="button"
                onClick={() => openModal("whatsapp")}
                className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3.5 text-[17px] md:text-[18px]">
              <p className="font-medium text-white">Contact</p>
              <button
                type="button"
                onClick={() => openModal("whatsapp")}
                className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                WhatsApp
              </button>
              <a
                href="mailto:hello@maxahuman.com"
                className="text-white/70 hover:text-white transition-colors"
              >
                hello@maxahuman.com
              </a>
              <span className="text-white/70">Dubai, UAE</span>
            </div>
          </div>

          {/* Bottom Legal & Regulatory Bar */}
          <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[15px] md:text-[16px] text-white/70">
            <p>© 2026 Maxa Human. UAE MOH Licence No. XXXXXX</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal("safety")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => openModal("safety")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => openModal("safety")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Refund Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
