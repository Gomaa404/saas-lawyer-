"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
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
          <h2 className="text-[22px] font-bold text-ink">
            {isAr ? "ترقية أو طلب عرض" : "Upgrade or request a quote"}
          </h2>
          <p className="text-[14px] text-j2-muted">
            {isAr ? (
              <>
                الأساسية <J2Price amount={essential} isAr /> / شهر · الاحترافية (
                <J2Price amount={professional} isAr /> / شهر) بالسعر المنشور الحالي.
              </>
            ) : (
              <>
                Essential <J2Price amount={essential} isAr={false} />/month · Professional (
                <J2Price amount={professional} isAr={false} />/month) uses the current published price.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/firm/billing/checkout?plan=essential">
              <J2Button type="button">
                {isAr ? "شراء الأساسية" : "Buy Essential"}
              </J2Button>
            </Link>
            <Link href="/firm/billing/checkout?plan=professional">
              <J2Button type="button" j2Variant="firm">
                {isAr ? "شراء الاحترافية" : "Buy Professional"}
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
