"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { BillingCycle, getCyclePricing } from "@/lib/pricing-plans";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Price,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { CreditCardIcon, LockIcon, SparklesIcon } from "lucide-react";
import { toast } from "sonner";

function CheckoutContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { state, activatePlan } = useAppStore();
  const isAr = state.locale === "ar";

  const planParam =
    params.get("plan") === "essential" ? "essential" : "professional";
  const initialCycle: BillingCycle =
    params.get("cycle") === "annual" ? "annual" : "monthly";
  const wasCanceled = params.get("canceled") === "1";

  const [cycle, setCycle] = useState<BillingCycle>(initialCycle);
  const [customerEmail, setCustomerEmail] = useState(
    state.signedInEmail || "owner@example.com"
  );
  const [submitting, setSubmitting] = useState(false);

  const baseMonthlyPrice =
    planParam === "essential"
      ? state.publishedPrices.essential
      : state.publishedPrices.professional;

  const pricing = getCyclePricing(baseMonthlyPrice, cycle);
  const dueNowSar =
    cycle === "annual" ? pricing.annualTotal : pricing.effectiveMonthly;

  const planTitle =
    planParam === "essential"
      ? isAr
        ? "الأساسية"
        : "Essential"
      : isAr
      ? "الاحترافية"
      : "Professional";

  const handleStripeTestCheckout = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planParam,
          cycle,
          monthlyPrice: baseMonthlyPrice,
          email: customerEmail.trim() || undefined,
          firmName: isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn,
          locale: state.locale,
        }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        mode?: "stripe_checkout" | "stripe_test_sandbox";
        sessionId?: string;
        checkoutUrl?: string;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        toast.error(
          json.error ??
            (isAr
              ? "تعذر بدء جلسة Stripe التجريبية"
              : "Could not start Stripe test checkout")
        );
        return;
      }

      if (json.mode === "stripe_checkout" && json.checkoutUrl) {
        window.location.href = json.checkoutUrl;
        return;
      }

      activatePlan(planParam);
      toast.success(
        isAr
          ? "تم إتمام الدفع التجريبي عبر Stripe وتفعيل الباقة"
          : "Stripe Test payment completed and plan activated"
      );
      router.push(
        `/firm/billing/confirmed?plan=${planParam}&cycle=${cycle}&provider=stripe&session_id=${encodeURIComponent(
          json.sessionId ?? "cs_test_demo"
        )}`
      );
    } catch {
      toast.error(
        isAr ? "حدث خطأ أثناء الاتصال ببوابة Stripe" : "Stripe connection error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <JourneyShell
      backHref="/pricing"
      backLabelAr="رجوع للباقات"
      backLabelEn="Back to plans"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="STRIPE TEST MODE  /  CHECKOUT"
          title={
            isAr ? "إتمام الاشتراك عبر Stripe (تجريبي)" : "Complete Stripe Test Checkout"
          }
          subtitle={
            isAr
              ? `${state.firmProfile.nameAr} · ربط تجريبي عبر Stripe لاختبار الاشتراك الشهري أو السنوي دون سحب فعلي.`
              : `${state.firmProfile.nameEn} · Stripe Test integration for monthly or annual plans with no real charge.`
          }
        />

        {wasCanceled && (
          <div className="rounded-[14px] border border-line bg-raised px-[18px] py-[12px] text-[13px] font-bold text-ink">
            {isAr
              ? "تم إلغاء جلسة الدفع قبل إتمامها. يمكنك تعديل دورة الاشتراك أو إعادة المحاولة أدناه."
              : "Checkout session was canceled before completion. You can adjust the billing cycle or try again below."}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[380px_1fr]">
          {/* Order summary */}
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[20px]">
            <div className="flex items-center justify-between gap-[8px]">
              <h2 className="text-[20px] font-bold text-ink">
                {isAr ? "ملخّص الطلب" : "Order summary"}
              </h2>
              <J2Status tone="attention">
                {isAr ? "Stripe تجريبي" : "Stripe Test"}
              </J2Status>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "الباقة المختارة" : "Selected plan"}
              </span>
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[18px] font-bold text-ink">
                  {planTitle}
                </span>
                {planParam === "essential" && (
                  <span className="rounded-full bg-firm-soft px-[8px] py-[2px] text-[11px] font-bold text-firm">
                    {isAr ? "اشترك فيها الكثيرون" : "Subscribed by many"}
                  </span>
                )}
              </div>
            </div>

            {/* Switch Monthly / Annual right inside Checkout */}
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-surface p-[14px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "دورة الفوترة" : "Billing cycle"}
              </span>
              <div className="grid grid-cols-2 gap-[8px]">
                <button
                  type="button"
                  onClick={() => setCycle("monthly")}
                  className={cn(
                    "cursor-pointer rounded-[10px] border px-[10px] py-[8px] text-[12px] font-bold transition-all",
                    cycle === "monthly"
                      ? "border-firm bg-firm text-on-firm"
                      : "border-line bg-raised text-ink hover:border-firm/40"
                  )}
                >
                  {isAr ? "شهري" : "Monthly"}
                </button>
                <button
                  type="button"
                  onClick={() => setCycle("annual")}
                  className={cn(
                    "cursor-pointer rounded-[10px] border px-[10px] py-[8px] text-[12px] font-bold transition-all",
                    cycle === "annual"
                      ? "border-firm bg-firm text-on-firm"
                      : "border-line bg-raised text-ink hover:border-firm/40"
                  )}
                >
                  {isAr ? "سنوي (خصم 20%)" : "Annual (20% off)"}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {cycle === "annual"
                  ? isAr
                    ? "الإجمالي السنوي بعد خصم 20%"
                    : "Annual total (20% off)"
                  : isAr
                  ? "السعر الشهري"
                  : "Monthly price"}
              </span>
              <div className="flex flex-wrap items-baseline gap-[8px]">
                <span className="text-[26px] font-bold text-firm">
                  <J2Price
                    amount={dueNowSar}
                    isAr={isAr}
                    iconClassName="size-[0.76em]"
                  />
                </span>
                {cycle === "annual" && (
                  <span className="text-[12px] font-semibold text-j2-muted">
                    (
                    <J2Price
                      amount={pricing.effectiveMonthly}
                      isAr={isAr}
                      iconClassName="size-[11px]"
                    />{" "}
                    {isAr ? "/ شهر" : "/ mo"})
                  </span>
                )}
              </div>
              {cycle === "annual" && (
                <p className="mt-1 inline-flex items-center gap-[5px] text-[11px] font-bold text-success">
                  <SparklesIcon className="size-3.5" />
                  <span>
                    {isAr
                      ? `توفير سنوي ${pricing.annualSavings} ر.س (خصم 20%)`
                      : `Annual savings: SAR ${pricing.annualSavings} (20% off)`}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Stripe Test Payment Panel */}
          <div className="flex flex-col gap-[16px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex size-[38px] items-center justify-center rounded-[10px] bg-[#635bff]/12 text-[#635bff]">
                  <CreditCardIcon className="size-5" />
                </span>
                <div>
                  <h2 className="text-[20px] font-bold text-ink">
                    {isAr
                      ? "بوابة Stripe التجريبية"
                      : "Stripe Test Mode Checkout"}
                  </h2>
                  <p className="text-[12px] text-j2-muted">
                    {isAr
                      ? "ربط تجريبي مهيّأ للتشغيل العام عند إضافة مفاتيح Stripe"
                      : "Test integration ready for production keys later"}
                  </p>
                </div>
              </div>
              <span
                dir="ltr"
                className="font-latin rounded-full bg-amber-500/15 px-[10px] py-[4px] text-[11px] font-bold text-amber-700 dark:text-amber-300"
              >
                STRIPE TEST MODE
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="stripe-email"
                className="text-[13px] font-bold text-ink"
              >
                {isAr ? "البريد الإلكتروني للفوترة" : "Billing email"}
              </label>
              <input
                id="stripe-email"
                type="email"
                dir="ltr"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="owner@example.com"
                className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-medium text-ink focus:border-firm focus:outline-none"
              />
            </div>

            {/* Simulated Stripe Test Card Preview */}
            <div className="flex flex-col gap-[10px] rounded-[14px] border border-line bg-raised p-[16px]">
              <div className="flex items-center justify-between text-[12px] font-bold text-j2-muted">
                <span>
                  {isAr ? "بطاقة اختبار Stripe الافتراضية" : "Stripe Demo Test Card"}
                </span>
                <span dir="ltr" className="font-latin text-[#635bff]">
                  VISA · TEST
                </span>
              </div>
              <div
                dir="ltr"
                className="font-latin flex flex-wrap items-center justify-between gap-[12px] rounded-[10px] border border-line bg-surface px-[14px] py-[10px] text-[14px] font-bold text-ink"
              >
                <span>4242 •••• •••• 4242</span>
                <span className="text-[12px] text-j2-muted">
                  12 / 28 &nbsp;·&nbsp; CVC 424
                </span>
              </div>
              <p className="text-[12.5px] leading-[1.6] text-j2-muted">
                {isAr
                  ? "هذا ربط تجريبي بـ Stripe فقط دون خصم فعلي. عند إضافة STRIPE_SECRET_KEY (مفتاح sk_test_...) في ملف .env.local سيتم التوجيه مباشرة إلى Stripe Checkout الرسمي."
                  : "This is a Stripe Test integration with no real charges. Adding STRIPE_SECRET_KEY (sk_test_...) in .env.local switches to a live Stripe Checkout redirect."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-[10px] pt-2">
              <span className="inline-flex items-center gap-[6px] text-[12px] text-j2-muted">
                <LockIcon className="size-3.5 text-firm" />
                <span>
                  {isAr
                    ? "بيئة اختبار آمنة عبر Stripe API"
                    : "Secured Stripe API test flow"}
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-[8px]">
                <Link href="/firm/billing">
                  <J2Button type="button">
                    {isAr ? "إلغاء والعودة" : "Cancel and go back"}
                  </J2Button>
                </Link>
                <J2Button
                  type="button"
                  j2Variant="firm"
                  disabled={submitting}
                  onClick={handleStripeTestCheckout}
                >
                  {submitting
                    ? isAr
                      ? "جارٍ الاتصال بـ Stripe..."
                      : "Connecting to Stripe..."
                    : isAr
                    ? "إتمام الدفع التجريبي عبر Stripe"
                    : "Complete Stripe Test payment"}
                </J2Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutContent />
    </Suspense>
  );
}
