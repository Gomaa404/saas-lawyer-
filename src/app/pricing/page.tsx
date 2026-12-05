"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Price,
  J2RiyalIcon,
} from "@/components/shared/Jam3takPrimitives";

export default function PublicPricingPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const { essential, professional } = state.publishedPrices;

  return (
    <JourneyShell
      showThemeToggle
      backHref="/"
      backLabelAr="الموقع الرئيسي"
      backLabelEn="Main site"
      extraHeaderActions={
        <Link href="/sign-in">
          <J2Button type="button">{isAr ? "الدخول" : "Sign in"}</J2Button>
        </Link>
      }
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[20px] px-[56px] py-[30px] max-lg:px-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="QADAYANA   /   PLANS & PRICING"
          title={isAr ? "اشتراك يناسب حجم مكتبك" : "A plan that fits your firm"}
          subtitle={
            isAr
              ? "أسعار شهرية بالريال السعودي لإدارة العمل القانوني."
              : "Monthly prices for your legal workspace."
          }
        />

        <p className="text-[15px] font-bold leading-[21px] text-j2-muted">
          {isAr
            ? "أنشئ مكتبك الأول؛ الدفع متاح لاحقًا من داخل مساحة المكتب."
            : "Create your firm first; payment is available later from its workspace."}
        </p>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 xl:grid-cols-4">
          {/* Free */}
          <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex w-full flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold leading-[34px] text-ink">
                {isAr ? "مجانية" : "Free"}
              </h2>
              <p className="text-[14px] text-j2-muted">
                {isAr ? "ابدأ من غير بطاقة" : "Start without a card"}
              </p>
              <p className="text-[37px] font-bold leading-[52px] text-ink">
                <J2Price amount={0} isAr={isAr} iconClassName="size-[0.74em]" />
              </p>
              <p className="inline-flex items-center gap-[5px] text-[13px] font-bold text-j2-muted">
                <J2RiyalIcon className="text-ink" />
                <span>{isAr ? "/ شهر" : "/ month"}</span>
              </p>
              <p className="text-[14px] text-ink">
                {isAr
                  ? "اختار الباقة بعد إنشاء المكتب."
                  : "Choose a plan after you create a firm."}
              </p>
            </div>
            <Link href="/setup/account" className="mt-2">
              <J2Button type="button" j2Variant="admin">
                {isAr ? "أنشئ مكتبك" : "Create a firm"}
              </J2Button>
            </Link>
          </div>

          {/* Essential */}
          <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex w-full flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold leading-[33px] text-ink">
                {isAr ? "الأساسية" : "Essential"}
              </h2>
              <p className="text-[14px] text-j2-muted">
                {isAr ? "للمكاتب الصغيرة" : "For small firms"}
              </p>
              <p className="text-[37px] font-bold leading-[51px] text-ink">
                <J2Price
                  amount={essential}
                  isAr={isAr}
                  iconClassName="size-[0.74em]"
                />
              </p>
              <p className="inline-flex items-center gap-[5px] text-[13px] font-bold text-j2-muted">
                <J2RiyalIcon className="text-ink" />
                <span>{isAr ? "/ شهر" : "/ month"}</span>
              </p>
              <p className="text-[14px] font-bold text-ink">
                {isAr ? "3 مقاعد · 50 قضية" : "3 seats · 50 matters"}
              </p>
            </div>
            <Link href="/setup/account" className="mt-2">
              <J2Button type="button">
                {isAr ? "أنشئ مكتبك أولًا" : "Create a firm first"}
              </J2Button>
            </Link>
          </div>

          {/* Professional (Highlighted in Admin Rust) */}
          <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-admin bg-surface p-[24px]">
            <div className="flex w-full flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold leading-[33px] text-admin">
                {isAr ? "الاحترافية" : "Professional"}
              </h2>
              <p className="text-[14px] text-j2-muted">
                {isAr ? "لفرق المحاماة المتنامية" : "For growing law firms"}
              </p>
              <p className="text-[37px] font-bold leading-[51px] text-ink">
                <J2Price
                  amount={professional}
                  isAr={isAr}
                  iconClassName="size-[0.74em]"
                />
              </p>
              <p className="inline-flex items-center gap-[5px] text-[13px] font-bold text-j2-muted">
                <J2RiyalIcon className="text-ink" />
                <span>{isAr ? "/ شهر" : "/ month"}</span>
              </p>
              <p className="text-[14px] font-bold text-ink">
                {isAr ? "12 مقعدًا · 200 قضية" : "12 seats · 200 matters"}
              </p>
            </div>
            <Link href="/setup/account" className="mt-2">
              <J2Button type="button" j2Variant="admin">
                {isAr ? "أنشئ مكتبك أولًا" : "Create a firm first"}
              </J2Button>
            </Link>
          </div>

          {/* Enterprise */}
          <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div className="flex w-full flex-col gap-[10px]">
              <h2 className="text-[24px] font-bold leading-[33px] text-ink">
                {isAr ? "المؤسسات" : "Enterprise"}
              </h2>
              <p className="text-[14px] text-j2-muted">
                {isAr ? "للشركات القانونية" : "For larger firms"}
              </p>
              <p className="text-[37px] font-bold leading-[51px] text-ink">
                {isAr ? "حسب العرض" : "Custom"}
              </p>
              <p className="text-[13px] font-bold text-j2-muted">
                {isAr ? "تسعير مخصص" : "Tailored pricing"}
              </p>
              <p className="text-[14px] font-bold text-ink">
                {isAr ? "مقاعد وحصص حسب الاتفاق" : "Custom seats and limits"}
              </p>
            </div>
            <Link href="/setup/account" className="mt-2">
              <J2Button type="button">
                {isAr ? "ابدأ إعداد المكتب" : "Start firm setup"}
              </J2Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-[8px]">
          <Link href="/admin/plans">
            <J2Button type="button">
              {isAr
                ? "العودة لإدارة الباقات · العرض التجريبي"
                : "Back to plan management · demo"}
            </J2Button>
          </Link>
        </div>
      </div>
    </JourneyShell>
  );
}
