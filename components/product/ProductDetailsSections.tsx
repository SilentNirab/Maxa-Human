"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const EASE = [0.22, 1, 0.36, 1] as const;

const RELATED_PEPTIDES = [
  {
    name: "KPV Peptide",
    price: "From AED XXX per month",
    banner: "DOCTOR CONSULTATION INCLUDED",
    image: "/images/figma/442b52bfc2e21fb1.png",
    primaryCta: "Get started",
    secondaryCta: "Learn more",
  },
  {
    name: "BPC-157",
    price: "From AED 9.99 per month",
    banner: "FREE PHARMACY DELIVERY",
    image: "/images/figma/00e302bd0a238dcf.png",
    primaryCta: "Get started",
    secondaryCta: null,
  },
  {
    name: "NAD+",
    price: "From AED XXX per month",
    banner: "PRESCRIBED ONLINE",
    image: "/images/figma/bc09101113204747.png",
    primaryCta: "Get started",
    secondaryCta: "Learn more",
  },
];

const INCLUDED_CARDS = [
  {
    icon: "/images/figma/a85d5a36542a9183.svg",
    title: "Doctor consultation",
    desc: "A UAE-licensed doctor reviews your medical form before anything is prescribed.",
  },
  {
    icon: "/images/figma/217174bf005000d0.svg",
    title: "Personal dosing plan",
    desc: "Clear dose, timing and step-by-step instructions written for you.",
  },
  {
    icon: "/images/figma/1d2d3b4109858551.svg",
    title: "Licensed UAE pharmacy",
    desc: "Your prescription is prepared and dispensed by a licensed pharmacy.",
  },
  {
    icon: "/images/figma/f7f0f16dd8449414.svg",
    title: "Delivered to your door",
    desc: "Discreet packaging, delivered across the UAE after doctor approval.",
  },
  {
    icon: "/images/figma/60eaef24e51ce2e7.svg",
    title: "WhatsApp support",
    desc: "Questions about your plan? Message our medical team any time.",
  },
  {
    icon: "/images/figma/8dfbf228f971d8f1.svg",
    title: "Refill check-ins",
    desc: "Your doctor checks how you're doing before every refill.",
  },
];

const SCIENCE_CARDS = [
  {
    num: "01",
    tag: "Animal studies",
    title: "Tendons & ligaments",
    desc: "In animal studies, BPC-157 was linked to faster healing of injured tendons and ligaments.",
    image: "/images/figma/6355eb23dd9f2c67.png",
  },
  {
    num: "02",
    tag: "Testing Body",
    title: "Muscle & soft tissue",
    desc: "Animal research reported better recovery of damaged muscle tissue after injury.",
    image: "/images/figma/0fd5438a9ec76268.png",
  },
  {
    num: "03",
    tag: "Early Human Data",
    title: "Joint comfort in people",
    desc: "One small, uncontrolled study looked at knee pain after injections. Larger trials are still needed.",
    image: "/images/figma/36838cad8b417d6d.png",
  },
];

const COMPARISON_GROUPS = [
  {
    group: "Medical care",
    icon: "/images/figma/91d26cfea3626afa.svg",
    rows: [
      {
        label: "Doctor reviews your health before anything is prescribed",
        maxa: "Included",
        other: "Not included",
      },
      {
        label: "Personal dose with step-by-step instructions",
        maxa: "Included",
        other: "Guesswork",
      },
      {
        label: "Doctor check before every refill",
        maxa: "Included",
        other: "Not included",
      },
    ],
  },
  {
    group: "Safety & quality",
    icon: "/images/figma/b1f9f1b386837caa.svg",
    rows: [
      {
        label: "Prepared by a licensed UAE pharmacy",
        maxa: "Included",
        other: "Unknown source",
      },
      {
        label: "Labelled for human use",
        maxa: "Included",
        other: "“Research use only”",
      },
    ],
  },
  {
    group: "Ongoing support",
    icon: "/images/figma/7d731898c7c92b49.svg",
    rows: [
      {
        label: "Medical team on WhatsApp for questions and side effects",
        maxa: "Included",
        other: "Not included",
      },
    ],
  },
];

