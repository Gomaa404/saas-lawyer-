"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button } from "@/components/shared/Jam3takPrimitives";

export default function TermsOfServicePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  const clauses = [
    {
      titleAr: "1. نطاق استخدام منصة قضايانا",
      titleEn: "1. Scope of Platform License",
      bodyAr:
        "تمنح منصة قضايانا مكتب المحاماة المشترك ترخيصًا غير حصري لاستخدام أدوات إدارة القضايا، الجلسات، المستندات، الموكلين، والتقارير وفق حدود الباقة المختارة.",
      bodyEn:
        "Qadayana grants subscribing law firms a non-exclusive license to use matter, hearing, document, client, and reporting tools according to plan capacity.",
    },
    {
      titleAr: "2. الاشتراكات والفوترة بالريال السعودي",
      titleEn: "2. Subscriptions & Saudi Riyal Billing",
      bodyAr:
        "تُعرض جميع الأسعار بالريال السعودي بدورية شهرية واضحة، مع إمكانية البدء بالباقة المجانية أو الترقية أو طلب عرض مخصص للمكاتب الكبيرة دون التزامات خفية.",
      bodyEn:
        "All plans are billed transparently in Saudi Riyal on a monthly basis, with a card-free Free tier and custom enterprise quotes available.",
    },
    {
      titleAr: "3. مسؤولية الحساب والصلاحيات",
      titleEn: "3. Account Governance & Permissions",
      bodyAr:
        "يتحمل مالك المكتب مسؤولية دعوة المحامين والموظفين وتحديد مستويات الصلاحية والوصول عبر صفحة الأدوار والصلاحيات داخل مساحة المكتب.",
      bodyEn:
        "Firm owners oversee invitations, staff assignments, and permission levels within their dedicated workspace controls.",
    },
    {
      titleAr: "4. مستوى الخدمة والدعم الفني",
      titleEn: "4. Availability & Support SLA",
      bodyAr:
        "تعمل قضايانا على إتاحة الخدمة واستمرارها بكفاءة، مع دعم فني مباشر عبر مركز خدمة العملاء والرد على التذاكر المسجلة وفق اتفاقية مستوى الخدمة.",
      bodyEn:
        "Qadayana commits to reliable uptime backed by direct customer care through our ticketing portal.",
    },
  ];

  return (
    <PublicSiteShell activeNav="terms">
      <section className="w-full bg-gradient-to-b from-[#0b2925] to-[#0f3d37] px-[80px] pb-[48px] pt-[128px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-[10px]">
          <span className="font-latin text-[12px] font-bold text-[#72dec8]">
            TERMS OF SERVICE · QADAYANA 2026
          </span>
          <h1 className="text-[36px] font-bold max-sm:text-[26px]">
            {isAr
              ? "اتفاقية الاستخدام والشروط والأحكام"
              : "Terms of Use & Service Agreement"}
          </h1>
          <p className="text-[14px] text-[#cbe5df]">
            {isAr
              ? "الشروط المنظمة لاشتراك واستخدام منصة قضايانا لإدارة مكاتب المحاماة."
              : "Governing terms for subscribing and operating law firms on Qadayana."}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1000px] flex-col gap-[18px] px-[32px] py-[44px] max-sm:px-[16px]">
        {clauses.map((cl) => (
          <div
            key={cl.titleAr}
            className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[24px]"
          >
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? cl.titleAr : cl.titleEn}
            </h2>
            <p className="text-[14px] leading-[1.75] text-j2-muted">
              {isAr ? cl.bodyAr : cl.bodyEn}
            </p>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-[12px] pt-[8px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/privacy">
              <J2Button type="button">
                {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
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
          <Link href="/pricing">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "استعراض الباقات" : "Explore pricing"}
            </J2Button>
          </Link>
        </div>
      </section>
    </PublicSiteShell>
  );
}
