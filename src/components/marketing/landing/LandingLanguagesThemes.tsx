"use client";

import React from "react";
import {
  AlignLeftIcon,
  AlignRightIcon,
  CheckIcon,
  Globe2Icon,
  LanguagesIcon,
  MoonStarIcon,
  SparklesIcon,
  SunIcon,
} from "lucide-react";
import { LandingReveal } from "./LandingReveal";

type BadgeKey = "ar" | "en" | "dark" | "light" | "rtl" | "ltr";

const BADGE_ORDER: BadgeKey[] = ["ar", "en", "dark", "light", "rtl", "ltr"];

const BADGES: Record<
  BadgeKey,
  {
    label: string;
    icon: React.ElementType;
    className: string;
    iconClassName: string;
  }
> = {
  ar: {
    label: "العربية",
    icon: Globe2Icon,
    className:
      "border-transparent bg-[#72dec8] text-[#0b2b27] shadow-[0_12px_26px_-14px_rgba(114,222,200,0.9)]",
    iconClassName: "text-[#0b2b27]",
  },
  en: {
    label: "English",
    icon: LanguagesIcon,
    className: "border-white/15 bg-white/10 text-white",
    iconClassName: "text-[#9fe9da]",
  },
  dark: {
    label: "Dark Mode",
    icon: MoonStarIcon,
    className: "border-white/15 bg-white/[0.04] text-[#d7ece7]",
    iconClassName: "text-[#72dec8]",
  },
  light: {
    label: "Light Mode",
    icon: SunIcon,
    className: "border-white/40 bg-white text-[#0b2b27]",
    iconClassName: "text-[#0e6b5e]",
  },
  rtl: {
    label: "RTL",
    icon: AlignRightIcon,
    className: "border-[#72dec8]/25 bg-[#72dec8]/10 text-[#9fe9da]",
    iconClassName: "text-[#72dec8]",
  },
  ltr: {
    label: "LTR",
    icon: AlignLeftIcon,
    className: "border-white/15 bg-white/10 text-white",
    iconClassName: "text-[#9fe9da]",
  },
};

const ROW_DURATIONS = [34, 42, 30, 46, 36, 40, 32, 44, 38, 33, 47];

const ROWS = Array.from({ length: 11 }, (_, row) => {
  const start = row % BADGE_ORDER.length;
  const ordered = [
    ...BADGE_ORDER.slice(start),
    ...BADGE_ORDER.slice(0, start),
  ];

  return {
    items: [...ordered, ...ordered],
    duration: ROW_DURATIONS[row],
    reverse: row % 2 === 1,
  };
});

function BadgeChip({
  badge,
}: {
  badge: (typeof BADGES)[BadgeKey];
}) {
  const Icon = badge.icon;

  return (
    <span
      className={`mr-[8px] inline-flex h-[32px] shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full border px-[12px] text-[11px] font-bold backdrop-blur-sm sm:h-[38px] sm:gap-[7px] sm:px-[15px] sm:text-[12px] ${badge.className}`}
    >
      <Icon className={`size-3.5 ${badge.iconClassName}`} strokeWidth={2} />
      <span>{badge.label}</span>
    </span>
  );
}

