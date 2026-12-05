"use client";

import React from "react";
import Link from "next/link";
import { cn } from "cn";
import { LandingReveal } from "./LandingReveal";
import { useAppStore } from "@/lib/store";
import {
  BillingCycle,
  getCyclePricing,
} from "@/lib/pricing-plans";
import { J2Price } from "@/components/shared/Jam3takPrimitives";
import {
  ArrowUpLeftIcon,
  Building2Icon,
  CheckIcon,
  CreditCardIcon,
  SparklesIcon,
} from "lucide-react";

interface LandingPricingSectionProps {
  isAr: boolean;
  billingCycle: BillingCycle;
  onCycleChange: (cycle: BillingCycle) => void;
}

const PLAN_FEATURES = {
  free: {
    ar: [
      "قضية واحدة نشطة ومستخدم واحد",
      "جدول الجلسات والتقويم الهجري",
      "حتى 10 مستندات و5 موكلين",
    ],
    en: [
      "1 active matter · 1 user seat",
      "Hearings schedule & Hijri dates",
      "Up to 10 documents & 5 clients",
    ],
  },
  essential: {
    ar: [
      "حتى 50 قضية و3 مقاعد",
      "أرشيف مستندات وموكلين",
      "صلاحيات تنزيل وحماية الأعضاء",
      "دعم تذاكر خلال 24 ساعة",
    ],
    en: [
      "Up to 50 matters · 3 seats",
      "Document and client archive",
      "Download controls & member protection",
      "24h ticket support",
    ],
  },
  professional: {
    ar: [
      "حتى 200 قضية و12 مقعدًا",
      "بوابة محامٍ مستقلة لكل عضو",
      "حتى 600 مستند و200 موكل",
      "تحليلات كاملة وتصدير التقارير",
      "تخصيص شعار وهوية المكتب",
      "دعم أولوية خلال ساعتين",
    ],
    en: [
      "Up to 200 matters · 12 seats",
      "Dedicated lawyer portal per member",
      "Up to 600 documents & 200 clients",
      "Full analytics and report export",
      "Custom firm logo and identity",
      "2h priority support",
    ],
  },
};

