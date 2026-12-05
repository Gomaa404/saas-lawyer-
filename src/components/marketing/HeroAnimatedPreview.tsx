"use client";

import React, { useEffect, useState } from "react";
import { cn } from "cn";

export interface HeroSlide {
  id: string;
  key: "dashboard" | "matters" | "appointments" | "hearings" | "documents";
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  imageSrc: string;
  badgeAr: string;
  badgeEn: string;
  statsAr: { label: string; value: string }[];
  statsEn: { label: string; value: string }[];
  rowsAr: { code: string; title: string; meta: string; status: string }[];
  rowsEn: { code: string; title: string; meta: string; status: string }[];
  mobileCard: {
    tagAr: string;
    tagEn: string;
    metricAr: string;
    metricEn: string;
    headlineAr: string;
    headlineEn: string;
    detailAr: string;
    detailEn: string;
    statusAr: string;
    statusEn: string;
  };
}

export const HERO_PREVIEW_SLIDES: HeroSlide[] = [
  {
    id: "slide-dashboard",
    key: "dashboard",
    titleAr: "لوحة التحكم",
    titleEn: "Dashboard",
    subtitleAr: "رؤية شاملة على أعمال المكتب",
    subtitleEn: "Complete view of firm operations",
    imageSrc: "/assets/site-screens/firm-dashboard.png",
    badgeAr: "الرئيسية",
    badgeEn: "Home",
    statsAr: [
      { label: "القضايا", value: "17" },
      { label: "الجلسات", value: "5" },
      { label: "المستندات", value: "24" },
    ],
    statsEn: [
      { label: "Matters", value: "17" },
      { label: "Hearings", value: "5" },
      { label: "Docs", value: "24" },
    ],
    rowsAr: [
      { code: "C-2418", title: "نزاع عقد توريد تجاري", meta: "المحكمة التجارية · الرياض", status: "نشطة" },
      { code: "C-2414", title: "مراجعة لائحة التزامات مالية", meta: "دائرة الاستئناف · جدة", status: "متابعة" },
      { code: "H-109", title: "جلسة مرافعة ختامية", meta: "10:30 ص · 24 أكتوبر", status: "مؤكدة" },
    ],
    rowsEn: [
      { code: "C-2418", title: "Supply contract dispute", meta: "Commercial Court · Riyadh", status: "Active" },
      { code: "C-2414", title: "Financial obligations brief", meta: "Appeals Circuit · Jeddah", status: "Review" },
      { code: "H-109", title: "Closing hearing session", meta: "10:30 AM · 24 Oct", status: "Confirmed" },
    ],
    mobileCard: {
      tagAr: "مؤشر الإنجاز",
      tagEn: "Completion",
      metricAr: "56%",
      metricEn: "56%",
      headlineAr: "أداء المكتب اليومي",
      headlineEn: "Daily firm performance",
      detailAr: "13 قضية مفتوحة · 4 جلسات مؤكدة",
      detailEn: "13 open · 4 confirmed hearings",
      statusAr: "محدّث لحظيًا ✓",
      statusEn: "Live synced ✓",
    },
  },
  {
    id: "slide-matters",
    key: "matters",
    titleAr: "إدارة القضايا",
    titleEn: "Matters",
    subtitleAr: "متابعة القضايا وتحديثاتها اليومية",
    subtitleEn: "Track matters and daily updates",
    imageSrc: "/assets/site-screens/firm-matters.png",
    badgeAr: "القضايا",
    badgeEn: "Matters",
    statsAr: [
      { label: "مفتوحة", value: "13" },
      { label: "مراجعة", value: "4" },
      { label: "مكتملة", value: "18" },
    ],
    statsEn: [
      { label: "Open", value: "13" },
      { label: "Review", value: "4" },
      { label: "Closed", value: "18" },
    ],
    rowsAr: [
      { code: "C-2418", title: "نزاع عقد توريد — شركة مدار", meta: "سارة الرشيد · 6 مستندات", status: "متابعة" },
      { code: "C-2412", title: "تأسيس شركة مساهمة مبسطة", meta: "فيصل الحربي · 4 مستندات", status: "جلسة" },
      { code: "C-2409", title: "دعوى تعويض عمالية", meta: "نورة القحطاني · 3 مستندات", status: "نشطة" },
      { code: "C-2405", title: "توثيق اتفاقية شراكة", meta: "مكتب الرشيد · 5 مستندات", status: "مغلقة" },
    ],
    rowsEn: [
      { code: "C-2418", title: "Supply dispute — Madar Co.", meta: "Sara Al-Rashid · 6 docs", status: "Active" },
      { code: "C-2412", title: "Company incorporation", meta: "Faisal Al-Harbi · 4 docs", status: "Hearing" },
      { code: "C-2409", title: "Employment claim", meta: "Noura Al-Qahtani · 3 docs", status: "Open" },
      { code: "C-2405", title: "Partnership agreement", meta: "Al-Rashid Firm · 5 docs", status: "Closed" },
    ],
    mobileCard: {
      tagAr: "قضية C-2418",
      tagEn: "Case C-2418",
      metricAr: "+1",
      metricEn: "+1",
      headlineAr: "قضية مضافة وتحديث مباشر",
      headlineEn: "New matter synced live",
      detailAr: "نزاع عقد توريد · المحكمة التجارية",
      detailEn: "Supply contract · Commercial Court",
      statusAr: "تم ربط 6 مستندات ✓",
      statusEn: "6 docs linked ✓",
    },
  },
  {
    id: "slide-appointments",
    key: "appointments",
    titleAr: "المواعيد والتقويم",
    titleEn: "Appointments",
    subtitleAr: "ترتيب مواعيد المكتب والتنبيهات",
    subtitleEn: "Schedule firm dates and reminders",
    imageSrc: "/assets/site-screens/firm-analytics.png",
    badgeAr: "المواعيد",
    badgeEn: "Schedule",
    statsAr: [
      { label: "اليوم", value: "3" },
      { label: "الأسبوع", value: "9" },
      { label: "تذكيرات", value: "12" },
    ],
    statsEn: [
      { label: "Today", value: "3" },
      { label: "This week", value: "9" },
      { label: "Alerts", value: "12" },
    ],
    rowsAr: [
      { code: "09:30", title: "اجتماع توقيع وكالة رسمية", meta: "قاعة الاجتماعات 1 · الرياض", status: "اليوم" },
      { code: "13:00", title: "موعد تسليم مذكرة الرد", meta: "ناجز · المحكمة التجارية", status: "عاجل" },
      { code: "16:00", title: "مراجعة أسبوعية لفريق القضايا", meta: "مساحة المكتب · الرياض", status: "مجدول" },
    ],
    rowsEn: [
      { code: "09:30", title: "Power of attorney signing", meta: "Meeting room 1 · Riyadh", status: "Today" },
      { code: "13:00", title: "Response memo filing", meta: "Najiz · Commercial Court", status: "Urgent" },
      { code: "16:00", title: "Weekly litigation sync", meta: "Firm workspace · Riyadh", status: "Scheduled" },
    ],
    mobileCard: {
      tagAr: "تنبيه التقويم",
      tagEn: "Calendar Alert",
      metricAr: "13:00",
      metricEn: "13:00",
      headlineAr: "تسليم مذكرة الرد اليوم",
      headlineEn: "Memo deadline today",
      detailAr: "متزامن مع تقويم المحامي والمكتب",
      detailEn: "Synced with lawyer schedule",
      statusAr: "تذكير ناجز مفعّل ✓",
      statusEn: "Reminder active ✓",
    },
  },
  {
    id: "slide-hearings",
    key: "hearings",
    titleAr: "الجلسات والمواعيد",
    titleEn: "Hearings",
    subtitleAr: "استعراض الجلسات القادمة والمحكمة",
    subtitleEn: "Upcoming court sessions at a glance",
    imageSrc: "/assets/site-screens/firm-hearings.png",
    badgeAr: "الجلسات",
    badgeEn: "Hearings",
    statsAr: [
      { label: "مؤكدة", value: "4" },
      { label: "قادمة", value: "5" },
      { label: "تقارير", value: "10" },
    ],
    statsEn: [
      { label: "Confirmed", value: "4" },
      { label: "Upcoming", value: "5" },
      { label: "Reports", value: "10" },
    ],
    rowsAr: [
      { code: "24 Oct", title: "جلسة أولى — نزاع عقد توريد", meta: "10:30 ص · الدائرة التجارية 3", status: "مجدولة" },
      { code: "27 Oct", title: "جلسة تبادل مذكرات", meta: "11:15 ص · محكمة الاستئناف", status: "تحضير" },
      { code: "02 Nov", title: "نطق بالحكم الابتدائي", meta: "09:00 ص · المحكمة العامة", status: "قادمة" },
    ],
    rowsEn: [
      { code: "24 Oct", title: "First hearing — Supply dispute", meta: "10:30 AM · Chamber 3", status: "Scheduled" },
      { code: "27 Oct", title: "Briefs exchange session", meta: "11:15 AM · Appeals Court", status: "Prep" },
      { code: "02 Nov", title: "Initial verdict pronouncement", meta: "09:00 AM · General Court", status: "Upcoming" },
    ],
    mobileCard: {
      tagAr: "حضور الجلسة",
      tagEn: "Hearing Prep",
      metricAr: "10:30",
      metricEn: "10:30",
      headlineAr: "الدائرة التجارية الثالثة",
      headlineEn: "Commercial Chamber 3",
      detailAr: "ملف الجلسة والمذكرة جاهزان",
      detailEn: "Brief and hearing file ready",
      statusAr: "حضور المحامي مؤكد ✓",
      statusEn: "Attendance confirmed ✓",
    },
  },
  {
    id: "slide-documents",
    key: "documents",
    titleAr: "المستندات والملفات",
    titleEn: "Documents",
    subtitleAr: "مستندات القضايا وملفات العقود",
    subtitleEn: "Organized case files and briefs",
    imageSrc: "/assets/site-screens/firm-documents.png",
    badgeAr: "المستندات",
    badgeEn: "Docs",
    statsAr: [
      { label: "معتمدة", value: "32" },
      { label: "مشتركة", value: "14" },
      { label: "مراجعة", value: "2" },
    ],
    statsEn: [
      { label: "Approved", value: "32" },
      { label: "Shared", value: "14" },
      { label: "Pending", value: "2" },
    ],
    rowsAr: [
      { code: "PDF", title: "عقد التوريد الموقّع — نسخة نهائية", meta: "860 KB · معتمد للملف", status: "معتمد" },
      { code: "DOCX", title: "لائحة الدعوى التمهيدية", meta: "1.2 MB · مراجعة الشريك", status: "داخلي" },
      { code: "PDF", title: "إشعار موعد الجلسة الرسمية", meta: "420 KB · أرشيف المكتب", status: "مؤرشف" },
    ],
    rowsEn: [
      { code: "PDF", title: "Signed supply agreement — Final", meta: "860 KB · Approved", status: "Approved" },
      { code: "DOCX", title: "Initial statement of claim", meta: "1.2 MB · Partner review", status: "Internal" },
      { code: "PDF", title: "Official hearing notice", meta: "420 KB · Case archive", status: "Archived" },
    ],
    mobileCard: {
      tagAr: "رفع مستند",
      tagEn: "File Synced",
      metricAr: "PDF",
      metricEn: "PDF",
      headlineAr: "عقد التوريد الموقّع",
      headlineEn: "Signed supply contract",
      detailAr: "860 KB · محفوظ داخل ملف C-2418",
      detailEn: "860 KB · Stored in C-2418",
      statusAr: "تمت الأرشفة بنجاح ✓",
      statusEn: "Archived & shared ✓",
    },
  },
];

