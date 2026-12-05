"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2RiyalIcon,
} from "@/components/shared/Jam3takPrimitives";

function ConfirmedContent() {
  const params = useSearchParams();
  const { state } = useAppStore();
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
          eyebrow="BILLING / CONFIRMATION"
          title={
            isAr
              ? "اشتراك المكتب اتفعّل في التجربة"
              : "Firm subscription activated in the demo"
          }
          subtitle={
            isAr
              ? "مفيش خصم حقيقي. تقدر تراجع حالة الاشتراك من فوترة المكتب."
              : "No real charge. Review the subscription status in firm billing."
          }
        />

        <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[22px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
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
                {isAr ? "السعر الشهري" : "Monthly price"} ·{" "}
                <J2RiyalIcon className="text-ink" />
              </span>
              <span className="text-[17px] font-bold text-ink">{price}</span>
            </div>
          </div>

          <div className="flex flex-col gap-[4px] rounded-[12px] bg-success-soft px-[16px] py-[12px] text-success">
            <p className="text-[15px] font-bold">
              {isAr ? "حالة الاشتراك: نشط" : "Subscription active"}
            </p>
            <p className="text-[14px]">
              {isAr
                ? "إدارة الفواتير والترقية من داخل المكتب."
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
              <J2Button type="button" j2Variant="admin">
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
