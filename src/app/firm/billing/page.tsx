"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { BillingCycle, getCyclePricing } from "@/lib/pricing-plans";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2Price,
  J2RiyalIcon,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";

export default function FirmBillingPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const { essential, professional } = state.publishedPrices;
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const essentialPricing = getCyclePricing(essential, cycle);
  const professionalPricing = getCyclePricing(professional, cycle);

  const currentPlanLabel = {
    free: isAr ? "مجانية" : "Free",
    essential: isAr ? "الأساسية" : "Essential",
    professional: isAr ? "الاحترافية" : "Professional",
    custom: isAr ? "مخصصة" : "Custom",
  }[state.firmProfile.plan];

  const currentPrice =
    state.firmProfile.plan === "custom" ? (
      isAr ? (
        "مخصص"
      ) : (
        "Custom"
      )
    ) : (
      <J2Price
        amount={
          state.firmProfile.plan === "essential"
            ? essential
            : state.firmProfile.plan === "professional"
            ? professional
            : 0
        }
        isAr={isAr}
        iconClassName="size-[0.72em]"
      />
    );

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "فوترة المكتب والاشتراك" : "Firm billing and subscription"}
        subtitle={
          isAr
            ? `${state.firmProfile.nameAr} · الإدارة لمالك المكتب المخوّل.`
            : `${state.firmProfile.nameEn} · Managed by the authorized firm owner.`
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "الباقة الحالية" : "Current plan"}
          value={currentPlanLabel}
        />
        <J2KpiCard
          label={
            <span className="inline-flex items-center gap-[4px]">
              <span>{isAr ? "السعر الشهري" : "Monthly price"}</span>
              <J2RiyalIcon />
            </span>
          }
          value={currentPrice}
        />
        <J2KpiCard
          label={isAr ? "نطاق الاشتراك" : "Subscription scope"}
          value={isAr ? "المكتب بالكامل" : "Entire firm"}
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-[12px] lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-[12px]">
            <h2 className="text-[22px] font-bold text-ink">
              {isAr ? "ترقية أو طلب عرض" : "Upgrade or request a quote"}
            </h2>
            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                onClick={() => setCycle("monthly")}
                className={cn(
                  "cursor-pointer rounded-[9px] border px-[12px] py-[6px] text-[12px] font-bold transition-colors",
                  cycle === "monthly"
                    ? "border-firm bg-firm text-on-firm"
                    : "border-line bg-raised text-ink"
                )}
              >
                {isAr ? "شهري" : "Monthly"}
              </button>
              <button
                type="button"
                onClick={() => setCycle("annual")}
                className={cn(
                  "cursor-pointer rounded-[9px] border px-[12px] py-[6px] text-[12px] font-bold transition-colors",
                  cycle === "annual"
                    ? "border-firm bg-firm text-on-firm"
                    : "border-line bg-raised text-ink"
                )}
              >
                {isAr ? "سنوي (خصم 20%)" : "Annual (20% off)"}
              </button>
            </div>
          </div>

          <p className="text-[14px] text-j2-muted">
            {isAr ? (
              <>
                الأساسية (اشترك فيها الكثيرون){" "}
                <J2Price amount={essentialPricing.effectiveMonthly} isAr /> / شهر ·
                الاحترافية (<J2Price amount={professionalPricing.effectiveMonthly} isAr /> / شهر)
                {cycle === "annual" ? " · خصم سنوي 20% عبر Stripe (تجريبي)." : " · عبر Stripe (تجريبي)."}
              </>
            ) : (
              <>
                Essential <J2Price amount={essentialPricing.effectiveMonthly} isAr={false} />/month · Professional (
                <J2Price amount={professionalPricing.effectiveMonthly} isAr={false} />/month) via Stripe Test Mode.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href={`/firm/billing/checkout?plan=essential&cycle=${cycle}`}>
              <J2Button type="button" j2Variant="firm">
                {isAr ? "اشترك في الأساسية (Stripe)" : "Subscribe Essential (Stripe)"}
              </J2Button>
            </Link>
            <Link href={`/firm/billing/checkout?plan=professional&cycle=${cycle}`}>
              <J2Button type="button">
                {isAr ? "اشترك في الاحترافية (Stripe)" : "Subscribe Professional (Stripe)"}
              </J2Button>
            </Link>
            <Link href="/firm/billing/quote">
              <J2Button type="button">
                {isAr ? "طلب عرض مخصص" : "Request custom quote"}
              </J2Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[20px]">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-bold text-ink">
              {isAr ? "نشاط الاشتراك" : "Subscription activity"}
            </h3>
            {state.firmProfile.customQuoteStatus === "submitted" && (
              <J2Status tone="attention">
                {isAr ? "طلب عرض قيد المراجعة" : "Quote requested"}
              </J2Status>
            )}
          </div>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "الدفع يخص المكتب الحالي فقط."
              : "Payment applies only to the current firm."}
          </p>
        </div>
      </div>
    </WorkspaceShell>
  );
}
