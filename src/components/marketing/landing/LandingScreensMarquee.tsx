"use client";

import React from "react";
import { LANDING_SCREENSHOTS } from "@/lib/landing-screenshots";
import { LandingReveal } from "./LandingReveal";

function ScreenCard({
  screen,
  index,
  isAr,
  clone,
}: {
  screen: (typeof LANDING_SCREENSHOTS)[number];
  index: number;
  isAr: boolean;
  clone: boolean;
}) {
  return (
    <figure className="mr-[18px] w-fit shrink-0">
      <div className="overflow-hidden rounded-[14px] border border-white/15 bg-white shadow-[0_30px_60px_-34px_rgba(0,0,0,0.7)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen.src}
          width={screen.width}
          height={screen.height}
          alt={
            clone
              ? ""
              : isAr
              ? `لقطة كاملة من ${screen.titleAr} في قضايانا`
              : `Full-page ${screen.titleEn} screen in Qadayana`
          }
          loading={clone ? "lazy" : "eager"}
          decoding="async"
          className="block h-[280px] w-auto max-w-none object-contain object-top sm:h-[350px] lg:h-[430px]"
        />
      </div>
      <figcaption className="mt-[10px] flex items-center justify-between gap-[14px] text-[11px]">
        <span className="font-bold text-[#d7ece7]">
          {isAr ? screen.titleAr : screen.titleEn}
        </span>
        <span className="font-latin text-[10px] font-bold tracking-[0.08em] text-[#72dec8]/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>
  );
}

export function LandingScreensMarquee({ isAr }: { isAr: boolean }) {
  return (
    <section
      id="tour"
      className="relative w-full scroll-mt-[92px] overflow-hidden bg-[#0b2925] py-[80px] max-sm:py-[54px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(114,222,200,0.2),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(14,107,94,0.3),transparent_46%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-[8%] top-[18%] size-[380px] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-[9%] bottom-[2%] size-[320px] rounded-full border border-white/[0.06]"
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[14px] px-[80px] text-center max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="flex max-w-[780px] flex-col items-center gap-[14px]">
          <span className="inline-flex items-center gap-[6px] rounded-full border border-[#72dec8]/25 bg-white/[0.06] px-[12px] py-[5px] text-[11px] font-bold text-[#9fe9da]">
            {isAr ? "جولة داخل المنصة" : "Product tour"}
          </span>
          <h2 className="text-[clamp(30px,4vw,50px)] font-bold leading-[1.32] tracking-[-0.015em] text-white max-sm:text-[28px]">
            {isAr ? (
              <>
                كل صفحة في مكتبك،{" "}
                <span className="text-[#72dec8]">أمام عينيك.</span>
              </>
            ) : (
              <>
                Every screen your firm runs on,{" "}
                <span className="text-[#72dec8]">in one loop.</span>
              </>
            )}
          </h2>
          <p className="max-w-[640px] text-[15px] leading-[1.85] text-[#cbe5df]">
            {isAr
              ? "لقطات كاملة من صفحات النظام الحقيقية — القضايا، الجلسات، المستندات، التذاكر، الاشتراكات، والتقارير."
              : "Full-page captures from the real workspace — matters, hearings, documents, tickets, subscriptions, and reports."}
          </p>
        </LandingReveal>
      </div>

      <LandingReveal delay={100} className="relative mt-[34px] max-sm:mt-[26px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-[70px] bg-gradient-to-l from-[#0b2925] to-transparent max-sm:w-[28px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-[70px] bg-gradient-to-r from-[#0b2925] to-transparent max-sm:w-[28px]"
        />

        <div
          dir="ltr"
          className="j2-screens-marquee overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#72dec8]"
          role="region"
          aria-label={
            isAr
              ? "لقطات متحركة من صفحات منصة قضايانا"
              : "Scrolling screenshots of Qadayana pages"
          }
          tabIndex={0}
        >
          <div className="j2-screens-track flex w-max items-start" dir="ltr">
            {[false, true].map((clone) => (
              <div
                key={clone ? "clone" : "original"}
                className="flex items-start"
                aria-hidden={clone || undefined}
              >
                {LANDING_SCREENSHOTS.map((screen, index) => (
                  <ScreenCard
                    key={`${clone ? "clone" : "screen"}-${screen.slug}`}
                    screen={screen}
                    index={index}
                    isAr={isAr}
                    clone={clone}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-[22px] text-center text-[11px] font-semibold text-[#8fb3ac]">
          {isAr
            ? "مرّر المؤشر فوق اللقطات لإيقاف الحركة مؤقتًا"
            : "Hover the screenshots to pause the motion"}
        </p>
      </LandingReveal>
    </section>
  );
}
