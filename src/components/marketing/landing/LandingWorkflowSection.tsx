"use client";

import React from "react";
import Link from "next/link";
import { LandingReveal } from "./LandingReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  QuoteIcon,
  SparklesIcon,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    titleAr: "أنشئ مساحة مكتبك",
    titleEn: "Create your firm workspace",
    descAr:
      "سجّل حساب المكتب في دقائق، بدون بطاقة ائتمان، وابدأ على الباقة المجانية.",
    descEn:
      "Set up your firm account in minutes, with no card required, on the Free plan.",
  },
  {
    number: "02",
    titleAr: "أضف فريقك وقضاياك",
    titleEn: "Add your team and matters",
    descAr:
      "ادعُ المحامين والموظفين، ووزّع الأدوار، ثم أضف أول قضية أو استورد ملفاتك.",
    descEn:
      "Invite lawyers and staff, assign roles, then add your first matter or import existing files.",
  },
  {
    number: "03",
    titleAr: "ابدأ المتابعة اليومية",
    titleEn: "Run your daily operations",
    descAr:
      "تابع الجلسات والمستندات والفواتير من لوحة واحدة، واعرف ما يحتاج انتباهك الآن.",
    descEn:
      "Follow hearings, documents, and invoices from one dashboard and see what needs attention now.",
  },
];

export function LandingWorkflowSection({ isAr }: { isAr: boolean }) {
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <section className="relative w-full overflow-hidden bg-[#f4f8f7] py-[84px] dark:bg-canvas max-sm:py-[56px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[44px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="flex flex-col items-start justify-between gap-[18px] lg:flex-row lg:items-end">
          <div className="flex max-w-[760px] flex-col gap-[10px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full border border-[#0e6b5e]/15 bg-white px-[12px] py-[5px] text-[11px] font-bold text-[#0e6b5e] dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
              <SparklesIcon className="size-3" />
              {isAr ? "كيف تبدأ" : "How it works"}
            </span>
            <h2 className="text-[clamp(30px,4vw,50px)] font-bold leading-[1.3] tracking-[-0.015em] text-[#0b2b27] dark:text-ink max-sm:text-[27px]">
              {isAr ? "من التسجيل إلى أول جلسة،" : "From sign-up to your first hearing,"}{" "}
              <span className="text-[#0e6b5e] dark:text-[#72dec8]">
                {isAr ? "في ثلاث خطوات." : "in three steps."}
              </span>
            </h2>
          </div>
          <Link
            href="/setup/account"
            className="group inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] bg-[#0b2b27] px-[20px] text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0e6b5e] dark:bg-[#72dec8] dark:text-[#0b2b27]"
          >
            <span>{isAr ? "ابدأ الآن مجانًا" : "Start free now"}</span>
            <Arrow className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
          </Link>
        </LandingReveal>

        <div className="relative grid grid-cols-1 gap-[16px] md:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[16%] top-[42px] hidden border-t border-dashed border-[#0e6b5e]/25 md:block dark:border-[#72dec8]/20"
          />
          {STEPS.map((step, index) => (
            <LandingReveal
              key={step.number}
              delay={index * 100}
              className="relative flex flex-col gap-[18px] rounded-[20px] border border-[#dce6e4] bg-white p-[24px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-36px_rgba(11,43,39,0.4)] dark:border-line dark:bg-surface"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-[44px] items-center justify-center rounded-full border border-[#0e6b5e]/20 bg-[#f4f8f7] font-latin text-[13px] font-bold text-[#0e6b5e] dark:border-[#72dec8]/25 dark:bg-[#133934] dark:text-[#72dec8]">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#0e6b5e]/12 to-transparent" />
              </div>
              <div className="flex flex-col gap-[7px]">
                <h3 className="text-[19px] font-bold text-[#0b2b27] dark:text-ink">
                  {isAr ? step.titleAr : step.titleEn}
                </h3>
                <p className="text-[13.5px] leading-[1.8] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? step.descAr : step.descEn}
                </p>
              </div>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingTestimonialSection({ isAr }: { isAr: boolean }) {
  return (
    <section className="relative w-full overflow-hidden bg-white py-[86px] dark:bg-surface max-sm:py-[56px]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-[24px] px-[80px] lg:grid-cols-[1.02fr_0.98fr] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal
          direction="start"
          className="relative min-h-[360px] overflow-hidden rounded-[26px] bg-[#0b2b27] max-sm:min-h-[260px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/auth-showcase.jpg"
            alt={
              isAr
                ? "مساحة مكتب محاماة هادئة في الرياض"
                : "A calm law firm workspace in Riyadh"
            }
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061c18]/90 via-[#061c18]/18 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[4px] p-[24px] text-white">
            <span className="text-[11px] font-bold text-[#72dec8]">
              {isAr ? "من داخل المكاتب" : "From inside the firms"}
            </span>
            <p className="max-w-[340px] text-[17px] font-bold leading-[1.6]">
              {isAr
                ? "مساحة عمل تليق بجدية العمل القانوني."
                : "A workspace that matches the seriousness of legal work."}
            </p>
          </div>
        </LandingReveal>

        <LandingReveal
          direction="end"
          delay={100}
          className="flex flex-col justify-between gap-[24px] rounded-[26px] border border-[#dce6e4] bg-[#f4f8f7] p-[30px] dark:border-line dark:bg-raised max-sm:p-[24px]"
        >
          <div className="flex flex-col gap-[18px]">
            <span className="flex size-[40px] items-center justify-center rounded-full bg-[#e2f5f1] text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
              <QuoteIcon className="size-4" />
            </span>
            <blockquote className="text-[clamp(22px,2.6vw,32px)] font-bold leading-[1.55] tracking-[-0.01em] text-[#0b2b27] dark:text-ink">
              {isAr
                ? "«أخيرًا صارت القضايا والجلسات والمستندات في مكان واحد. الفريق يعرف ما عليه، وأنا أعرف أين يقف المكتب.»"
                : "“Finally, matters, hearings, and documents live in one place. The team knows what’s theirs, and I know where the firm stands.”"}
            </blockquote>
            <p className="text-[14px] leading-[1.8] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "قصة استخدام تجريبية تعكس طريقة عمل مكاتب المحاماة التي تنتقل من الملفات المتفرقة إلى مساحة واحدة."
                : "A demo story reflecting how law firms move from scattered files to a single, coherent workspace."}
            </p>
          </div>

          <div className="flex items-center gap-[12px] border-t border-[#dce6e4] pt-[18px] dark:border-line">
            <span className="flex size-[42px] items-center justify-center rounded-full bg-[#0b2b27] font-latin text-[13px] font-bold text-[#72dec8]">
              {isAr ? "س ر" : "SR"}
            </span>
            <span className="flex flex-col">
              <span className="text-[14px] font-bold text-ink">
                {isAr ? "سارة الرشيد" : "Sara Al-Rashid"}
              </span>
              <span className="text-[12px] text-j2-muted">
                {isAr
                  ? "شريك مؤسس · مكتب الرشيد للمحاماة"
                  : "Founding partner · Al-Rashid Law Firm"}
              </span>
            </span>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}
