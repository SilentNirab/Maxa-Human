"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Play, Star } from "lucide-react";
import { useActionModal } from "./ActionModalContext";

const EASE = [0.22, 1, 0.36, 1] as const;

const TREATMENTS = [
  {
    name: "KPV Peptide",
    price: "From AED XXX per month",
    banner: "DOCTOR CONSULTATION INCLUDED",
    image: "/images/figma/442b52bfc2e21fb1.png",
  },
  {
    name: "BPC-157",
    price: "From AED XXX per month",
    banner: "FREE PHARMACY DELIVERY",
    image: "/images/figma/00e302bd0a238dcf.png",
  },
  {
    name: "NAD+",
    price: "From AED XXX per month",
    banner: "PRESCRIBED ONLINE",
    image: "/images/figma/bc09101113204747.png",
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"The nurse came to my home before work, and for the first time I actually understood my blood results."',
    image: "/images/figma/a0afc72fb68e49d2.png",
    name: "Tariq M.",
    packageLabel: "Advanced package · Dubai",
    stat1Value: "15 min",
    stat1Label: "Home nurse visit",
    stat2Value: "100+",
    stat2Label: "Biomarkers tested",
  },
  {
    quote:
      '"Clearing my lab results, the doctor reviewed my file the same day and everything arrived at my door."',
    image: "/images/figma/7ffa385656cd085d.png",
    name: "Daniel K.",
    packageLabel: "Complete package · Abu Dhabi",
    stat1Value: "15 min",
    stat1Label: "Home nurse visit",
    stat2Value: "80+",
    stat2Label: "Biomarkers tested",
  },
  {
    quote:
      '"Having my hormone and vitamin levels tracked in one clear Health Score changed how I manage my energy."',
    image: "/images/figma/5d6a965f5060a0f1.png",
    name: "Sarah L.",
    packageLabel: "Advanced package · Dubai",
    stat1Value: "2–4 days",
    stat1Label: "Pharmacy delivery",
    stat2Value: "+12 pts",
    stat2Label: "Health Score gain",
  },
];