const BODY_MAP_ITEMS = [
  {
    id: "tendons",
    title: "Tendons: Studied for faster healing",
    image: "/images/figma/6355eb23dd9f2c67.png",
    description:
      "Preclinical tendon models studied BPC-157 for supporting collagen organization and fibroblast migration after strain.",
    badge: "Animal studies",
  },
  {
    id: "ligaments",
    title: "Ligaments: Support after a sprain",
    image: "/images/figma/0fd5438a9ec76268.png",
    description:
      "Researchers evaluated BPC-157 in ligament injury models for recovery speed and structural integrity.",
    badge: "Animal studies",
  },
  {
    id: "muscle",
    title: "Muscle: Soft-tissue repair",
    image: "/images/figma/276b81ee2ade92d3.png",
    description:
      "Studied in muscle crush and tear models to observe how soft tissue recovers under controlled protocols.",
    badge: "Preclinical data",
  },
  {
    id: "joints",
    title: "Joints: Early comfort data",
    image: "/images/figma/36088474b4935eb2.png",
    description:
      "Small exploratory clinical observations looked at joint comfort; larger controlled human trials are still needed.",
    badge: "Early human data",
  },
  {
    id: "gut",
    title: "Gut: Where BPC-157 comes from",
    image: "/images/figma/6fe6f86ce5d7b01d.png",
    description:
      "BPC-157 is based on a protein found in the stomach. Early research looked at how it may protect the gut lining.",
    badge: "Animal studies",
  },
  {
    id: "skin",
    title: "Skin: Wound-healing research",
    image: "/images/figma/4290e50f95315f5c.png",
    description:
      "Topical and systemic models have examined tissue repair pathways in skin and mucosal surfaces.",
    badge: "Animal studies",
  },
  {
    id: "research",
    title: "Research: What we still don't know",
    image: "/images/figma/6c0461ac37ee7696.png",
    description:
      "Long-term human safety and large randomized clinical trials remain limited. Your doctor discusses these gaps openly.",
    badge: "Clinical transparency",
  },
  {
    id: "doctor",
    title: "Your doctor: A dose made for you",
    image: "/images/figma/36838cad8b417d6d.png",
    description:
      "If prescribed, a UAE-licensed doctor tailors your dosing schedule and monitors your response over time.",
    badge: "Doctor reviewed",
  },
];

const PRODUCT_FAQS = [
  {
    q: "How does the home blood test work?",
    a: "After you book, pick a time slot. A licensed nurse visits your home or office, takes a small blood sample in about 15 minutes, and sends it to our accredited lab partner. Your results and doctor-made plan arrive on your phone.",
  },
  {
    q: "Do I need to fast before my test?",
    a: "For most panels, we recommend fasting (water only) for 8–10 hours before your morning nurse visit so glucose, insulin, and lipid markers are as accurate as possible.",
  },
  {
    q: "Do I need a prescription for peptides?",
    a: "Yes. BPC-157 is prescription-only and requires a medical intake reviewed by a UAE-licensed doctor before a licensed pharmacy can dispense it.",
  },
  {
    q: "What if the doctor doesn't approve my treatment?",
    a: "If a doctor determines that BPC-157 is not clinically appropriate for you, you receive a 100% refund.",
  },
  {
    q: "Is my medical data private?",
    a: "Yes. All medical forms, lab results, and consultations are encrypted and handled under UAE healthcare privacy regulations.",
  },
  {
    q: "Which areas in the UAE do you cover?",
    a: "We deliver across Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah with discreet pharmacy courier service.",
  },
];

const REFERENCES = [
  "1. Staresinic M, et al. Gastric pentadecapeptide BPC 157 accelerates healing of transected rat Achilles tendon and in vitro stimulates tendocytes growth. J Orthop Res. 2003;21(6):976–983.",
  "2. Staresinic M, et al. Effective therapy of transected quadriceps muscle in rat: gastric pentadecapeptide BPC 157. J Orthop Res. 2006;24(5):1109–1117.",
  "3. Cerovecki T, et al. Pentadecapeptide BPC 157 (PL 14736) improves ligament healing in the rat. J Orthop Res. 2010;28(9):1155–1161.",
  "4. Lee E, Padgett B. Intra-articular injection of BPC 157 for multiple types of knee pain. Altern Ther Health Med. 2021;27(4):8–13.",
];

