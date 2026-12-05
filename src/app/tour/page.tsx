"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";

export default function ProductTourPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  return (
    <JourneyShell
      backHref="/"
      backLabelAr="رجوع للموقع"
      backLabelEn="Back to site"
    >
      <div className="flex flex-1 flex-col gap-[24px] bg-marketing-cream px-[72px] py-[40px] max-lg:px-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="QADAYANA / PRODUCT TOUR"
          title={
            isAr
              ? "شوف الشغل من وجهة نظر كل دور."
              : "See how each role works."
          }
          subtitle={
            isAr
              ? "جولة ببيانات تجريبية، من غير حساب ومن غير أي وصول لمكاتب حقيقية."
              : "A public tour with sample data. No account or access to real firms."
          }
        />

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {/* 01 Attorney */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-marketing-white p-[24px]">
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12px] font-bold text-marketing-rust">
                01
              </span>
              <h2 className="text-[23px] font-bold text-marketing-charcoal dark:text-ink">
                {isAr ? "المحامي" : "Attorney"}
              </h2>
              <p className="text-[15px] text-marketing-muted dark:text-j2-muted">
                {isAr
                  ? "يتابع القضية والجلسة من الملف نفسه."
                  : "Follow the matter and hearing from the same file."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-marketing-cream p-[14px]">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[15px] font-bold text-marketing-charcoal dark:text-ink">
                  {isAr ? "نزاع عقد توريد" : "Supply agreement dispute"}
                </span>
                <J2Status tone="attention">
                  {isAr ? "قيد المتابعة" : "In progress"}
                </J2Status>
              </div>
              <span className="text-[13px] text-marketing-muted dark:text-j2-muted">
                {isAr ? "جلسة 24 أكتوبر" : "Hearing on 24 Oct"}
              </span>
            </div>
          </div>

          {/* 02 Firm Management */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-marketing-white p-[24px]">
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12px] font-bold text-marketing-rust">
                02
              </span>
              <h2 className="text-[23px] font-bold text-marketing-charcoal dark:text-ink">
                {isAr ? "إدارة المكتب" : "Firm management"}
              </h2>
              <p className="text-[15px] text-marketing-muted dark:text-j2-muted">
                {isAr
                  ? "تراجع توزيع الشغل وتدير وصول الفريق."
                  : "Review workload and manage team access."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-marketing-cream p-[14px]">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[15px] font-bold text-marketing-charcoal dark:text-ink">
                  {isAr ? "أعضاء المكتب" : "Firm members"}
                </span>
                <J2Status tone="attention">
                  {isAr ? "حسابات محمية" : "Protected accounts"}
                </J2Status>
              </div>
              <span className="text-[13px] text-marketing-muted dark:text-j2-muted">
                {isAr ? "إدارة العضويات حسب الدور" : "Role-based membership"}
              </span>
            </div>
          </div>

          {/* 03 Platform Console */}
          <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-marketing-white p-[24px]">
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12px] font-bold text-marketing-rust">
                03
              </span>
              <h2 className="text-[23px] font-bold text-marketing-charcoal dark:text-ink">
                {isAr ? "إدارة المنصة" : "Platform console"}
              </h2>
              <p className="text-[15px] text-marketing-muted dark:text-j2-muted">
                {isAr
                  ? "تتابع مكاتب المحاماة والباقات والصلاحيات العامة."
                  : "Monitor law firms, plans, and platform permissions."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-marketing-cream p-[14px]">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[15px] font-bold text-marketing-charcoal dark:text-ink">
                  {isAr ? "مكاتب المحاماة" : "Law firms"}
                </span>
                <J2Status tone="attention">
                  {isAr ? "حسابات معزولة" : "Isolated tenants"}
                </J2Status>
              </div>
              <span className="text-[13px] text-marketing-muted dark:text-j2-muted">
                {isAr ? "إدارة الباقات دون فتح ملفات المكاتب" : "Plan management without accessing firm files"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-[16px] border border-line bg-marketing-white p-[24px]">
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[24px] font-bold text-marketing-charcoal dark:text-ink">
              {isAr
                ? "جاهز تنشئ مساحة مكتبك؟"
                : "Ready to create your firm workspace?"}
            </h3>
            <p className="text-[14px] text-marketing-muted dark:text-j2-muted">
              {isAr
                ? "اعمل المكتب الأول، وبعدها اختار الخطة. مفيش دفع مسبق."
                : "Create your firm first, then choose a plan. No upfront payment."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/pricing">
              <J2Button type="button">
                {isAr ? "عرض الأسعار" : "View pricing"}
              </J2Button>
            </Link>
            <Link href="/setup/account">
              <J2Button type="button" j2Variant="admin">
                {isAr ? "أنشئ مكتبك" : "Create a firm"}
              </J2Button>
            </Link>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}
