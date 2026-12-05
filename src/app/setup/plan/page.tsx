"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { BillingCycle, getCyclePricing } from "@/lib/pricing-plans";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Price,
} from "@/components/shared/Jam3takPrimitives";

export default function ChooseFirmPlanPage() {
  const { state, activatePlan } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";
  const { essential, professional } = state.publishedPrices;
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const essentialPricing = getCyclePricing(essential, cycle);
  const professionalPricing = getCyclePricing(professional, cycle);

  return (
    <JourneyShell
      backHref="/setup/firm"
      backLabelAr="رجوع لبيانات المكتب"
      backLabelEn="Back to firm setup"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="03 / PLAN"
          title={
            isAr
              ? "مكتبك جاهز. تحب تبدأ بإيه؟"
              : "Your firm is ready. How do you want to start?"
          }
          subtitle={
            isAr
              ? "اختار المجاني، أو الاشتراك المدفوع، أو اطلب عرضًا يناسب احتياجاتك."
              : "Continue free, pick a paid plan, or request a quote tailored to your firm."
          }
        />

        {/* Setup Progress (60:6654) */}
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <Link
            href="/setup/account"
            className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted transition-colors hover:text-ink"
          >
            {isAr ? "✓   الحساب" : "✓   Account"}
          </Link>
          <Link
            href="/setup/firm"
            className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted transition-colors hover:text-ink"
          >
            {isAr ? "✓   إنشاء المكتب" : "✓   Create firm"}
          </Link>
          <div className="rounded-[8px] bg-admin-soft px-[14px] py-[8px] text-[14px] font-bold text-admin">
            {isAr ? "03   الباقة" : "03   Plan"}
          </div>
        </div>

        {/* 3 Plan Paths (60:6654 / 60:6656) */}
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {/* Free */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold text-ink">
                {isAr ? "مجانية" : "Free"}
              </h2>
              <p className="text-[28px] font-bold text-admin">
                <J2Price amount={0} isAr={isAr} iconClassName="size-[0.76em]" />
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "ابدأ بقضية واحدة وشوف طريقة الشغل قبل الترقية."
                  : "Start with a single matter and explore the workflow before upgrading."}
              </p>
              <div className="rounded-[12px] bg-raised px-[14px] py-[10px]">
                <p className="text-[14px] font-bold text-ink">
                  {isAr ? "بدون بطاقة" : "No card needed"}
                </p>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "تقدر تدفع من الفوترة لاحقًا."
                    : "You can upgrade from billing later."}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <J2Button
                type="button"
                j2Variant="admin"
                onClick={() => {
                  activatePlan("free");
                  router.push("/firm");
                }}
              >
                {isAr ? "كمّل مجانًا" : "Continue free"}
              </J2Button>
            </div>
          </div>

          {/* Paid */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex flex-col gap-[10px]">
              <div className="flex flex-wrap items-center justify-between gap-[8px]">
                <h2 className="text-[24px] font-bold text-ink">
                  {isAr ? "مدفوعة" : "Paid"}
                </h2>
                <div className="flex items-center gap-[4px]">
                  <button
                    type="button"
                    onClick={() => setCycle("monthly")}
                    className={cn(
                      "cursor-pointer rounded-[8px] px-[9px] py-[4px] text-[11px] font-bold",
                      cycle === "monthly"
                        ? "bg-firm text-on-firm"
                        : "bg-raised text-j2-muted"
                    )}
                  >
                    {isAr ? "شهري" : "Monthly"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCycle("annual")}
                    className={cn(
                      "cursor-pointer rounded-[8px] px-[9px] py-[4px] text-[11px] font-bold",
                      cycle === "annual"
                        ? "bg-firm text-on-firm"
                        : "bg-raised text-j2-muted"
                    )}
                  >
                    {isAr ? "سنوي -20%" : "Annual -20%"}
                  </button>
                </div>
              </div>
              <p className="text-[24px] font-bold text-admin">
                {isAr ? "أساسية أو احترافية" : "Essential or Professional"}
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "احصل على خصم سنوي 20% لما تشترك في الباقات السنوية عبر Stripe (تجريبي)."
                  : "Get 20% off annual plans with Stripe Test checkout."}
              </p>
              <div className="grid grid-cols-2 gap-[10px]">
                <div className="rounded-[12px] border border-firm/35 bg-firm-soft/45 p-[12px]">
                  <p className="text-[11px] font-bold text-firm">
                    {isAr ? "اشترك فيها الكثيرون" : "Subscribed by many"}
                  </p>
                  <p className="text-[12px] font-bold text-j2-muted">
                    {isAr ? "الأساسية · شهريًا" : "Essential · / mo"}
                  </p>
                  <p className="text-[22px] font-bold text-ink">
                    <J2Price
                      amount={essentialPricing.effectiveMonthly}
                      isAr={isAr}
                      iconClassName="size-[0.78em]"
                    />
                  </p>
                </div>
                <div className="rounded-[12px] bg-raised p-[12px]">
                  <p className="text-[11px] font-bold text-j2-muted">
                    {isAr ? "للفرق المتنامية" : "For growing teams"}
                  </p>
                  <p className="text-[12px] font-bold text-j2-muted">
                    {isAr ? "الاحترافية · شهريًا" : "Professional · / mo"}
                  </p>
                  <p className="text-[22px] font-bold text-ink">
                    <J2Price
                      amount={professionalPricing.effectiveMonthly}
                      isAr={isAr}
                      iconClassName="size-[0.78em]"
                    />
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[8px]">
              <Link href={`/firm/billing/checkout?plan=essential&cycle=${cycle}`}>
                <J2Button type="button" j2Variant="admin" className="w-full">
                  {isAr ? "اختر الأساسية" : "Choose Essential"}
                </J2Button>
              </Link>
              <Link href={`/firm/billing/checkout?plan=professional&cycle=${cycle}`}>
                <J2Button type="button" className="w-full">
                  {isAr ? "اختر الاحترافية" : "Choose Professional"}
                </J2Button>
              </Link>
            </div>
          </div>

          {/* Custom */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold text-ink">
                {isAr ? "مخصصة" : "Custom"}
              </h2>
              <p className="text-[24px] font-bold text-admin">
                {isAr ? "حسب العرض" : "By quote"}
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "خلّينا نحدد مقاعد وحدود ودعم يناسب المكتب."
                  : "Let us tailor seats, limits, and support for your firm."}
              </p>
              <div className="rounded-[12px] bg-raised px-[14px] py-[10px]">
                <p className="text-[14px] font-bold text-ink">
                  {isAr ? "مفيش دفع دلوقتي" : "No payment now"}
                </p>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "المكتب يفضل متاح لحين المراجعة."
                    : "Your workspace remains active while reviewed."}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <Link href="/firm/billing/quote">
                <J2Button type="button">
                  {isAr ? "اطلب عرضًا مخصصًا" : "Request custom quote"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}
