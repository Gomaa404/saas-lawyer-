"use client";

import React from "react";
import Link from "next/link";
import { cn } from "cn";
import { LandingReveal } from "./LandingReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarClockIcon,
  CheckCircle2Icon,
  CreditCardIcon,
  FileTextIcon,
} from "lucide-react";

interface AlternateItem {
  id: string;
  anchorIds?: string[];
  eyebrowAr: string;
  eyebrowEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  pointsAr: string[];
  pointsEn: string[];
  image: string;
  imageAltAr: string;
  imageAltEn: string;
  reversed?: boolean;
  tinted?: boolean;
  floating: {
    icon: React.ComponentType<{ className?: string }>;
    labelAr: string;
    labelEn: string;
    valueAr: string;
    valueEn: string;
  };
}

const ALTERNATE_ITEMS: AlternateItem[] = [
  {
    id: "matters-hearings",
    anchorIds: ["solution-cases", "solution-hearings"],
    eyebrowAr: "إدارة القضايا والجلسات",
    eyebrowEn: "Matters & hearings",
    titleAr: "كل قضية… وكل موعد، في مسار واحد.",
    titleEn: "Every matter, every date, on one track.",
    descAr:
      "اجمع ملف القضية وجلساتها ومستنداتها ومسؤولها في مكان واحد. لن تبحث عن تحديث في محادثة، ولن يفوتك موعد في مفكرة.",
    descEn:
      "Bring the matter file, hearings, documents, and owner together. No more hunting updates across chats or missing a date.",
    pointsAr: [
      "حالة القضية والمسؤول عنها في لمحة",
      "تقويم جلسات ومواعيد نهائية",
      "ربط كل جلسة بملف القضية والمحكمة",
      "تنبيهات التحديثات والجلسات القادمة",
    ],
    pointsEn: [
      "Matter status and owner at a glance",
      "Hearings and deadline calendar",
      "Each hearing linked to its matter and court",
      "Updates and upcoming-hearing visibility",
    ],
    image: "/assets/site-screens/firm-matters.png",
    imageAltAr: "قائمة القضايا مع الحالات والأولويات",
    imageAltEn: "Matters list with statuses and priorities",
    floating: {
      icon: CalendarClockIcon,
      labelAr: "الجلسة القادمة",
      labelEn: "Next hearing",
      valueAr: "غدًا · 11:00 ص",
      valueEn: "Tomorrow · 11:00 AM",
    },
  },
  {
    id: "documents-clients",
    anchorIds: ["solution-docs", "solution-lawyers"],
    eyebrowAr: "المستندات والموكلون",
    eyebrowEn: "Documents & clients",
    titleAr: "ملفاتك وموكلوك… قريبون من كل قرار.",
    titleEn: "Your files and clients, close to every decision.",
    descAr:
      "أرشيف منظم للمذكرات والعقود والمرفقات، مرتبط بالقضية والموكل. اعرف ما تمت مشاركته، ومع من، ومتى.",
    descEn:
      "A structured archive for briefs, contracts, and attachments linked to the right matter and client. Know what was shared, with whom, and when.",
    pointsAr: [
      "أرشيف مستندات مرتبط بالقضية",
      "ملف موكل يجمع القضايا والتاريخ",
      "حالة المراجعة والمشاركة لكل ملف",
      "تحكم بصلاحية تنزيل المستندات",
    ],
    pointsEn: [
      "Document archive linked to matters",
      "Client profile with full matter history",
      "Review and sharing status per file",
      "Controls for shared document downloads",
    ],
    image: "/assets/site-screens/firm-documents.png",
    imageAltAr: "أرشيف المستندات وحالات المراجعة",
    imageAltEn: "Document archive with review statuses",
    reversed: true,
    tinted: true,
    floating: {
      icon: FileTextIcon,
      labelAr: "مستند مشترك",
      labelEn: "Shared document",
      valueAr: "مذكرة دفاع · تم التحديث",
      valueEn: "Defense brief · Updated",
    },
  },
  {
    id: "billing-governance",
    anchorIds: ["solution-billing", "solution-governance", "about"],
    eyebrowAr: "الفوترة والصلاحيات",
    eyebrowEn: "Billing & governance",
    titleAr: "أرقامك واضحة، وصلاحياتك محسوبة.",
    titleEn: "Clear numbers, calculated access.",
    descAr:
      "تابع الفواتير والتحصيل وحدود باقتك، واضبط من يرى ماذا داخل المكتب. كل إجراء موثّق، وكل رقم له مصدر.",
    descEn:
      "Track invoices, collections, and plan quotas while controlling who sees what. Every action is recorded, and every number has a source.",
    pointsAr: [
      "فواتير وتحصيل وحالة كل دفعة",
      "حدود الباقة والمقاعد المتبقية",
      "صلاحيات دقيقة للمحامين والموظفين",
      "تحليلات أداء المكتب وتقارير القضايا",
    ],
    pointsEn: [
      "Invoices, collections, and payment status",
      "Plan quotas and remaining seats",
      "Granular lawyer and staff permissions",
      "Firm performance and matter reports",
    ],
    image: "/assets/site-screens/firm-billing.png",
    imageAltAr: "شاشة الفوترة والاشتراك",
    imageAltEn: "Billing and subscription screen",
    floating: {
      icon: CreditCardIcon,
      labelAr: "التحصيل هذا الشهر",
      labelEn: "Collected this month",
      valueAr: "84% من المستحقات",
      valueEn: "84% of receivables",
    },
  },
];

