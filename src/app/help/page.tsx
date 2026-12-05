"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button } from "@/components/shared/Jam3takPrimitives";
import {
  BookOpenIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  CreditCardIcon,
  LifeBuoyIcon,
  MessageSquareWarningIcon,
  ScaleIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "lucide-react";

type HelpCategoryKey = "all" | "setup" | "matters" | "team" | "billing";

interface HelpFaqItem {
  id: string;
  category: Exclude<HelpCategoryKey, "all">;
  qAr: string;
  qEn: string;
  aAr: string;
  aEn: string;
}

const HELP_FAQS: HelpFaqItem[] = [
  {
    id: "faq-setup-firm",
    category: "setup",
    qAr: "كيف أنشئ مساحة مكتب محاماة جديدة في قضايانا؟",
    qEn: "How do I create a new law firm workspace in Qadayana?",
    aAr: "اضغط على «ابدأ مع قضايانا» أو انتقل إلى مسار إعداد المكتب، ثم أدخل بيانات حسابك المهني واسم مكتبك والمدينة وحجم الفريق، وبعدها اختر الباقة المناسبة (مجانية أو أساسية أو احترافية) لتدخل مباشرة إلى لوحة مكتبك.",
    aEn: "Click 'Start with Qadayana' to launch onboarding, enter your account details, firm name, city, and team size, then choose a plan (Free, Essential, or Professional) to land directly inside your firm dashboard.",
  },
  {
    id: "faq-roles-separation",
    category: "setup",
    qAr: "ما الفرق بين لوحة المكتب ولوحة الإدارة وصفحة المحامي؟",
    qEn: "What is the difference between Firm, Admin, and Lawyer spaces?",
    aAr: "تدعم المنصة مستويين رئيسيين للدخول: لوحة مكاتب المحاماة لإدارة شؤون المكتب بالكامل (القضايا، الجلسات، الموكلون، المستندات، المحامون)، ولوحة إدارة المنصة لمشرفي النظام. كما توفّر كل مساحة مكتب صفحة مستقلة لكل محامٍ لعرض قضاياه وموكليه وجلساته بمعزل عن البقية.",
    aEn: "The platform has two top-level logins: the Law Firm console (full office management) and Platform Admin console. Inside every firm, attorneys also have an isolated /lawyer view focused solely on their assigned cases, clients, and hearings.",
  },
  {
    id: "faq-matters-add",
    category: "matters",
    qAr: "كيف أضيف قضية جديدة وأربطها بالموكل والمحامي والجلسة؟",
    qEn: "How do I add a matter and link its client, attorney, and hearing?",
    aAr: "من صفحة «القضايا» اضغط على «إضافة قضية»، وحدد العنوان، الموكل، المحامي المسؤول، المحكمة، والأولوية. بعد الحفظ يمكنك فتح صفحة القضية لإضافة الجلسات المرتبطة بها وإرفاق المستندات المعتمدة.",
    aEn: "From the Matters module, click Add Matter, set the title, client, assigned attorney, court, and priority. Inside any matter detail page you can link upcoming hearings and attached documents.",
  },
  {
    id: "faq-clients-detail",
    category: "matters",
    qAr: "أين يظهر سجل الموكلين وهل للموكل بوابة دخول؟",
    qEn: "Where are clients managed and do clients log in separately?",
    aAr: "يُدار الموكلون بالكامل داخل مكتب المحاماة وصفحة كل محامٍ دون أي بوابة دخول خارجية للموكل؛ فلكل موكل ملف مستقل داخل المكتب يجمع جميع قضاياه وجلساته ومستنداته والمحامين المكلّفين بملفاته.",
    aEn: "Clients are governed strictly inside the firm and lawyer workspace without any external client portal. Each client has a dedicated firm profile showing their matters, hearings, documents, and assigned lawyers.",
  },
  {
    id: "faq-lawyer-isolation",
    category: "team",
    qAr: "كيف يتابع كل محامٍ قضاياه وموكليه بشكل مستقل؟",
    qEn: "How does each attorney view only their own caseload?",
    aAr: "من القائمة الجانبية للمكتب اختر «صفحة المحامي» أو افتح ملف أي محامٍ ثم اضغط «فتح مساحة المحامي المستقلة»؛ وستظهر له فقط قضاياه المسندة، موكلوه المرتبطون بقضاياه، جلساته، ومستنداته، مع إمكانية التبديل بين محامي المكتب.",
    aEn: "Open 'Lawyer workspace' from the firm sidebar or click 'Open lawyer workspace' inside an attorney profile to filter matters, clients, hearings, and documents strictly to that attorney.",
  },
  {
    id: "faq-permissions",
    category: "team",
    qAr: "كيف أتحكم في صلاحيات المحامين وطاقم العمل؟",
    qEn: "How do I configure team roles and permissions?",
    aAr: "من صفحة «الأدوار والصلاحيات» داخل مساحة المكتب يمكن لمالك المكتب تحديد صلاحيات تحديث الجلسات للموظفين، وضوابط المستندات، وإدارة حالة نشاط كل عضو مع حماية حساب المالك من الحذف.",
    aEn: "Use Roles & Permissions inside the firm workspace to control staff hearing updates, document defaults, and active member statuses while protecting the firm owner account.",
  },
  {
    id: "faq-plan-quota",
    category: "billing",
    qAr: "كيف أتابع رصيد الباقة والحدود المتبقية لمكتبي؟",
    qEn: "How do I check remaining plan limits and subscription status?",
    aAr: "تظهر شارة الباقة الحالية والعدد المتبقي مباشرة في الشريط العلوي لمساحة المكتب بجانب التاريخ؛ وعند الضغط عليها يظهر تفصيل استهلاك القضايا ومقاعد المحامين والموكلين والمستندات والأيام المتبقية في الباقة مع زر سريع للترقية.",
    aEn: "Your active plan chip sits in the top navbar beside the date and clock. Click it anytime to view live usage vs. remaining limits across matters, attorney seats, clients, and files.",
  },
  {
    id: "faq-countries-languages",
    category: "billing",
    qAr: "ما اللغات والدول التي تدعمها منصة قضايانا؟",
    qEn: "Which countries and languages does Qadayana support?",
    aAr: "المنصة مصممة لدعم مكاتب المحاماة في جميع الدول العربية (السعودية، الإمارات، مصر، الكويت، قطر، البحرين، عُمان، الأردن وبقية الدول العربية)، وتعمل بشكل كامل باللغتين العربية والإنجليزية مع التقويم الهجري والميلادي وتوقيت عدة دول.",
    aEn: "Qadayana supports law firms across all Arab countries with full Arabic RTL and English UI parity, Hijri & Gregorian calendars, and multi-region clocks.",
  },
];

export default function HelpCenterPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HelpCategoryKey>("all");
  const [openFaqId, setOpenFaqId] = useState<string>(HELP_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_FAQS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.qAr.toLowerCase().includes(q) ||
        item.qEn.toLowerCase().includes(q) ||
        item.aAr.toLowerCase().includes(q) ||
        item.aEn.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const categories: {
    key: HelpCategoryKey;
    ar: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "all", ar: "كل المواضيع", en: "All topics", icon: BookOpenIcon },
    { key: "setup", ar: "إعداد المكتب", en: "Firm setup", icon: BriefcaseIcon },
    { key: "matters", ar: "القضايا والموكلون", en: "Matters & clients", icon: ScaleIcon },
    { key: "team", ar: "المحامون والصلاحيات", en: "Team & roles", icon: ShieldCheckIcon },
    { key: "billing", ar: "الباقات والنطاق", en: "Plans & scope", icon: CreditCardIcon },
  ];

  return (
    <PublicSiteShell activeNav="help">
      {/* Emerald Hero Banner */}
      <section className="w-full bg-gradient-to-b from-[#08221e] via-[#0c2f2a] to-[#0f3d37] px-[80px] pb-[56px] pt-[136px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-[16px]">
          <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#e2f5f1] px-[14px] py-[4px] text-[12px] font-bold text-[#0e6b5e]">
            {isAr ? "مركز المساعدة والإرشاد · قضايانا" : "HELP CENTER · QADAYANA"}
          </span>
          <h1 className="text-[38px] font-bold leading-[1.3] max-sm:text-[28px]">
            {isAr
              ? "كيف نساعدك في إدارة مكتبك بكفاءة؟"
              : "How can we help your law firm today?"}
          </h1>
          <p className="max-w-[660px] text-[15px] leading-[1.75] text-[#cbe5df]">
            {isAr
              ? "ابحث في الأسئلة الشائعة، تعرّف على شرح كل شاشات النظام، أو انتقل مباشرة إلى الدعم الفني ومنصة الشكاوى."
              : "Search frequently asked questions, explore module guides, or reach support and formal escalations."}
          </p>

          <div className="mt-2 flex max-w-[580px] items-center gap-[10px] rounded-[14px] border border-white/15 bg-white/10 px-[16px] py-[10px] backdrop-blur-xs">
            <SearchIcon className="size-4 shrink-0 text-[#72dec8]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? "ابحث عن: إضافة قضية، صلاحيات المحامي، الباقات..."
                  : "Search: add matter, attorney roles, billing..."
              }
              className="w-full bg-transparent text-[14px] text-white placeholder:text-[#b5e8dd]/75 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto flex w-full max-w-[1160px] flex-col gap-[28px] px-[32px] py-[44px] max-sm:px-[16px]">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-[8px]">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-[8px] rounded-[12px] border px-[14px] py-[8px] text-[13px] font-bold transition-colors",
                  active
                    ? "border-firm bg-firm text-on-firm"
                    : "border-line bg-surface text-ink hover:bg-raised"
                )}
              >
                <Icon className="size-4" />
                <span>{isAr ? cat.ar : cat.en}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center justify-between gap-[8px]">
            <h2 className="text-[22px] font-bold text-ink">
              {isAr ? "الأسئلة الأكثر شيوعًا" : "Frequently Asked Questions"}
            </h2>
            <span className="text-[12px] font-bold text-j2-muted">
              {isAr
                ? `${filteredFaqs.length} إجابات متاحة`
                : `${filteredFaqs.length} articles`}
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-[16px] border border-line bg-surface p-[24px] text-center">
              <p className="text-[14px] font-bold text-ink">
                {isAr
                  ? "لم نعثر على نتائج مطابقة لبحثك"
                  : "No matching help articles found"}
              </p>
              <p className="mt-1 text-[13px] text-j2-muted">
                {isAr
                  ? "جرّب كلمات أبسط أو تواصل معنا مباشرة عبر الدعم الفني أو منصة الشكاوى."
                  : "Try simpler keywords or contact our support or complaints desk."}
              </p>
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-[16px] border border-line bg-surface transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === item.id ? "" : item.id))
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-[12px] px-[20px] py-[16px] text-start hover:bg-raised/60"
                  >
                    <span className="text-[15px] font-bold text-ink">
                      {isAr ? item.qAr : item.qEn}
                    </span>
                    <ChevronDownIcon
                      className={cn(
                        "size-4 shrink-0 text-j2-muted transition-transform duration-150",
                        isOpen && "rotate-180 text-firm"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line bg-raised/50 px-[20px] py-[14px] text-[14px] leading-[1.75] text-j2-muted">
                      {isAr ? item.aAr : item.aEn}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Escalation Channels Strip */}
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
          <div className="flex flex-col justify-between gap-[12px] rounded-[16px] border border-line bg-surface p-[22px]">
            <div className="flex flex-col gap-[6px]">
              <BookOpenIcon className="size-5 text-firm" />
              <h3 className="text-[17px] font-bold text-ink">
                {isAr ? "الدليل التشغيلي للمنصة" : "Platform Operating Guide"}
              </h3>
              <p className="text-[13px] leading-[1.65] text-j2-muted">
                {isAr
                  ? "استعراض منظم لجميع شاشات المكتب والإدارة ومساحة المحامي."
                  : "Structured walkthrough of Firm, Admin, and Lawyer screens."}
              </p>
            </div>
            <Link href="/guide">
              <J2Button type="button">{isAr ? "فتح الدليل" : "Open guide"}</J2Button>
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-[12px] rounded-[16px] border border-line bg-surface p-[22px]">
            <div className="flex flex-col gap-[6px]">
              <LifeBuoyIcon className="size-5 text-firm" />
              <h3 className="text-[17px] font-bold text-ink">
                {isAr ? "الدعم الفني وخدمة العملاء" : "Technical Support"}
              </h3>
              <p className="text-[13px] leading-[1.65] text-j2-muted">
                {isAr
                  ? "فتح تذكرة دعم مباشر لمتابعة استفسارات المكتب والإعداد والتدريب."
                  : "Open a support ticket for onboarding, setup, or technical assistance."}
              </p>
            </div>
            <Link href="/support">
              <J2Button type="button" j2Variant="firm">
                {isAr ? "تواصل مع الدعم" : "Open support"}
              </J2Button>
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-[12px] rounded-[16px] border border-[#bfe6dc] bg-firm-soft/70 p-[22px] dark:border-line">
            <div className="flex flex-col gap-[6px]">
              <MessageSquareWarningIcon className="size-5 text-firm" />
              <h3 className="text-[17px] font-bold text-ink">
                {isAr ? "منصة الشكاوى والمقترحات" : "Complaints Platform"}
              </h3>
              <p className="text-[13px] leading-[1.65] text-j2-muted">
                {isAr
                  ? "قدّم شكوى رسمية أو ملاحظة تطوير وتابعها برقم مرجعي مضمون المعالجة."
                  : "Submit a formal escalation or product feedback with tracked reference ID."}
              </p>
            </div>
            <Link href="/complaints">
              <J2Button type="button" j2Variant="admin">
                {isAr ? "تقديم شكوى" : "Submit complaint"}
              </J2Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicSiteShell>
  );
}
