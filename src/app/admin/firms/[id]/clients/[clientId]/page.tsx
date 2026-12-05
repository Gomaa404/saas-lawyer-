"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  AccessBoundarySidebar,
  TenantBoundaryStrip,
} from "@/components/admin/TenantAccessBanner";

function ClientAccountManagementContent() {
  const params = useParams<{ id: string; clientId: string }>();
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  const firm = state.adminFirms.find((f) => f.id === params.id);
  if (!firm || firm.client.id !== params.clientId) {
    return (
      <JourneyShell
        brandLabel={
          isAr ? "قضايانا / إدارة الوصول" : "Qadayana / Access management"
        }
        showThemeToggle
        backHref="/admin/firms"
        backLabelAr="كل المكاتب"
        backLabelEn="All firms"
      >
        <div className="mx-auto flex w-full max-w-[900px] flex-col gap-[16px] px-[28px] py-[24px]">
          <div className="rounded-[16px] bg-critical-soft p-[20px] text-critical">
            <p className="text-[18px] font-bold">
              {isAr ? "الوصول مرفوض" : "Access denied"}
            </p>
            <p className="text-[14px]">
              {isAr
                ? "الطلب خارج نطاق المكتب أو الصلاحيات المتاحة."
                : "Request is outside the firm boundary or permissions."}
            </p>
          </div>
          <Link href="/admin/firms">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "رجوع للمكاتب" : "Back to firms"}
            </J2Button>
          </Link>
        </div>
      </JourneyShell>
    );
  }

  return (
    <JourneyShell
      brandLabel={isAr ? "قضايانا / إدارة الوصول" : "Qadayana / Access management"}
      showThemeToggle
      backHref={`/admin/firms/${firm.id}/clients`}
      backLabelAr="عملاء المكتب"
      backLabelEn="Firm clients"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow={
            isAr
              ? "إدارة المنصة / حسابات العملاء"
              : "PLATFORM / CLIENT ACCOUNTS"
          }
          title={isAr ? "إدارة حساب العميل" : "Client account management"}
          subtitle={
            isAr
              ? "إدارة الصلاحيات وإجراءات استعادة الحساب من غير كشف بيانات الدخول."
              : "Review permissions and manage recovery without exposing credentials."
          }
        />

        <TenantBoundaryStrip firm={firm} />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <AccessBoundarySidebar />

          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <h2 className="text-[22px] font-bold text-ink">
              {isAr ? "بيانات الحساب" : "Account details"}
            </h2>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr ? "العميل" : "Client"}
                </span>
                <p className="mt-1 text-[16px] font-bold text-ink">
                  {isAr ? firm.client.nameAr : firm.client.nameEn}
                </p>
              </div>
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr ? "معرّف حساب العميل" : "Client account ID"}
                </span>
                <p dir="ltr" className="font-latin mt-1 w-fit text-[16px] font-bold text-ink">
                  {firm.client.id}
                </p>
              </div>
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr
                    ? "البريد المسجّل · مخفي جزئيًا"
                    : "Registered email · masked"}
                </span>
                <p dir="ltr" className="font-latin mt-1 w-fit text-[16px] font-bold text-ink">
                  {firm.client.maskedEmail}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[16px]">
              <div className="flex flex-wrap items-center justify-between gap-[12px]">
                <div>
                  <h3 className="text-[18px] font-bold text-ink">
                    {isAr ? "الصلاحيات الحالية" : "Current permissions"}
                  </h3>
                  <p className="text-[13px] text-j2-muted">
                    {isAr
                      ? "الدور: موكل · عرض اللي شاركه المكتب معاه فقط."
                      : "Role: Client · View only records shared by the firm."}
                  </p>
                </div>
                <Link
                  href={`/admin/firms/${firm.id}/clients/${firm.client.id}/permissions`}
                >
                  <J2Button type="button" j2Variant="admin">
                    {isAr ? "تعديل الصلاحيات" : "Edit permissions"}
                  </J2Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[12px]">
                  <span className="text-[12px] text-j2-muted">
                    {isAr
                      ? "تنزيل المستندات المشتركة"
                      : "Download shared documents"}
                  </span>
                  <J2Status
                    tone={
                      firm.client.downloadSharedDocuments
                        ? "positive"
                        : "critical"
                    }
                    className="w-fit"
                  >
                    {firm.client.downloadSharedDocuments
                      ? isAr
                        ? "مسموح"
                        : "Allowed"
                      : isAr
                      ? "موقوف"
                      : "Blocked"}
                  </J2Status>
                </div>
                <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface p-[12px]">
                  <span className="text-[12px] text-j2-muted">
                    {isAr
                      ? "آخر نشاط أمني في التجربة"
                      : "Latest security event in demo"}
                  </span>
                  <span className="text-[13px] font-bold text-ink">
                    {isAr
                      ? firm.client.latestAuditAr
                      : firm.client.latestAuditEn}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                href={`/admin/firms/${firm.id}/clients/${firm.client.id}/reset`}
              >
                <J2Button type="button">
                  {isAr
                    ? "طلب إعادة تعيين كلمة المرور"
                    : "Request password reset"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function ClientAccountManagementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <ClientAccountManagementContent />
    </Suspense>
  );
}