export function LandingPricingSection({
  isAr,
  billingCycle,
  onCycleChange,
}: LandingPricingSectionProps) {
  const { state } = useAppStore();
  const { essential, professional } = state.publishedPrices;
  const isAnnual = billingCycle === "annual";
  const essentialPricing = getCyclePricing(essential, billingCycle);
  const professionalPricing = getCyclePricing(professional, billingCycle);

  return (
    <section
      id="plans"
      className="relative isolate w-full scroll-mt-[92px] overflow-hidden bg-[#0b2b27] py-[90px] text-white max-sm:py-[58px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_6%,rgba(114,222,200,0.2),transparent_32%),radial-gradient(circle_at_84%_88%,rgba(114,222,200,0.14),transparent_34%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#72dec8_1px,transparent_1px),linear-gradient(to_bottom,#72dec8_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[40px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="flex flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-end">
          <div className="flex max-w-[720px] flex-col gap-[10px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full border border-white/15 bg-white/5 px-[12px] py-[5px] text-[11px] font-bold text-[#72dec8]">
              <SparklesIcon className="size-3" />
              {isAr ? "الباقات والأسعار" : "Plans & pricing"}
            </span>
            <h2 className="text-[clamp(32px,4.4vw,56px)] font-bold leading-[1.25] tracking-[-0.02em]">
              {isAr ? (
                <>
                  باقات واضحة،
                  <span className="text-[#72dec8]"> بلا مفاجآت.</span>
                </>
              ) : (
                <>
                  Clear plans,
                  <span className="text-[#72dec8]"> no surprises.</span>
                </>
              )}
            </h2>
            <p className="max-w-[560px] text-[14.5px] leading-[1.85] text-[#cbe5df]/85">
              {isAr
                ? "ابدأ مجانًا، ثم اختر الباقة التي تناسب حجم مكتبك. جميع الأسعار بالريال السعودي، ويمكنك الترقية أو الإلغاء في أي وقت."
                : "Start free, then choose the plan that fits your firm. All prices in SAR, with upgrades and cancellation whenever you need."}
            </p>
          </div>

          <div className="flex flex-col items-start gap-[7px]">
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.06] p-[4px]">
              <button
                type="button"
                data-testid="pricing-btn-monthly"
                onClick={() => onCycleChange("monthly")}
                className={cn(
                  "cursor-pointer rounded-full px-[16px] py-[8px] text-[12px] font-bold transition-all",
                  !isAnnual
                    ? "bg-white text-[#0b2b27] shadow-sm"
                    : "text-[#cbe5df] hover:text-white"
                )}
              >
                {isAr ? "شهري" : "Monthly"}
              </button>
              <button
                type="button"
                data-testid="pricing-btn-annual"
                onClick={() => onCycleChange("annual")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-[6px] rounded-full px-[16px] py-[8px] text-[12px] font-bold transition-all",
                  isAnnual
                    ? "bg-[#72dec8] text-[#0b2b27] shadow-sm"
                    : "text-[#cbe5df] hover:text-white"
                )}
              >
                <span>{isAr ? "سنوي" : "Annual"}</span>
                <span
                  className={cn(
                    "rounded-full px-[6px] py-[1px] text-[9px] font-bold",
                    isAnnual
                      ? "bg-[#0b2b27] text-[#72dec8]"
                      : "bg-white/10 text-[#72dec8]"
                  )}
                >
                  {isAr ? "خصم 20%" : "20% OFF"}
                </span>
              </button>
            </div>
            <span className="text-[10.5px] font-semibold text-[#cbe5df]/65">
              {isAr
                ? isAnnual
                  ? "الدفع السنوي يوفّر 20% على الأساسية والاحترافية"
                  : "بدّل إلى السنوي ووفّر 20%"
                : isAnnual
                ? "Annual billing saves 20% on Essential & Professional"
                : "Switch to annual and save 20%"}
            </span>
          </div>
        </LandingReveal>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Highlighted recommended plan */}
          <LandingReveal
            delay={60}
            className="relative flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#f4f8f7] p-[28px] text-[#0b2b27] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] md:col-span-2 lg:col-span-1 lg:row-span-2 max-sm:p-[22px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-[74px] -top-[74px] size-[240px] rounded-full border-[42px] border-[#d8f0e9]/80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[96px] -start-[86px] size-[220px] rounded-full bg-[#e2f5f1]"
            />
            <div className="relative z-10 flex flex-col gap-[20px]">
              <div className="flex flex-wrap items-center justify-between gap-[8px]">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#0b2b27] px-[12px] py-[5px] text-[10.5px] font-bold text-[#72dec8]">
                  <SparklesIcon className="size-3" />
                  {isAr ? "الأنسب للفرق المتنامية" : "Best for growing teams"}
                </span>
                <span className="font-latin text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a8a86]">
                  {isAr ? "موصى بها" : "Recommended"}
                </span>
              </div>

              <div className="flex flex-col gap-[7px]">
                <h3 className="text-[30px] font-bold leading-[1.2] text-[#0b2b27]">
                  {isAr ? "الباقة الاحترافية" : "Professional"}
                </h3>
                <p className="max-w-[430px] text-[13.5px] leading-[1.8] text-[#4b5e5a]">
                  {isAr
                    ? "الخيار المتكامل لمكتب يريد إدارة كل شيء من مكان واحد: القضايا، الفريق، المستندات، الفوترة، والتحليلات."
                    : "The complete choice for a firm that wants everything in one place: matters, team, documents, billing, and analytics."}
                </p>
              </div>

              <div className="flex flex-wrap items-end gap-[10px] border-y border-[#dce6e4] py-[16px]">
                <span className="text-[44px] font-bold leading-none text-[#0b2b27]">
                  <J2Price
                    amount={professionalPricing.effectiveMonthly}
                    isAr={isAr}
                    iconClassName="size-[0.62em] text-[#0e6b5e]"
                  />
                </span>
                <span className="pb-[5px] text-[12px] font-semibold text-[#4b5e5a]">
                  {isAr ? "ر.س / شهريًا" : "SAR / month"}
                </span>
                {isAnnual && (
                  <span className="mb-[6px] rounded-full bg-[#dff3ec] px-[9px] py-[3px] text-[10px] font-bold text-[#0e6b5e]">
                    {isAr
                      ? `تُدفع ${professionalPricing.annualTotal} ر.س سنويًا`
                      : `${professionalPricing.annualTotal} SAR billed annually`}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-[9px] sm:grid-cols-2">
                {PLAN_FEATURES.professional[isAr ? "ar" : "en"].map((feature) => (
                  <span
                    key={feature}
                    className="flex items-start gap-[7px] text-[12.5px] font-semibold leading-[1.6] text-[#263d38]"
                  >
                    <span className="mt-[2px] flex size-[17px] shrink-0 items-center justify-center rounded-full bg-[#0e6b5e] text-white">
                      <CheckIcon className="size-3" />
                    </span>
                    <span>{feature}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-[24px] flex flex-col gap-[8px]">
              <Link
                href={`/firm/billing/checkout?plan=professional&cycle=${billingCycle}`}
                className="group inline-flex h-[48px] items-center justify-center gap-[8px] rounded-[10px] bg-[#0b2b27] px-[20px] text-[13px] font-bold text-white transition-all hover:bg-[#0e6b5e]"
              >
                <CreditCardIcon className="size-4" />
                <span>
                  {isAr ? "اشترك في الاحترافية" : "Subscribe to Professional"}
                </span>
                <ArrowUpLeftIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
              </Link>
              <p className="text-center text-[10.5px] font-medium text-[#7a8a86]">
                {isAr
                  ? "دفع آمن عبر Stripe (وضع تجريبي) · يمكنك الإلغاء متى شئت"
                  : "Secure Stripe checkout (test mode) · cancel anytime"}
              </p>
            </div>
          </LandingReveal>

          {/* Free plan */}
          <LandingReveal
            delay={120}
            className="flex flex-col justify-between gap-[20px] rounded-[26px] border border-white/12 bg-white/[0.055] p-[24px] backdrop-blur transition-colors hover:border-white/20 max-sm:p-[20px]"
          >
            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between gap-[8px]">
                <h3 className="text-[20px] font-bold text-white">
                  {isAr ? "المجانية" : "Free"}
                </h3>
                <span className="rounded-full bg-white/10 px-[9px] py-[3px] text-[9.5px] font-bold text-[#cbe5df]">
                  {isAr ? "بدون بطاقة" : "No card"}
                </span>
              </div>
              <p className="text-[12px] leading-[1.75] text-[#cbe5df]/75">
                {isAr
                  ? "جرّب المنصة وأضف أول قضية لك دون أي التزام."
                  : "Try the platform and add your first matter with zero commitment."}
              </p>
              <div className="flex items-end gap-[8px] border-y border-white/10 py-[13px]">
                <span className="text-[32px] font-bold leading-none text-white">
                  {isAr ? "0" : "0"}
                </span>
                <span className="pb-[3px] text-[11px] font-semibold text-[#cbe5df]/70">
                  {isAr ? "ر.س / شهريًا" : "SAR / month"}
                </span>
              </div>
              <ul className="flex flex-col gap-[7px]">
                {PLAN_FEATURES.free[isAr ? "ar" : "en"].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-[7px] text-[11.5px] leading-[1.6] text-[#e2f5f1]/85"
                  >
                    <CheckIcon className="mt-[2px] size-3 shrink-0 text-[#72dec8]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/setup/account"
              className="inline-flex h-[42px] items-center justify-center rounded-[9px] border border-white/15 bg-white/[0.04] px-[16px] text-[12px] font-bold text-white transition-colors hover:border-[#72dec8]/50 hover:bg-[#72dec8]/10 hover:text-[#72dec8]"
            >
              {isAr ? "ابدأ مجانًا" : "Start free"}
            </Link>
          </LandingReveal>

          {/* Essential plan */}
          <LandingReveal
            delay={180}
            className="flex flex-col justify-between gap-[20px] rounded-[26px] border border-[#72dec8]/22 bg-[#72dec8]/[0.08] p-[24px] backdrop-blur transition-colors hover:border-[#72dec8]/40 max-sm:p-[20px]"
          >
            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between gap-[8px]">
                <h3 className="text-[20px] font-bold text-white">
                  {isAr ? "الأساسية" : "Essential"}
                </h3>
                <span className="rounded-full bg-[#72dec8]/15 px-[9px] py-[3px] text-[9.5px] font-bold text-[#72dec8]">
                  {isAr ? "الأكثر اشتراكًا" : "Most subscribed"}
                </span>
              </div>
              <p className="text-[12px] leading-[1.75] text-[#cbe5df]/75">
                {isAr
                  ? "للمكاتب الناشئة التي تحتاج تنظيمًا يوميًا وصلاحيات واضحة."
                  : "For growing firms that need daily structure and clear access."}
              </p>
              <div className="flex flex-wrap items-end gap-[8px] border-y border-white/10 py-[13px]">
                <span className="text-[32px] font-bold leading-none text-white">
                  <J2Price
                    amount={essentialPricing.effectiveMonthly}
                    isAr={isAr}
                    iconClassName="size-[0.6em] text-[#72dec8]"
                  />
                </span>
                <span className="pb-[3px] text-[11px] font-semibold text-[#cbe5df]/70">
                  {isAr ? "ر.س / شهريًا" : "SAR / month"}
                </span>
                {isAnnual && (
                  <span className="mb-[2px] rounded-full bg-white/10 px-[7px] py-[2px] text-[9px] font-bold text-[#72dec8]">
                    {isAr
                      ? `${essentialPricing.annualTotal} سنويًا`
                      : `${essentialPricing.annualTotal} yearly`}
                  </span>
                )}
              </div>
              <ul className="flex flex-col gap-[7px]">
                {PLAN_FEATURES.essential[isAr ? "ar" : "en"].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-[7px] text-[11.5px] leading-[1.6] text-[#e2f5f1]/85"
                  >
                    <CheckIcon className="mt-[2px] size-3 shrink-0 text-[#72dec8]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={`/firm/billing/checkout?plan=essential&cycle=${billingCycle}`}
              className="inline-flex h-[42px] items-center justify-center gap-[6px] rounded-[9px] bg-[#72dec8] px-[16px] text-[12px] font-bold text-[#0b2b27] transition-colors hover:bg-[#8be7d4]"
            >
              <CreditCardIcon className="size-3.5" />
              <span>{isAr ? "اشترك في الأساسية" : "Subscribe to Essential"}</span>
            </Link>
          </LandingReveal>
        </div>

        {/* Enterprise strip */}
        <LandingReveal
          delay={80}
          className="flex flex-col items-start justify-between gap-[18px] rounded-[22px] border border-white/12 bg-white/[0.045] p-[24px] backdrop-blur md:flex-row md:items-center"
        >
          <div className="flex items-start gap-[14px]">
            <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#72dec8]/12 text-[#72dec8]">
              <Building2Icon className="size-5" />
            </span>
            <div className="flex flex-col gap-[4px]">
              <h3 className="text-[18px] font-bold text-white">
                {isAr ? "المؤسسات والشركات" : "Enterprise"}
              </h3>
              <p className="max-w-[640px] text-[12px] leading-[1.7] text-[#cbe5df]/75">
                {isAr
                  ? "أكثر من 12 مقعدًا، قضايا غير محدودة، صلاحيات مخصصة، مدير حساب واتفاقية مستوى خدمة."
                  : "More than 12 seats, unlimited matters, custom permissions, a dedicated manager, and an SLA."}
              </p>
            </div>
          </div>
          <Link
            href="/support#ticket-form"
            className="inline-flex h-[42px] shrink-0 items-center justify-center gap-[6px] rounded-[9px] border border-[#72dec8]/35 bg-[#72dec8]/10 px-[18px] text-[12px] font-bold text-[#72dec8] transition-colors hover:bg-[#72dec8] hover:text-[#0b2b27]"
          >
            {isAr ? "اطلب عرضًا مخصصًا" : "Request a custom quote"}
            <ArrowUpLeftIcon className="size-3.5" />
          </Link>
        </LandingReveal>

        <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-white/10 pt-[18px]">
          <p className="text-[10.5px] leading-[1.7] text-[#cbe5df]/55">
            {isAr
              ? "الأسعار بالريال السعودي، غير شاملة ضريبة القيمة المضافة. الدفع عبر Stripe (وضع تجريبي)."
              : "Prices in SAR, excluding VAT. Payments via Stripe (test mode)."}
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-[5px] text-[11.5px] font-bold text-[#72dec8] hover:underline"
          >
            {isAr ? "قارن جميع المميزات" : "Compare every feature"}
            <ArrowUpLeftIcon className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
