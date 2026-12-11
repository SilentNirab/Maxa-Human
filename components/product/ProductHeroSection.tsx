"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

const GALLERY_IMAGES = [
  {
    src: "/images/figma/bbfd57a8f8dec01d.png",
    alt: "BPC-157 Peptide vial",
  },
  {
    src: "/images/figma/756882e2997d0ddf.png",
    alt: "BPC-157 clinical preparation",
  },
  {
    src: "/images/figma/aa59d0cfed27a739.png",
    alt: "BPC-157 recovery lifestyle",
  },
  {
    src: "/images/figma/6355eb23dd9f2c67.png",
    alt: "Active recovery with BPC-157",
  },
];

const HIGHLIGHTS = [
  {
    number: "02",
    title: "Days to your door",
    subtitle: "Delivered by a licensed UAE pharmacy after doctor approval",
  },
  {
    number: "24h",
    title: "Doctor review",
    subtitle: "A UAE-licensed physician evaluates your medical intake online",
  },
  {
    number: "100%",
    title: "Refund if not approved",
    subtitle: "Full refund if a doctor decides this treatment is not right for you",
  },
];

const PRODUCT_TRUST = [
  {
    icon: "/images/figma/d823d6dfa2e88e3c.svg",
    label: "UAE-licensed doctors",
  },
  {
    icon: "/images/figma/e79e89f41b19eba4.svg",
    label: "Licensed UAE pharmacy",
  },
  {
    icon: "/images/figma/59ed442341ed89c3.svg",
    label: "Discreet packaging",
  },
  {
    icon: "/images/figma/20f7b4430ba15dc3.svg",
    label: "WhatsApp support",
  },
  {
    icon: "/images/figma/91a90e99842fb61a.svg",
    label: "Refund if not approved",
  },
];

