"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button, J2PageHeader } from "@/components/shared/Jam3takPrimitives";
import {
  BarChart3Icon,
  BookOpenIcon,
  BriefcaseIcon,
  CalendarClockIcon,
  FileTextIcon,
  ScaleIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";

export default function SystemGuidePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  const modules = [
    {
      href: "/firm",
      icon: BriefcaseIcon,
      num: "01",
      titleAr: "مساحة المكتب ولوحة الرئيسية",
      titleEn: "Firm Workspace & Home",
      descAr:
        "نقطة الانطلاق اليومية لإدارة مكتب المحاماة؛ تضم المؤشرات الفورية، الرسوم البيانية، وتنبيهات الجلسات.",
      descEn:
        "Daily operations center featuring live KPIs, workload charts, and upcoming court alerts.",
    },
    {
      href: "/firm/matters",
      icon: ScaleIcon,
      num: "02",
      titleAr: "إدارة القضايا والمرافعات",
      titleEn: "Matters Management",
      descAr:
        "سجل موحّد للقضايا مع البحث الفوري، الفلاتر المتقدمة، المسارات الإرشادية لإضافة قضية جديدة، وسلة المهملات.",
      descEn:
        "Unified case registry with search, advanced filtering, guided creation dialogs, and archive controls.",
    },
    {
      href: "/firm/hearings",
      icon: CalendarClockIcon,
      num: "03",
      titleAr: "الجلسات والمواعيد",
      titleEn: "Hearings & Schedule",
      descAr:
        "ربط كل جلسة بقضيتها وبالمحكمة والوقت بدقة، مع دعم التقويم الميلادي والهجري وتوقيت السعودية ومصر وبريطانيا.",
      descEn:
        "Link hearings directly to courts and matters with Hijri & Gregorian calendars and regional clocks.",
    },
    {
      href: "/firm/documents",
      icon: FileTextIcon,
      num: "04",
      titleAr: "المستندات والملفات القانونية",
      titleEn: "Legal Documents",
      descAr:
        "تنظيم العقود والمذكرات وملفات القضايا مع حالات المراجعة أو المشاركة المباشرة.",
      descEn:
        "Organize contracts, pleadings, and attachments with clear review vs. approved statuses.",
    },
    {
      href: "/firm/analytics",
      icon: BarChart3Icon,
      num: "05",
      titleAr: "الإحصائيات والتقارير",
      titleEn: "Analytics & Reporting",
      descAr:
        "رسوم بيانية تفاعلية لنسب القضايا وتوزيع أعباء المحامين ومؤشرات الإنجاز الشهرية.",
      descEn:
        "Interactive charts showing case ratios, attorney workloads, and monthly completion trends.",
    },
    {
      href: "/lawyer",
      icon: UsersIcon,
      num: "06",
      titleAr: "صفحة المحامي المستقلة",
      titleEn: "Individual Lawyer Space",
      descAr:
        "واجهة مخصصة لكل محامٍ لمتابعة القضايا المسندة إليه وجلساته وموكليه ومستنداته مباشرة.",
      descEn:
        "Focused view for attorneys covering assigned matters, hearings, clients, and files.",
    },
    {
      href: "/firm/permissions",
      icon: ShieldCheckIcon,
      num: "07",
      titleAr: "الأدوار والصلاحيات وحماية الفريق",
      titleEn: "Roles, Permissions & Guards",
      descAr:
        "تحكم كامل في صلاحيات المحامين والموظفين والموكلين وحماية العضويات داخل مساحة مكتبك.",
      descEn:
        "Full control over attorney, staff, and client permissions within your firm workspace.",
    },
    {
      href: "/support",
      icon: BookOpenIcon,
      num: "08",
      titleAr: "الدعم الفني وخدمة العملاء",
      titleEn: "Technical Support & Care",
      descAr:
        "مركز متابعة التذاكر، استفسارات الترقية، ومساعدة فرق المكاتب على الإعداد والتشغيل.",
      descEn:
        "Dedicated ticket hub for onboarding assistance, billing inquiries, and technical help.",
    },
  ];

  return (
    <PublicSiteShell activeNav="guide">
      <section className="w-full bg-gradient-to-b from-[#0b2925] to-[#0f3d37] px-[80px] pb-[56px] pt-[132px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[14px]">
          <span className="inline-flex w-fit items-center rounded-full bg-[#d4f1ea] px-[14px] py-[4px] text-[12px] font-bold text-[#0e6b5e]">
            {isAr ? "دليل قضايانا الكامل" : "QADAYANA SYSTEM GUIDE"}
          </span>
          <h1 className="text-[40px] font-bold leading-[1.3] max-sm:text-[30px]">
            {isAr
              ? "دليل التشغيل والعمل على منصة قضايانا"
              : "Operating Guide for the Qadayana Platform"}
          </h1>
          <p className="max-w-[680px] text-[16px] leading-[1.7] text-[#cbe5df]">
            {isAr
              ? "تعرّف على كل أقسام المنصة وكيفية الانتقال بين مساحة المكتب، صفحة المحامي، الإحصائيات، وإدارة الصلاحيات."
              : "Explore every module and understand how workflows connect across the Firm Workspace, Lawyer Space, Analytics, and Permissions."}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] px-[80px] py-[48px] max-xl:px-[32px] max-sm:px-[16px]">
        <J2PageHeader
          title={isAr ? "أدلة الأقسام والمسارات" : "Module Walkthroughs"}
          subtitle={
            isAr
              ? "استعرض تفاصيل كل قسم أو انتقل مباشرة لبدء إنشاء مكتبك."
              : "Explore every module and start your firm workspace."
          }
          action={
            <div className="flex flex-wrap gap-[8px]">
              <Link href="/sign-in">
                <J2Button type="button">{isAr ? "تسجيل الدخول" : "Sign in"}</J2Button>
              </Link>
              <Link href="/setup/account">
                <J2Button type="button" j2Variant="firm">
                  {isAr ? "ابدأ التجربة الآن" : "Start workspace"}
                </J2Button>
              </Link>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => {
            const IconComp = m.icon;
            return (
              <Link
                key={m.href}
                href="/setup/account"
                className="group flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-surface p-[22px] transition-all hover:-translate-y-0.5 hover:border-firm hover:shadow-md"
              >
                <div className="flex flex-col gap-[10px]">
                  <div className="flex items-center justify-between">
                    <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-firm-soft text-firm">
                      <IconComp className="size-5" />
                    </span>
                    <span className="font-latin text-[12px] font-bold text-j2-muted">
                      {m.num}
                    </span>
                  </div>
                  <h2 className="text-[17px] font-bold text-ink transition-colors group-hover:text-firm">
                    {isAr ? m.titleAr : m.titleEn}
                  </h2>
                  <p className="text-[13px] leading-[1.65] text-j2-muted">
                    {isAr ? m.descAr : m.descEn}
                  </p>
                </div>
                <span className="text-[12px] font-bold text-firm">
                  {isAr ? "ابدأ مع قضايانا ←" : "Start with Qadayana →"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </PublicSiteShell>
  );
}
