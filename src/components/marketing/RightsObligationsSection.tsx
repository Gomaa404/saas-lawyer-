"use client";

import React, { useMemo, useState } from "react";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import {
  CheckCircle2Icon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  ClipboardCheckIcon,
  GiftIcon,
  LayersIcon,
  ScaleIcon,
  ShieldCheckIcon,
} from "lucide-react";

export type RightsGroupKey = "all" | "rights" | "obligations" | "deliverables";

interface RightsItem {
  id: string;
  group: Exclude<RightsGroupKey, "all">;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  pointsAr: string[];
  pointsEn: string[];
  noteAr?: string;
  noteEn?: string;
}

const RIGHTS_AND_DUTIES_ITEMS: RightsItem[] = [
  {
    id: "rights-ownership",
    group: "rights",
    badgeAr: "حقوق المكتب",
    badgeEn: "Firm Rights",
    titleAr: "ملكية وسرية كاملة لملفات القضايا والموكلين",
    titleEn: "Full ownership and confidentiality over matters and client records",
    summaryAr:
      "كل ما ينشئه مكتبك من قضايا ومذكرات وجلسات وملفات يبقى ملكًا حصريًا لك دون أي اطلاع خارجي.",
    summaryEn:
      "Every matter, memo, hearing note, and document created inside your workspace remains 100% yours.",
    pointsAr: [
      "ملكية كاملة للمكتب على جميع بيانات القضايا والمستندات وسجلات الموكلين.",
      "عزل تام لمساحة عمل المكتب بحيث لا يمكن لأي مكتب آخر الوصول إلى ملفاتك.",
      "التزام بحفظ البيانات وفق ضوابط نظام حماية البيانات الشخصية في المملكة (PDPL).",
      "حق طلب مراجعة بيانات المكتب أو تصديرها أو حذفها حسب السياسة المعتمدة.",
    ],
    pointsEn: [
      "Full firm ownership of every matter file, legal document, and client record.",
      "Strict tenant workspace isolation so no external office can view your data.",
      "Data protection alignment with Saudi Personal Data Protection Law (PDPL).",
      "Right to review, export, or request deletion of your firm records.",
    ],
    noteAr: "الخصوصية محفوظة في الباقة المجانية والمدفوعة على حدٍ سواء.",
    noteEn: "Privacy protections apply equally across Free and paid tiers.",
  },
  {
    id: "rights-flexibility",
    group: "rights",
    badgeAr: "حقوق المكتب",
    badgeEn: "Firm Rights",
    titleAr: "حرية اختيار الباقة والترقية أو إيقاف التجديد دون غرامات",
    titleEn: "Freedom to upgrade, downgrade, or cancel renewal without hidden fees",
    summaryAr:
      "ابدأ مجانًا بدون بطاقة دفع، وانتقل بين الباقات الشهرية أو السنوية في أي وقت.",
    summaryEn:
      "Start free without a credit card and switch monthly or annual plans whenever your firm needs.",
    pointsAr: [
      "حق البدء بباقة البداية المجانية دون بطاقة ائتمان أو التزام زمني مسبق.",
      "حق الترقية الفورية للباقة الأساسية أو الاحترافية مع بقاء كل القضايا والملفات كما هي.",
      "حق الحصول على خصم 20% عند اختيار الاشتراك السنوي مقارنة بالفوترة الشهرية.",
      "حق إيقاف التجديد التلقائي قبل تاريخ الاستحقاق التالي دون أي رسوم إضافية.",
    ],
    pointsEn: [
      "Right to start on the Free tier with zero upfront card requirement.",
      "Instant plan upgrades while preserving all existing matters, files, and team access.",
      "Right to claim a 20% annual discount when billing yearly.",
      "Freedom to cancel upcoming renewals prior to the next billing date without penalty.",
    ],
  },
  {
    id: "rights-continuity",
    group: "rights",
    badgeAr: "حقوق المكتب",
    badgeEn: "Firm Rights",
    titleAr: "استمرارية الأرشفة والوصول للتقارير والدعم العربي",
    titleEn: "Archive continuity, firm analytics visibility, and Arabic support",
    summaryAr:
      "القضايا المغلقة لا تضيع، وتستطيع استعادتها أو متابعة تذاكر الدعم باللغة العربية.",
    summaryEn:
      "Archived cases remain organized and recoverable, backed by responsive Arabic support.",
    pointsAr: [
      "حق استرجاع القضايا المؤرشفة وإعادة تفعيلها للعمل النشط في أي وقت.",
      "حق الاطلاع على إحصائيات إنجاز المكتب وتوزيع القضايا على المحامين.",
      "حق فتح تذاكر الدعم والمساعدة باللغة العربية عبر البريد care@qadayana.sa والمنصة.",
      "توفير شاشات مساعدة وتوضيح فوري لحالة الاستجابة دون انقطاع سير القضايا.",
    ],
    pointsEn: [
      "Right to view archived matters and restore them to active status anytime.",
      "Full visibility into firm performance analytics and attorney workload balance.",
      "Right to open Arabic support tickets and get onboarding assistance via care@qadayana.sa.",
      "Transparent ticket tracking and onboarding help without interrupting active court files.",
    ],
  },
  {
    id: "obligations-security",
    group: "obligations",
    badgeAr: "واجبات المكتب",
    badgeEn: "Firm Obligations",
    titleAr: "حماية بيانات الدخول وضبط صلاحيات المحامين والموظفين",
    titleEn: "Account security and responsible team permission management",
    summaryAr:
      "يتولى مدير المكتب مسؤولية توزيع الأدوار وحماية الحسابات من الاستخدام غير المصرح به.",
    summaryEn:
      "Firm owners are responsible for safeguarding credentials and assigning accurate team roles.",
    pointsAr: [
      "عدم مشاركة حساب الدخول الواحد بين أكثر من شخص؛ لكل محامٍ أو موظف حسابه المستقل.",
      "تحديد صلاحيات كل عضو بدقة (مالك المكتب، شريك، محامٍ، مساعد إداري) خاصة في التنزيل والحذف.",
      "تحديث كلمة المرور وإلغاء وصول أي عضو يغادر المكتب فور انتهاء علاقته بالعمل.",
      "مراجعة سجل الأنشطة وتوزيع المهام دوريًا للتأكد من التزام الفريق بسياسة السرية.",
    ],
    pointsEn: [
      "Assign individual credentials rather than sharing a single login across staff.",
      "Manage role permissions accurately (Owner, Partner, Lawyer, Assistant) for files and edits.",
      "Revoke member access promptly when a colleague leaves the firm.",
      "Audit workspace activity regularly to uphold office confidentiality rules.",
    ],
  },
  {
    id: "obligations-usage",
    group: "obligations",
    badgeAr: "واجبات المكتب",
    badgeEn: "Firm Obligations",
    titleAr: "الاستخدام النظامي والالتزام بحدود المقاعد والباقة",
    titleEn: "Lawful practice usage and adherence to plan limits",
    summaryAr:
      "العمل داخل حدود القضايا والمقاعد المخصصة لباقتك ووفق الأنظمة المهنية المعتمدة.",
    summaryEn:
      "Operate within your tier’s seat and matter caps and comply with applicable regulations.",
    pointsAr: [
      "استخدام المنصة لإدارة شؤون المكتب القانونية المشروعة فقط وحفظ سرية بيانات الموكلين.",
      "الالتزام بسقف المستخدمين والقضايا النشطة وسعة التخزين وفق الباقة (أو الترقية عند التوسع).",
      "إدخال بيانات مكتب وفوترة صحيحة والحفاظ على سريان وسيلة الدفع للباقات المدفوعة.",
      "الامتناع عن مشاركة أي روابط داخلية أو محاولة الوصول لبيانات خارج مساحة المكتب.",
    ],
    pointsEn: [
      "Use the platform strictly for legitimate legal practice management.",
      "Stay within your active tier limits for seats, active cases, and file storage.",
      "Maintain accurate firm and billing details on paid subscriptions.",
      "Refrain from probing or sharing internal links outside your designated firm workspace.",
    ],
  },
  {
    id: "obligations-handover",
    group: "obligations",
    badgeAr: "واجبات المكتب",
    badgeEn: "Firm Obligations",
    titleAr: "تحديث الجلسات وإعادة إسناد القضايا قبل تعديل الفريق",
    titleEn: "Keep hearings updated and reassign active files before team changes",
    summaryAr:
      "ضمان عدم تعطل المواعيد القضائية عبر متابعة الجلسات وإعادة توزيع المهام عند الحاجة.",
    summaryEn:
      "Protect court deadlines by logging session updates and transferring open files before removing staff.",
    pointsAr: [
      "إعادة إسناد القضايا والجلسات الجارية لمحامٍ بديل قبل إيقاف حساب المحامي المسؤول.",
      "تسجيل نتائج الجلسات وتواريخها الهجرية والميلادية أولًا بأول لضمان دقة التذكيرات.",
      "الاحتفاظ بنسخ إضافية خارجية من أصول المستندات الرسمية بالغة الأهمية حسب سياسة المكتب.",
      "أرشفة القضايا المنتهية بانتظام للحفاظ على صفاء السجل النشط وتقارير الإنجاز.",
    ],
    pointsEn: [
      "Reassign open cases and upcoming hearings before deactivating a lawyer account.",
      "Log hearing dates in Hijri/Gregorian promptly so reminders stay accurate.",
      "Keep independent off-platform backups of critical original court deeds per office policy.",
      "Archive closed cases cleanly to keep active dashboards and metrics accurate.",
    ],
  },
  {
    id: "deliverables-workspace",
    group: "deliverables",
    badgeAr: "الحاجات اللي بتاخدها",
    badgeEn: "What You Get",
    titleAr: "منظومة تشغيل يومية: قضايا، جلسات هجرية وميلادية، وموكلين",
    titleEn: "Daily legal suite: Matters, Hijri/Gregorian hearings, clients & docs",
    summaryAr:
      "كل ما يحتاجه المكتب لتنظيم القضايا والجلسات والمستندات في واجهة عربية سريعة.",
    summaryEn:
      "Everything needed to run cases, court hearings, clients, and archives in one fast Arabic-first workspace.",
    pointsAr: [
      "سجل قضايا منظم مع رقم القضية، المحكمة، التخصص، المرحلة، والمحامي المكلف.",
      "أجندة جلسات بالتقويم الهجري والميلادي وتنبيهات استباقية قبل مواعيد المحاكم.",
      "سجل موكلين متكامل مع أرشيف مستندات ومذكرات مصنفة بالوسوم وسهلة البحث.",
      "روابط مباشرة بين الملف والقضية والجلسة لتقليل الوقت المهدر في المتابعة اليومية.",
    ],
    pointsEn: [
      "Structured matter registry with court details, case category, status, and owner.",
      "Dual Hijri and Gregorian hearing calendar with proactive court reminders.",
      "Client profiles linked to matters plus tagged, searchable legal document folders.",
      "Cross-linked cases, clients, and hearings to cut down daily lookup overhead.",
    ],
  },
  {
    id: "deliverables-portals",
    group: "deliverables",
    badgeAr: "الحاجات اللي بتاخدها",
    badgeEn: "What You Get",
    titleAr: "بوابة مستقلة لكل محامٍ + لوحة تقارير وإحصائيات للإدارة",
    titleEn: "Isolated lawyer workspaces plus firm-wide analytics & reports",
    summaryAr:
      "المحامي يركّز في قضاياه ومهامه فقط، ومدير المكتب يتابع الإنتاجية والأحمال لحظيًا.",
    summaryEn:
      "Attorneys see only their assigned workload, while firm leaders monitor KPIs cleanly.",
    pointsAr: [
      "واجهة خاصة للمحامي تعرض قضاياه وجلساته ومهامه دون ازدحام إداري.",
      "لوحة تقارير ورسوم بيانية تفاعلية لمتابعة القضايا النشطة والمؤرشفة وتوزيع الفريق.",
      "تبديل سلس بين الوضع النهاري والوضع الداكن في جميع شاشات المكتب.",
      "تحكم مرن من مدير المكتب في الأدوار، الدعوات، ومستوى ظهور كل ملف.",
    ],
    pointsEn: [
      "Focused Lawyer Portal showing assigned matters, tasks, and hearing queue.",
      "Interactive firm analytics tracking active matters, archives, and team load.",
      "Seamless light and dark mode experience across every firm workspace route.",
      "Granular manager controls over staff invitations, roles, and case visibility.",
    ],
  },
  {
    id: "deliverables-onboarding",
    group: "deliverables",
    badgeAr: "الحاجات اللي بتاخدها",
    badgeEn: "What You Get",
    titleAr: "تخصيص هوية المكتب، استيراد البيانات، وربط دفع مرن بالريال",
    titleEn: "Firm branding, Excel onboarding support & flexible SAR billing",
    summaryAr:
      "هوية بصرية خاصة بمكتبك، دعم نقل بياناتك من Excel، وفوترة واضحة بالريال السعودي.",
    summaryEn:
      "Custom office identity, guided spreadsheet migration, and transparent SAR pricing.",
    pointsAr: [
      "إضافة اسم وشعار المكتب وتخصيص الهوية داخل مساحة العمل (بحسب الباقة المختارة).",
      "مساعدة عملية في استيراد قضاياك وموكليك من جداول Excel عند التأسيس أو الترقية.",
      "إدارة اشتراكات واضحة بالريال السعودي (شهري أو سنوي بخصم 20%) مع تجربة دفع Stripe.",
      "فوترة وعروض أسعار مخصصة للمكاتب الكبيرة متى ما تجاوزت احتياجاتك الباقات الجاهزة.",
    ],
    pointsEn: [
      "Customize firm name, logo, and workspace branding details.",
      "Hands-on guidance to import existing cases and clients from Excel sheets.",
      "Transparent SAR subscriptions (monthly or 20% off yearly) with Stripe checkout.",
      "Custom enterprise quotes whenever your practice scales beyond preset plans.",
    ],
  },
];