export function TreatmentsSection() {
  const { openModal } = useActionModal();
  const stepsScrollRef = useRef<HTMLDivElement>(null);
  const [stepProgress, setStepProgress] = useState(0);

  const scrollTrack = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: "prev" | "next",
    setProgress: (val: number) => void
  ) => {
    const el = ref.current;
    if (!el) return;
    const delta = dir === "next" ? 590 : -590;
    el.scrollBy({ left: delta, behavior: "smooth" });
    setTimeout(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max > 0) {
        setProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
      }
    }, 350);
  };

  return (
    <>
      {/* Peptide Therapy Feature Section (289:25624) */}
      <section
        id="treatments"
        className="w-full bg-[#f6f6f6] py-20 md:py-32 xl:py-40"
      >
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
            {/* Left Copy & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-6 flex flex-col items-start gap-10 xl:gap-14"
            >
              <div className="flex flex-col gap-7">
                {/* Rating Badge */}
                <div className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white pl-1.5 pr-4 py-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                  <div className="flex items-center">
                    <img
                      src="/images/figma/8e6891f5fa98e79f.png"
                      alt=""
                      className="h-8 w-8 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/images/figma/c5d445d8a1a2c18c.png"
                      alt=""
                      className="-ml-3 h-8 w-8 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/images/figma/73520ed2468a943c.png"
                      alt=""
                      className="-ml-3 h-8 w-8 rounded-full object-cover border-2 border-white"
                    />
                  </div>
                  <img
                    src="/images/figma/cacdb1765e468e32.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <p className="text-[15px] md:text-[18px] text-[#030405]">
                    <span className="font-medium">4.9</span> Average Rating •{" "}
                    <span className="font-medium">453</span> Reviews
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                    Explore peptide therapy
                    <span className="block text-[#030405]/50">
                      Start with a doctor&apos;s review.
                    </span>
                  </h2>
                  <p className="max-w-[680px] text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                    Share your health history and goals through a secure medical
                    form. A doctor reviews your request to decide whether
                    peptide therapy is appropriate for you.
                  </p>
                </div>

                <ul className="flex flex-col gap-4">
                  {[
                    "Complete your medical intake online",
                    "Have your request reviewed by a doctor",
                    "Receive pharmacy delivery if prescribed",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[17px] md:text-[20px] font-medium text-[#030405]"
                    >
                      <img
                        src="/images/figma/e5f233012387a95c.svg"
                        alt=""
                        className="h-5 w-5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Buttons */}
              <div className="flex flex-col gap-7 w-full">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[18px] md:text-[20px] text-[#030405]/50">
                      From
                    </span>
                    <span className="text-[36px] md:text-[44px] font-medium leading-[1.2] tracking-[-2px] text-[#030405]">
                      AED 9.99
                    </span>
                    <span className="text-[18px] md:text-[20px] text-[#030405]/50">
                      / month
                    </span>
                  </div>
                  <p className="text-[17px] md:text-[20px] text-[#030405]/50">
                    Doctor consultation &amp; delivery included
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openModal("book", "Peptide Therapy")}
                    className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-[#030405] pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-white transition-all duration-200 hover:bg-[#1a1d21] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Explore Peptide Therapy</span>
                    <img
                      src="/images/figma/e4b76628a07e4a68.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal("quiz", "Peptide Intake Quiz")}
                    className="inline-flex h-[56px] md:h-[60px] items-center justify-center gap-2 rounded-full bg-white border-2 border-[#1e66c8] pl-7 pr-6 text-[17px] md:text-[18px] font-medium text-[#030405] transition-all duration-200 hover:bg-[#eef3fc] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Start Quiz</span>
                    <img
                      src="/images/figma/0ead6cc5287e427d.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                  </button>
                </div>
              </div>

              {/* Often paired with KPV Card */}
              <div className="flex w-full max-w-[602px] items-center gap-4 rounded-[20px] bg-white p-2 pr-4 sm:pr-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
                <img
                  src="/images/figma/ea3f4c41a5ae27f4.png"
                  alt="KPV Peptide"
                  className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-[16px] object-cover bg-[#030405]/5"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[17px] md:text-[20px] text-[#030405] tracking-[-0.4px]">
                    Often paired with <span className="font-medium">KPV</span>
                  </p>
                  <p className="text-[13px] md:text-[14px] text-[#030405]/50 truncate">
                    Your doctor decides if a combined plan is right for you
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal("quiz", "KPV Combined Plan")}
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#030405]/5 px-4 text-[14px] md:text-[16px] font-medium text-[#030405] hover:bg-[#030405]/10 transition-colors cursor-pointer"
                >
                  <span>Find Out</span>
                  <img
                    src="/images/figma/c5007ba33c183d78.svg"
                    alt=""
                    className="h-4 w-4"
                  />
                </button>
              </div>
            </motion.div>

            {/* Right Visual Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative h-[520px] sm:h-[640px] xl:h-[727px] w-full max-w-[650px] overflow-hidden rounded-[32px] bg-[#e9eff8]">
                <img
                  src="/images/figma/84e981a8e299dc9b.png"
                  alt="Maxa Human peptide vial"
                  className="h-full w-full object-cover"
                />
                {/* Top-left notched badge */}
                <div className="absolute left-0 top-0 inline-flex items-center gap-2 rounded-br-[22px] bg-white px-5 py-2.5">
                  <img
                    src="/images/figma/07d959678eea5813.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span className="text-[15px] md:text-[18px] font-medium text-[#030405]">
                    Prescription only · Doctor reviewed
                  </span>
                </div>

                {/* Bottom white journey card */}
                <div className="absolute inset-x-4 sm:inset-x-6 bottom-5 rounded-[24px] bg-white p-5 shadow-[0_12px_32px_rgba(0,0,0,0.08)] flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[17px] md:text-[18px] font-medium text-[#030405]">
                      Your treatment journey
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f4] px-2.5 py-1 text-[12px] font-medium text-[#030405]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#12b86b]" />
                      2–4 days
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#030405]/5 pl-2 pr-3 text-[13px] md:text-[14px] font-medium text-[#030405]">
                      <img
                        src="/images/figma/9286db1106ece6ff.svg"
                        alt=""
                        className="h-4 w-4"
                      />
                      Medical form
                    </span>
                    <span className="hidden sm:block h-0.5 w-4 rounded-full bg-[#030405]/40" />
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#030405]/5 pl-2 pr-3 text-[13px] md:text-[14px] font-medium text-[#030405]">
                      <img
                        src="/images/figma/9286db1106ece6ff.svg"
                        alt=""
                        className="h-4 w-4"
                      />
                      Doctor review
                    </span>
                    <span className="hidden sm:block h-0.5 w-4 rounded-full bg-[#030405]/40" />
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#030405] pl-1 pr-3 text-[13px] md:text-[14px] font-medium text-white">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1259b0]">
                        <img
                          src="/images/figma/bc4ef96b8eb5ba31.svg"
                          alt=""
                          className="h-3 w-3"
                        />
                      </span>
                      Pharmacy delivery
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctor-led Treatments Grid (289:25706) */}
      <section className="w-full bg-[#f6f6f6] pb-20 md:pb-32 xl:pb-40">
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col items-center text-center gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
              <img
                src="/images/figma/1b9073dbc3a19252.svg"
                alt=""
                className="h-5 w-5"
              />
              <span>Treatments</span>
            </div>
            <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
              Doctor-led treatments,
              <span className="block text-[#030405]/50">
                delivered to your door.
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TREATMENTS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="group rounded-[24px] bg-white p-3 pb-6 flex flex-col gap-7 transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(3,4,5,0.06)]"
              >
                {/* Visual Header */}
                <div className="relative h-[320px] sm:h-[360px] xl:h-[380px] w-full overflow-hidden rounded-[20px] bg-[#eef3fc]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-[#fafafa]/85" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm pl-3 pr-3.5 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#12b86b]" />
                    <span className="text-[15px] md:text-[17px] font-medium text-[#030405]">
                      Available now
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-center rounded-full bg-white py-3.5 px-4 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                    <span className="text-[14px] md:text-[16px] font-medium text-[#030405] tracking-[0.01em] text-center">
                      {item.banner}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="px-4 flex flex-col items-center gap-6">
                  <div className="text-center flex flex-col gap-1.5">
                    <h3 className="text-[28px] md:text-[36px] font-medium leading-[1.2] tracking-[-1px] text-[#030405]">
                      {item.name}
                    </h3>
                    <p className="text-[17px] md:text-[20px] text-[#030405]/50">
                      {item.price}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full">
                    <button
                      type="button"
                      onClick={() => openModal("book", item.name)}
                      className="flex-1 inline-flex h-[56px] items-center justify-center gap-2 rounded-full bg-[#030405] px-6 text-[17px] font-medium text-white transition-all duration-200 hover:bg-[#1a1d21] cursor-pointer"
                    >
                      <span>Get started</span>
                      <img
                        src="/images/figma/e4b76628a07e4a68.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal("quiz", `${item.name} Quiz`)}
                      className="inline-flex h-[56px] items-center justify-center gap-2 rounded-full bg-white border-2 border-[#1e66c8] px-6 text-[17px] font-medium text-[#030405] transition-all duration-200 hover:bg-[#eef3fc] cursor-pointer"
                    >
                      <span>Start Quiz</span>
                      <img
                        src="/images/figma/0ead6cc5287e427d.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal("safety")}
                    className="text-[14px] text-[#030405]/50 hover:text-[#030405] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Important safety information
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process: 4 Simple Steps (289:25773) */}
      <section
        id="how-it-works"
        className="w-full bg-white py-20 md:py-32 xl:py-40"
      >
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-3 max-w-[751px]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/04439b527e1377a6.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>How it works</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                From blood test to better{" "}
                <span className="text-[#030405]/50">
                  health in 4 simple steps.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex h-11 w-[140px] items-center rounded-full bg-[#030405]/5 px-4">
                <div className="h-1.5 w-full rounded-full bg-[#d9d9d9] overflow-hidden">
                  <div
                    className="h-full bg-[#030405] rounded-full transition-all duration-300"
                    style={{ width: `${25 + stepProgress * 75}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() =>
                    scrollTrack(stepsScrollRef, "prev", setStepProgress)
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() =>
                    scrollTrack(stepsScrollRef, "next", setStepProgress)
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#030405] text-white hover:bg-[#1a1d21] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable 4-Step Track */}
          <div
            ref={stepsScrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
          >
            {/* Step 01 */}
            <div className="w-[320px] sm:w-[460px] xl:w-[570px] shrink-0 snap-start flex flex-col gap-7">
              <div className="relative h-[380px] sm:h-[416px] w-full overflow-hidden rounded-[24px] bg-[#eef3fc]">
                <img
                  src="/images/figma/70933b6e3b59b82b.png"
                  alt="Pick the right blood test"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    01
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-[20px] bg-black/25 backdrop-blur-xl p-4 sm:p-5 text-white">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-white/15">
                      <img
                        src="/images/figma/3b2159171392217b.svg"
                        alt=""
                        className="h-6 w-6"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[18px] sm:text-[20px] font-medium truncate">
                        Advanced package
                      </p>
                      <p className="text-[14px] sm:text-[15px] text-white/75 truncate">
                        80+ biomarkers · yearly
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("book", "Advanced Package")}
                    className="shrink-0 rounded-full bg-white px-4 py-2.5 text-[14px] font-medium text-[#030405] hover:bg-white/90 cursor-pointer"
                  >
                    Book now
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Pick the right test
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  Compare our three annual blood test plans, then choose one and
                  book your home visit online.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="w-[320px] sm:w-[460px] xl:w-[570px] shrink-0 snap-start flex flex-col gap-7">
              <div className="relative h-[380px] sm:h-[416px] w-full overflow-hidden rounded-[24px] bg-[#eef3fc]">
                <img
                  src="/images/figma/e59b087fcbecab36.png"
                  alt="Nurse home visit"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    02
                  </span>
                </div>
                <div className="absolute right-5 bottom-5 left-5 sm:left-auto sm:w-[330px] rounded-[20px] bg-black/35 backdrop-blur-xl p-4 text-white space-y-2.5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[16px] font-medium">Your visit</span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[12px] font-medium">
                      Confirmed
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#12b86b]" />
                      Wed, 9 Dec
                    </span>
                    <span className="text-white/80">7:30 – 7:45 AM</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-white/50" />
                      Home · JLT, Dubai
                    </span>
                    <span className="text-white/80">Cluster D, Tower 2</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  A nurse comes to you
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  A nurse collects your blood sample at home. Our partner lab
                  tests it and prepares results.
                </p>
              </div>
            </div>

            {/* Step 03 */}
            <div className="w-[320px] sm:w-[460px] xl:w-[570px] shrink-0 snap-start flex flex-col gap-7">
              <div className="relative h-[380px] sm:h-[416px] w-full overflow-hidden rounded-[24px] bg-[#e3f6ec]">
                <img
                  src="/images/figma/58229547402d5b61.png"
                  alt="Biomarker analysis"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    03
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 rounded-[20px] bg-black/30 backdrop-blur-xl p-4 text-white space-y-2">
                  <div className="flex items-center gap-3 pb-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white/15">
                      <img
                        src="/images/figma/0bf537ddf51b17a9.svg"
                        alt=""
                        className="h-5 w-5"
                      />
                    </div>
                    <div>
                      <p className="text-[17px] font-medium leading-tight">
                        You&apos;re doing great!
                      </p>
                      <p className="text-[13px] text-white/75">
                        5 in range · 2 to watch
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-[10px] bg-white/15 px-3 py-2 text-[13px]">
                    <span>Total Cholesterol · 172 mg/dL</span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">
                      In range
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-[10px] bg-white/15 px-3 py-2 text-[13px]">
                    <span>Vitamin D · 22 ng/mL</span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">
                      Watch
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Real answers, not data
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  Understand your results in plain language, with clear doctor
                  notes and next steps.
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div className="w-[320px] sm:w-[460px] xl:w-[570px] shrink-0 snap-start flex flex-col gap-7">
              <div className="relative h-[380px] sm:h-[416px] w-full overflow-hidden rounded-[24px] bg-[#eef3fc]">
                <img
                  src="/images/figma/65cca149a01d782c.png"
                  alt="Doctor follow-up and pharmacy delivery"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white/15 backdrop-blur-md px-4 py-2 text-[16px] font-medium text-white">
                    04
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-5 rounded-[20px] bg-black/30 backdrop-blur-xl p-4 text-white flex items-center justify-between">
                  <div>
                    <p className="text-[17px] font-medium">
                      Your personal plan
                    </p>
                    <p className="text-[13px] text-white/75">
                      Doctor follow-up &amp; WhatsApp support
                    </p>
                  </div>
                  <span className="rounded-full bg-[#12b86b] px-3 py-1 text-[12px] font-medium text-white">
                    Active
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Ongoing doctor-led care
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  Receive prescribed treatments at your door and re-test over
                  time to track progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function TestimonialsSection() {
  const { openModal } = useActionModal();
  const reviewsScrollRef = useRef<HTMLDivElement>(null);
  const [reviewProgress, setReviewProgress] = useState(0);

  const scrollTrack = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: "prev" | "next",
    setProgress: (val: number) => void
  ) => {
    const el = ref.current;
    if (!el) return;
    const delta = dir === "next" ? 590 : -590;
    el.scrollBy({ left: delta, behavior: "smooth" });
    setTimeout(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max > 0) {
        setProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
      }
    }, 350);
  };

  return (
    <section className="w-full bg-white pb-20 md:pb-32 xl:pb-40">
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-3 max-w-[751px]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/257f86bd23fa1440.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>Testimonials</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                Results our members
                <span className="block text-[#030405]/50">
                  can actually feel.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex h-11 w-[140px] items-center rounded-full bg-[#030405]/5 px-4">
                <div className="h-1.5 w-full rounded-full bg-[#d9d9d9] overflow-hidden">
                  <div
                    className="h-full bg-[#030405] rounded-full transition-all duration-300"
                    style={{ width: `${30 + reviewProgress * 70}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    scrollTrack(reviewsScrollRef, "prev", setReviewProgress)
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    scrollTrack(reviewsScrollRef, "next", setReviewProgress)
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#030405] text-white hover:bg-[#1a1d21] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={reviewsScrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="w-[330px] sm:w-[640px] lg:w-[750px] shrink-0 snap-start rounded-[24px] bg-[#f4f4f4] p-2 sm:p-2 grid grid-cols-1 sm:grid-cols-12 gap-5"
              >
                {/* Video/Portrait Thumbnail */}
                <div className="sm:col-span-5 relative h-[280px] sm:h-[424px] overflow-hidden rounded-[20px]">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030405]/90 via-transparent to-transparent" />
                  <button
                    type="button"
                    aria-label={`Play story from ${t.name}`}
                    onClick={() => openModal("score", `Member Story · ${t.name}`)}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    <Play className="h-5 w-5 fill-white" />
                  </button>
                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <p className="text-[18px] md:text-[20px] font-medium leading-[1.4]">
                      {t.name}
                    </p>
                    <p className="text-[15px] md:text-[17px] text-white/75">
                      {t.packageLabel}
                    </p>
                  </div>
                </div>

                {/* Quote & Metrics */}
                <div className="sm:col-span-7 flex flex-col justify-between p-4 sm:p-6">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-[#fa762a] text-[#fa762a]"
                        />
                      ))}
                    </div>
                    <p className="text-[18px] md:text-[20px] font-medium leading-[1.5] text-[#030405]">
                      {t.quote}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-5 pt-6">
                    <div>
                      <p className="text-[28px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                        {t.stat1Value}
                      </p>
                      <p className="text-[14px] md:text-[16px] text-[#030405]/50 mt-1">
                        {t.stat1Label}
                      </p>
                    </div>
                    <div>
                      <p className="text-[28px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                        {t.stat2Value}
                      </p>
                      <p className="text-[14px] md:text-[16px] text-[#030405]/50 mt-1">
                        {t.stat2Label}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
