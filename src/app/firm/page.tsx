"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2BarChart,
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2RefreshButton,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  J2AreaTrendChart,
  J2DonutChart,
  J2RatioBreakdownCard,
  J2StackedRatioCard,
} from "@/components/shared/Jam3takCharts";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CalendarClockIcon,
  CheckCircle2Icon,
  FileTextIcon,
} from "lucide-react";
import { toast } from "sonner";

export default function FirmOverviewPage() {
  const { state, hydrated } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(
        isAr ? "تم تحديث مؤشرات مساحة المكتب" : "Workspace metrics refreshed"
      );
    }, 320);
  };

  const planNames = {
    free: { ar: "مجانية", en: "Free" },
    essential: { ar: "الأساسية", en: "Essential" },
    professional: { ar: "الاحترافية", en: "Professional" },
    custom: { ar: "مخصصة · قيد المراجعة", en: "Custom · Pending review" },
  };
  const planName = isAr
    ? planNames[state.firmProfile.plan].ar
    : planNames[state.firmProfile.plan].en;

  const activeMatters = useMemo(
    () => state.matters.filter((m) => !m.trashed),
    [state.matters]
  );

  const totalMatters = Math.max(activeMatters.length, 1);
  const inProgressCount = activeMatters.filter(
    (m) => m.status === "in_progress"
  ).length;
  const scheduledCount = activeMatters.filter(
    (m) => m.status === "scheduled"
  ).length;
  const closedCount = activeMatters.filter(
    (m) => m.status === "closed"
  ).length;
  const openMattersCount = inProgressCount + scheduledCount;

  const urgentCount = activeMatters.filter(
    (m) => (m.priority ?? "normal") === "urgent"
  ).length;
  const normalCount = activeMatters.filter(
    (m) => (m.priority ?? "normal") === "normal"
  ).length;
  const lowCount = activeMatters.filter(
    (m) => (m.priority ?? "normal") === "low"
  ).length;

  const categoryRows = useMemo(() => {
    const defs = [
      { key: "commercial", ar: "قضايا تجارية", en: "Commercial" },
      { key: "corporate", ar: "شركات وحوكمة", en: "Corporate" },
      { key: "labor", ar: "قضايا عمالية", en: "Labor" },
      { key: "real_estate", ar: "قضايا عقارية", en: "Real estate" },
      { key: "administrative", ar: "قضايا إدارية", en: "Administrative" },
    ] as const;

    return defs.map((d) => {
      const count = activeMatters.filter(
        (m) => (m.category ?? "commercial") === d.key
      ).length;
      return {
        label: isAr ? d.ar : d.en,
        count,
        pct: Math.round((count / totalMatters) * 100),
      };
    });
  }, [activeMatters, totalMatters, isAr]);

  const lawyerRows = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    activeMatters.forEach((m) => {
      const key = m.lawyerAr;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          label: isAr ? m.lawyerAr : m.lawyerEn,
          count: 1,
        });
      }
    });
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 4)
      .map((item) => ({
        label: item.label,
        count: item.count,
        pct: Math.round((item.count / totalMatters) * 100),
      }));
  }, [activeMatters, totalMatters, isAr]);

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const barChartData = [3, 5, 4, 8, 6, 9].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const trendPoints = [
    { label: months[0], value: 5, secondaryValue: 3 },
    { label: months[1], value: 7, secondaryValue: 4 },
    { label: months[2], value: 6, secondaryValue: 5 },
    { label: months[3], value: 11, secondaryValue: 7 },
    { label: months[4], value: 10, secondaryValue: 8 },
    { label: months[5], value: 14, secondaryValue: 11 },
  ];

  const confirmedHearingsCount = state.hearings.filter(
    (h) => h.status === "confirmed"
  ).length;
  const confirmedHearingsPct = Math.round(
    (confirmedHearingsCount / Math.max(state.hearings.length, 1)) * 100
  );

  const reviewDocsCount = state.documents.filter(
    (d) => d.status === "in_review"
  ).length;
  const sharedDocsPct = Math.round(
    (state.documents.filter((d) => d.status === "shared").length /
      Math.max(state.documents.length, 1)) *
      100
  );

  const completionPct = Math.round(
    ((closedCount + inProgressCount * 0.7) / totalMatters) * 100
  );

  const latestMatter = activeMatters[0];
  const latestHearing = state.hearings[0];
  const latestDoc = state.documents[0];

  const recentRows = [
    latestMatter && {
      id: latestMatter.id,
      title: isAr ? latestMatter.titleAr : latestMatter.titleEn,
      owner: isAr ? latestMatter.lawyerAr : latestMatter.lawyerEn,
      badge:
        latestMatter.status === "scheduled"
          ? isAr
            ? "جلسة قادمة"
            : "Scheduled"
          : latestMatter.status === "closed"
          ? isAr
            ? "مغلقة"
            : "Closed"
          : isAr
          ? "قيد المتابعة"
          : "In progress",
      tone: (latestMatter.status === "scheduled" ? "attention" : "neutral") as
        | "neutral"
        | "attention"
        | "positive",
      href: `/firm/matters/${latestMatter.id}`,
    },
    latestHearing && {
      id: latestHearing.id,
      title: isAr ? latestHearing.titleAr : latestHearing.titleEn,
      owner: isAr ? latestHearing.courtAr : latestHearing.courtEn,
      badge: latestHearing.dateTime,
      tone: (latestHearing.status === "confirmed" ? "positive" : "attention") as
        | "neutral"
        | "attention"
        | "positive",
      href: "/firm/hearings",
    },
    latestDoc && {
      id: latestDoc.id,
      title: isAr ? latestDoc.titleAr : latestDoc.titleEn,
      owner: latestDoc.meta,
      badge:
        latestDoc.status === "shared"
          ? isAr
            ? "معتمد"
            : "Approved"
          : isAr
          ? "بانتظار مراجعة"
          : "In review",
      tone: (latestDoc.status === "shared" ? "positive" : "attention") as
        | "neutral"
        | "attention"
        | "positive",
      href: "/firm/documents",
    },
  ].filter(Boolean) as {
    id: string;
    title: string;
    owner: string;
    badge: string;
    tone: "neutral" | "attention" | "positive";
    href: string;
  }[];

  if (!hydrated || refreshing) {
    return (
      <WorkspaceShell mode="firm">
        <WorkspaceSkeleton variant="dashboard" rows={4} />
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell mode="firm">
      <J2PageHeader
        title={isAr ? "الرئيسية" : "Home"}
        subtitle={
          isAr
            ? `ملخّص الأداء والمؤشرات البيانية في ${state.firmProfile.nameAr} · اشتراك المكتب: ${planName}`
            : `Performance analytics and workload summary at ${state.firmProfile.nameEn} · Plan: ${planName}`
        }
        action={
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/firm/analytics">
              <J2Button type="button">
                {isAr ? "التقارير التفصيلية" : "Full analytics"}
              </J2Button>
            </Link>
            <Link href="/firm/billing">
              <J2Button type="button" j2Variant="firm">
                {isAr ? "إدارة الاشتراك" : "Manage subscription"}
              </J2Button>
            </Link>
            <J2RefreshButton
              isAr={isAr}
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          </div>
        }
      />

      {/* 4 Executive KPI Cards with Icon Badges & Percentages */}
      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        <J2KpiCard
          label={isAr ? "قضايا مفتوحة" : "Open matters"}
          value={String(openMattersCount)}
          badgeText="+14%"
          badgeTone="positive"
          subtext={
            isAr
              ? `من إجمالي ${activeMatters.length} قضية مسجلة`
              : `Out of ${activeMatters.length} active matters`
          }
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "جلسات مجدولة" : "Scheduled hearings"}
          value={String(state.hearings.length)}
          badgeText={`${confirmedHearingsPct}%`}
          badgeTone="positive"
          subtext={
            isAr
              ? `${confirmedHearingsCount} جلسات مؤكدة الحضور`
              : `${confirmedHearingsCount} hearings confirmed`
          }
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "معدل إنجاز الملفات" : "Matter completion"}
          value={`${completionPct}%`}
          badgeText="+6%"
          badgeTone="positive"
          subtext={
            isAr
              ? `${closedCount} قضايا مغلقة بنجاح`
              : `${closedCount} matters closed`
          }
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "ملفات بانتظار المراجعة" : "Files for review"}
          value={String(reviewDocsCount)}
          badgeText={`${sharedDocsPct}%`}
          badgeTone="attention"
          subtext={
            isAr
              ? `${sharedDocsPct}% معتمد وجاهز بالملفات`
              : `${sharedDocsPct}% approved in case files`
          }
          icon={<FileTextIcon className="size-[18px]" />}
        />
      </div>

      {/* Row 1 Charts: Monthly Intake Bar + Status Donut Chart */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-2">
        <J2BarChart
          title={isAr ? "القضايا الجديدة حسب الشهر" : "New matters by month"}
          subtitle={
            isAr
              ? "آخر 6 أشهر · إجمالي 35 قضية مسجلة"
              : "Last 6 months · 35 total intakes"
          }
          data={barChartData}
          tone="firm"
        />

        <J2DonutChart
          title={
            isAr
              ? "توزيع القضايا حسب الحالة (%)"
              : "Matter status distribution (%)"
          }
          subtitle={
            isAr
              ? "نسب القضايا الحالية في المكتب"
              : "Share of current active firm matters"
          }
          centerValue={String(activeMatters.length)}
          centerLabel={isAr ? "إجمالي القضايا" : "Total matters"}
          segments={[
            {
              id: "in_progress",
              label: isAr ? "قيد المتابعة" : "In progress",
              value: inProgressCount,
              color: "var(--j2-identity-accent)",
            },
            {
              id: "scheduled",
              label: isAr ? "جلسة قادمة" : "Scheduled",
              value: scheduledCount,
              color: "var(--j2-admin)",
            },
            {
              id: "closed",
              label: isAr ? "مغلقة" : "Closed",
              value: closedCount,
              color: "var(--j2-success)",
            },
          ]}
        />
      </div>

      {/* Row 2 Charts: Resolution Area Trend + Practice Area Breakdown */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-2">
        <J2AreaTrendChart
          title={
            isAr
              ? "منحنى الأداء وإغلاق القضايا"
              : "Case intake & resolution trend"
          }
          subtitle={
            isAr
              ? "مقارنة القضايا المفتوحة بالمنجزة شهريًا"
              : "Monthly opened vs resolved comparison"
          }
          badgeText="+22%"
          primaryLabel={isAr ? "قضايا مضافة" : "Opened cases"}
          secondaryLabel={isAr ? "قضايا منجزة" : "Resolved cases"}
          points={trendPoints}
          tone="firm"
        />

        <J2RatioBreakdownCard
          title={
            isAr
              ? "نسب القضايا حسب التصنيف القانوني"
              : "Practice area breakdown (%)"
          }
          subtitle={
            isAr
              ? "توزيع التخصصات داخل سجل المكتب"
              : "Category split across active register"
          }
          rows={categoryRows}
          tone="firm"
        />
      </div>

      {/* Row 3 Charts: Attorney Workload % + Priority Split + Next Hearing Card */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_1fr_284px]">
        <J2RatioBreakdownCard
          title={
            isAr ? "توزيع عبء العمل على المحامين" : "Attorney caseload share"
          }
          subtitle={
            isAr
              ? "نسبة مساهمة كل محامٍ في القضايا"
              : "Share of matters per lawyer"
          }
          rows={lawyerRows}
          tone="firm"
        />

        <J2StackedRatioCard
          title={
            isAr ? "توزيع الأولوية والمخاطر (%)" : "Matter priority mix (%)"
          }
          subtitle={
            isAr
              ? "تصنيف القضايا العاجلة مقابل العادية"
              : "Urgent vs normal vs low priority share"
          }
          segments={[
            {
              id: "urgent",
              label: isAr ? "عاجلة" : "Urgent",
              value: urgentCount,
              color: "var(--j2-critical)",
            },
            {
              id: "normal",
              label: isAr ? "عادية" : "Normal",
              value: normalCount,
              color: "var(--j2-identity-accent)",
            },
            {
              id: "low",
              label: isAr ? "منخفضة" : "Low",
              value: lowCount,
              color: "var(--j2-success)",
            },
          ]}
        />

        <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[16px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] font-bold leading-[17px] text-identity-accent">
              {isAr ? "التالي في الجدول" : "NEXT UP"}
            </p>
            <p className="text-[19px] font-bold leading-[26px] text-ink">
              {latestHearing
                ? isAr
                  ? latestHearing.titleAr
                  : latestHearing.titleEn
                : isAr
                ? "جلسة المحكمة التجارية"
                : "Commercial court hearing"}
            </p>
            <p dir="ltr" className="font-latin text-[13px] text-j2-muted">
              {latestHearing ? latestHearing.dateTime : "24 Oct · 10:30"}
            </p>
          </div>
          <Link href="/firm/hearings">
            <J2Button type="button" j2Variant="firm">
              {isAr ? "عرض الجلسات" : "View hearings"}
            </J2Button>
          </Link>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="flex flex-col gap-[7px] rounded-[16px] border border-line bg-surface px-[18px] py-[12px]">
        <div className="flex items-center justify-between gap-[8px]">
          <h2 className="text-[19px] font-bold leading-[26px] text-ink">
            {isAr ? "نشاط المكتب الأخير" : "Recent firm activity"}
          </h2>
          <J2Status tone="neutral">
            {isAr ? "3 سجلات معروضة" : "3 records shown"}
          </J2Status>
        </div>

        <div className="flex flex-col gap-[4px]">
          {recentRows.map((row, idx) => (
            <div
              key={row.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] px-[12px] py-[8px]",
                idx % 2 === 0 ? "bg-raised" : "bg-surface"
              )}
            >
              <div className="flex min-w-[180px] flex-1 flex-col gap-[2px]">
                <span className="text-[14px] font-bold text-ink">
                  {row.title}
                </span>
                <span
                  dir="ltr"
                  className="font-latin w-fit text-[11px] text-j2-muted"
                >
                  {row.id}
                </span>
              </div>
              <div className="min-w-[130px] flex-1 text-[13px] text-j2-muted">
                {row.owner}
              </div>
              <div className="flex items-center gap-[8px]">
                <J2Status tone={row.tone}>{row.badge}</J2Status>
                <Link href={row.href}>
                  <J2Button
                    type="button"
                    aria-label={isAr ? `فتح ${row.title}` : `Open ${row.title}`}
                    className="min-h-[34px] px-[10px] py-[6px]"
                  >
                    {isAr ? (
                      <ArrowLeftIcon className="size-4" />
                    ) : (
                      <ArrowRightIcon className="size-4" />
                    )}
                  </J2Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </WorkspaceShell>
  );
}