export function HeroAnimatedPreview({
  isAr,
  selectedKey,
  onSelectKey,
}: {
  isAr: boolean;
  selectedKey?: HeroSlide["key"] | null;
  onSelectKey?: (key: HeroSlide["key"]) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!selectedKey) return;
    const found = HERO_PREVIEW_SLIDES.findIndex((s) => s.key === selectedKey);
    if (found >= 0) {
      const id = window.requestAnimationFrame(() => setActiveIndex(found));
      return () => window.cancelAnimationFrame(id);
    }
  }, [selectedKey]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PREVIEW_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HERO_PREVIEW_SLIDES[activeIndex];
  const stats = isAr ? current.statsAr : current.statsEn;

  const bottomTabs: {
    key: HeroSlide["key"];
    labelAr: string;
    labelEn: string;
  }[] = [
    { key: "hearings", labelAr: "الجلسات", labelEn: "Hearings" },
    { key: "appointments", labelAr: "المواعيد", labelEn: "Appointments" },
    { key: "matters", labelAr: "القضايا", labelEn: "Matters" },
  ];

  const handleSelectTab = (key: HeroSlide["key"]) => {
    const idx = HERO_PREVIEW_SLIDES.findIndex((s) => s.key === key);
    if (idx >= 0) {
      setActiveIndex(idx);
      onSelectKey?.(key);
    }
  };

  return (
    <div
      data-node-id="55:99"
      data-testid="hero-animated-stage"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto h-[438px] w-full max-w-[572px] shrink-0 select-none max-sm:h-auto"
    >
      {/* Subtle Ambient Aura behind paired screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-radial from-[#72dec8]/20 via-transparent to-transparent blur-2xl"
      />

      {/* Main Interactive Desktop Preview Window (55:100) */}
      <div
        data-node-id="55:100"
        className="relative z-10 ms-auto mt-[22px] flex w-full max-w-[448px] flex-col overflow-hidden rounded-[12px] border-[3px] border-white bg-white shadow-2xl max-sm:mt-0 max-sm:max-w-full"
      >
        {/* Top Dark Emerald App Bar */}
        <div
          data-node-id="55:101"
          className="flex w-full items-center justify-between gap-[8px] bg-[#0b2925] px-[12px] py-[9px] sm:ps-[38px]"
        >
          <p className="text-[14px] font-bold leading-[1.6] text-white">
            {isAr ? "قضايانا" : "Qadayana"}
          </p>
          <div className="flex items-center gap-[8px]">
            <p className="text-[9px] font-normal leading-[1.6] text-[#d6ebe7]">
              {isAr
                ? "المستندات · المواعيد · القضايا"
                : "Docs · Schedule · Matters"}
            </p>
            <span className="inline-flex items-center gap-[4px] rounded-full bg-white/10 px-[7px] py-[1.5px] text-[9px] font-bold text-[#72dec8]">
              <span className="size-[5px] animate-pulse rounded-full bg-[#72dec8]" />
              {isAr ? current.badgeAr : current.badgeEn}
            </span>
          </div>
        </div>

        {/* Dynamic Screen Header & Animated Scroll Viewport */}
        <div
          data-node-id="55:104"
          className="flex w-full flex-col gap-[10px] px-[12px] py-[14px] sm:ps-[38px]"
        >
          <div className="flex items-center justify-between gap-[10px]">
            <p className="text-[12px] font-bold leading-[1.6] text-[#161b26]">
              {isAr ? current.titleAr : current.titleEn}
            </p>
            <p className="truncate text-[9px] font-normal leading-[1.6] text-[#4b5e5a]">
              {isAr ? current.subtitleAr : current.subtitleEn}
            </p>
          </div>

          <div
            data-node-id="55:108"
            className="relative h-[231px] w-full overflow-hidden rounded-[8px] border border-[#dce6e4] bg-[#f4f8f7]"
          >
            {HERO_PREVIEW_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const rows = isAr ? slide.rowsAr : slide.rowsEn;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={cn(
                    "absolute inset-0 overflow-hidden bg-[#f4f8f7] transition-all duration-200 ease-out",
                    isActive
                      ? "z-20 pointer-events-auto opacity-100 translate-y-0"
                      : "z-0 pointer-events-none opacity-0 translate-y-2"
                  )}
                >
                  <div
                    className={cn(
                      "flex w-full flex-col gap-[8px] p-[8px]",
                      isActive && !isPaused ? "j2-hero-scroll-track" : ""
                    )}
                  >
                    <div className="w-full overflow-hidden rounded-[6px] border border-[#dce6e4] bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.imageSrc}
                        alt={isAr ? slide.titleAr : slide.titleEn}
                        className="h-auto w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-col gap-[5px] pb-[28px]">
                      {rows.map((row, rowIdx) => (
                        <div
                          key={`${slide.id}-${rowIdx}-${row.code}`}
                          className="flex items-center justify-between gap-[8px] rounded-[6px] border border-[#dce6e4] bg-white px-[8px] py-[6px]"
                        >
                          <div className="flex min-w-0 flex-col">
                            <span className="truncate text-[9px] font-bold text-[#161b26]">
                              {row.title}
                            </span>
                            <span className="truncate text-[8px] text-[#4b5e5a]">
                              {row.meta}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-[5px]">
                            <span className="font-latin text-[8px] font-bold text-[#4b5e5a]">
                              {row.code}
                            </span>
                            <span className="rounded-full bg-[#e2f5f1] px-[6px] py-[1px] text-[8px] font-bold text-[#0e6b5e]">
                              {row.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Compact Live Stat Ribbon Pinned at Bottom of Scroll Frame */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-[6px] border-t border-[#dce6e4]/90 bg-white/95 px-[10px] py-[5px] backdrop-blur-xs">
              <div className="flex items-center gap-[10px]">
                {stats.map((st) => (
                  <div key={st.label} className="flex items-baseline gap-[4px]">
                    <span className="font-latin text-[11px] font-bold text-[#0e6b5e]">
                      {st.value}
                    </span>
                    <span className="text-[9px] font-medium text-[#4b5e5a]">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-[3px]">
                {HERO_PREVIEW_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={isAr ? s.titleAr : s.titleEn}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "pointer-events-auto h-[4px] cursor-pointer rounded-full transition-all duration-300",
                      idx === activeIndex
                        ? "w-[14px] bg-[#0e6b5e]"
                        : "w-[5px] bg-[#dce6e4] hover:bg-[#72dec8]"
                    )}
                  />
                ))}
              </div>
            </div>

            {!isPaused && (
              <div
                key={`progress-${activeIndex}`}
                className="j2-hero-progress-fill pointer-events-none absolute inset-x-0 top-0 z-30 h-[2px] bg-[#0e6b5e]"
              />
            )}
          </div>

          <div data-node-id="55:109" className="grid grid-cols-3 gap-[10px]">
            {bottomTabs.map((tab) => {
              const tabActive = current.key === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectTab(tab.key)}
                  className={cn(
                    "cursor-pointer rounded-[6px] px-[9px] py-[8px] text-center text-[10px] font-bold leading-[1.6] transition-all",
                    tabActive
                      ? "bg-[#d4f1ea] text-[#0e6b5e] shadow-xs ring-1 ring-[#0e6b5e]/30"
                      : "bg-[#f4f8f7] text-[#0e6b5e] hover:bg-[#e2f5f1]"
                  )}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Synchronized Companion Mobile Frame (55:116) — Moves & Morphs Live With Desktop Stage! */}
      <div
        data-node-id="55:116"
        data-testid="hero-mobile-companion"
        className="j2-hero-float-card absolute top-[62px] z-30 hidden w-[154px] flex-col overflow-hidden rounded-[18px] border-[3px] border-white bg-white shadow-2xl sm:flex"
        style={{ insetInlineStart: "-8px" }}
      >
        {/* Mobile Notch & Sync Status Header */}
        <div
          data-node-id="55:117"
          className="flex w-full flex-col items-center gap-[5px] bg-[#0b2925] px-[10px] py-[8px] text-center"
        >
          <span className="h-[3px] w-[28px] rounded-full bg-white/25" />
          <div className="flex w-full items-center justify-between gap-[4px]">
            <span className="text-[9px] font-bold text-[#72dec8]">
              {isAr ? "جوال المحامي" : "Mobile App"}
            </span>
            <span className="inline-flex items-center gap-[3px] text-[8px] font-medium text-emerald-400">
              <span className="size-[5px] animate-ping rounded-full bg-emerald-400" />
              {isAr ? "متزامن" : "Sync"}
            </span>
          </div>
        </div>

        {/* Dynamic Mobile Screen Morphing Body */}
        <div
          data-node-id="55:119"
          className="relative flex h-[242px] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f4fbf9] to-[#e2f5f1] px-[11px] py-[14px] text-center"
        >
          {HERO_PREVIEW_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={`mob-${slide.id}`}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-between bg-gradient-to-b from-[#f4fbf9] to-[#e2f5f1] px-[11px] py-[14px] transition-all duration-200 ease-out",
                  isActive
                    ? "z-20 opacity-100 translate-y-0 scale-100"
                    : "z-0 pointer-events-none opacity-0 translate-y-2 scale-95"
                )}
              >
                <span className="rounded-full bg-[#d4f1ea] px-[8px] py-[2px] text-[9px] font-bold text-[#0e6b5e]">
                  {isAr ? slide.mobileCard.tagAr : slide.mobileCard.tagEn}
                </span>

                <div className="flex size-[72px] items-center justify-center rounded-full border-2 border-[#0e6b5e]/30 bg-white shadow-sm">
                  <span className="font-latin text-[22px] font-bold text-[#0e6b5e]">
                    {isAr ? slide.mobileCard.metricAr : slide.mobileCard.metricEn}
                  </span>
                </div>

                <div className="flex flex-col gap-[3px]">
                  <p className="text-[12px] font-bold leading-[1.4] text-[#161b26]">
                    {isAr
                      ? slide.mobileCard.headlineAr
                      : slide.mobileCard.headlineEn}
                  </p>
                  <p className="text-[9px] leading-[1.45] text-[#4b5e5a]">
                    {isAr
                      ? slide.mobileCard.detailAr
                      : slide.mobileCard.detailEn}
                  </p>
                </div>

                <div className="w-full rounded-[8px] bg-white px-[6px] py-[5px] shadow-2xs ring-1 ring-[#dce6e4]">
                  <p className="text-[9px] font-bold text-[#0e6b5e]">
                    {isAr ? slide.mobileCard.statusAr : slide.mobileCard.statusEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