function LanguageCanvas() {
  return (
    <div
      aria-hidden="true"
      className="j2-lang-canvas relative aspect-square w-full max-w-[520px] overflow-hidden rounded-[38px] border border-[#0b2b27]/15 bg-[#0b2b27] shadow-[0_50px_100px_-50px_rgba(11,43,39,0.65)] max-sm:rounded-[28px] dark:border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(114,222,200,0.26),transparent_46%),radial-gradient(circle_at_78%_82%,rgba(14,107,94,0.5),transparent_52%)]" />
      <div className="pointer-events-none absolute -start-[16%] -top-[16%] size-[62%] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -bottom-[18%] -end-[14%] size-[54%] rounded-full border border-[#72dec8]/10" />

      <div className="j2-lang-mask absolute inset-0">
        <div className="absolute left-1/2 top-1/2 flex h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-45 flex-col justify-between">
          {ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center">
              <div
                className="j2-lang-track flex w-max items-center"
                style={{
                  animationDuration: `${row.duration}s`,
                  animationDirection: row.reverse ? "reverse" : "normal",
                }}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center">
                    {row.items.map((key, itemIndex) => (
                      <BadgeChip
                        key={`${copy}-${key}-${itemIndex}`}
                        badge={BADGES[key]}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-[38px] ring-1 ring-inset ring-white/10 max-sm:rounded-[28px]" />
    </div>
  );
}

const POINTS = [
  {
    ar: "تبديل فوري بين العربية والإنجليزية",
    en: "Instant Arabic / English switching",
  },
  {
    ar: "اتجاه RTL و LTR لكل صفحة",
    en: "RTL and LTR built into every page",
  },
  {
    ar: "مظهر فاتح وداكن يتبع تفضيلك",
    en: "Light and dark themes that follow you",
  },
];

export function LandingLanguagesThemes({ isAr }: { isAr: boolean }) {
  return (
    <section
      id="languages"
      aria-labelledby="landing-languages-title"
      className="relative w-full scroll-mt-[92px] overflow-hidden border-t border-[#e6efec] bg-[#f7fbfa] py-[86px] dark:border-line dark:bg-canvas max-sm:py-[56px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-[10%] top-[12%] size-[420px] rounded-full border border-[#0e6b5e]/[0.07] dark:border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-[8%] bottom-[4%] size-[320px] rounded-full border border-[#0e6b5e]/[0.07] dark:border-white/[0.04]"
      />

      <div className="relative mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-[48px] px-[80px] lg:grid-cols-[0.95fr_1.05fr] max-xl:px-[32px] max-sm:gap-[32px] max-sm:px-[16px]">
        <LandingReveal
          direction="start"
          className="flex flex-col items-start gap-[16px] max-sm:items-center max-sm:text-center"
        >
          <span className="inline-flex items-center gap-[6px] rounded-full border border-[#0e6b5e]/15 bg-white px-[12px] py-[5px] text-[11px] font-bold text-[#0e6b5e] dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
            <SparklesIcon className="size-3" />
            {isAr ? "بلغتك وبمظهرك" : "Your language, your theme"}
          </span>

          <h2
            id="landing-languages-title"
            className="max-w-[460px] text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.3] tracking-[-0.015em] text-[#0b2b27] dark:text-ink max-sm:text-[27px]"
          >
            {isAr ? (
              <>
                عربي وإنجليزي،{" "}
                <span className="text-[#0e6b5e] dark:text-[#72dec8]">
                  فاتح وداكن.
                </span>
              </>
            ) : (
              <>
                Arabic and English,{" "}
                <span className="text-[#0e6b5e] dark:text-[#72dec8]">
                  light and dark.
                </span>
              </>
            )}
          </h2>

          <p className="max-w-[440px] text-[14px] leading-[1.85] text-[#4b5e5a] dark:text-j2-muted">
            {isAr
              ? "المنصة مبنية من الأساس لدعم العربية والإنجليزية، مع اتجاه RTL و LTR كامل، ووضعين فاتح وداكن يتبعان تفضيلك أو إعداد جهازك."
              : "Qadayana is built Arabic-first and English-ready, with full RTL and LTR support, plus light and dark themes that follow your preference or your device."}
          </p>

          <ul className="mt-[2px] flex flex-col gap-[8px]">
            {POINTS.map((point) => (
              <li
                key={point.en}
                className="flex items-center gap-[8px] text-[12.5px] font-semibold text-[#4b5e5a] dark:text-j2-muted"
              >
                <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#e2f5f1] text-[#0e6b5e] dark:bg-[#72dec8]/10 dark:text-[#72dec8]">
                  <CheckIcon className="size-3" strokeWidth={2.5} />
                </span>
                <span>{isAr ? point.ar : point.en}</span>
              </li>
            ))}
          </ul>
        </LandingReveal>

        <LandingReveal
          direction="end"
          delay={100}
          className="flex w-full justify-center lg:justify-end"
        >
          <LanguageCanvas />
        </LandingReveal>
      </div>
    </section>
  );
}
