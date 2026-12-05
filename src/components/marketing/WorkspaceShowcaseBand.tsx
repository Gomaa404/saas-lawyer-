"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import {
  BarChart3Icon,
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  FileTextIcon,
  MoonIcon,
  PaletteIcon,
  ScaleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
} from "lucide-react";

type MockPreviewVariant =
  | "dark-matters"
  | "dark-lawyer"
  | "dark-analytics"
  | "dark-hearings";

interface ScreenSlideCard {
  id: string;
  src?: string;
  darkMock?: MockPreviewVariant;
  tone: "light" | "dark";
  titleAr: string;
  titleEn: string;
  tagAr: string;
  tagEn: string;
  descAr: string;
  descEn: string;
}

const HORIZONTAL_ROW_A: ScreenSlideCard[] = [
  {
    id: "dash-dark",
    src: "/assets/site-screens/dark-mode.png",
    tone: "dark",
    titleAr: "الوضع الداكن للوحة المكتب",
    titleEn: "Dark Mode Firm Home",
    tagAr: "مظهر ليلي",
    tagEn: "Dark UI",
    descAr: "مؤشرات المكتب والرسوم البيانية في الوضع الداكن المريح للعين",
    descEn: "Executive KPIs and live charts in comfortable dark mode",
  },
  {
    id: "matters-light",
    src: "/assets/site-screens/firm-matters.png",
    tone: "light",
    titleAr: "سجل القضايا التفصيلي",
    titleEn: "Matters Registry",
    tagAr: "بحث ومعاينة",
    tagEn: "Search & Preview",
    descAr: "معاينة وتعديل فوري وملف قضية مستقل مع الأرشفة",
    descEn: "Instant row preview, inline edits, and archive trash",
  },
  {
    id: "matters-dark",
    darkMock: "dark-matters",
    tone: "dark",
    titleAr: "إدارة القضايا · الوضع الداكن",
    titleEn: "Matters · Dark Edition",
    tagAr: "الوضع الليلي",
    tagEn: "Night Mode",
    descAr: "متابعة القضايا والأولويات وحالات الجلسات بتباين ليلي دقيق",
    descEn: "Track active litigation statuses in crisp high-contrast dark mode",
  },
  {
    id: "docs-light",
    src: "/assets/site-screens/firm-documents.png",
    tone: "light",
    titleAr: "أرشيف المستندات",
    titleEn: "Document Repository",
    tagAr: "ملفات معتمدة",
    tagEn: "Approved Files",
    descAr: "تنظيم المذكرات والعقود وربطها بالقضايا والموكلين",
    descEn: "Organize briefs and contracts linked to every case",
  },
  {
    id: "lawyer-dark",
    darkMock: "dark-lawyer",
    tone: "dark",
    titleAr: "صفحة المحامي · الوضع الداكن",
    titleEn: "Lawyer Space · Dark Mode",
    tagAr: "عزل المحامي",
    tagEn: "Isolated Dark",
    descAr: "قضايا المحامي وموكلوه وجلساته معزولة بواجهة ليلية هادئة",
    descEn: "Isolated attorney caseload, clients, and schedule in dark UI",
  },
  {
    id: "lawyers-light",
    src: "/assets/site-screens/firm-lawyers.png",
    tone: "light",
    titleAr: "فريق المحامين والموكلون",
    titleEn: "Lawyers & Clients",
    tagAr: "ملفات مستقلة",
    tagEn: "Dedicated Profiles",
    descAr: "دليل متكامل للمحامين والموكلين وحالات النشاط",
    descEn: "Complete directory with active toggles & detail views",
  },
];

