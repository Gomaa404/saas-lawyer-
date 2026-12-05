"use client";

import React, { useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2BarChart,
  J2KpiCard,
  J2RefreshButton,
} from "@/components/shared/Jam3takPrimitives";
import {
  J2AreaTrendChart,
  J2DonutChart,
  J2RatioBreakdownCard,
} from "@/components/shared/Jam3takCharts";
import {
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  CheckCircle2Icon,
} from "lucide-react";
import { toast } from "sonner";

export default function FirmAnalyticsPage() {
  const { state, hydrated } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(
        isAr ? "تم تحديث التقارير التحليلية" : "Analytics refreshed"
      );
    }, 320);
  };

  const activeMatters = useMemo(
    () => state.matters.filter((m) => !m.trashed),
    [state.matters]
  );
  const totalMatters = Math.max(activeMatters.length, 1);
  const openCount = activeMatters.filter((m) => m.status !== "closed").length;
  const scheduledCount = activeMatters.filter(
    (m) => m.status === "scheduled"
  ).length;
  const closedCount = activeMatters.filter(
    (m) => m.status === "closed"
  ).length;
  const inProgressCount = activeMatters.filter(
    (m) => m.status === "in_progress"
  ).length;

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const barData = [3, 5, 4, 8, 6, 9].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const trendPoints = [
    { label: months[0], value: 12, secondaryValue: 8 },
    { label: months[1], value: 15, secondaryValue: 10 },
    { label: months[2], value: 14, secondaryValue: 12 },
    { label: months[3], value: 21, secondaryValue: 15 },
    { label: months[4], value: 24, secondaryValue: 19 },
    { label: months[5], value: 31, secondaryValue: 26 },
  ];

  const lawyerRows = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    activeMatters.forEach((m) => {
      const existing = map.get(m.lawyerAr);
      if (existing) existing.count += 1;
      else map.set(m.lawyerAr, { label: isAr ? m.lawyerAr : m.lawyerEn, count: 1 });
    });
    return Array.from(map.values()).map((r) => ({
      label: r.label,
      count: r.count,
      pct: Math.round((r.count / totalMatters) * 100),
    }));
  }, [activeMatters, totalMatters, isAr]);

  if (!hydrated || refreshing) {
    return (
      <WorkspaceShell mode="firm">
        <WorkspaceSkeleton variant="dashboard" rows={4} />
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell mode="firm">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px]">
            {isAr ? "إحصائيات المكتب" : "Firm analytics"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "مؤشرات ونسب توزيع القضايا والمحامين وأداء الجلسات."
              : "Workload percentages, case ratios, and hearing completion metrics."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-[8px]">
          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        <J2KpiCard
          label={isAr ? "قضايا مفتوحة" : "Open matters"}
          value={String(openCount)}
          badgeText="+14%"
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "موكلون نشطون" : "Active clients"}
          value={String(state.clients.length)}
          badgeText="100%"
          icon={<Building2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "جلسات مجدولة" : "Scheduled hearings"}
          value={String(state.hearings.length)}
          badgeText="+8%"
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "نسبة الإغلاق" : "Resolution rate"}
          value={`${Math.round((closedCount / totalMatters) * 100)}%`}
          badgeText={`${closedCount}/${activeMatters.length}`}
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
        <J2DonutChart
          title={isAr ? "توزيع القضايا حسب الحالة" : "Matters by status"}
          subtitle={isAr ? "النسبة من إجمالي القضايا" : "Share of active cases"}
          centerValue={String(activeMatters.length)}
          centerLabel={isAr ? "قضية" : "Matters"}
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

        <J2AreaTrendChart
          title={isAr ? "الأداء الإجمالي للمكتب" : "Overall productivity trend"}
          subtitle={isAr ? "تطور الإنجاز خلال 6 أشهر" : "6-month cumulative progress"}
          badgeText="+29%"
          primaryLabel={isAr ? "المهام والمستندات" : "Tasks & docs"}
          secondaryLabel={isAr ? "المكتمل" : "Completed"}
          points={trendPoints}
          tone="firm"
        />
      </div>

      <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
        <J2BarChart
          title={isAr ? "القضايا الجديدة حسب الشهر" : "New matters by month"}
          subtitle={isAr ? "آخر 6 أشهر" : "Last 6 months"}
          data={barData}
          tone="firm"
        />
        <J2RatioBreakdownCard
          title={isAr ? "نسب توزيع القضايا على الفريق" : "Lawyer distribution"}
          subtitle={isAr ? "حجم القضايا المسندة لكل محامٍ" : "Caseload ratio per lawyer"}
          rows={lawyerRows}
          tone="firm"
        />
      </div>
    </WorkspaceShell>
  );
}
