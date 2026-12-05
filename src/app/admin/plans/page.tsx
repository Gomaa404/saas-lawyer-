"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2Price,
  J2RefreshButton,
  J2RiyalIcon,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { toast } from "sonner";

export default function AdminPlansPage() {
  const { state, setDraftPrice } = useAppStore();
  const isAr = state.locale === "ar";
  const [refreshing, setRefreshing] = useState(false);
  const { essential, professional } = state.publishedPrices;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(isAr ? "تم تحديث بيانات الباقات" : "Plans refreshed");
    }, 300);
  };

  const planDistribution = [
    { name: isAr ? "الأساسية" : "Essential", count: 7, pct: 70 },
    { name: isAr ? "الاحترافية" : "Professional", count: 9, pct: 90 },
    { name: isAr ? "المؤسسات" : "Enterprise", count: 2, pct: 22 },
  ];

  return (
    <WorkspaceShell mode="admin">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px]">
            {isAr ? "الباقات والأسعار" : "Plans and pricing"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "أدر الأسعار المنشورة وراجع التغييرات قبل عرضها للزوار."
              : "Manage published prices and review changes before they go live."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-[8px]">
          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          <Link href="/pricing">
            <J2Button type="button">
              {isAr ? "عرض الأسعار العامة" : "View public pricing"}
            </J2Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "باقات منشورة" : "Published plans"}
          value="3"
        />
        <J2KpiCard
          label={isAr ? "اشتراكات نشطة" : "Active subscriptions"}
          value="18"
        />
        <J2KpiCard
          label={isAr ? "تجارب نشطة" : "Active trials"}
          value="6"
        />
      </div>

      {/* Horizontal Progress Distribution Card (60:326) */}
      <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
        <h2 className="text-[19px] font-bold text-ink">
          {isAr
            ? "الاشتراكات النشطة حسب الباقة"
            : "Active subscriptions by plan"}
        </h2>
        <div className="flex flex-col gap-[10px]">
          {planDistribution.map((row) => (
            <div key={row.name} className="flex items-center gap-[12px]">
              <span className="w-[100px] shrink-0 text-[14px] font-bold text-ink">
                {row.name}
              </span>
              <div className="h-[10px] flex-1 overflow-hidden rounded-[99px] bg-raised">
                <div
                  className="h-[10px] rounded-[99px] bg-admin"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-[24px] text-end text-[13px] font-bold text-ink">
                {row.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Published Prices Table */}
      <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
        <h2 className="text-[19px] font-bold text-ink">
          {isAr ? "الأسعار المنشورة" : "Published prices"}
        </h2>

        <div className="flex flex-col gap-[6px]">
          <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] bg-raised px-[14px] py-[10px]">
            <span className="min-w-[140px] flex-1 text-[15px] font-bold text-ink">
              {isAr ? "الأساسية" : "Essential"}
            </span>
            <div className="flex min-w-[140px] flex-1 flex-col">
              <span className="text-[16px] font-bold text-ink">
                <J2Price amount={essential} isAr={isAr} iconClassName="size-[0.78em]" />
              </span>
              <span className="inline-flex items-center gap-[4px] text-[12px] text-j2-muted">
                <J2RiyalIcon className="text-ink" />
                <span>{isAr ? "/ شهر" : "/ month"}</span>
              </span>
            </div>
            <div className="flex items-center gap-[8px]">
              <J2Status tone="positive">
                {isAr ? "منشورة" : "Published"}
              </J2Status>
              <Link
                href="/admin/plans/edit"
                onClick={() => setDraftPrice("essential", essential)}
              >
                <J2Button type="button">
                  {isAr ? "تعديل الباقة" : "Edit plan"}
                </J2Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] bg-surface px-[14px] py-[10px]">
            <span className="min-w-[140px] flex-1 text-[15px] font-bold text-ink">
              {isAr ? "الاحترافية" : "Professional"}
            </span>
            <div className="flex min-w-[140px] flex-1 flex-col">
              <span className="text-[16px] font-bold text-ink">
                <J2Price amount={professional} isAr={isAr} iconClassName="size-[0.78em]" />
              </span>
              <span className="inline-flex items-center gap-[4px] text-[12px] text-j2-muted">
                <J2RiyalIcon className="text-ink" />
                <span>{isAr ? "/ شهر" : "/ month"}</span>
              </span>
            </div>
            <div className="flex items-center gap-[8px]">
              <Link
                href="/admin/plans/edit"
                onClick={() => setDraftPrice("professional", 379)}
              >
                <J2Button type="button" j2Variant="admin">
                  {isAr ? "تعديل الباقة" : "Edit plan"}
                </J2Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] bg-raised px-[14px] py-[10px]">
            <span className="min-w-[140px] flex-1 text-[15px] font-bold text-ink">
              {isAr ? "المؤسسات" : "Enterprise"}
            </span>
            <div className="flex min-w-[140px] flex-1 flex-col">
              <span className="text-[16px] font-bold text-ink">
                {isAr ? "حسب العرض" : "Custom"}
              </span>
              <span className="text-[12px] text-j2-muted">
                {isAr ? "حسب الاتفاق" : "By agreement"}
              </span>
            </div>
            <J2Status tone="positive">
              {isAr ? "منشورة" : "Published"}
            </J2Status>
          </div>
        </div>
      </div>
    </WorkspaceShell>
  );
}
