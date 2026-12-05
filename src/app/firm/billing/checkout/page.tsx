"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2RiyalIcon,
} from "@/components/shared/Jam3takPrimitives";

function CheckoutContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { state, activatePlan } = useAppStore();
  const isAr = state.locale === "ar";

  const planParam =
    params.get("plan") === "essential" ? "essential" : "professional";
  const price =
    planParam === "essential"
      ? state.publishedPrices.essential
      : state.publishedPrices.professional;
  const planTitle =
    planParam === "essential"
      ? isAr
        ? "الأساسية"
        : "Essential"
      : isAr
      ? "الاحترافية"
      : "Professional";

  return (
    <JourneyShell backHref="/" backLabelAr="الموقع الرئيسي" backLabelEn="Main site">
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="BILLING / CHECKOUT"
          title={
            isAr ? "راجع اشتراك المكتب" : "Review your firm subscription"
          }
          subtitle={
            isAr
              ? `${state.firmProfile.nameAr} · الدفع يخص الباقة المحددة فقط.`
              : `${state.firmProfile.nameEn} · This payment applies only to the selected plan.`
          }
        />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          {/* Order summary */}
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[20px]">
            <h2 className="text-[20px] font-bold text-ink">
              {isAr ? "ملخّص الطلب" : "Order summary"}
            </h2>
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "الباقة" : "Plan"}
              </span>
              <span className="text-[18px] font-bold text-ink">
                {planTitle}
              </span>
            </div>
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[14px]">
              <span className="text-[12px] font-bold text-j2-muted">
                {isAr ? "السعر الشهري المعروض" : "Displayed monthly price"} ·{" "}
                <J2RiyalIcon className="text-ink" />
              </span>
              <span className="text-[24px] font-bold text-ink">{price}</span>
            </div>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "قبل الدفع الفعلي بنعرض الإجمالي وأي ضرائب بوضوح."
                : "In production, show the full total and any tax before charging."}
            </p>
          </div>

          {/* Confirmation Box */}
          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <h2 className="text-[23px] font-bold text-ink">
              {isAr ? "تأكيد الاشتراك الشهري" : "Confirm monthly subscription"}
            </h2>

            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[16px] py-[12px]">
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "دفع تجريبي فقط" : "Simulated payment only"}
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "مفيش خصم أو إدخال بيانات بطاقة هنا. في المنتج الفعلي الدفع يتم عبر مزود آمن."
                  : "No money moves and no card details are entered here. Production checkout uses a secure payment provider."}
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-[8px]">
              <Link href="/firm/billing">
                <J2Button type="button">
                  {isAr ? "إلغاء والعودة" : "Cancel and go back"}
                </J2Button>
              </Link>
              <J2Button
                type="button"
                j2Variant="admin"
                onClick={() => {
                  activatePlan(planParam);
                  router.push(`/firm/billing/confirmed?plan=${planParam}`);
                }}
              >
                {isAr
                  ? "محاكاة الدفع وتفعيل الاشتراك"
                  : "Simulate payment and activate"}
              </J2Button>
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