const HORIZONTAL_ROW_B: ScreenSlideCard[] = [
  {
    id: "analytics-dark",
    darkMock: "dark-analytics",
    tone: "dark",
    titleAr: "التقارير والتحليلات الداكنة",
    titleEn: "Analytics · Dark Mode",
    tagAr: "مؤشرات ليلية",
    tagEn: "Dark Charts",
    descAr: "رسوم بيانية متقدمة لأداء القضايا وتوزيع أعباء الفريق",
    descEn: "Interactive night-mode charts for caseload ratios & team load",
  },
  {
    id: "hearings-light",
    src: "/assets/site-screens/firm-hearings.png",
    tone: "light",
    titleAr: "الجلسات والمحاكم",
    titleEn: "Hearings Calendar",
    tagAr: "هجري وميلادي",
    tagEn: "Hijri & Gregorian",
    descAr: "تأكيد حضور الجلسات وربطها مباشرة بملف القضية",
    descEn: "Confirm court attendance and link directly to matters",
  },
  {
    id: "hearings-dark",
    darkMock: "dark-hearings",
    tone: "dark",
    titleAr: "مواعيد الجلسات · الوضع الداكن",
    titleEn: "Hearings · Dark Mode",
    tagAr: "توقيت متعدد",
    tagEn: "World Clocks",
    descAr: "متابعة مواعيد الجلسات والتقويم الهجري والميلادي ليلًا",
    descEn: "Monitor court calendar, Hijri dates, and regional time zones",
  },
  {
    id: "billing-light",
    src: "/assets/site-screens/firm-billing.png",
    tone: "light",
    titleAr: "الاشتراكات والفوترة",
    titleEn: "Billing & Quotas",
    tagAr: "متابعة فورية",
    tagEn: "Live Balance",
    descAr: "عرض الباقة الحالية والاستهلاك المتبقي من الشريط العلوي",
    descEn: "Inspect active plan limits right from the top navbar",
  },
  {
    id: "home-dark-real",
    src: "/assets/site-screens/dark-mode.png",
    tone: "dark",
    titleAr: "شاشة المكتب الكاملة داكنة",
    titleEn: "Full Dark Dashboard",
    tagAr: "لقطة فعلية",
    tagEn: "Live Dark UI",
    descAr: "تجربة داكنة شاملة للشريط العلوي والسايد بار والبطاقات",
    descEn: "Complete dark theme across navbar, sidebar, and analytics",
  },
  {
    id: "billing-light",
    src: "/assets/site-screens/firm-billing.png",
    tone: "light",
    titleAr: "إدارة اشتراك المكتب والفوترة",
    titleEn: "Firm Billing & Subscription",
    tagAr: "الباقات والترقية",
    tagEn: "Billing Hub",
    descAr: "متابعة الباقة الحالية، السعة المستهلكة، والترقية بالريال السعودي",
    descEn: "Track current package limits, usage meters, and SAR billing",
  },
];

type AdvantageCategory = "all" | "legal" | "team" | "management";

interface FirmAdvantageItem {
  id: string;
  category: Exclude<AdvantageCategory, "all">;
  icon: React.ComponentType<{ className?: string }>;
  darkAccent?: boolean;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  pointsAr: string[];
  pointsEn: string[];
}

