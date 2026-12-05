"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  BarDatum,
  J2BarChart,
  J2Button,
  J2KpiCard,
  J2RefreshButton,
  J2Status,
  J2StatusTone,
} from "@/components/shared/Jam3takPrimitives";
import { toast } from "sonner";

export interface DashboardRowItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  statusLabel: string;
  statusTone: J2StatusTone;
  href?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ModuleDashboardLayout({
  title,
  subtitle,
  topActionHref = "/firm",
  topActionLabel,
  extraHeaderAction,
  kpis,
  chartTitle,
  chartSubtitle,
  chartData,
  chartTone = "firm",
  focusEyebrow,
  focusTitle,
  focusDescription,
  focusButtonLabel,
  focusButtonHref,
  focusButtonTone = "firm",
  tableTitle,
  tableCountLabel,
  tableLoading = false,
  customTableContent,
  rows = [],
}: {
  title: string;
  subtitle: string;
  topActionHref?: string;
  topActionLabel?: string;
  extraHeaderAction?: React.ReactNode;
  kpis: { label: string; value: string; iconSrc: string; subtext?: string }[];
  chartTitle: string;
  chartSubtitle: string;
  chartData: BarDatum[];
  chartTone?: "firm" | "admin";
  focusEyebrow: string;
  focusTitle: string;
  focusDescription: string;
  focusButtonLabel: string;
  focusButtonHref: string;
  focusButtonTone?: "firm" | "admin";
  tableTitle: string;
  tableCountLabel: string;
  tableLoading?: boolean;
  customTableContent?: React.ReactNode;
  rows?: DashboardRowItem[];
}) {
  const { state, hydrated } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(isAr ? "تم تحديث بيانات الصفحة" : "Page data refreshed");
    }, 320);
  };

  if (!hydrated) {
    return <WorkspaceSkeleton variant="dashboard" rows={4} />;
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-[12px]">
      {/* Page Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px] max-sm:leading-[38px]">
            {title}
          </h1>
          <p className="text-[14px] text-j2-muted">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-[8px]">
          {extraHeaderAction}
          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          {topActionLabel && (
            <Link href={topActionHref}>
              <J2Button type="button">{topActionLabel}</J2Button>
            </Link>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        {kpis.map((kpi) => (
          <J2KpiCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            subtext={kpi.subtext}
            iconSrc={kpi.iconSrc}
          />
        ))}
      </div>

      {/* Analytics + Focus Card */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_284px]">
        <J2BarChart
          title={chartTitle}
          subtitle={chartSubtitle}
          data={chartData}
          tone={chartTone}
        />

        <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
          <div className="flex flex-col gap-[6px]">
            <p
              className={cn(
                "text-[12px] font-bold leading-[17px]",
                chartTone === "admin" ? "text-admin" : "text-identity-accent"
              )}
            >
              {focusEyebrow}
            </p>
            <p className="text-[19px] font-bold leading-[26px] text-ink">
              {focusTitle}
            </p>
            <p className="text-[13px] leading-[18px] text-j2-muted">
              {focusDescription}
            </p>
          </div>
          <Link href={focusButtonHref}>
            <J2Button type="button" j2Variant={focusButtonTone}>
              {focusButtonLabel}
            </J2Button>
          </Link>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="flex min-w-0 flex-col gap-[7px] rounded-[16px] border border-line bg-surface px-[18px] py-[12px]">
        <div className="flex items-center justify-between gap-[8px]">
          <h2 className="text-[19px] font-bold leading-[26px] text-ink">
            {tableTitle}
          </h2>
          <J2Status tone="neutral">{tableCountLabel}</J2Status>
        </div>

        {tableLoading || refreshing ? (
          <WorkspaceSkeleton variant="table" rows={4} />
        ) : customTableContent ? (
          customTableContent
        ) : (
          <div className="flex flex-col gap-[4px]">
            {rows.map((row, idx) => (
            <div
              key={row.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] px-[12px] py-[8px]",
                idx % 2 === 0 ? "bg-raised" : "bg-surface"
              )}
            >
              <div className="flex min-w-[180px] flex-1 flex-col gap-[2px]">
                <span className="text-[14px] font-bold leading-[19px] text-ink">
                  {row.title}
                </span>
                <span
                  dir="ltr"
                  className="font-latin w-fit text-[11px] leading-[15px] text-j2-muted"
                >
                  {row.id}
                </span>
              </div>

              <div className="min-w-[130px] flex-1 text-[13px] text-j2-muted">
                {row.subtitle}
              </div>

              {row.meta && (
                <div className="text-[12px] font-medium text-j2-muted">
                  {row.meta}
                </div>
              )}

              <div className="flex items-center gap-[8px]">
                <J2Status tone={row.statusTone}>{row.statusLabel}</J2Status>
                {row.onAction ? (
                  <J2Button type="button" onClick={row.onAction}>
                    {row.actionLabel ?? "←"}
                  </J2Button>
                ) : row.href ? (
                  <Link href={row.href}>
                    <J2Button type="button">{row.actionLabel ?? "←"}</J2Button>
                  </Link>
                ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
