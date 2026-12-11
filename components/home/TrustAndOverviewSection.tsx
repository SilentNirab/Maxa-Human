"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

const TRUST_ITEMS = [
  {
    icon: "/images/figma/0c357ba01684c3f1.svg",
    title: "Licensed by UAE MOH",
    subtitle: "Fully regulated telehealth platform",
  },
  {
    icon: "/images/figma/7d5a7a0cad787879.svg",
    title: "Accredited lab partners",
    subtitle: "Every sample tested by certified labs",
  },
  {
    icon: "/images/figma/e8f281f487b7af45.svg",
    title: "Licensed UAE doctors",
    subtitle: "Every result and plan reviewed",
  },
  {
    icon: "/images/figma/61fe558142c7f5d1.svg",
    title: "Licensed pharmacy",
    subtitle: "Treatments delivered to your door",
  },
];

const RING_STATS = [
  {
    value: "100+",
    label: "Biomarkers in one test",
    progress: 0.78,
  },
  {
    value: "15 min",
    label: "Home visit by a nurse",
    progress: 0.32,
  },
  {
    value: "2,145",
    label: "Happy clients",
    progress: 0.88,
  },
];

const TEAM_AVATARS = [
  "/images/figma/9c02857ee42d24d1.png",
  "/images/figma/cfbf0497e0f8d3c9.png",
  "/images/figma/9eb9e9fe38b0bdae.png",
  "/images/figma/f6177f5d19b26cf2.png",
];

const STATEMENT_WORDS = [
  { text: "Maxa", muted: false },
  { text: "Human", muted: false },
  { text: "brings", muted: false },
  { text: "blood", muted: false },
  { text: "tests,", muted: false },
  { text: "doctor-reviewed", muted: false },
  { text: "treatments", muted: false },
  { text: "and", muted: false },
  { text: "a", muted: false },
  { text: "personal", muted: false },
  { text: "health", muted: false },
  { text: "plan", muted: false },
  { text: "together,", muted: false },
  { text: "all", muted: false },
  { text: "from", muted: false },
  { text: "home.", muted: false },
];

function ScrollWord({
  word,
  muted,
  index,
  total,
  progress,
}: {
  word: string;
  muted: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + 0.18);
  const targetColor = muted ? "rgba(3, 4, 5, 0.5)" : "rgba(3, 4, 5, 1)";
  const color = useTransform(
    progress,
    [start, end],
    ["rgba(3, 4, 5, 0.18)", targetColor]
  );

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

function ScrollRevealStatement() {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.42"],
  });

  return (
    <h2
      ref={containerRef}
      className="max-w-[1140px] text-center text-[32px] sm:text-[44px] lg:text-[56px] xl:text-[64px] font-medium leading-[1.2] tracking-[-0.03em]"
    >
      {STATEMENT_WORDS.map((item, idx) => (
        <ScrollWord
          key={`${item.text}-${idx}`}
          word={item.text}
          muted={item.muted}
          index={idx}
          total={STATEMENT_WORDS.length}
          progress={scrollYProgress}
        />
      ))}
    </h2>
  );
}

function ScoreGaugeTicks({ percentage = 71 }: { percentage?: number }) {
  const totalTicks = 36;
  const activeTicks = Math.round((percentage / 100) * totalTicks);
  return (
    <div className="relative h-[89px] w-[89px] shrink-0" aria-hidden="true">
      {Array.from({ length: totalTicks }).map((_, i) => {
        const angle = (i / totalTicks) * 360;
        const isActive = i < activeTicks;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-0 h-1/2 w-[3.5px] -translate-x-1/2 origin-bottom"
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
          >
            <div
              className={`h-[14px] w-full rounded-[1px] ${isActive ? "bg-white" : "bg-white/20"
                }`}
            />
          </div>
        );
      })}
    </div>
  );
}

