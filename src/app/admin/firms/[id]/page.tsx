"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { ModuleDashboardLayout } from "@/components/firm/ModuleDashboardLayout";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import { J2Button } from "@/components/shared/Jam3takPrimitives";

function AdminFirmDetailsContent() {
  const params = useParams<{ id: string }>();
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const firm =
    state.adminFirms.find((f) => f.id === params.id) ?? state.adminFirms[0];

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [4, 5, 6, 7, 9, 10].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  return (
    <WorkspaceShell mode="admin">
      <ModuleDashboardLayout
        title={isAr ? "تفاصيل المكتب" : "Firm detail"}
        subtitle={
          isAr
            ? `${firm.nameAr} · ${firm.id}`
            : `${firm.nameEn} · ${firm.id}`
        }
        topActionHref="/admin"
        topActionLabel={isAr ? "الرئيسية" : "Home"}
        extraHeaderAction={
          <Link href={`/admin/firms/${firm.id}/clients`}>
            <J2Button type="button">
              {isAr ? "عملاء المكتب" : "Firm clients"}
            </J2Button>
          </Link>
        }
        kpis={[
          {
            label: isAr ? "مقاعد مستخدمة" : "Seats in use",
            value: String(firm.seatsUsed),
            iconSrc: "/assets/figma/bd25d.svg",
          },
          {
            label: isAr ? "مقاعد متاحة" : "Available seats",
            value: String(firm.seatsTotal - firm.seatsUsed),
            iconSrc: "/assets/figma/e2259.svg",
          },
          {
            label: isAr ? "أيام حتى التجديد" : "Days until renewal",
            value: String(firm.daysUntilRenewal),
            iconSrc: "/assets/figma/3ab91.svg",
          },
        ]}
        chartTitle={
          isAr ? "استخدام المقاعد شهريًا" : "Seat usage by month"
        }
        chartSubtitle={
          isAr ? "آخر 6 أشهر · أعداد السجلات" : "Last 6 months · record count"
        }
        chartData={chartData}
        chartTone="admin"
        focusEyebrow={isAr ? "الاشتراك" : "SUBSCRIPTION"}
        focusTitle={
          firm.planKey === "professional"
            ? isAr
              ? "الباقة الاحترافية"
              : "Professional plan"
            : isAr
            ? "الباقة الأساسية"
            : "Essential plan"
        }
        focusDescription={
          isAr
            ? `${firm.seatsUsed} / ${firm.seatsTotal} · مقاعد مستخدمة`
            : `${firm.seatsUsed} / ${firm.seatsTotal} · Seats in use`
        }
        focusButtonLabel={isAr ? "إدارة الباقات" : "Manage plans"}
        focusButtonHref="/admin/plans"
        focusButtonTone="admin"
        tableTitle={isAr ? "سجل المكتب" : "Firm activity"}
        tableCountLabel={isAr ? "3 سجلات معروضة" : "3 records shown"}
        rows={[
          {
            id: "SUB-451",
            title: isAr ? "اشتراك الاحترافية" : "Professional subscription",
            subtitle: "30 Nov",
            meta: "",
            statusLabel: isAr ? "نشط" : "Active",
            statusTone: "positive",
          },
          {
            id: "LIC-441",
            title: isAr ? "ترخيص المكتب" : "Firm license",
            subtitle: "16 Oct",
            meta: "",
            statusLabel: isAr ? "تم التحقق" : "Verified",
            statusTone: "positive",
          },
          {
            id: "USR-0104",
            title: isAr ? "صلاحيات مسؤول المكتب" : "Firm owner access",
            subtitle: "18 Oct",
            meta: "",
            statusLabel: isAr ? "مفعّل" : "Enabled",
            statusTone: "neutral",
          },
        ]}
      />
    </WorkspaceShell>
  );
}

export default function AdminFirmDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-[24px]">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </div>
      }
    >
      <AdminFirmDetailsContent />
    </Suspense>
  );
}
