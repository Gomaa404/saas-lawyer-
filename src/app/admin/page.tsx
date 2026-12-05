"use client";

import React, { useState } from "react";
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
} from "@/components/shared/Jam3takCharts";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Building2Icon,
  CheckCircle2Icon,
  ClockIcon,
  TrendingUpIcon,
} from "lucide-react";
import { toast } from "sonner";

export default function PlatformOverviewPage() {
  const { state, hydrated } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(
        isAr ? "تم تحديث مؤشرات المنصة" : "Platform console metrics refreshed"
      );
    }, 320);
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [2, 3, 2, 5, 4, 8].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const mrrTrendPoints = [
    { label: months[0], value: 12, secondaryValue: 9 },
    { label: months[1], value: 15, secondaryValue: 11 },
    { label: months[2], value: 18, secondaryValue: 14 },
    { label: months[3], value: 20, secondaryValue: 16 },
    { label: months[4], value: 22, secondaryValue: 18 },
    { label: months[5], value: 24, secondaryValue: 20 },
  ];

  const planLabels = {
    essential: isAr ? "الأساسية" : "Essential",
    professional: isAr ? "الاحترافية" : "Professional",
    free: isAr ? "مجانية" : "Free",
  };

  if (!hydrated || refreshing) {
    return (
      <WorkspaceShell mode="admin">
        <WorkspaceSkeleton variant="dashboard" rows={3} />
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell mode="admin">
      <J2PageHeader
        title={isAr ? "الرئيسية" : "Home"}
        subtitle={
          isAr
            ? "متابعة مكاتب المحاماة ونسب الاشتراكات والتحويل والتسعير العام."
            : "Monitor law firms, subscription mix, trial conversions, and pricing."
        }
        action={
          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
      />

      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        <J2KpiCard
          tone="admin"
          label={isAr ? "مكاتب مسجلة" : "Law firms"}
          value="24"
          badgeText="+18%"
          badgeTone="positive"
          icon={<Building2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "اشتراكات نشطة" : "Active subscriptions"}
          value="18"
          badgeText="75%"
          badgeTone="positive"
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "قيد التجربة" : "In trial"}
          value="6"
          badgeText="25%"
          badgeTone="attention"
          icon={<ClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "معدل الترقية" : "Trial conversion"}
          value="68%"
          badgeText="+9%"
          badgeTone="positive"
          icon={<TrendingUpIcon className="size-[18px]" />}
        />
      </div>

      {/* Platform Multi-Chart Grid */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-2">
        <J2DonutChart
          title={
            isAr ? "توزيع الاشتراكات حسب الباقة (%)" : "Plans mix share (%)"
          }
          subtitle={
            isAr
              ? "نسبة كل باقة من 24 مكتبًا مسجلًا"
              : "Share across 24 registered firms"
          }
          centerValue="24"
          centerLabel={isAr ? "مكتب محاماة" : "Law firms"}
          segments={[
            {
              id: "pro",
              label: isAr ? "الاحترافية" : "Professional",
              value: 11,
              color: "var(--j2-admin)",
            },
            {
              id: "essential",
              label: isAr ? "الأساسية" : "Essential",
              value: 7,
              color: "var(--j2-success)",
            },
            {
              id: "trial",
              label: isAr ? "تجربة / مجاني" : "Trial / Free",
              value: 6,
              color: "var(--j2-muted)",
            },
          ]}
        />

        <J2AreaTrendChart
          title={isAr ? "نمو المكاتب والاشتراكات" : "Firm & subscription growth"}
          subtitle={
            isAr
              ? "إجمالي المسجلين مقابل الاشتراكات المدفوعة"
              : "Total firms vs paid subscriptions"
          }
          badgeText="+24%"
          primaryLabel={isAr ? "إجمالي المكاتب" : "Registered firms"}
          secondaryLabel={isAr ? "مدفوعة" : "Paid"}
          points={mrrTrendPoints}
          tone="admin"
        />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_1fr_284px]">
        <J2BarChart
          title={isAr ? "مكاتب جديدة حسب الشهر" : "New firms by month"}
          subtitle={
            isAr
              ? "آخر 6 أشهر · أعداد السجلات"
              : "Last 6 months · record count"
          }
          data={chartData}
          tone="admin"
        />

        <J2RatioBreakdownCard
          title={isAr ? "استخدام المقاعد لكل باقة" : "Seat utilization by tier"}
          subtitle={
            isAr
              ? "متوسط نسبة الإشغال من الحد الأقصى"
              : "Average seat capacity consumed"
          }
          tone="admin"
          rows={[
            {
              label: isAr ? "الاحترافية (11 مكتب)" : "Professional (11 firms)",
              count: 11,
              pct: 84,
            },
            {
              label: isAr ? "الأساسية (7 مكاتب)" : "Essential (7 firms)",
              count: 7,
              pct: 72,
            },
            {
              label: isAr ? "المجانية (6 مكاتب)" : "Free trial (6 firms)",
              count: 6,
              pct: 45,
            },
          ]}
        />

        <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-admin">
              {isAr ? "عمليات المنصة" : "OPERATIONS"}
            </p>
            <p className="text-[19px] font-bold text-ink">
              {isAr ? "التسعير العام" : "Public pricing"}
            </p>
            <p className="text-[13px] leading-[18px] text-j2-muted">
              {isAr
                ? "عدّل السعر وراجع التغيير قبل نشره على الموقع العام."
                : "Edit and review price changes before publishing."}
            </p>
          </div>
          <Link href="/admin/plans">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "إدارة الباقات" : "Manage plans"}
            </J2Button>
          </Link>
        </div>
      </div>

      {/* Recent Firms */}
      <div className="flex flex-col gap-[7px] rounded-[16px] border border-line bg-surface px-[18px] py-[12px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[19px] font-bold text-ink">
            {isAr ? "آخر المكاتب المسجلة" : "Recent firms"}
          </h2>
          <J2Status tone="neutral">
            {isAr ? "3 سجلات معروضة" : "3 records shown"}
          </J2Status>
        </div>

        <div className="flex flex-col gap-[4px]">
          {state.adminFirms.map((firm, idx) => (
            <div
              key={firm.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] px-[12px] py-[8px]",
                idx % 2 === 0 ? "bg-raised" : "bg-surface"
              )}
            >
              <div className="flex min-w-[180px] flex-1 flex-col gap-[2px]">
                <span className="text-[14px] font-bold text-ink">
                  {isAr ? firm.nameAr : firm.nameEn}
                </span>
                <span
                  dir="ltr"
                  className="font-latin w-fit text-[11px] text-j2-muted"
                >
                  {firm.id}
                </span>
              </div>
              <div className="min-w-[120px] flex-1 text-[13px] text-j2-muted">
                {planLabels[firm.planKey]}
              </div>
              <div className="flex items-center gap-[8px]">
                <J2Status
                  tone={firm.status === "active" ? "positive" : "attention"}
                >
                  {firm.status === "active"
                    ? isAr
                      ? "نشط"
                      : "Active"
                    : isAr
                    ? "قيد التجربة"
                    : "In trial"}
                </J2Status>
                <Link href={`/admin/firms/${firm.id}`}>
                  <J2Button
                    type="button"
                    aria-label={isAr ? `عرض ${firm.nameAr}` : `View ${firm.nameEn}`}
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