export function TrustAndOverviewSection() {
  return (
    <>
      {/* 4-Column Trust Strip (289:25461) */}
      <section className="w-full bg-[#f6f6f6] border-b border-black/5">
        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20 py-8 md:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-0">
            {TRUST_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`flex items-center gap-4 ${idx > 0
                    ? "xl:border-l xl:border-black/10 xl:pl-8"
                    : ""
                  } xl:pr-6`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <img src={item.icon} alt="" className="h-6 w-6" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-[18px] md:text-[20px] font-medium leading-[1.4] text-[#030405]">
                    {item.title}
                  </p>
                  <p className="text-[15px] md:text-[16px] leading-[1.5] text-[#030405]/50">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview & Statement Section (289:25501) */}
      <section className="w-full bg-white py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-20 flex flex-col gap-20 md:gap-32 xl:gap-48">
          {/* Statement Block */}
          <div className="flex flex-col items-center gap-16 md:gap-24">
            <ScrollRevealStatement />

            {/* Layered Visual Composition */}
            <div className="relative w-full max-w-[1138px] mx-auto flex flex-col lg:block items-center gap-6">
              {/* Top-left floating licensed card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                className="w-full max-w-[303px] lg:absolute lg:left-0 xl:left-1.5 lg:-top-11 z-20 rounded-[20px] bg-white px-4 py-5 shadow-[0_12px_28px_rgba(30,102,200,0.08)] border border-black/5"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-3">
                    <img
                      src="/images/figma/a7f504bbcdfc310c.svg"
                      alt=""
                      className="h-6 w-6 shrink-0 mt-0.5"
                    />
                    <p className="text-[20px] md:text-[22px] font-medium leading-[1.35] tracking-[-0.3px] text-[#030405]">
                      Licensed by UAE Ministry of Health
                    </p>
                  </div>
                  <div className="flex items-center gap-3.5 rounded-[16px] bg-[#f8f9fb] p-3.5 text-left">
                    <div className="flex items-center">
                      {TEAM_AVATARS.map((src, i) => (
                        <img
                          key={src}
                          src={src}
                          alt="Care team member"
                          className={`h-10 w-10 rounded-full object-cover border-2 border-white ${i > 0 ? "-ml-3.5" : ""
                            }`}
                        />
                      ))}
                    </div>
                    <div>
                      <p className="text-[18px] font-medium leading-[1.3] text-[#030405]">
                        Our team
                      </p>
                      <p className="text-[14px] leading-[1.4] text-[#030405]/55">
                        On WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Main Central Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="relative mx-auto w-full max-w-[599px] h-[440px] sm:h-[640px] lg:h-[780px] xl:h-[910px] rounded-[28px] lg:rounded-[36px] overflow-hidden bg-[#eef3fc]"
              >
                <img
                  src="/images/figma/02b4fdcd318ab669.png"
                  alt="Certified lab specialist inspecting blood sample"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at center, transparent 55%, rgba(0,0,0,0.18) 100%)",
                  }}
                />
              </motion.div>

              {/* Bottom-left floating check pills */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                className="flex flex-wrap lg:flex-col items-center lg:items-end gap-1 lg:absolute lg:left-4 xl:left-8 lg:bottom-20 xl:bottom-24 z-20"
              >
                <div className="inline-flex items-center gap-2 rounded-[12px] bg-white px-3 py-2 shadow-[0_4px_17px_rgba(0,0,0,0.1)]">
                  <img
                    src="/images/figma/9286db1106ece6ff.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span className="text-[16px] md:text-[18px] font-medium text-[#030405]">
                    Nurse Visits at Home
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-[12px] bg-white px-3 py-2 shadow-[0_4px_17px_rgba(0,0,0,0.1)]">
                  <img
                    src="/images/figma/9286db1106ece6ff.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                  <span className="text-[16px] md:text-[18px] font-medium text-[#030405]">
                    Doctor-Reviewed Results
                  </span>
                </div>
              </motion.div>

              {/* Top-right floating peptide therapy card */}
              <motion.a
                href="#treatments"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="group relative w-full max-w-[314px] h-[250px] lg:h-[264px] lg:absolute lg:right-2 lg:top-0 z-20 rounded-[20px] overflow-hidden bg-[#f4f4f4] shadow-[0_10px_28px_rgba(30,102,200,0.08)] border border-black/5 block"
              >
                <img
                  src="/images/figma/389c16d99b72d6c1.png"
                  alt="Peptide therapy vial"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-[155px] bg-gradient-to-b from-transparent via-[#f4f4f4]/80 to-[#f4f4f4]" />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[18px] font-medium leading-[1.4] text-[#030405]">
                      Peptide therapy
                    </p>
                    <p className="text-[13px] leading-[1.4] text-[#030405]/55 truncate">
                      A doctor reviews your treatment request
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                    <ArrowUpRight className="h-4 w-4 text-[#030405] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45" />
                  </span>
                </div>
              </motion.a>

              {/* Bottom-right Health Score Blue Card */}
              <motion.a
                href="#health-score"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
                className="relative w-full max-w-[390px] lg:absolute lg:right-24 lg:-bottom-6 z-20 rounded-[24px] overflow-hidden bg-[#1259b0] p-6 text-white shadow-[0_20px_40px_rgba(18,89,176,0.28)] block transition-transform duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, #4b8fe2 0%, #1259b0 55%, #0c3d7a 100%)",
                }}
              >
                <div className="flex items-start justify-between gap-4 min-h-[170px]">
                  <div className="flex flex-col justify-between h-[170px]">
                    <p className="text-[22px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.5px]">
                      Check Your
                      <br />
                      Health Score
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[64px] md:text-[84px] font-medium leading-none tracking-[-3px]">
                        71
                      </span>
                      <span className="text-[32px] md:text-[44px] font-medium leading-none tracking-[-2px] text-white/70">
                        /100
                      </span>
                    </div>
                  </div>
                  <ScoreGaugeTicks percentage={71} />
                </div>
              </motion.a>
            </div>
          </div>

          {/* Care That Fits Your Life + Ring Stats (289:25598) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-5 flex flex-col items-start gap-8"
            >
              <div className="flex flex-col gap-4">
                <h3 className="text-[34px] md:text-[44px] font-medium leading-[1.2] tracking-[-2px] text-[#030405]">
                  Care that fits your life
                </h3>
                <p className="text-[18px] md:text-[20px] leading-[1.5] text-[#030405]/50 max-w-[510px]">
                  Book at-home blood testing, get your lab results, and explore
                  doctor-reviewed peptide therapy with support from our medical
                  care team.
                </p>
              </div>
              <Button
                href="#biomarkers"
                variant="primary"
                size="lg"
                iconRight={
                  <img
                    src="/images/figma/e4b76628a07e4a68.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                }
              >
                See all biomarkers
              </Button>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-6 justify-items-center">
              {RING_STATS.map((stat, idx) => {
                const radius = 108;
                const circumference = 2 * Math.PI * radius;
                const dashOffset = circumference * (1 - stat.progress);
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.1,
                      ease: EASE,
                    }}
                    className="flex flex-col items-center gap-5"
                  >
                    <div className="relative flex h-[210px] w-[210px] xl:h-[236px] xl:w-[236px] items-center justify-center">
                      <svg
                        viewBox="0 0 240 240"
                        className="absolute inset-0 h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="120"
                          cy="120"
                          r={radius}
                          fill="none"
                          stroke="#e8edf5"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="120"
                          cy="120"
                          r={radius}
                          fill="none"
                          stroke="#1259b0"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          whileInView={{ strokeDashoffset: dashOffset }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 1.0,
                            delay: 0.15 + idx * 0.1,
                            ease: EASE,
                          }}
                        />
                      </svg>
                      <span className="relative text-[44px] xl:text-[54px] font-medium leading-none tracking-[-1.12px] text-[#030405]">
                        {stat.value}
                      </span>
                    </div>
                    <p className="text-[17px] md:text-[18px] font-medium leading-[1.5] text-[#030405]/50 text-center">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
