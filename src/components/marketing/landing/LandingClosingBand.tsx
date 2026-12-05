"use client";

import React from "react";
import Link from "next/link";
import { LandingReveal } from "./LandingReveal";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

/**
 * Closing editorial band above the global footer.
 * Echoes the reference layout's oversized wordmark while staying inside
 * Qadayana's emerald / mint palette.
 */
export function LandingClosingBand({ isAr }: { isAr: boolean }) {
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <section
      aria-label={isAr ? "خاتمة قضايانا" : "Qadayana closing"}
      className="relative w-full overflow-hidden border-t border-[#dce6e4] bg-[#eef5f3] pt-[64px] dark:border-line dark:bg-surface max-sm:pt-[44px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(114,222,200,0.28),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(114,222,200,0.08),transparent_68%)]"
      />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[12px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="flex flex-col items-center gap-[10px] text-center">
          <span className="font-latin inline-flex items-center gap-[7px] rounded-full border border-[#0e6b5e]/15 bg-white/70 px-[12px] py-[4px] text-[10px] font-bold uppercase tracking-[0.14em] text-[#0e6b5e] dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
            <span className="size-1.5 rounded-[1px] bg-[#0e6b5e] dark:bg-[#72dec8]" />
            {isAr ? "قضايانا · 2026" : "Qadayana · 2026"}
          </span>
          <p className="max-w-[560px] text-[14px] font-semibold leading-[1.8] text-[#4b5e5a] dark:text-j2-muted">
            {isAr
              ? "مساحة العمل التي يعتمد عليها مكتبك كل يوم — قضايا، جلسات، مستندات، وفريق واحد."
              : "The workspace your firm relies on every day — matters, hearings, documents, and one team."}
          </p>
          <Link
            href="/setup/account"
            className="group mt-[2px] inline-flex items-center gap-[6px] text-[13px] font-bold text-[#0e6b5e] transition-colors hover:text-[#0b2b27] dark:text-[#72dec8] dark:hover:text-ink"
          >
            <span>{isAr ? "ابدأ مع قضايانا اليوم" : "Start with Qadayana today"}</span>
            <Arrow className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
          </Link>
        </LandingReveal>

        <div
          aria-hidden="true"
          className="pointer-events-none w-full select-none overflow-hidden text-center"
        >
          <span className="font-latin block bg-gradient-to-b from-[#0e6b5e]/55 via-[#0e6b5e]/28 to-[#0e6b5e]/[0.04] bg-clip-text pb-[18px] text-[clamp(76px,17vw,252px)] font-bold leading-[0.82] tracking-[-0.04em] text-transparent dark:from-[#72dec8]/45 dark:via-[#72dec8]/20 dark:to-transparent">
            {isAr ? "قضايانا" : "Qadayana"}
          </span>
        </div>
      </div>
    </section>
  );
}
