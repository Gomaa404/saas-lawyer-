"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2BarChart,
  J2Button,
  J2KpiCard,
  J2RefreshButton,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { toast } from "sonner";

export default function AdminLawFirmsPage() {
  const { state, selectAdminFirm } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(isAr ? "تم تحديث سجل المكاتب" : "Firms directory refreshed");
    }, 300);
  };
  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [2, 3, 2, 5, 4, 8].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const planLabels = {
    essential: isAr ? "الأساسية" : "Essential",
    professional: isAr ? "الاحترافية" : "Professional",
    free: isAr ? "مجانية" : "Free",
  };

  return (
    <WorkspaceShell mode="admin">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px]">
            {isAr ? "مكاتب المحاماة" : "Law firms"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "راجع وضع المكاتب واشتراكاتها وتراخيصها."
              : "Review firm status, subscriptions, and licenses."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-[8px]">
          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          <Link href="/admin">
            <J2Button type="button">
              {isAr ? "الرئيسية" : "Platform home"}
            </J2Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "مكاتب مسجلة" : "Registered firms"}
          value="24"
          iconSrc="/assets/figma/bd25d.svg"
        />
        <J2KpiCard
          label={isAr ? "نشطة" : "Active"}
          value="18"
          iconSrc="/assets/figma/e2259.svg"
        />
        <J2KpiCard
          label={isAr ? "قيد التجربة" : "In trial"}
          value="6"
          iconSrc="/assets/figma/3ab91.svg"
        />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_284px]">
        <J2BarChart
          title={
            isAr ? "انضمام المكاتب حسب الشهر" : "Firm sign-ups by month"
          }
          subtitle={
            isAr ? "آخر 6 أشهر · أعداد السجلات" : "Last 6 months · record count"
          }
          data={chartData}
          tone="admin"
        />
        <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-admin">
              {isAr ? "التقارير" : "REPORTS"}
            </p>
            <p className="text-[19px] font-bold text-ink">
              {isAr ? "مؤشرات هذا القسم" : "Module metrics"}
            </p>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "بيانات تجريبية · آخر تحديث 24 أكتوبر"
                : "Demo data · updated 24 October"}
            </p>
          </div>
          <Link href="/admin">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "الرئيسية" : "Home"}
            </J2Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-[7px] rounded-[16px] border border-line bg-surface px-[18px] py-[12px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[19px] font-bold text-ink">
            {isAr ? "دليل المكاتب" : "Firm directory"}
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
                <span dir="ltr" className="font-latin w-fit text-[11px] text-j2-muted">
                  {firm.id}
                </span>
              </div>
              <div className="min-w-[120px] flex-1 text-[13px] text-j2-muted">
                {planLabels[firm.planKey]}
              </div>
              <div className="flex flex-wrap items-center gap-[8px]">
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
                <Link
                  href={`/admin/firms/${firm.id}/clients`}
                  onClick={() => selectAdminFirm(firm.id)}
                >
                  <J2Button type="button">
                    {isAr ? "إدارة الوصول" : "Manage access"}
                  </J2Button>
                </Link>
                <Link href={`/admin/firms/${firm.id}`}>
                  <J2Button type="button">{isAr ? "←" : "→"}</J2Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </WorkspaceShell>
  );
}
