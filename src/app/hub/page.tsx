"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button } from "@/components/shared/Jam3takPrimitives";

const ENTRY_POINTS = [
  {
    num: "01",
    href: "/",
    titleAr: "الموقع الرئيسي",
    titleEn: "Public site & pricing",
    descAr: "إنشاء المكتب واختيار الباقة",
    descEn: "Firm onboarding and public plan comparison",
  },
  {
    num: "02",
    href: "/sign-in",
    titleAr: "الدخول المشترك",
    titleEn: "Shared sign-in",
    descAr: "حساب واحد بصلاحيات مختلفة",
    descEn: "One sign-in routing to each role workspace",
  },
  {
    num: "03",
    href: "/firm",
    titleAr: "مساحة المكتب",
    titleEn: "Firm workspace",
    descAr: "قضايا وفوترة وفريق عمل",
    descEn: "Matters, hearings, documents, billing & team",
  },
  {
    num: "04",
    href: "/admin",
    titleAr: "إدارة قضايانا",
    titleEn: "Platform console",
    descAr: "المكاتب والتسعير والصلاحيات",
    descEn: "Law firms, pricing publishing & permissions",
  },
  {
    num: "05",
    href: "/lawyer",
    titleAr: "صفحة المحامي",
    titleEn: "Lawyer space",
    descAr: "قضايا وموكلو وجلسات المحامي منفردة",
    descEn: "Isolated workspace for an individual attorney",
  },
  {
    num: "06",
    href: "/firm/matters",
    titleAr: "مختبر الجداول وحماية الأعضاء",
    titleEn: "Pattern lab & member guards",
    descAr: "البحث والفلاتر والترقيم وحماية العضوية",
    descEn: "Debounced search, filters, trash & member protection",
  },
];

export default function HubPage() {
  const { state, resetDemoState } = useAppStore();
  const isAr = state.locale === "ar";

  return (
    <JourneyShell showThemeToggle backHref="/" backLabelAr="الموقع الرئيسي" backLabelEn="Main site">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[20px] p-[32px] max-sm:p-[16px]">
        <div className="flex flex-col gap-[6px] rounded-[20px] bg-firm-hero p-[26px]">
          <p
            dir="ltr"
            className="font-latin text-start text-[13px] font-semibold leading-[19px] text-hero-muted"
          >
            QADAYANA &nbsp;/&nbsp; APPROVED DESIGN
          </p>
          <h1 className="text-[46px] font-bold leading-[65px] text-on-hero max-sm:text-[32px] max-sm:leading-[42px]">
            {isAr ? "قضايانا · النظام المعتمد" : "Qadayana · Approved System"}
          </h1>
          <p className="text-[19px] leading-[27px] text-hero-muted max-sm:text-[16px]">
            {isAr
              ? "نسخة واحدة تجمع تجربة الموقع ولوحة مكاتب المحاماة ولوحة الإدارة وصفحة المحامي، مع نظام التصميم والتحقق من الفورم."
              : "Unified Next.js implementation covering Public site, Onboarding, Law firm dashboard, Platform admin, and Lawyer workspace."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
          {ENTRY_POINTS.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="flex flex-col gap-[4px] rounded-[12px] border border-line bg-surface p-[15px] transition-colors hover:bg-raised"
            >
              <span
                dir="ltr"
                className="font-latin text-start text-[12px] font-semibold leading-[17px] text-admin"
              >
                {item.num}
              </span>
              <span className="text-[18px] font-bold leading-[26px] text-ink">
                {isAr ? item.titleAr : item.titleEn}
              </span>
              <span className="text-[13px] leading-[19px] text-j2-muted">
                {isAr ? item.descAr : item.descEn}
              </span>
            </Link>
          ))}
        </div>

        {/* Design System Tokens Preview (60:342) */}
        <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
          <div className="flex flex-wrap items-center justify-between gap-[12px]">
            <div>
              <h2 className="text-[21px] font-bold text-ink">
                {isAr ? "نظام التصميم · Qadayana 02" : "Design System · Qadayana 02"}
              </h2>
              <p className="text-[13px] text-j2-muted">
                Display 48 / Page 36 / Section 20 / Body 15 / Label 12 · Radius 12 / 16 / 24 / 99px
              </p>
            </div>
            <J2Button type="button" onClick={resetDemoState}>
              {isAr ? "إعادة ضبط البيانات التجريبية" : "Reset demo state"}
            </J2Button>
          </div>
          <div className="grid grid-cols-2 gap-[8px] sm:grid-cols-6">
            {[
              { name: "Canvas", cls: "bg-canvas" },
              { name: "Ink", cls: "bg-ink" },
              { name: "Firm", cls: "bg-firm" },
              { name: "Admin", cls: "bg-admin" },
              { name: "Success", cls: "bg-success" },
              { name: "Critical", cls: "bg-critical" },
            ].map((sw) => (
              <div key={sw.name} className="flex flex-col gap-[5px]">
                <div className={`h-[38px] w-full rounded-[8px] border border-line ${sw.cls}`} />
                <span className="text-[12px] font-medium text-j2-muted">{sw.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}
