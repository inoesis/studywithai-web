"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { APP_URL } from "@/lib/site";
import logo from "@/public/landing/logo.png";
import { cn } from "@/lib/utils";
import { NAV_LINKS, primaryBtn } from "./content";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Main"
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-md backdrop-saturate-150 transition-[border-color,box-shadow] duration-200",
        scrolled
          ? "border-line-soft shadow-[0_1px_2px_rgba(14,15,12,0.04)]"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-4">
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            alt="studywithai.co"
            priority
            unoptimized
            className="h-7 w-auto sm:h-[34px]"
          />
        </Link>
        <div className="hidden items-center gap-8 text-[15px] font-medium text-ink-soft md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-cobalt"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:gap-[18px]">
          <Link href={`${APP_URL}/login`} className="text-[15px] font-semibold text-ink">
            Log in
          </Link>
          <Link
            href={`${APP_URL}/signup`}
            className={cn(
              primaryBtn,
              "rounded-[10px] px-3.5 py-2.5 text-sm shadow-[0_1px_0_rgba(14,15,12,0.04),0_4px_10px_rgba(41,50,236,0.18)] sm:px-5 sm:py-[11px] sm:text-[15px]",
            )}
          >
            Start a study plan
          </Link>
        </div>
      </div>
    </nav>
  );
}
