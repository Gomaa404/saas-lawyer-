"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button, J2Status } from "@/components/shared/Jam3takPrimitives";

export default function ProductTourPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  return (
    <PublicSiteShell>
      <section className="w-full bg-gradient-to-b from-[#0b2925] to-[#0f3d37] px-[80px] py-[56px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[14px]">
          <span className="inline-flex w-fit items-center rounded-full bg-[#d4f1ea] px-[14px] py-[4px] text-[12px] font-bold text-[#0e6b5e]">
            {isAr ? "جولة تفاعلية في قضايانا" : "QADAYANA PRODUCT TOUR"}
          </span>
          <h1 className="text-[40px] font-bold leading-[1.3] max-sm:text-[30px]">
            {isAr
              ? "استعرض العمل القانوني من منظور كل دور في مكتبك"
              : "See how every role in your law firm works"}
          </h1>
          <p className="max-w-[680px] text-[16px] leading-[1.7] text-[#cbe5df]">
            {isAr
              ? "جولة توضيحية ببيانات نموذجية تعرض تجربة المحامي وإدارة المكتب والتقارير قبل إنشاء حسابك."
              : "A guided tour with sample data showcasing the attorney, firm owner, and analytics experience."}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[80px] py-[48px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {/* 01 Attorney */}
          <div className="flex flex-col justify-between gap-[16px] rounded-[16px] border border-[#dce6e4] bg-white p-[24px] dark:border-line dark:bg-surface">
            <div className="flex flex-col gap-[8px]">
              <span className="font-latin text-[12px] font-bold text-firm">
                01
              </span>
              <h2 className="text-[22px] font-bold text-[#161b26] dark:text-ink">
                {isAr ? "بوابة المحامي" : "Attorney workspace"}
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "يتابع المحامي قضاياه المسندة وجلساته وموكليه ومستنداته من شاشة مركّزة."
                  : "Follow assigned matters, court hearings, clients, and case files from one focused view."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-[#f4f8f7] p-[14px] dark:bg-raised">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[14px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? "نزاع عقد توريد" : "Supply agreement dispute"}
                </span>
                <J2Status tone="attention">
                  {isAr ? "قيد المتابعة" : "In progress"}
                </J2Status>
              </div>
              <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr ? "جلسة 24 أكتوبر · المحكمة التجارية" : "Hearing on 24 Oct · Commercial Court"}
              </span>
            </div>
          </div>

          {/* 02 Firm Management */}
          <div className="flex flex-col justify-between gap-[16px] rounded-[16px] border border-[#dce6e4] bg-white p-[24px] dark:border-line dark:bg-surface">
            <div className="flex flex-col gap-[8px]">
              <span className="font-latin text-[12px] font-bold text-firm">
                02
              </span>
              <h2 className="text-[22px] font-bold text-[#161b26] dark:text-ink">
                {isAr ? "إدارة المكتب والفريق" : "Firm management & team"}
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "تراجع توزيع القضايا بين المحامين وتضبط صلاحيات الموظفين والموكلين."
                  : "Monitor caseload distribution and govern staff and client access inside the firm."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-[#f4f8f7] p-[14px] dark:bg-raised">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[14px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? "أعضاء المكتب" : "Firm members"}
                </span>
                <J2Status tone="positive">
                  {isAr ? "حماية العضوية" : "Protected accounts"}
                </J2Status>
              </div>
              <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr ? "صلاحيات مخصصة حسب الدور" : "Role-based team access"}
              </span>
            </div>
          </div>

          {/* 03 Analytics & Billing */}
          <div className="flex flex-col justify-between gap-[16px] rounded-[16px] border border-[#dce6e4] bg-white p-[24px] dark:border-line dark:bg-surface">
            <div className="flex flex-col gap-[8px]">
              <span className="font-latin text-[12px] font-bold text-firm">
                03
              </span>
              <h2 className="text-[22px] font-bold text-[#161b26] dark:text-ink">
                {isAr ? "الإحصائيات والفوترة" : "Analytics & billing"}
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "متابعة مؤشرات الإنجاز، سعة الباقة الحالية، والفواتير ضمن مساحة المكتب."
                  : "Track KPI completion rates, live plan quotas, and invoices inside your workspace."}
              </p>
            </div>
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-[#f4f8f7] p-[14px] dark:bg-raised">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="text-[14px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? "مؤشرات الأداء" : "Live KPIs & quotas"}
                </span>
                <J2Status tone="positive">
                  {isAr ? "مساحة معزولة" : "Isolated firm"}
                </J2Status>
              </div>
              <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr ? "رسوم بيانية تفاعلية وتقارير دورية" : "Interactive charts & periodic reports"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[16px] rounded-[16px] border border-[#dce6e4] bg-white p-[28px] dark:border-line dark:bg-surface">
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[22px] font-bold text-[#161b26] dark:text-ink">
              {isAr
                ? "جاهز لإنشاء مساحة مكتبك القانوني؟"
                : "Ready to create your firm workspace?"}
            </h3>
            <p className="text-[14px] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "ابدأ بإنشاء حساب المكتب مجانًا ثم اختر الباقة المناسبة لفريقك."
                : "Create your firm workspace free, then choose the plan that fits your team."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/pricing">
              <J2Button type="button">
                {isAr ? "مقارنة الباقات" : "Compare plans"}
              </J2Button>
            </Link>
            <Link href="/setup/account">
              <J2Button type="button" j2Variant="firm">
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </J2Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicSiteShell>
  );
}
