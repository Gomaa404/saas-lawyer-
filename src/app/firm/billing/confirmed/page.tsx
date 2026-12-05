"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { BillingCycle, getCyclePricing } from "@/lib/pricing-plans";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Price,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";

function ConfirmedContent() {
  const params = useSearchParams();
  const { state, activatePlan } = useAppStore();
  const isAr = state.locale === "ar";

  const planParam =
    params.get("plan") === "essential" ? "essential" : "professional";
  const cycleParam: BillingCycle =
    params.get("cycle") === "annual" ? "annual" : "monthly";
  const sessionId = params.get("session_id");
  const provider = params.get("provider");

  useEffect(() => {
    activatePlan(planParam);
  }, [activatePlan, planParam]);

  const baseMonthlyPrice =
    planParam === "essential"
      ? state.publishedPrices.essential
      : state.publishedPrices.professional;
  const pricing = getCyclePricing(baseMonthlyPrice, cycleParam);
  const amountPaid =
    cycleParam === "annual" ? pricing.annualTotal : pricing.effectiveMonthly;

  const planTitle =
    planParam === "essential"
      ? isAr
        ? "الأساسية"
        : "Essential"
      : isAr
      ? "الاحترافية"
      : "Professional";

  return (
    <JourneyShell
      backHref="/"
      backLabelAr="الموقع الرئيسي"
      backLabelEn="Main site"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="STRIPE TEST MODE  /  CONFIRMATION"
          title={
            isAr
              ? "تم تفعيل اشتراك المكتب في وضع Stripe التجريبي"
              : "Firm subscription activated in Stripe Test Mode"
          }
          subtitle={
            isAr
              ? "لم يتم تحصيل أي مبلغ فعلي. يمكنك مراجعة حالة الاشتراك من فوترة المكتب."
              : "No real charge occurred. Review your subscription status inside firm billing."
          }
        />

        <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[22px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[10px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "الباقة المفعّلة" : "Active plan"}
              </span>
              <span className="text-[17px] font-bold text-ink">
                {planTitle}
              </span>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[10px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {cycleParam === "annual"
                  ? isAr
                    ? "الدفع السنوي (خصم 20%)"
                    : "Annual billing (20% off)"
                  : isAr
                  ? "السعر الشهري"
                  : "Monthly price"}
              </span>
              <span className="text-[17px] font-bold text-ink">
                <J2Price
                  amount={amountPaid}
                  isAr={isAr}
                  iconClassName="size-[0.82em]"
                />
              </span>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[10px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "بوابة الدفع" : "Payment provider"}
              </span>
              <div className="flex items-center gap-[8px]">
                <span className="font-latin text-[15px] font-bold text-ink">
                  {provider === "stripe" ? "Stripe Test" : "Stripe Sandbox"}
                </span>
                <J2Status tone="positive">
                  {isAr ? "تجريبي ناجح" : "Test OK"}
                </J2Status>
              </div>
            </div>
          </div>

          {sessionId && (
            <div className="flex flex-wrap items-center justify-between gap-[8px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px] text-[12px]">
              <span className="font-bold text-j2-muted">
                {isAr ? "مرجع جلسة Stripe التجريبية" : "Stripe Test Session ID"}
              </span>
              <code dir="ltr" className="font-latin font-bold text-ink">
                {sessionId}
              </code>
            </div>
          )}

          <div className="flex flex-col gap-[4px] rounded-[12px] bg-success-soft px-[16px] py-[12px] text-success">
            <p className="text-[15px] font-bold">
              {isAr ? "حالة الاشتراك: نشط (تجريبي)" : "Subscription active (Test)"}
            </p>
            <p className="text-[14px]">
              {isAr
                ? "إدارة الفواتير والترقية متاحة من داخل مساحة المكتب."
                : "Manage invoices and upgrades from the firm workspace."}
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-[8px]">
            <Link href="/firm">
              <J2Button type="button">
                {isAr ? "ادخل مساحة المكتب" : "Go to workspace"}
              </J2Button>
            </Link>
            <Link href="/firm/billing">
              <J2Button type="button" j2Variant="firm">
                {isAr ? "عرض فوترة المكتب" : "View billing"}
              </J2Button>
            </Link>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function SubscriptionConfirmedPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmedContent />
    </Suspense>
  );
}
