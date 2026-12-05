"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button } from "@/components/shared/Jam3takPrimitives";

export default function PrivacyPolicyPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  const sections = [
    {
      titleAr: "1. سرية بيانات القضايا والموكلين",
      titleEn: "1. Confidentiality of Matters & Clients",
      bodyAr:
        "تلتزم منصة قضايانا بأعلى معايير الخصوصية وسرية المهن القانونية، وتظل جميع ملفات القضايا، الجلسات، والمستندات ملكًا حصريًا لمكتب المحاماة دون أي اطلاع خارجي.",
      bodyEn:
        "Qadayana adheres to strict legal-practice confidentiality standards. All case files, hearings, and documents remain exclusively owned by the law firm.",
    },
    {
      titleAr: "2. عزل مساحات العمل لكل مكتب",
      titleEn: "2. Tenant & Workspace Isolation",
      bodyAr:
        "يعمل كل مكتب محاماة في نطاق معزول بصلاحيات مستقلة للمحامين وفريق العمل؛ ولا يُسمح بالوصول إلى المحتوى التفصيلي للقضايا إلا لأعضاء المكتب المخوّلين وفق صلاحياتهم.",
      bodyEn:
        "Every law firm operates within an isolated workspace with role-based boundaries strictly limited to authorized firm members.",
    },
    {
      titleAr: "3. الامتثال لنظام حماية البيانات الشخصية (PDPL)",
      titleEn: "3. Saudi Personal Data Protection Compliance",
      bodyAr:
        "تُعالج البيانات وفق ضوابط نظام حماية البيانات الشخصية في المملكة العربية السعودية مع التشفير أثناء النقل والتخزين وحفظ سجلات الوصول.",
      bodyEn:
        "Personal and professional data is processed in alignment with Saudi PDPL safeguards, utilizing encryption in transit and at rest.",
    },
    {
      titleAr: "4. حقوق الوصول والتعديل والحذف",
      titleEn: "4. Access, Correction & Deletion Rights",
      bodyAr:
        "يحق لمالك المكتب المخوّل طلب تصدير بيانات المكتب أو تعديلها أو حذف الحساب نهائيًا عبر التواصل المباشر مع فريق خدمة العملاء.",
      bodyEn:
        "Authorized firm owners may export records, update workspace details, or request account deletion through our support channel.",
    },
  ];

  return (
    <PublicSiteShell activeNav="privacy">
      <section className="w-full bg-gradient-to-b from-[#0b2925] to-[#0f3d37] px-[80px] pb-[48px] pt-[128px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-[10px]">
          <span className="font-latin text-[12px] font-bold text-[#72dec8]">
            PRIVACY POLICY · QADAYANA 2026
          </span>
          <h1 className="text-[36px] font-bold max-sm:text-[26px]">
            {isAr ? "سياسة الخصوصية وحماية البيانات" : "Privacy Policy"}
          </h1>
          <p className="text-[14px] text-[#cbe5df]">
            {isAr
              ? "آخر تحديث: 5 ديسمبر 2026 · منصة قضايانا السحابية لإدارة مكاتب المحاماة"
              : "Last updated: December 5, 2026 · Qadayana Cloud Law Firm Platform"}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1000px] flex-col gap-[18px] px-[32px] py-[44px] max-sm:px-[16px]">
        {sections.map((sec) => (
          <div
            key={sec.titleAr}
            className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[24px]"
          >
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? sec.titleAr : sec.titleEn}
            </h2>
            <p className="text-[14px] leading-[1.75] text-j2-muted">
              {isAr ? sec.bodyAr : sec.bodyEn}
            </p>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-[12px] pt-[8px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/terms">
              <J2Button type="button">
                {isAr ? "اتفاقية الاستخدام" : "Terms of Use"}
              </J2Button>
            </Link>
            <Link href="/help">
              <J2Button type="button">
                {isAr ? "مركز المساعدة" : "Help Center"}
              </J2Button>
            </Link>
            <Link href="/complaints">
              <J2Button type="button">
                {isAr ? "منصة الشكاوى" : "Complaints"}
              </J2Button>
            </Link>
          </div>
          <Link href="/support">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "تواصل مع مسؤول الخصوصية" : "Contact support"}
            </J2Button>
          </Link>
        </div>
      </section>
    </PublicSiteShell>
  );
}