interface RightsObligationsSectionProps {
  id?: string;
  compact?: boolean;
}

export function RightsObligationsSection({
  id = "rights-and-benefits",
  compact = false,
}: RightsObligationsSectionProps) {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [groupFilter, setGroupFilter] = useState<RightsGroupKey>("all");
  const [expandedIds, setExpandedIds] = useState<string[]>(["rights-ownership"]);

  const visibleItems = useMemo(() => {
    if (groupFilter === "all") return RIGHTS_AND_DUTIES_ITEMS;
    return RIGHTS_AND_DUTIES_ITEMS.filter((item) => item.group === groupFilter);
  }, [groupFilter]);

  const allVisibleExpanded =
    visibleItems.length > 0 &&
    visibleItems.every((item) => expandedIds.includes(item.id));

  const toggleItem = (itemId: string) => {
    setExpandedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((existing) => existing !== itemId)
        : [...prev, itemId]
    );
  };

  const toggleAllVisible = () => {
    if (allVisibleExpanded) {
      const visibleSet = new Set(visibleItems.map((i) => i.id));
      setExpandedIds((prev) => prev.filter((itemId) => !visibleSet.has(itemId)));
    } else {
      setExpandedIds((prev) =>
        Array.from(new Set([...prev, ...visibleItems.map((i) => i.id)]))
      );
    }
  };

  const filterTabs: {
    key: RightsGroupKey;
    ar: string;
    en: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "all", ar: "الكل (9)", en: "All (9)", icon: LayersIcon },
    { key: "rights", ar: "الحقوق (3)", en: "Rights (3)", icon: ScaleIcon },
    {
      key: "obligations",
      ar: "الواجبات (3)",
      en: "Obligations (3)",
      icon: ClipboardCheckIcon,
    },
    {
      key: "deliverables",
      ar: "ما تحصل عليه (3)",
      en: "What you get (3)",
      icon: GiftIcon,
    },
  ];

  const getGroupBadgeStyle = (group: RightsItem["group"]) => {
    if (group === "rights") {
      return "bg-firm-soft text-firm border-[#bfe6dc] dark:border-[#1d423c]";
    }
    if (group === "obligations") {
      return "bg-[#f3f6f5] text-[#2c3f3b] border-[#d3dfdc] dark:bg-[#132926] dark:text-[#cbe5df] dark:border-[#1d423c]";
    }
    return "bg-[#0b2925] text-[#72dec8] border-[#1d423c]";
  };

  return (
    <section
      id={id}
      data-testid={id}
      className={cn(
        "mx-auto flex w-full max-w-[1440px] scroll-mt-[100px] flex-col gap-[24px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]",
        compact ? "py-[36px]" : "py-[56px]"
      )}
    >
      {/* Pure Typographic & Interactive Header — No Redundant Screenshots */}
      <div className="rounded-[22px] border border-[#dce6e4] bg-gradient-to-br from-[#f6faf9] via-white to-[#eef7f5] p-[32px] dark:border-line dark:from-[#0b1f1c] dark:via-surface dark:to-[#0f2925] max-sm:p-[20px]">
        <div className="flex flex-wrap items-end justify-between gap-[20px]">
          <div className="flex max-w-[740px] flex-col gap-[10px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full border border-[#bfe6dc] bg-firm-soft px-[12px] py-[4px] text-[12px] font-bold text-firm dark:border-[#1d423c]">
              <ShieldCheckIcon className="size-3.5" />
              {isAr
                ? "وضوح تعاقدي وتشغيلي بدون صور مزدحمة"
                : "Clear Contractual & Practical Details"}
            </span>
            <h2 className="text-[30px] font-bold leading-[1.45] text-[#161b26] dark:text-ink max-sm:text-[23px]">
              {isAr
                ? "الحقوق والواجبات وما يحصل عليه مكتبك عند الاشتراك"
                : "Your Rights, Obligations & What Your Firm Gets"}
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "اضغط على السهم بجانب أي بند لينزل لك تفصيل الحقوق، والالتزامات التنظيمية، وكل ما يستلمه مكتبك وفريقك فور الاشتراك."
                : "Click the arrow next to any item to expand full details of firm rights, operational obligations, and deliverables included in your plan."}
            </p>
          </div>

          <button
            type="button"
            data-testid={`${id}-toggle-all`}
            onClick={toggleAllVisible}
            className="inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[10px] border border-[#cde0dc] bg-white px-[16px] text-[13px] font-bold text-[#161b26] transition-colors hover:border-firm hover:text-firm dark:border-line dark:bg-raised dark:text-ink"
          >
            <ChevronsUpDownIcon className="size-4 text-firm" />
            <span>
              {allVisibleExpanded
                ? isAr
                  ? "طي جميع القوائم"
                  : "Collapse all"
                : isAr
                  ? "فتح جميع القوائم"
                  : "Expand all"}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-[22px] flex flex-wrap items-center gap-[8px] border-t border-[#dce6e4]/80 pt-[18px] dark:border-line">
          {filterTabs.map((tab) => {
            const TabIcon = tab.icon;
            const active = groupFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                data-testid={`${id}-filter-${tab.key}`}
                onClick={() => setGroupFilter(tab.key)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-[7px] rounded-[10px] border px-[14px] py-[8px] text-[13px] font-bold transition-colors",
                  active
                    ? "border-firm bg-firm text-on-firm shadow-xs"
                    : "border-[#dce6e4] bg-white text-[#161b26] hover:bg-firm-soft/60 dark:border-line dark:bg-raised dark:text-ink"
                )}
              >
                <TabIcon className="size-4" />
                <span>{isAr ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Arrow-Dropdown Accordion List */}
        <div className="mt-[20px] flex flex-col gap-[10px]">
          {visibleItems.map((item, idx) => {
            const isOpen = expandedIds.includes(item.id);
            const panelId = `${id}-panel-${item.id}`;
            return (
              <div
                key={item.id}
                data-testid={`${id}-item-${item.id}`}
                className={cn(
                  "overflow-hidden rounded-[16px] border transition-colors",
                  isOpen
                    ? "border-firm/45 bg-white shadow-sm dark:border-[#72dec8]/35 dark:bg-[#0d221f]"
                    : "border-[#dce6e4] bg-white/90 hover:border-firm/35 dark:border-line dark:bg-surface"
                )}
              >
                <button
                  type="button"
                  data-testid={`${id}-toggle-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-[16px] px-[20px] py-[16px] text-start max-sm:px-[14px] max-sm:py-[14px]"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                    <div className="flex flex-wrap items-center gap-[8px]">
                      <span className="inline-flex h-[22px] min-w-[24px] items-center justify-center rounded-[6px] bg-[#eef5f3] px-[6px] text-[11px] font-bold text-[#4b5e5a] dark:bg-raised dark:text-[#cbe5df]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-[10px] py-[2px] text-[11px] font-bold",
                          getGroupBadgeStyle(item.group)
                        )}
                      >
                        {isAr ? item.badgeAr : item.badgeEn}
                      </span>
                    </div>

                    <h3 className="text-[16px] font-bold leading-[1.5] text-[#161b26] dark:text-ink max-sm:text-[15px]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>

                    <p className="text-[13px] leading-[1.6] text-[#4b5e5a] dark:text-j2-muted">
                      {isAr ? item.summaryAr : item.summaryEn}
                    </p>
                  </div>

                  {/* Prominent Interactive Arrow Indicator */}
                  <span
                    data-testid={`${id}-arrow-${item.id}`}
                    className={cn(
                      "flex size-[36px] shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                      isOpen
                        ? "border-firm bg-firm text-on-firm"
                        : "border-[#cde0dc] bg-firm-soft text-firm dark:border-[#1d423c] dark:bg-[#153934] dark:text-[#72dec8]"
                    )}
                  >
                    <ChevronDownIcon
                      className={cn(
                        "size-4 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    data-testid={panelId}
                    className="border-t border-[#e7efed] bg-[#fafdfc] px-[22px] pb-[18px] pt-[14px] dark:border-line dark:bg-[#091917] max-sm:px-[14px]"
                  >
                    <ul className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
                      {(isAr ? item.pointsAr : item.pointsEn).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-[9px] rounded-[10px] border border-[#e3ecea] bg-white px-[12px] py-[10px] text-[13.5px] leading-[1.65] text-[#161b26] dark:border-line/70 dark:bg-surface dark:text-ink"
                        >
                          <CheckCircle2Icon className="mt-[3px] size-4 shrink-0 text-firm" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {(isAr ? item.noteAr : item.noteEn) && (
                      <p className="mt-[12px] text-[12px] font-semibold text-firm">
                        • {isAr ? item.noteAr : item.noteEn}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