export function ProductDetailsSections() {
  const [selectedPlan, setSelectedPlan] = useState<"1" | "3" | "6">("3");
  const [openBodyId, setOpenBodyId] = useState<string>("gut");

  const planPrice =
    selectedPlan === "1" ? "AED 109 / mo" : selectedPlan === "3" ? "AED 89 / mo" : "AED 79 / mo";

  return (
    <>
      {/* Related Treatments (289:27283) */}
      <section
        id="related-treatments"
        className="w-full bg-[#f6f6f6] py-20 md:py-32 xl:py-40"
      >
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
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
              <span>Related</span>
            </div>
            <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
              Pair it, or explore
              <span className="block text-[#030405]/50">other peptides.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {RELATED_PEPTIDES.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="group rounded-[24px] bg-white p-3 pb-6 flex flex-col gap-7 transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(3,4,5,0.06)]"
              >
                <div className="relative h-[320px] sm:h-[360px] xl:h-[380px] w-full overflow-hidden rounded-[20px] bg-[#eef3fc]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#fafafa]/85" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm pl-3 pr-3.5 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#12b86b]" />
                    <span className="text-[15px] md:text-[17px] font-medium text-[#030405]">
                      Available now
                    </span>
                  </div>
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-center rounded-full bg-white py-3.5 px-4 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                    <span className="text-[14px] md:text-[16px] font-medium text-[#030405] text-center">
                      {item.banner}
                    </span>
                  </div>
                </div>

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
                    <Button
                      href="#how-it-works-product"
                      variant="primary"
                      size="lg"
                      className="flex-1"
                      iconRight={
                        <img
                          src="/images/figma/e4b76628a07e4a68.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      }
                    >
                      {item.primaryCta}
                    </Button>
                    {item.secondaryCta && (
                      <Button
                        href="#the-science"
                        variant="outline"
                        size="lg"
                      >
                        {item.secondaryCta}
                      </Button>
                    )}
                  </div>

                  <p className="text-[14px] text-[#030405]/50">
                    Important safety information
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included (289:27343) */}
      <section className="w-full bg-[#f6f6f6] pb-20 md:pb-32 xl:pb-40">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-5 flex flex-col items-start gap-9"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/567103aaa6b725dc.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>What&apos;s included</span>
              </div>

              <div className="flex flex-col gap-5">
                <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                  Everything you need,
                  <span className="block text-[#030405]/50">in one plan.</span>
                </h2>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50 max-w-[560px]">
                  One monthly price covers your doctor review, your
                  prescription, pharmacy preparation and delivery. No hidden
                  fees.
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

              <Button
                href="#how-it-works-product"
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
                Start my consultation
              </Button>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INCLUDED_CARDS.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, delay: (idx % 2) * 0.08, ease: EASE }}
                  className="rounded-[24px] bg-white p-7 md:p-8 flex flex-col justify-between gap-9"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-[#f6f6f6]">
                    <img src={card.icon} alt="" className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[22px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.5px] text-[#030405]">
                      {card.title}
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.5] text-[#030405]/50">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Science (289:27409) */}
      <section id="the-science" className="w-full bg-white py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/b828303f065be17f.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>The science</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                What the research
                <span className="block text-[#030405]/50">
                  really says so far.
                </span>
              </h2>
            </div>
            <p className="max-w-[560px] text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
              BPC-157 is a short chain of amino acids first found in stomach
              protein. Researchers have mainly studied how it affects healing in
              tendons, ligaments and muscle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCIENCE_CARDS.map((card, idx) => (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="flex flex-col gap-6"
              >
                <div className="relative h-[380px] sm:h-[440px] xl:h-[480px] overflow-hidden rounded-[24px] bg-[#f4f4f4]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-5 top-5 flex gap-px">
                    <span className="rounded-[12px] bg-[#030405]/55 backdrop-blur-md px-4 py-2 text-[16px] md:text-[18px] font-medium text-white">
                      {card.num}
                    </span>
                    <span className="rounded-[12px] bg-[#030405]/55 backdrop-blur-md px-4 py-2 text-[16px] md:text-[18px] font-medium text-white">
                      {card.tag}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 pr-2">
                  <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                    {card.title}
                  </h3>
                  <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Research Note */}
          <div className="rounded-[24px] bg-[#eef3fc] p-6 md:px-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1259b0]">
              <Info className="h-6 w-6" />
            </div>
            <p className="text-[16px] md:text-[20px] leading-[1.5] text-[#030405]/65">
              Most BPC-157 research so far has been done in animals, and human
              studies are small and early. Your doctor will explain what this
              means for you before prescribing anything.
            </p>
          </div>
        </div>
      </section>

      {/* Prescribed vs Online (289:27458) */}
      <section
        className="w-full py-20 md:py-32 xl:py-40 text-white"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #00070d 0%, #091d36 55%, #6d85a3 145%)",
        }}
      >
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20 flex flex-col items-center gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col items-center text-center gap-6 max-w-[924px]"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-white">
              <img
                src="/images/figma/8750cd9618fde2e9.svg"
                alt=""
                className="h-5 w-5"
              />
              <span>Why it matters</span>
            </div>
            <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px]">
              Prescribed for you,
              <span className="block text-white/70">
                not bought as a research chemical.
              </span>
            </h2>
            <p className="max-w-[640px] text-[17px] md:text-[20px] leading-[1.5] text-white/70">
              BPC-157 is easy to find online, sold as “research use only”.
              Here&apos;s how a doctor-led plan is different.
            </p>
            <Button
              href="#how-it-works-product"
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
              Start my consultation
            </Button>
          </motion.div>

          {/* Comparison Table (289:27473) */}
          <div className="w-full max-w-[1280px] rounded-[24px] bg-white/10 backdrop-blur-md p-4 sm:p-6 overflow-x-auto">
            <div className="min-w-[680px]">
              {/* Table Header */}
              <div className="grid grid-cols-12 items-stretch">
                <div className="col-span-6 p-6" />
                <div className="col-span-3 rounded-t-[16px] bg-white/10 px-6 py-7 flex items-center justify-center">
                  <img
                    src="/images/figma/a52165432e1b9982.svg"
                    alt="Maxa Human"
                    className="h-9 w-auto"
                  />
                </div>
                <div className="col-span-3 px-6 py-5 flex items-center justify-center text-center text-[15px] md:text-[16px] font-medium text-white/70">
                  Online “research” peptides
                </div>
              </div>

              {/* Groups & Rows */}
              {COMPARISON_GROUPS.map((group, gIdx) => (
                <React.Fragment key={group.group}>
                  <div className="grid grid-cols-12 items-stretch">
                    <div className="col-span-6 flex items-center gap-2.5 px-6 pt-7 pb-4">
                      <img src={group.icon} alt="" className="h-5 w-5" />
                      <span className="text-[16px] font-medium text-white">
                        {group.group}
                      </span>
                    </div>
                    <div className="col-span-3 bg-white/10" />
                    <div className="col-span-3" />
                  </div>

                  {group.rows.map((row, rIdx) => {
                    const isLast =
                      gIdx === COMPARISON_GROUPS.length - 1 &&
                      rIdx === group.rows.length - 1;
                    return (
                      <div key={row.label} className="grid grid-cols-12 items-stretch">
                        <div className="col-span-6 border-t border-white/[0.16] p-5 sm:p-6 text-[15px] md:text-[16px] text-white/75 flex items-center">
                          {row.label}
                        </div>
                        <div
                          className={`col-span-3 bg-white/10 border-t border-white/[0.16] p-5 sm:p-6 flex items-center justify-center gap-2 text-[15px] md:text-[16px] font-medium text-white ${
                            isLast ? "rounded-b-[16px]" : ""
                          }`}
                        >
                          <img
                            src="/images/figma/a483a9e896bd819f.svg"
                            alt=""
                            className="h-5 w-5"
                          />
                          <span>{row.maxa}</span>
                        </div>
                        <div className="col-span-3 border-t border-white/[0.16] p-5 sm:p-6 flex items-center justify-center text-[15px] md:text-[16px] text-white/70">
                          {row.other}
                        </div>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 4 Steps (289:27555) */}
      <section id="how-it-works-product" className="w-full bg-white py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20 flex flex-col gap-12 md:gap-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#030405]/5 pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]">
                <img
                  src="/images/figma/efba90c029c51970.svg"
                  alt=""
                  className="h-5 w-5"
                />
                <span>How it works</span>
              </div>
              <h2 className="text-[36px] sm:text-[48px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px] text-[#030405]">
                From medical form
                <span className="block text-[#030405]/50">
                  to your door in 4 steps.
                </span>
              </h2>
            </div>
            <p className="max-w-[480px] text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
              No clinic visit. Everything happens online, and a real doctor makes
              every decision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Step 01 */}
            <div className="flex flex-col gap-7">
              <div className="relative h-[400px] sm:h-[440px] overflow-hidden rounded-[24px] bg-[#f4f4f4]">
                <img
                  src="/images/figma/9361b57d1be75a2e.png"
                  alt="Choose your plan"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#030405] to-transparent" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    01
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-black/30 backdrop-blur-xl p-4 text-white flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[15px] font-medium">
                    <span>BPC-157 plan</span>
                    <span>{planPrice}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {(["1", "3", "6"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSelectedPlan(m)}
                        className={`rounded-full py-2 text-[14px] font-medium transition-colors cursor-pointer ${
                          selectedPlan === m
                            ? "bg-white text-[#030405]"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        {m} {m === "1" ? "month" : "months"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Choose your plan
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  Pick 1, 3 or 6 months and pay securely online. Full refund if
                  a doctor says it&apos;s not right for you.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex flex-col gap-7">
              <div className="relative h-[400px] sm:h-[440px] overflow-hidden rounded-[24px] bg-[#a2d1f1]">
                <img
                  src="/images/figma/7563d878357f2a5a.png"
                  alt="Complete your medical form"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    02
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-black/35 backdrop-blur-xl p-4 text-white flex flex-col gap-2 text-[14px]">
                  <p className="font-medium text-[15px]">Medical intake</p>
                  <div className="flex items-center gap-2 text-white/85">
                    <img src="/images/figma/84ab4b96a1956a49.svg" alt="" className="h-4 w-4" />
                    <span>Health history &amp; goals</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/85">
                    <img src="/images/figma/84ab4b96a1956a49.svg" alt="" className="h-4 w-4" />
                    <span>Current medications</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Complete your medical form
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  A short online form about your health, goals and current
                  medicines. Takes under 5 minutes.
                </p>
              </div>
            </div>

            {/* Step 03 */}
            <div className="flex flex-col gap-7">
              <div className="relative h-[400px] sm:h-[440px] overflow-hidden rounded-[24px] bg-[#eef3fc]">
                <img
                  src="/images/figma/a41397d2d36567ff.png"
                  alt="A doctor reviews it"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/65" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    03
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-black/35 backdrop-blur-xl p-4 text-white flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-[15px]">Doctor review</p>
                    <p className="text-[13px] text-white/75">UAE-licensed MD</p>
                  </div>
                  <span className="rounded-full bg-[#12b86b] px-3 py-1 text-[12px] font-medium">
                    Approved
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  A doctor reviews it
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  A UAE-licensed doctor approves your dose, asks for more
                  information, or gives a full refund.
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div className="flex flex-col gap-7">
              <div className="relative h-[400px] sm:h-[440px] overflow-hidden rounded-[24px] bg-[#eef3fc]">
                <img
                  src="/images/figma/aa59d0cfed27a739.png"
                  alt="Delivered, then followed up"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/65" />
                <div className="absolute left-5 top-5 flex gap-px">
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    Step
                  </span>
                  <span className="rounded-[12px] bg-white px-4 py-2 text-[16px] font-medium text-[#030405]">
                    04
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-[16px] bg-black/35 backdrop-blur-xl p-4 text-white flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-[15px]">Pharmacy courier</p>
                    <p className="text-[13px] text-white/75">Discreet UAE delivery</p>
                  </div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[12px] font-medium">
                    2 days
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[26px] md:text-[32px] font-medium leading-[1.2] text-[#030405]">
                  Delivered, then followed up
                </h3>
                <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/50">
                  A licensed pharmacy delivers to your door. Your doctor checks
                  in before every refill.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body Map Section (289:27666) */}
      <section className="w-full bg-[#f4f4f4] py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1136px] px-5 md:px-10 flex flex-col items-center gap-14 md:gap-20">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white pl-3 pr-4 py-2 text-[15px] md:text-[16px] font-medium text-[#030405]/60">
              <img
                src="/images/figma/f7f709e9ce168f76.svg"
                alt=""
                className="h-5 w-5"
              />
              <span>The science behind BPC-157</span>
            </div>
            <h2 className="text-[40px] sm:text-[60px] xl:text-[84px] font-medium leading-[1.1] tracking-[-0.035em]">
              <span className="block text-[#030405]">Recover with BPC-157,</span>
              <span className="block text-[#030405]/50">inside and out</span>
            </h2>
            <p className="max-w-[980px] text-[18px] md:text-[22px] font-medium leading-[1.4] tracking-[-0.3px] text-[#030405]/50">
              BPC-157 has been studied for how it supports tendons, muscles and
              the gut. Explore what the research says — and what your doctor
              checks before prescribing.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href="#how-it-works-product"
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
                Explore Peptide Therapy
              </Button>
              <Button
                href="#faq"
                variant="white"
                size="lg"
                iconLeft={
                  <img
                    src="/images/figma/d60800ab0dcf9626.svg"
                    alt=""
                    className="h-5 w-5"
                  />
                }
              >
                Ask our medical team
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full items-start">
            {BODY_MAP_ITEMS.map((item) => {
              const isOpen = openBodyId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-[24px] bg-white px-6 py-5 transition-all ${
                    isOpen
                      ? "border border-[#030405]/10 shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenBodyId(isOpen ? "" : item.id)}
                    className="flex w-full items-center gap-4 text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-[52px] w-[52px] shrink-0 rounded-[12px] object-cover"
                    />
                    <span className="flex-1 text-[18px] md:text-[22px] font-medium leading-[1.35] tracking-[-0.3px] text-[#030405]">
                      {item.title}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#030405] text-white"
                          : "bg-[#f4f4f4] text-[#030405]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-[18px] w-[18px]" />
                      ) : (
                        <Plus className="h-[18px] w-[18px]" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pl-[68px] pt-3 flex flex-col items-start gap-3.5">
                      <p className="text-[16px] md:text-[18px] leading-[1.5] text-[#030405]/60">
                        {item.description}
                      </p>
                      <span className="rounded-full bg-[#eef3fc] px-3 py-1.5 text-[14px] font-medium text-[#1259b0]">
                        {item.badge}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}

export function ProductFaqAndReferences() {
  return (
    <>
      {/* Product FAQ Section (289:27864) */}
      <section id="faq" className="w-full bg-[#f6f6f6] py-20 md:py-32 xl:py-40">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 items-start">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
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
              <Button
                type="button"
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
                Chat on WhatsApp
              </Button>
            </div>

            <div className="lg:col-span-7">
              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="flex flex-col gap-3"
              >
                {PRODUCT_FAQS.map((faq, idx) => (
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

      {/* References & Safety (289:27919) */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-start">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h2 className="text-[22px] md:text-[24px] font-medium leading-[1.3] tracking-[-0.5px] text-[#030405]">
                References &amp; safety
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.5] text-[#030405]/50">
                The studies below are research on BPC-157 in general, not
                results from Maxa Human patients.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-6 text-[15px] md:text-[16px] leading-[1.5] text-[#030405]/55">
              <div className="flex flex-col gap-3">
                {REFERENCES.map((ref) => (
                  <p key={ref}>{ref}</p>
                ))}
              </div>
              <div className="h-px w-full bg-[#030405]/10" />
              <p>
                BPC-157 is a prescription-only treatment. It is not suitable for
                everyone, and most research so far is in animals. A UAE-licensed
                doctor decides whether it is right for you after reviewing your
                medical form. Results vary between people. This page is for
                general information and does not replace medical advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
