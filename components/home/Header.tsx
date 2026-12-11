"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useActionModal } from "./ActionModalContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Blood Tests", href: "#packages" },
  { label: "Peptides Plus", href: "#treatments" },
  { label: "Health Score", href: "#health-score" },
  { label: "Learn", href: "#biomarkers" },
  { label: "How it works", href: "#how-it-works" },
];

export function Header() {
  const { openModal } = useActionModal();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Strip (289:25382) */}
      <div className="relative z-40 w-full bg-white border-b border-black/5 px-4 py-3 md:py-4">
        <div className="mx-auto flex max-w-[1760px] flex-wrap items-center justify-center gap-3 md:gap-5 text-[14px] md:text-[18px] font-medium leading-[1.5]">
          <span className="text-[#030405]">Blood test membership ·</span>
          <span className="text-[#01070d]">
            <span className="text-[#030405]/50 line-through mr-1.5">
              AED 199
            </span>
            <span className="text-[#030405]/50 mr-1.5">→</span>
            <span className="text-[#030405]">AED 179</span>
          </span>
          <button
            type="button"
            onClick={() => openModal("book", "Blood Test Membership (AED 179)")}
            aria-label="Claim AED 179 blood test membership"
            className="inline-flex h-8 items-center justify-center rounded-full bg-[#030405] px-3 text-white transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <img
              src="/images/figma/0ef3834d3890da72.svg"
              alt=""
              className="h-5 w-5"
            />
          </button>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full -mb-[88px] transition-all duration-300",
          scrolled
            ? "bg-[#030405]/85 backdrop-blur-xl border-b border-white/10 py-3.5"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-[1760px] items-center justify-between px-5 md:px-10 xl:px-20">
          {/* Wordmark */}
          <Link href="/" className="shrink-0 flex items-center" aria-label="Maxa Human Home">
            <img
              src="/images/figma/5dc830be6d514e21.svg"
              alt="Maxa Human"
              width={97}
              height={40}
              className="h-9 md:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 text-[16px] xl:text-[18px] text-white font-normal leading-[1.5]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions + Mobile Sheet */}
          <div className="flex items-center gap-3">
            <Button
              variant="glass"
              size="md"
              onClick={() => openModal("login")}
              className="hidden sm:inline-flex text-[16px] font-medium"
            >
              Log in
            </Button>
            <Button
              variant="white"
              size="md"
              onClick={() => openModal("book", "Get Started")}
              className="hidden xl:inline-flex text-[16px] font-medium"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>

            {/* Mobile Drawer */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="mt-2 mb-8">
                  <img
                    src="/images/figma/5dc830be6d514e21.svg"
                    alt="Maxa Human"
                    width={97}
                    height={40}
                    className="h-9 w-auto"
                  />
                </div>
                <nav className="flex flex-col gap-5 text-[20px] font-medium">
                  {NAV_LINKS.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        className="text-white/85 hover:text-white transition-colors py-1"
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-8 border-t border-white/10">
                  <SheetClose asChild>
                    <Button
                      variant="white"
                      size="md"
                      onClick={() => openModal("book", "Get Started")}
                      className="w-full"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button
                      variant="glass"
                      size="md"
                      onClick={() => openModal("login")}
                      className="w-full"
                    >
                      Log in
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