export function ProductHeroSection() {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"benefits" | "pricing" | "description">("benefits");
  const [highlightIdx, setHighlightIdx] = useState(0);

  const currentHighlight = HIGHLIGHTS[highlightIdx];

  return (
    <>
      <section className="w-full bg-white pt-8 md:pt-10 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1920px] px-5 md:px-10 xl:px-20 flex flex-col gap-8">
          {/* Breadcrumb (289:27166) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[14px] md:text-[16px] leading-[1.5]"
          >
            <Link href="/" className="text-[#030405]/50 hover:text-[#030405] transition-colors">
              Home
            </Link>
            <span className="text-[#030405]/50">/</span>
            <Link href="/#treatments" className="text-[#030405]/50 hover:text-[#030405] transition-colors">
              Treatments
            </Link>
            <span className="text-[#030405]/50">/</span>
            <Link href="/#treatments" className="text-[#030405]/50 hover:text-[#030405] transition-colors">
              Peptide therapy
            </Link>
            <span className="text-[#030405]/50">/</span>
            <span className="font-medium text-[#030405]">BPC-157</span>
          </nav>

          {/* Main 2-Column Product Row (289:27174) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-20 items-start">
            {/* Left Gallery (289:27175) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 lg:sticky lg:top-28"
            >
              {/* Main Visual */}
              <div className="relative flex-1 h-[420px] sm:h-[600px] xl:h-[780px] overflow-hidden rounded-[12px] bg-[#f4f6fa]">
                <img
                  src={GALLERY_IMAGES[activeImage].src}
                  alt={GALLERY_IMAGES[activeImage].alt}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-[#fafafa]/80" />
              </div>

              {/* Thumbnail Column */}
              <div className="grid grid-cols-4 sm:flex sm:flex-col gap-3 sm:w-[140px] xl:w-[200px] shrink-0">
                {GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View ${img.alt}`}
                    className={`relative h-[88px] sm:flex-1 overflow-hidden rounded-[12px] bg-[#f4f6fa] transition-all cursor-pointer ${
                      activeImage === idx
                        ? "opacity-100 ring-2 ring-[#030405]"
                        : "opacity-50 hover:opacity-80"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Right Buy Box (289:27184) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="lg:col-span-5 flex flex-col gap-10"
            >
              {/* Header + Price + CTAs */}
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-6">
                  {/* Trustpilot Rating */}
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center">
                      <img
                        src="/images/figma/e298fd25d3219e95.png"
                        alt=""
                        className="h-6 w-6 rounded-full object-cover border border-white"
                      />
                      <img
                        src="/images/figma/878331895cf27930.png"
                        alt=""
                        className="-ml-2 h-6 w-6 rounded-full object-cover border border-white"
                      />
                      <img
                        src="/images/figma/ce10a76ab9b82d86.png"
                        alt=""
                        className="-ml-2 h-6 w-6 rounded-full object-cover border border-white"
                      />
                    </div>
                    <img
                      src="/images/figma/3cedfe4a078b17e9.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                    <p className="text-[15px] md:text-[16px] text-[#030405]">
                      <span className="font-medium">4.9</span> Average Rating •{" "}
                      <span className="font-medium">453</span> Reviews
                    </p>
                  </div>

                  {/* Title */}
                  <h1 className="text-[44px] sm:text-[56px] xl:text-[64px] font-medium leading-[1.18] tracking-[-2px]">
                    <span className="block text-[#030405]">BPC-157</span>
                    <span className="block text-[#030405]/50">
                      Peptide therapy
                    </span>
                  </h1>

                  <p className="text-[17px] md:text-[20px] leading-[1.5] text-[#030405]/55">
                    A peptide studied for joint, tendon and muscle recovery.
                    Prescribed only after a UAE-licensed doctor reviews your
                    medical form, then prepared by a licensed UAE pharmacy and
                    delivered to your door.
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 pt-2">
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
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col items-center gap-4">
                  <div className="flex flex-col gap-2.5 w-full">
                    <Button
                      href="#how-it-works-product"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      iconRight={
                        <img
                          src="/images/figma/e4b76628a07e4a68.svg"
                          alt=""
                          className="h-5 w-5"
                        />
                      }
                    >
                      Get started
                    </Button>
                    <Button
                      href="#faq"
                      variant="secondary"
                      size="lg"
                      className="w-full"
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
                  <p className="inline-flex items-center gap-2 text-[14px] md:text-[16px] text-[#030405]/50">
                    <span>
                      <strong className="font-medium text-[#030405]/70">
                        AED 267
                      </strong>{" "}
                      billed every 3 months · Cancel anytime
                    </span>
                    <Info className="h-4 w-4 shrink-0" />
                  </p>
                </div>
              </div>

              {/* Tabs: Key benefits / Pricing / Description (289:27219) */}
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-3 gap-1 rounded-full bg-[#f4f4f4] p-1 h-[60px]">
                  {(
                    [
                      { id: "benefits", label: "Key benefits" },
                      { id: "pricing", label: "Pricing" },
                      { id: "description", label: "Description" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`h-[52px] rounded-full text-[15px] md:text-[16px] font-medium transition-all cursor-pointer ${
                        activeTab === tab.id
                          ? "bg-white text-[#030405] shadow-[0_2px_3px_rgba(0,0,0,0.06)]"
                          : "text-[#030405]/50 hover:text-[#030405]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === "benefits" && (
                  <div className="flex flex-col gap-4 px-1">
                    <div className="flex items-center gap-4">
                      <img
                        src="/images/figma/786e8357548f14eb.svg"
                        alt=""
                        className="h-[22px] w-[22px] shrink-0"
                      />
                      <p className="text-[16px] text-[#030405]">
                        May support joint and tendon recovery
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <img
                        src="/images/figma/383db38321d59b6b.svg"
                        alt=""
                        className="h-[22px] w-[22px] shrink-0"
                      />
                      <p className="text-[16px] text-[#030405]">
                        May help muscle and soft-tissue repair
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <img
                        src="/images/figma/7ffc5daab30eca3d.svg"
                        alt=""
                        className="h-[22px] w-[22px] shrink-0"
                      />
                      <p className="text-[16px] text-[#030405]">
                        Helps you stay active with a doctor-guided plan
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "pricing" && (
                  <div className="rounded-[16px] bg-[#f6f6f6] p-5 flex flex-col gap-2 text-[15px] text-[#030405]">
                    <div className="flex justify-between">
                      <span className="text-[#030405]/60">3-month plan</span>
                      <span className="font-medium">AED 267 (AED 89 / mo)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#030405]/60">Doctor consultation</span>
                      <span className="font-medium text-[#12b86b]">Included</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#030405]/60">UAE pharmacy delivery</span>
                      <span className="font-medium text-[#12b86b]">Free</span>
                    </div>
                  </div>
                )}

                {activeTab === "description" && (
                  <p className="px-1 text-[16px] leading-[1.55] text-[#030405]/70">
                    BPC-157 (Body Protection Compound-157) is a 15-amino-acid
                    peptide sequence studied for tendon, ligament, muscle, and
                    gastrointestinal tissue support. Dispensed exclusively by a
                    licensed UAE pharmacy following physician review.
                  </p>
                )}
              </div>

              {/* Blue Highlight Card (289:27238) */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-full rounded-[16px] bg-[#eef3fc] px-6 py-5 flex items-center gap-5">
                  <span className="text-[44px] sm:text-[56px] font-medium leading-none tracking-[-1.12px] text-[#1259b0] shrink-0">
                    {currentHighlight.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[20px] sm:text-[24px] font-medium leading-[1.3] tracking-[-0.5px] text-[#030405]">
                      {currentHighlight.title}
                    </p>
                    <p className="text-[13px] sm:text-[14px] leading-[1.5] text-[#030405]/55">
                      {currentHighlight.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous highlight"
                      onClick={() =>
                        setHighlightIdx(
                          (prev) => (prev - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length
                        )
                      }
                      className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/60 text-[#030405]/60 hover:bg-white hover:text-[#030405] transition-colors duration-300 cursor-pointer"
                    >
                      <ChevronLeft className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-x-0.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next highlight"
                      onClick={() =>
                        setHighlightIdx((prev) => (prev + 1) % HIGHLIGHTS.length)
                      }
                      className="group flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#030405] shadow-sm hover:bg-white/95 transition-colors duration-300 cursor-pointer"
                    >
                      <ChevronRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {HIGHLIGHTS.map((h, i) => (
                    <button
                      key={h.number}
                      type="button"
                      aria-label={`Highlight ${i + 1}`}
                      onClick={() => setHighlightIdx(i)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        highlightIdx === i
                          ? "w-6 bg-[#030405]"
                          : "w-2 bg-[#030405]/20"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Pairs Well With KPV (289:27253) */}
              <div className="flex flex-col gap-3">
                <p className="pl-1 text-[15px] md:text-[16px] font-medium text-[#030405]/50">
                  Pairs well with
                </p>
                <div className="flex items-center gap-4 rounded-[24px] bg-[#f6f6f6] p-2 pr-4 sm:pr-6">
                  <img
                    src="/images/figma/ea3f4c41a5ae27f4.png"
                    alt="KPV Peptide"
                    className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-[20px] object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[17px] md:text-[20px] text-[#030405] tracking-[-0.4px]">
                      Often paired with <span className="font-medium">KPV</span>
                    </p>
                    <p className="text-[13px] md:text-[14px] text-[#030405]/50 truncate">
                      Your doctor decides if a combined plan is right for you
                    </p>
                  </div>
                  <Button
                    href="#related-treatments"
                    variant="white"
                    size="sm"
                    className="shrink-0"
                    iconRight={
                      <img
                        src="/images/figma/c5007ba33c183d78.svg"
                        alt=""
                        className="h-[18px] w-[18px]"
                      />
                    }
                  >
                    View
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5-Item Trust Strip Section (289:27262) */}
      <section className="w-full bg-white border-t border-b border-[#030405]/5">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 py-8 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            {PRODUCT_TRUST.map((item, idx) => (
              <React.Fragment key={item.label}>
                <div className="flex items-center gap-4">
                  <img src={item.icon} alt="" className="h-8 w-8 shrink-0" />
                  <span className="text-[17px] md:text-[20px] font-medium text-[#030405]">
                    {item.label}
                  </span>
                </div>
                {idx < PRODUCT_TRUST.length - 1 && (
                  <div className="hidden xl:block h-10 w-px bg-[#030405]/10" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