export function LandingAlternatingSections({ isAr }: { isAr: boolean }) {
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <div className="flex flex-col">
      {ALTERNATE_ITEMS.map((item, index) => {
        const FloatingIcon = item.floating.icon;
        return (
          <section
            key={item.id}
            id={item.id}
            className={cn(
              "relative w-full scroll-mt-[92px] overflow-hidden py-[86px] max-sm:py-[56px]",
              item.tinted
                ? "bg-[#f4f8f7] dark:bg-canvas"
                : "bg-white dark:bg-surface"
            )}
          >
            {item.anchorIds?.map((anchor) => (
              <span
                key={anchor}
                id={anchor}
                aria-hidden="true"
                className="absolute top-0 block h-px w-px scroll-mt-[100px]"
              />
            ))}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-1/2 -z-0 size-[420px] -translate-y-1/2 rounded-full blur-3xl",
                index % 2 === 0
                  ? "end-[-16%] bg-[#e2f5f1]/80 dark:bg-[#133934]/40"
                  : "start-[-16%] bg-[#e2f5f1]/80 dark:bg-[#133934]/40"
              )}
            />

            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-[48px] px-[80px] lg:grid-cols-2 max-xl:px-[32px] max-sm:gap-[34px] max-sm:px-[16px]">
              <LandingReveal
                direction={item.reversed ? "end" : "start"}
                className={cn(
                  "flex flex-col items-start gap-[18px]",
                  item.reversed ? "lg:order-2" : "lg:order-1"
                )}
              >
                <div className="flex items-center gap-[10px]">
                  <span className="font-latin text-[11px] font-bold tabular-nums text-[#0e6b5e] dark:text-[#72dec8]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-[28px] bg-[#0e6b5e]/30 dark:bg-[#72dec8]/30" />
                  <span className="text-[12px] font-bold text-[#0e6b5e] dark:text-[#72dec8]">
                    {isAr ? item.eyebrowAr : item.eyebrowEn}
                  </span>
                </div>

                <h2 className="max-w-[520px] text-[clamp(28px,3.4vw,44px)] font-bold leading-[1.32] tracking-[-0.015em] text-[#0b2b27] dark:text-ink max-sm:text-[25px]">
                  {isAr ? item.titleAr : item.titleEn}
                </h2>
                <p className="max-w-[520px] text-[15px] leading-[1.9] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? item.descAr : item.descEn}
                </p>

                <ul className="mt-[2px] flex w-full max-w-[520px] flex-col gap-[10px]">
                  {(isAr ? item.pointsAr : item.pointsEn).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-[9px] text-[13.5px] font-semibold leading-[1.7] text-[#263d38] dark:text-ink/90"
                    >
                      <span className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#e2f5f1] text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
                        <CheckCircle2Icon className="size-3.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-[14px] pt-[6px]">
                  <Link
                    href="/setup/account"
                    className="group inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] bg-[#0e6b5e] px-[20px] text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b544a]"
                  >
                    <span>{isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}</span>
                    <Arrow className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/guide"
                    className="inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] border border-[#0e6b5e]/20 bg-transparent px-[18px] text-[13px] font-bold text-[#0e6b5e] transition-colors hover:bg-[#e2f5f1] dark:border-[#72dec8]/25 dark:text-[#72dec8] dark:hover:bg-[#133934]"
                  >
                    {isAr ? "شاهد كيف تعمل" : "See how it works"}
                  </Link>
                </div>
              </LandingReveal>

              <LandingReveal
                direction={item.reversed ? "start" : "end"}
                delay={100}
                className={cn(
                  "relative",
                  item.reversed ? "lg:order-1" : "lg:order-2"
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 translate-x-[10px] translate-y-[10px] rounded-[30px] rtl:-translate-x-[10px]",
                    item.tinted
                      ? "bg-[#0b2b27]/90"
                      : "bg-[#e2f5f1] dark:bg-[#133934]"
                  )}
                />
                <div className="relative overflow-hidden rounded-[26px] border border-[#dce6e4] bg-white p-[8px] shadow-[0_26px_60px_-38px_rgba(11,43,39,0.45)] dark:border-line dark:bg-[#1b232e]">
                  <div className="flex items-center justify-between gap-2 rounded-t-[16px] border-b border-[#e2e6ee] bg-[#f7fbfa] px-[12px] py-[8px] dark:border-line dark:bg-raised">
                    <div className="flex items-center gap-[5px]">
                      <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                      <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                      <span className="size-[6px] rounded-full bg-[#d7dfdd]" />
                    </div>
                    <span className="text-[10px] font-bold text-[#4b5e5a] dark:text-j2-muted">
                      {isAr ? "مساحة قضايانا" : "Qadayana workspace"}
                    </span>
                    <span className="rounded-full bg-[#e2f5f1] px-[7px] py-[2px] text-[9px] font-bold text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
                      {isAr ? "مباشر" : "Live"}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-b-[16px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={isAr ? item.imageAltAr : item.imageAltEn}
                      className="aspect-[16/11] w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-5 end-4 flex items-center gap-[10px] rounded-[14px] border border-[#dce6e4] bg-white px-[13px] py-[10px] shadow-[0_16px_36px_-24px_rgba(11,43,39,0.45)] dark:border-line dark:bg-[#1b232e]">
                  <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#e2f5f1] text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
                    <FloatingIcon className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[10px] font-semibold text-[#7a8a86] dark:text-j2-muted">
                      {isAr ? item.floating.labelAr : item.floating.labelEn}
                    </span>
                    <span className="text-[12px] font-bold text-ink">
                      {isAr ? item.floating.valueAr : item.floating.valueEn}
                    </span>
                  </span>
                </div>
              </LandingReveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
