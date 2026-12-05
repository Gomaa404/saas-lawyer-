"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import {
  J2Button,
  J2HeroBanner,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { TenantBoundaryStrip } from "@/components/admin/TenantAccessBanner";
import { toast } from "sonner";

function ClientPermissionsContent() {
  const params = useParams<{ id: string; clientId: string }>();
  const router = useRouter();
  const { state, updateFirmClientDownload } = useAppStore();
  const isAr = state.locale === "ar";

  const firm =
    state.adminFirms.find((f) => f.id === params.id) ?? state.adminFirms[0];
  const [draftAllowed, setDraftAllowed] = useState(
    firm.client.downloadSharedDocuments
  );

  return (
    <JourneyShell
      brandLabel={isAr ? "قضايانا / إدارة الوصول" : "Qadayana / Access management"}
      showThemeToggle
      backHref={`/admin/firms/${firm.id}/clients/${firm.client.id}`}
      backLabelAr="رجوع للحساب"
      backLabelEn="Back to account"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow={
            isAr
              ? "إدارة الوصول / الصلاحيات"
              : "ACCESS MANAGEMENT / PERMISSIONS"
          }
          title={isAr ? "صلاحيات العميل" : "Client permissions"}
          subtitle={
            isAr
              ? "التغيير يخص العميل والمكتب الظاهرين هنا بس."
              : "Changes affect only the client and firm shown here."
          }
        />

        <TenantBoundaryStrip firm={firm} />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <h2 className="text-[18px] font-bold text-ink">
              {isAr ? "لا يمكن منحه من هنا" : "Cannot be granted here"}
            </h2>
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[12px]">
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "المستندات الخاصة" : "Private documents"}
              </p>
              <p className="text-[13px] leading-[19px] text-j2-muted">
                {isAr
                  ? "إتاحة التنزيل لا تجعل أي مستند خاص مرئيًا، ولا توسع المشاركة لأشخاص آخرين."
                  : "Allowing downloads never exposes private documents or extends sharing to others."}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <h2 className="text-[22px] font-bold text-ink">
              {isAr ? "صلاحيات ملفات الموكل" : "Client file permissions"}
            </h2>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr ? "العميل" : "Client"}
                </span>
                <p className="mt-1 text-[15px] font-bold text-ink">
                  {isAr ? firm.client.nameAr : firm.client.nameEn}
                </p>
              </div>
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr ? "معرّف حساب العميل" : "Client account ID"}
                </span>
                <p dir="ltr" className="font-latin mt-1 w-fit text-[15px] font-bold text-ink">
                  {firm.client.id}
                </p>
              </div>
              <div className="rounded-[12px] bg-raised p-[14px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {isAr
                    ? "البريد المسجّل · مخفي جزئيًا"
                    : "Registered email · masked"}
                </span>
                <p dir="ltr" className="font-latin mt-1 w-fit text-[15px] font-bold text-ink">
                  {firm.client.maskedEmail}
                </p>
              </div>
            </div>

            <div className="rounded-[12px] bg-raised px-[16px] py-[12px]">
              <p className="text-[13px] font-bold text-j2-muted">
                {isAr
                  ? "عرض القضايا والجلسات المشتركة"
                  : "View shared matters and hearings"}
              </p>
              <p className="mt-1 text-[15px] font-bold text-ink">
                {isAr
                  ? "مسموح ضمن المشاركة · ثابت لدور الموكل"
                  : "Allowed for shared records · fixed for client role"}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[16px] py-[14px]">
              <div>
                <p className="text-[13px] font-bold text-j2-muted">
                  {isAr
                    ? "تنزيل المستندات المشتركة"
                    : "Download shared documents"}
                </p>
                <p className="mt-1 text-[15px] font-bold text-ink">
                  {isAr
                    ? "اختار السماح أو الإيقاف ثم احفظ."
                    : "Allow or block downloads, then save."}
                </p>
              </div>

              <div className="flex items-center gap-[10px]">
                <J2Status tone={draftAllowed ? "positive" : "critical"}>
                  {draftAllowed
                    ? isAr
                      ? "مسموح حاليًا في المسودة"
                      : "Allowed in this draft"
                    : isAr
                    ? "موقوف في المسودة"
                    : "Blocked in this draft"}
                </J2Status>
                <J2Button
                  type="button"
                  onClick={() => setDraftAllowed((prev) => !prev)}
                >
                  {draftAllowed
                    ? isAr
                      ? "إيقاف التنزيل"
                      : "Block downloads"
                    : isAr
                    ? "السماح بالتنزيل"
                    : "Allow downloads"}
                </J2Button>
              </div>
            </div>

            <div className="flex justify-end gap-[8px]">
              <Link
                href={`/admin/firms/${firm.id}/clients/${firm.client.id}`}
              >
                <J2Button type="button">{isAr ? "إلغاء" : "Cancel"}</J2Button>
              </Link>
              <J2Button
                type="button"
                j2Variant="admin"
                onClick={() => {
                  updateFirmClientDownload(firm.id, draftAllowed);
                  toast.success(
                    isAr
                      ? `تم حفظ الصلاحيات لنطاق ${firm.id}`
                      : `Saved permissions for ${firm.id}`
                  );
                  router.push(
                    `/admin/firms/${firm.id}/clients/${firm.client.id}`
                  );
                }}
              >
                {isAr ? "حفظ الصلاحيات" : "Save permissions"}
              </J2Button>
            </div>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function ClientPermissionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <ClientPermissionsContent />
    </Suspense>
  );
}
