"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { LandingReveal } from "./LandingReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpLeftIcon,
} from "lucide-react";

interface FeatureTab {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  image: string;
  imageAltAr: string;
  imageAltEn: string;
  href: string;
}

const FEATURE_TABS: FeatureTab[] = [
  {
    id: "matters",
    number: "001",
    titleAr: "القضايا",
    titleEn: "Matters",
    descAr: "نظّم كل قضية من أول ملفها حتى آخر جلسة، مع حالة واضحة ومسؤول محدد.",
    descEn: "Organize every matter from first filing to final hearing, with clear status and ownership.",
    image: "/assets/site-screens/firm-matters.png",
    imageAltAr: "شاشة إدارة القضايا",
    imageAltEn: "Matters management screen",
    href: "/firm/matters",
  },
  {
    id: "hearings",
    number: "002",
    titleAr: "الجلسات والمواعيد",
    titleEn: "Hearings & schedule",
    descAr: "تابع الجلسات القادمة والمواعيد الحرجة في تقويم واحد لا يفوّت شيئًا.",
    descEn: "Track upcoming hearings and critical dates in one calendar that never misses a beat.",
    image: "/assets/site-screens/firm-hearings.png",
    imageAltAr: "شاشة الجلسات والمواعيد",
    imageAltEn: "Hearings and schedule screen",
    href: "/firm/hearings",
  },
  {
    id: "documents",
    number: "003",
    titleAr: "المستندات والموكلون",
    titleEn: "Documents & clients",
    descAr: "اربط العقود والمذكرات بملف القضية والموكل، واعرف نسخة كل مستند.",
    descEn: "Link contracts and briefs to the right matter and client, with every version accounted for.",
    image: "/assets/site-screens/firm-documents.png",
    imageAltAr: "شاشة إدارة المستندات",
    imageAltEn: "Documents management screen",
    href: "/firm/documents",
  },
  {
    id: "billing",
    number: "004",
    titleAr: "الفوترة والتحليلات",
    titleEn: "Billing & analytics",
    descAr: "راقب الفواتير والتحصيل والاشتراك، واقرأ أداء المكتب من أرقام حقيقية.",
    descEn: "Monitor invoices, collections, and your plan, and read firm performance from real numbers.",
    image: "/assets/site-screens/firm-billing.png",
    imageAltAr: "شاشة الفوترة والتحليلات",
    imageAltEn: "Billing and analytics screen",
    href: "/firm/billing",
  },
];

