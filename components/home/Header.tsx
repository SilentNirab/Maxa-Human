"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Blood Tests", href: "#packages" },
  { label: "Peptides Plus", href: "/treatments/bpc-157" },
  { label: "Health Score", href: "#health-score" },
  { label: "Learn", href: "#biomarkers" },
  { label: "How it works", href: "#how-it-works" },
];

export function Header() {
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
          <a
            href="#packages"
            aria-label="Blood test membership AED 179"
            className="group inline-flex h-8 items-center justify-center rounded-full bg-[#030405] px-3 text-white transition-colors duration-300 hover:bg-[#1a1d21]"
          >
            <img
              src="/images/figma/0ef3834d3890da72.svg"
              alt=""
              className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
            />
          </a>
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
                className="group relative py-1 text-white/85 hover:text-white transition-colors duration-300 whitespace-nowrap"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-white/90 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Desktop Actions + Mobile Sheet */}
          <div className="flex items-center gap-3">
            <Button
              variant="glass"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Log in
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
                      variant="glass"
                      size="md"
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