const FIRM_ADVANTAGES: FirmAdvantageItem[] = [
  {
    id: "adv-home",
    category: "management",
    icon: BarChart3Icon,
    darkAccent: true,
    titleAr: "لوحة رئيسية تنفيذية ومؤشر الباقة",
    titleEn: "Executive Home & Plan Monitor",
    descAr:
      "أول ما يفتح المكتب يبدأ بمؤشرات القضايا المفتوحة والجلسات المجدولة ومعدل الإنجاز والملفات قيد المراجعة مع متابعة حدود الباقة من الشريط العلوي.",
    descEn:
      "Launch directly into open matters, scheduled hearings, completion ratios, and a live plan-quota popover in the top navbar.",
    pointsAr: ["4 بطاقات KPI مباشرة بعد العنوان", "تفاصيل استهلاك الباقة لحظيًا"],
    pointsEn: ["4 KPI cards directly under header", "Live plan usage popover"],
  },
  {
    id: "adv-matters",
    category: "legal",
    icon: ScaleIcon,
    titleAr: "ملفات القضايا المتكاملة والترقيم الذكي",
    titleEn: "Full Case Files & Smart Tables",
    descAr:
      "جداول احترافية ببحث فوري وفلترة ومعاينة كاملة، وتعديل، وحذف مع التأكيد، أو نقل لسلة المهملات مع استعادة كاملة.",
    descEn:
      "Rich searchable tables with instant modal preview, inline editing, safe trash restore, and centered pagination.",
    pointsAr: ["معاينة وتعديل وحذف في كل صف", "صفحة تفصيلية خاصة لكل قضية"],
    pointsEn: ["Preview, edit, delete row actions", "Dedicated page per matter"],
  },
  {
    id: "adv-hearings",
    category: "legal",
    icon: CalendarClockIcon,
    darkAccent: true,
    titleAr: "جدول الجلسات والتقويم الهجري والميلادي",
    titleEn: "Hearings & Dual Calendars",
    descAr:
      "تأكيد الجلسات ومواعيد المحاكم، مع أداة تقويم هجري وميلادي وتوقيت السعودية ومصر ولندن مباشرة من الناف بار.",
    descEn:
      "Track chamber hearings alongside live Hijri & Gregorian dates and multi-country clocks right in the top bar.",
    pointsAr: ["ربط كل جلسة بالقضية والمحكمة", "تأكيد حضور الجلسات بضغطة واحدة"],
    pointsEn: ["Direct court & matter linking", "One-click hearing confirmation"],
  },
  {
    id: "adv-docs",
    category: "legal",
    icon: FileTextIcon,
    titleAr: "أرشفة المستندات وحالات الاعتماد",
    titleEn: "Legal Archive & Approval Flow",
    descAr:
      "تنظيم لوائح الدعوى، العقود، وإشعارات الجلسات حسب القضية والموكل مع تمييز واضح للمعتمد وقيد المراجعة.",
    descEn:
      "Categorize contracts, pleadings, and notices per matter with crisp Approved vs. In-review tracking.",
    pointsAr: ["إضافة ومعاينة وتحديث حالة الملف", "ربط تلقائي بملفات القضايا والموكلين"],
    pointsEn: ["Create, preview & toggle review state", "Linked to matters and clients"],
  },
  {
    id: "adv-clients",
    category: "team",
    icon: Building2Icon,
    darkAccent: true,
    titleAr: "ملفات الموكلين داخل المكتب فقط",
    titleEn: "In-Firm Client Files",
    descAr:
      "لكل موكل صفحة خاصة تعرض جميع قضاياه وجلساته ومستنداته والمحامين المكلّفين به، مع التحكم الكامل بحالة النشاط.",
    descEn:
      "Dedicated firm profile per client aggregating matters, hearings, documents, and assigned lawyers cleanly.",
    pointsAr: ["سجل خاص لكل موكل دون أي تعقيد", "تبديل مباشر بين نشط وغير نشط"],
    pointsEn: ["Dedicated detail page per client", "Instant active/inactive control"],
  },
  {
    id: "adv-lawyer-space",
    category: "team",
    icon: BriefcaseIcon,
    titleAr: "عزل كامل لمساحة كل محامٍ",
    titleEn: "Isolated Per-Attorney Workspace",
    descAr:
      "كل محامٍ في المكتب يمتلك صفحته المستقلة التي تعرض قضاياه فقط، وموكليه وجلساته ومستنداته فقط، مع تبديل سريع لمشرف المكتب.",
    descEn:
      "Every attorney gets an isolated caseload workspace listing only their matters, clients, hearings, and files.",
    pointsAr: ["عزل بيانات كل محامٍ عن البقية", "ملف تعريفي خاص لكل محامٍ بالمكتب"],
    pointsEn: ["Strict per-attorney caseload isolation", "Dynamic attorney profile page"],
  },
  {
    id: "adv-staff-roles",
    category: "team",
    icon: UsersIcon,
    darkAccent: true,
    titleAr: "طاقم العمل وحماية العضويات والصلاحيات",
    titleEn: "Staff, Permissions & Member Guards",
    descAr:
      "إدارة الموظفين الإداريين وتحديد صلاحيات التحديث وحماية مالك المكتب والعضويات الأساسية من الحذف غير المقصود.",
    descEn:
      "Govern administrative staff, role permissions, and safeguard firm owners from accidental removal.",
    pointsAr: ["فصل دقيق لصلاحيات الموظفين", "مفاتيح تحكم فورية وآمنة"],
    pointsEn: ["Explicit staff role boundaries", "Protected owner & member guards"],
  },
  {
    id: "adv-analytics",
    category: "management",
    icon: SparklesIcon,
    titleAr: "تقارير وتحليلات الأداء القانوني",
    titleEn: "Legal Workload Analytics",
    descAr:
      "رسوم بيانية تفاعلية لنمو القضايا، توزيع التخصصات القانونية، الأولويات، ونسب إنجاز الفريق.",
    descEn:
      "Interactive visual breakdowns for monthly intake, legal practice splits, priorities, and team throughput.",
    pointsAr: ["مقارنة القضايا المفتوحة بالمنجزة", "توزيع العبء على كل محامٍ"],
    pointsEn: ["Opened vs. resolved trend charts", "Per-attorney caseload ratios"],
  },
  {
    id: "adv-branding",
    category: "management",
    icon: PaletteIcon,
    darkAccent: true,
    titleAr: "الوضع الداكن، هوية المكتب والفوترة",
    titleEn: "Dark Mode, Branding & Billing",
    descAr:
      "تبديل كامل للوضع الداكن، رفع شعار مكتبك وتخصيص الألوان، وإدارة خطط الاشتراك والترقية بالريال السعودي.",
    descEn:
      "Full dark theme parity, custom firm logo and accents, and transparent SAR subscription management.",
    pointsAr: ["وضع نهاري ووضع داكن متكامل", "شعار وهوية خاصة بمكتبك فورًا"],
    pointsEn: ["Seamless Light & Dark mode", "Instant custom logo & accent"],
  },
];