export function LandingFeatureTabs({ isAr }: { isAr: boolean }) {
  const [activeId, setActiveId] = useState(FEATURE_TABS[0].id);
  const active = FEATURE_TABS.find((item) => item.id === activeId) ?? FEATURE_TABS[0];
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <section
      id="platform"
      className="relative w-full scroll-mt-[92px] bg-[#f4f8f7] py-[84px] dark:bg-canvas max-sm:py-[56px]"
    >
      <span id="solutions" aria-hidden="true" className="block scroll-mt-[100px]" />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[40px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="mx-auto flex max-w-[850px] flex-col items-center gap-[16px] text-center">
          <span className="inline-flex items-center gap-[6px] rounded-full border border-[#0e6b5e]/15 bg-white px-[12px] py-[5px] text-[11px] font-bold text-[#0e6b5e] dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
            {isAr ? "منصة متكاملة" : "One connected platform"}
          </span>
          <h2 className="text-[clamp(30px,4vw,52px)] font-bold leading-[1.32] tracking-[-0.015em] text-[#0b2b27] dark:text-ink max-sm:text-[28px]">
            {isAr ? (
              <>
                كل ما يحتاجه مكتبك،
                <br className="hidden sm:block" />{" "}
                <span className="text-[#0e6b5e] dark:text-[#72dec8]">
                  في مكان واحد.
                </span>
              </>
            ) : (
              <>
                Everything your firm needs,
                <br className="hidden sm:block" />{" "}
                <span className="text-[#0e6b5e] dark:text-[#72dec8]">
                  in one place.
                </span>
              </>
            )}
          </h2>
          <p className="max-w-[620px] text-[15px] leading-[1.85] text-[#4b5e5a] dark:text-j2-muted">
            {isAr
              ? "من لحظة فتح ملف القضية، إلى إصدار الفاتورة واستلام الدفعة — كل خطوة موثّقة، وكل شخص يعرف دوره."
              : "From opening a matter file to issuing an invoice and receiving payment — every step recorded, and everyone knows their role."}
          </p>
        </LandingReveal>

        <LandingReveal delay={80} className="overflow-hidden rounded-[30px] border border-[#dce6e4] bg-white p-[10px] shadow-[0_30px_70px_-46px_rgba(11,43,39,0.45)] dark:border-line dark:bg-surface max-sm:rounded-[22px] max-sm:p-[6px]">
          <div className="grid grid-cols-1 gap-[10px] rounded-[22px] bg-[#f7fbfa] p-[12px] lg:grid-cols-[0.9fr_1.1fr] dark:bg-raised/60 max-sm:p-[8px]">
            {/* Numbered feature list */}
            <div className="flex flex-col justify-between gap-[10px] p-[8px] max-sm:p-[4px]">
              <div className="flex flex-col divide-y divide-[#dce6e4] dark:divide-line">
                {FEATURE_TABS.map((feature) => {
                  const isActive = feature.id === active.id;
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => setActiveId(feature.id)}
                      aria-pressed={isActive}
                      className={cn(
                        "group flex w-full cursor-pointer items-start gap-[14px] rounded-[14px] px-[12px] py-[16px] text-start transition-all duration-200",
                        isActive
                          ? "bg-[#0b2b27] text-white shadow-[0_16px_34px_-22px_rgba(11,43,39,0.65)] dark:bg-[#0b2b27]"
                          : "hover:bg-white dark:hover:bg-surface"
                      )}
                    >
                      <span
                        className={cn(
                          "font-latin mt-[2px] text-[11px] font-bold tabular-nums tracking-[0.08em]",
                          isActive
                            ? "text-[#72dec8]"
                            : "text-[#8a9a96] dark:text-j2-muted/70"
                        )}
                      >
                        {feature.number}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                        <span className="flex items-center justify-between gap-[8px]">
                          <span
                            className={cn(
                              "text-[17px] font-bold",
                              isActive
                                ? "text-white"
                                : "text-[#0b2b27] dark:text-ink"
                            )}
                          >
                            {isAr ? feature.titleAr : feature.titleEn}
                          </span>
                          <ArrowUpLeftIcon
                            className={cn(
                              "size-4 shrink-0 transition-all duration-200",
                              isActive
                                ? "text-[#72dec8] opacity-100"
                                : "text-[#8a9a96] opacity-0 group-hover:opacity-100"
                            )}
                          />
                        </span>
                        <span
                          className={cn(
                            "text-[12.5px] leading-[1.7]",
                            isActive
                              ? "text-[#cbe5df]"
                              : "text-[#4b5e5a] dark:text-j2-muted"
                          )}
                        >
                          {isAr ? feature.descAr : feature.descEn}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-[10px] px-[12px] pt-[4px]">
                <p className="text-[11px] font-semibold text-[#7a8a86] dark:text-j2-muted">
                  {isAr ? "اختر وحدة لمعاينتها" : "Select a module to preview"}
                </p>
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-[5px] text-[12px] font-bold text-[#0e6b5e] transition-colors hover:text-[#0b2b27] dark:text-[#72dec8]"
                >
                  <span>{isAr ? "دليل التشغيل الكامل" : "Explore the guide"}</span>
                  <Arrow className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Live preview panel */}
            <div className="relative overflow-hidden rounded-[18px] border border-[#dce6e4] bg-white dark:border-line dark:bg-[#1b232e]">
              <div className="flex items-center justify-between gap-2 border-b border-[#e2e6ee] bg-[#f7fbfa] px-[14px] py-[9px] dark:border-line dark:bg-raised">
                <div className="flex items-center gap-[5px]">
                  <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                  <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                  <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                </div>
                <span className="text-[10px] font-bold text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? active.titleAr : active.titleEn}
                </span>
                <span className="rounded-full bg-[#e2f5f1] px-[7px] py-[2px] text-[9px] font-bold text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
                  {isAr ? "معاينة" : "Preview"}
                </span>
              </div>
              <div key={active.id} className="j2-fade-up relative aspect-[16/12] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.image}
                  alt={isAr ? active.imageAltAr : active.imageAltEn}
                  className="size-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}
