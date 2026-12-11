"use client";

import React from "react";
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

const NAV_LINKS = [
  { label: "Blood Tests", href: "/#packages" },
  { label: "Peptides Plus", href: "/treatments/bpc-157" },
  { label: "Health Score", href: "/#health-score" },
  { label: "Learn", href: "/#biomarkers" },
  { label: "How it works", href: "/#how-it-works" },
];

export function LightHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-[#030405]/10 py-4 md:py-6">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-5 md:px-10 xl:px-20">
        <Link href="/" className="shrink-0 flex items-center" aria-label="Maxa Human Home">
          <img
            src="/images/figma/9f9660618bd4f05d.svg"
            alt="Maxa Human"
            width={113}
            height={47}
            className="h-9 md:h-[47px] w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 xl:gap-12 text-[17px] xl:text-[20px] text-[#030405]/50 font-normal leading-[1.5]">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative py-1 hover:text-[#030405] transition-colors duration-300 whitespace-nowrap"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#030405] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Log in
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10 transition-colors cursor-pointer"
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
                  <SheetClose asChild key={item.label}>
                    <Link
                      href={item.href}
                      className="text-white/85 hover:text-white transition-colors py-1"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto pt-8 border-t border-white/10">
                <SheetClose asChild>
                  <Button variant="glass" size="sm" className="w-full">
                    Log in
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