function DarkModeMockScreen({
  variant,
  isAr,
}: {
  variant: MockPreviewVariant;
  isAr: boolean;
}) {
  if (variant === "dark-matters") {
    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="flex size-full flex-col justify-between bg-[#0f1c1a] p-[10px] text-[#e6f3f0]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-[6px]">
          <span className="text-[10px] font-bold text-[#72dec8]">
            {isAr ? "قضاياي المفتوحة · 12" : "Open Matters · 12"}
          </span>
          <span className="rounded bg-[#153530] px-[6px] py-[1px] font-latin text-[8px] font-bold text-[#72dec8]">
            C-2418
          </span>
        </div>
        <div className="flex flex-col gap-[5px]">
          {[
            { code: "C-2418", labelAr: "نزاع عقد توريد تجاري", labelEn: "Supply dispute", pillAr: "قيد المتابعة", pillEn: "Active" },
            { code: "C-2414", labelAr: "لائحة التزامات مالية", labelEn: "Obligations brief", pillAr: "جلسة قادمة", pillEn: "Scheduled" },
            { code: "C-2409", labelAr: "اعتراض قرار إداري", labelEn: "Admin appeal", pillAr: "عاجلة", pillEn: "Urgent" },
          ].map((row) => (
            <div
              key={row.code}
              className="flex items-center justify-between rounded-[6px] border border-white/8 bg-[#152825] px-[8px] py-[5px]"
            >
              <span className="truncate text-[9px] font-semibold">
                {isAr ? row.labelAr : row.labelEn}
              </span>
              <span className="shrink-0 rounded-full bg-[#72dec8]/15 px-[6px] py-[1px] text-[8px] font-bold text-[#72dec8]">
                {isAr ? row.pillAr : row.pillEn}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "dark-lawyer") {
    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="flex size-full flex-col justify-between bg-[#0f1c1a] p-[10px] text-[#e6f3f0]"
      >
        <div className="flex items-center justify-between rounded-[8px] bg-[#153530] px-[8px] py-[6px]">
          <div className="flex items-center gap-[6px]">
            <span className="flex size-[18px] items-center justify-center rounded-full bg-[#72dec8] text-[8px] font-extrabold text-[#0b2925]">
              أم
            </span>
            <span className="text-[9.5px] font-bold">
              {isAr ? "أحمد منصور · صفحة المحامي" : "Ahmed Mansour · Space"}
            </span>
          </div>
          <span className="text-[8px] font-bold text-[#72dec8]">
            {isAr ? "معزول" : "Isolated"}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[5px] text-center">
          {[
            { v: "4", lAr: "قضاياه", lEn: "Matters" },
            { v: "4", lAr: "موكلوه", lEn: "Clients" },
            { v: "1", lAr: "جلسة", lEn: "Hearing" },
          ].map((k) => (
            <div
              key={k.lEn}
              className="rounded-[6px] border border-white/10 bg-[#152825] py-[7px]"
            >
              <p className="font-latin text-[12px] font-extrabold text-[#72dec8]">
                {k.v}
              </p>
              <p className="text-[8px] text-[#b5e8dd]/80">
                {isAr ? k.lAr : k.lEn}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-[6px] border border-white/8 bg-[#152825] px-[8px] py-[5px] text-[8.5px] text-[#cbe5df]">
          {isAr ? "مرتبط حصريًا بموكلي قضاياه الأربعة" : "Scoped exclusively to assigned caseload"}
        </div>
      </div>
    );
  }

  if (variant === "dark-analytics") {
    return (
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="flex size-full flex-col justify-between bg-[#0f1c1a] p-[10px] text-[#e6f3f0]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[9.5px] font-bold text-[#f4faf8]">
            {isAr ? "أداء القضايا الشهري" : "Monthly Case Trend"}
          </span>
          <span className="font-latin text-[9px] font-bold text-[#72dec8]">
            +22%
          </span>
        </div>
        <div className="flex h-[74px] items-end gap-[6px] px-[4px]">
          {[38, 52, 46, 74, 66, 95].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-[3px]">
              <div
                className={cn(
                  "w-full rounded-t-[4px]",
                  i === 5 ? "bg-[#72dec8]" : "bg-[#1b4a43]"
                )}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[8px] text-[#b5e8dd]/75">
          <span>{isAr ? "نسبة الإنجاز: 56%" : "Completion: 56%"}</span>
          <span>{isAr ? "توزيع الأعباء متوازن" : "Balanced load"}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="flex size-full flex-col justify-between bg-[#0f1c1a] p-[10px] text-[#e6f3f0]"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-[6px]">
        <span className="text-[9.5px] font-bold text-[#f4faf8]">
          {isAr ? "جدول الجلسات · 1448 هـ" : "Hearings · Dual Calendar"}
        </span>
        <span className="font-latin text-[8px] font-bold text-[#72dec8]">
          10:30 AM
        </span>
      </div>
      <div className="flex flex-col gap-[5px]">
        {[
          { courtAr: "المحكمة التجارية · الرياض", courtEn: "Commercial · Riyadh", time: "24 Oct" },
          { courtAr: "دائرة الاستئناف · جدة", courtEn: "Appeals · Jeddah", time: "27 Oct" },
          { courtAr: "الباقة: المجانية · متبقٍ 4", courtEn: "Plan: Free · 4 left", time: "Active" },
        ].map((item) => (
          <div
            key={item.time}
            className="flex items-center justify-between rounded-[6px] border border-white/8 bg-[#152825] px-[8px] py-[5px]"
          >
            <span className="truncate text-[8.5px] font-semibold">
              {isAr ? item.courtAr : item.courtEn}
            </span>
            <span className="font-latin text-[8px] font-bold text-[#72dec8]">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShowcaseTile({
  item,
  isAr,
  compact = false,
}: {
  item: ScreenSlideCard;
  isAr: boolean;
  compact?: boolean;
}) {
  const isDarkTile = item.tone === "dark";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex shrink-0 flex-col gap-[10px] rounded-[16px] border p-[12px] shadow-xs",
        isDarkTile
          ? "border-[#1d423c] bg-[#0b201d] text-[#f4faf8]"
          : "border-[#dce6e4] bg-white text-[#161b26] dark:border-[#1d423c] dark:bg-[#0f2421] dark:text-[#f4faf8]",
        compact ? "w-full" : "w-[300px] sm:w-[324px]"
      )}
    >
      <div className="flex items-center justify-between gap-[8px]">
        <span className="truncate text-[13px] font-bold">
          {isAr ? item.titleAr : item.titleEn}
        </span>
        <span
          className={cn(
            "shrink-0 rounded-full px-[9px] py-[2px] text-[10px] font-bold",
            isDarkTile
              ? "bg-[#153934] text-[#72dec8]"
              : "bg-firm-soft text-firm"
          )}
        >
          {isAr ? item.tagAr : item.tagEn}
        </span>
      </div>

      <div
        className={cn(
          "aspect-[16/10] w-full overflow-hidden rounded-[10px] border",
          isDarkTile
            ? "border-[#214b44] bg-[#081614]"
            : "border-[#dce6e4]/80 bg-[#f4f8f7] dark:border-line dark:bg-raised"
        )}
      >
        {item.darkMock ? (
          <DarkModeMockScreen variant={item.darkMock} isAr={isAr} />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.src}
            alt={isAr ? item.titleAr : item.titleEn}
            className="size-full object-cover object-top"
          />
        )}
      </div>

      <p
        className={cn(
          "truncate text-[11.5px]",
          isDarkTile
            ? "text-[#b5e8dd]/80"
            : "text-[#4b5e5a] dark:text-j2-muted"
        )}
      >
        {isAr ? item.descAr : item.descEn}
      </p>
    </div>
  );
}

export function WorkspaceShowcaseBand({ isAr }: { isAr: boolean }) {
  const [advantageFilter, setAdvantageFilter] =
    useState<AdvantageCategory>("all");

  const visibleAdvantages =
    advantageFilter === "all"
      ? FIRM_ADVANTAGES
      : FIRM_ADVANTAGES.filter((a) => a.category === advantageFilter);

  return (
    <>
      {/* Floating Edge-to-Edge Animated Multi-Directional Office Showcase (Never Pauses, Transparent Fades, Light + Dark Mix) */}
      <section className="w-full border-y border-[#dce6e4] bg-gradient-to-b from-[#eef5f3] via-[#f4f8f7] to-[#eef5f3] py-[64px] dark:border-line dark:from-[#071513] dark:via-[#0a1d1a] dark:to-[#071513]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
          <div className="flex flex-wrap items-end justify-between gap-[16px]">
            <div className="flex max-w-[680px] flex-col gap-[8px]">
              <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#0b2925] px-[12px] py-[4px] text-[12px] font-bold text-[#72dec8] dark:bg-[#153934]">
                <MoonIcon className="size-3.5" />
                {isAr
                  ? "الوضع الفاتح والوضع الداكن في حركة مستمرة"
                  : "Light & Dark Workspace Screens in Continuous Motion"}
              </span>
              <h2 className="text-[30px] font-bold leading-[1.45] text-[#161b26] dark:text-ink max-sm:text-[24px]">
                {isAr
                  ? "جولة بصرية في جميع واجهات مكتب المحاماة"
                  : "Every law firm screen, beautifully connected"}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "استعرض واجهات قضايانا بالوضعين النهاري والداكن — من لوحة الرئيسية وسجل القضايا إلى صفحة المحامي المستقلة، التحليلات، والفوترة والباقات."
                  : "Browse live daylight and dark-mode firm screens across matters, hearings, isolated attorney spaces, analytics, and billing."}
              </p>
            </div>
            <Link
              href="/tour"
              className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-[#dce6e4] bg-white px-[18px] text-[13px] font-bold text-[#161b26] transition-colors hover:border-firm hover:text-firm dark:border-[#1d423c] dark:bg-[#0f2421] dark:text-ink"
            >
              {isAr ? "استكشف جولة النظام الكاملة" : "Explore full tour"}
            </Link>
          </div>
        </div>

        {/* Floating Full-Width Horizontal Dual Opposing Tracks Directly Under Title — Unboxed with Transparent Edge Fades */}
        <div
          dir="ltr"
          data-testid="visual-tour-floating-marquee"
          className="mt-[28px] flex w-full flex-col gap-[16px]"
        >
          <div
            className="relative w-full overflow-hidden py-[4px]"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
            }}
          >
            <div className="j2-marquee-left flex w-max gap-[16px]">
              {[0, 1].map((copyIdx) =>
                HORIZONTAL_ROW_A.map((item) => (
                  <ShowcaseTile
                    key={`h-a-${copyIdx}-${item.id}`}
                    item={item}
                    isAr={isAr}
                  />
                ))
              )}
            </div>
          </div>

          <div
            className="relative w-full overflow-hidden py-[4px]"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
            }}
          >
            <div className="j2-marquee-right flex w-max gap-[16px]">
              {[0, 1].map((copyIdx) =>
                HORIZONTAL_ROW_B.map((item) => (
                  <ShowcaseTile
                    key={`h-b-${copyIdx}-${item.id}`}
                    item={item}
                    isAr={isAr}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-[40px] flex w-full max-w-[1440px] flex-col px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
          {/* Dark Feature Spotlight + Vertical Opposing Columns (Up & Down, Never Pause) */}
          <div className="grid grid-cols-1 items-center gap-[32px] rounded-[24px] bg-gradient-to-br from-[#08221e] via-[#0c2f2a] to-[#0f3d37] p-[32px] text-white lg:grid-cols-[1fr_1.15fr] max-sm:p-[20px]">
            <div className="flex flex-col items-start gap-[16px]">
              <span className="inline-flex items-center gap-[6px] rounded-full bg-white/10 px-[12px] py-[4px] text-[12px] font-bold text-[#72dec8] ring-1 ring-[#72dec8]/25">
                <MoonIcon className="size-3.5" />
                {isAr
                  ? "تجربة ليلية ونهارية متزامنة"
                  : "Daylight & Dark-Mode Showcase"}
              </span>
              <h3 className="text-[28px] font-bold leading-[1.5] max-sm:text-[22px]">
                {isAr
                  ? "توازن بصري في الوضع الداكن والفاتح لراحة الفريق طوال اليوم"
                  : "Balanced Dark & Light UI built for all-day legal clarity"}
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#cbe5df]">
                {isAr
                  ? "صُمّمت كل شاشة في قضايانا لتعمل بنفس الوضوح في الوضع النهاري والوضع الداكن الليلي — بحيث تتابع القضايا والجلسات والتحليلات دون إجهاد."
                  : "Every screen in Qadayana ships with tailored Light and Dark color contrast so lawyers work comfortably morning through night."}
              </p>
              <div className="grid w-full grid-cols-2 gap-[10px]">
                {[
                  {
                    numAr: "9+",
                    titleAr: "وحدات عمل متكاملة",
                    titleEn: "Integrated office modules",
                  },
                  {
                    numAr: "Dark + Light",
                    titleAr: "وضع داكن وفاتح متكامل",
                    titleEn: "Full dark & light UI",
                  },
                  {
                    numAr: "AR / EN",
                    titleAr: "دعم كامل للعربية والإنجليزية",
                    titleEn: "Bilingual RTL & LTR UX",
                  },
                  {
                    numAr: "100%",
                    titleAr: "عزل لكل مكتب ومحامٍ",
                    titleEn: "Per-firm & attorney isolation",
                  },
                ].map((stat) => (
                  <div
                    key={stat.titleAr}
                    className="rounded-[12px] border border-white/12 bg-white/6 px-[14px] py-[12px]"
                  >
                    <p
                      dir="ltr"
                      className="font-latin text-start text-[16px] font-extrabold text-[#72dec8]"
                    >
                      {stat.numAr}
                    </p>
                    <p className="text-[12px] font-bold text-[#f4faf8]">
                      {isAr ? stat.titleAr : stat.titleEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Opposing Vertical Rails (Up & Down with transparent vertical fades, continuous motion) */}
            <div
              className="grid h-[440px] grid-cols-1 gap-[14px] overflow-hidden rounded-[20px] border border-white/12 bg-[#071715]/70 p-[14px] sm:grid-cols-2"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
              }}
            >
              <div className="h-full overflow-hidden">
                <div className="j2-marquee-up flex flex-col gap-[12px]">
                  {[0, 1].map((copyIdx) =>
                    HORIZONTAL_ROW_A.map((item) => (
                      <ShowcaseTile
                        key={`v-up-${copyIdx}-${item.id}`}
                        item={item}
                        isAr={isAr}
                        compact
                      />
                    ))
                  )}
                </div>
              </div>

              <div className="hidden h-full overflow-hidden sm:block">
                <div className="j2-marquee-down flex flex-col gap-[12px]">
                  {[0, 1].map((copyIdx) =>
                    HORIZONTAL_ROW_B.map((item) => (
                      <ShowcaseTile
                        key={`v-dn-${copyIdx}-${item.id}`}
                        item={item}
                        isAr={isAr}
                        compact
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Law Firm Advantages Matrix (Alternating Dark & Light Cards) */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[80px] py-[64px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="flex flex-wrap items-end justify-between gap-[16px]">
          <div className="flex max-w-[680px] flex-col gap-[8px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-firm-soft px-[12px] py-[4px] text-[12px] font-bold text-firm">
              <ShieldCheckIcon className="size-3.5" />
              {isAr ? "مزايا المكتب الكاملة" : "Complete Office Capabilities"}
            </span>
            <h2 className="text-[30px] font-bold leading-[1.45] text-[#161b26] dark:text-ink max-sm:text-[24px]">
              {isAr
                ? "كل ما يحتاجه مكتب المحاماة من مزايا في نظام واحد"
                : "Every capability your law firm needs inside one platform"}
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "تفصيل شامل لجميع الأدوات المتوفرة داخل لوحة المكتب ومساحة المحامي لتسريع الأداء وضمان الدقة القانونية."
                : "Detailed breakdown of all modules built into the Firm Workspace and individual Attorney views."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[8px]">
            {(
              [
                { key: "all", ar: "جميع المزايا (9)", en: "All features (9)" },
                { key: "legal", ar: "العمل القانوني", en: "Legal ops" },
                { key: "team", ar: "المحامون والموكلون", en: "Team & clients" },
                { key: "management", ar: "الإدارة والهوية", en: "Mgmt & branding" },
              ] as const
            ).map((tab) => {
              const active = advantageFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setAdvantageFilter(tab.key)}
                  className={cn(
                    "cursor-pointer rounded-[10px] border px-[13px] py-[7px] text-[12px] font-bold transition-colors",
                    active
                      ? "border-firm bg-firm text-on-firm"
                      : "border-[#dce6e4] bg-white text-[#161b26] hover:bg-firm-soft/60 dark:border-line dark:bg-surface dark:text-ink"
                  )}
                >
                  {isAr ? tab.ar : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3">
          {visibleAdvantages.map((adv) => {
            const Icon = adv.icon;
            const isDarkCard = Boolean(adv.darkAccent);
            return (
              <div
                key={adv.id}
                className={cn(
                  "flex flex-col justify-between gap-[12px] rounded-[18px] border p-[22px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
                  isDarkCard
                    ? "border-[#1d423c] bg-gradient-to-br from-[#0a211e] to-[#0f2f2a] text-[#f4faf8]"
                    : "border-[#dce6e4] bg-white text-[#161b26] hover:border-firm/40 dark:border-[#1d423c] dark:bg-surface dark:text-ink"
                )}
              >
                <div className="flex flex-col gap-[10px]">
                  <span
                    className={cn(
                      "flex size-[40px] items-center justify-center rounded-[12px]",
                      isDarkCard
                        ? "bg-[#153934] text-[#72dec8]"
                        : "bg-firm-soft text-firm"
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-[18px] font-bold leading-[1.45]">
                    {isAr ? adv.titleAr : adv.titleEn}
                  </h3>
                  <p
                    className={cn(
                      "text-[13.5px] leading-[1.7]",
                      isDarkCard
                        ? "text-[#cbe5df]/85"
                        : "text-[#4b5e5a] dark:text-j2-muted"
                    )}
                  >
                    {isAr ? adv.descAr : adv.descEn}
                  </p>
                </div>
                <ul
                  className={cn(
                    "flex flex-col gap-[5px] border-t pt-[10px] text-[12px] font-semibold",
                    isDarkCard
                      ? "border-white/12 text-[#72dec8]"
                      : "border-[#dce6e4]/70 text-firm dark:border-line"
                  )}
                >
                  {(isAr ? adv.pointsAr : adv.pointsEn).map((pt) => (
                    <li key={pt}>✓ {pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pre-Footer Rectangular CTA Banner: امتلك مكتبك */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] pb-[64px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="relative overflow-hidden rounded-[24px] border border-[#72dec8]/30 bg-gradient-to-br from-[#08221e] via-[#0c2f2a] to-[#0f3d37] px-[44px] py-[44px] text-white shadow-xl max-sm:px-[22px] max-sm:py-[32px]">
          <div className="flex flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-center">
            <div className="flex max-w-[650px] flex-col gap-[10px]">
              <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#e2f5f1]/12 px-[12px] py-[4px] text-[12px] font-bold text-[#72dec8] ring-1 ring-[#72dec8]/25">
                {isAr
                  ? "امتلك مكتبك السحابي في دقائق"
                  : "LAUNCH YOUR DIGITAL PRACTICE"}
              </span>
              <h2 className="text-[32px] font-bold leading-[1.4] max-sm:text-[24px]">
                {isAr
                  ? "امتلك مكتبك — امتلك مكتبًا احترافيًا في قضايانا الآن"
                  : "Own your office — build a professional law firm on Qadayana now"}
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#cbe5df]">
                {isAr
                  ? "ابدأ مجانًا أو اختر باقتك، وأدر قضاياك وجلساتك ومستنداتك ومحاميك وموكليك في بيئة موحّدة مدعومة في جميع الدول العربية."
                  : "Start free or choose your plan, and manage matters, hearings, files, attorneys, and clients across all Arab markets."}
              </p>
            </div>

            {/* Multiple CTA Action Buttons */}
            <div className="flex w-full flex-col gap-[10px] sm:flex-row sm:flex-wrap lg:w-auto lg:max-w-[440px] lg:justify-end">
              <Link
                href="/setup/account"
                className="flex h-[46px] items-center justify-center rounded-[10px] bg-[#72dec8] px-[22px] text-[14px] font-bold text-[#08221e] transition-colors hover:bg-[#8be7d4]"
              >
                {isAr ? "إنشاء مكتب جديد الآن" : "Create your firm now"}
              </Link>
              <Link
                href="/pricing"
                className="flex h-[46px] items-center justify-center rounded-[10px] border border-white/25 bg-white/10 px-[20px] text-[14px] font-bold text-white transition-colors hover:bg-white/20"
              >
                {isAr ? "استعراض الباقات" : "View pricing"}
              </Link>
              <Link
                href="/sign-in"
                className="flex h-[44px] items-center justify-center rounded-[10px] border border-white/15 px-[18px] text-[13px] font-bold text-[#e2f5f1] transition-colors hover:border-[#72dec8]/50 hover:text-[#72dec8]"
              >
                {isAr ? "تسجيل الدخول" : "Sign in"}
              </Link>
              <Link
                href="/help"
                className="flex h-[44px] items-center justify-center rounded-[10px] border border-white/15 px-[18px] text-[13px] font-bold text-[#cbe5df] transition-colors hover:border-[#72dec8]/50 hover:text-white"
              >
                {isAr ? "مركز المساعدة" : "Help center"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
