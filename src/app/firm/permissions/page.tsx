"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { toast } from "sonner";

export default function FirmPermissionsPage() {
  const { state, toggleFirmPermission } = useAppStore();
  const isAr = state.locale === "ar";

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "الأدوار والصلاحيات" : "Roles and permissions"}
        subtitle={
          isAr
            ? "إدارة صلاحيات الموكلين وفريق العمل داخل المكتب ده فقط."
            : "Manage client and team permissions in this firm only."
        }
        action={
          <>
            <Link href="/firm/members">
              <J2Button type="button">
                {isAr ? "أعضاء المكتب" : "Firm members"}
              </J2Button>
            </Link>
            <Link href="/firm">
              <J2Button type="button">
                {isAr ? "رجوع للمكتب" : "Back to workspace"}
              </J2Button>
            </Link>
          </>
        }
      />

      <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
        <div>
          <h2 className="text-[22px] font-bold text-ink">
            {isAr ? "الصلاحيات القابلة للإدارة" : "Manageable permissions"}
          </h2>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "التغيير هنا ينطبق فورًا في العرض التجريبي."
              : "Changes apply immediately in this demo."}
          </p>
        </div>

        {/* Client default download permission */}
        <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised p-[16px]">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[12px] font-bold text-identity-accent">
              {isAr ? "الموكل · صلاحية افتراضية" : "Client · Default permission"}
            </span>
            <span className="text-[17px] font-bold text-ink">
              {isAr ? "تنزيل المستندات المشتركة" : "Download shared documents"}
            </span>
            <span className="text-[13px] text-j2-muted">
              {isAr
                ? "الإعداد الافتراضي للموكلين الجدد. المستندات غير المشتركة تظل خاصة."
                : "Default for new clients. Unshared files remain private."}
            </span>
          </div>

          <div className="flex items-center gap-[12px]">
            <div className="flex flex-col items-end">
              <span className="text-[11px] text-j2-muted">
                {isAr ? "الحالة الحالية" : "Current state"}
              </span>
              <J2Status
                tone={
                  state.firmPermissions.clientDownloadDefault
                    ? "positive"
                    : "neutral"
                }
              >
                {state.firmPermissions.clientDownloadDefault
                  ? isAr
                    ? "مسموح"
                    : "Allowed"
                  : isAr
                  ? "غير ممنوح"
                  : "Not granted"}
              </J2Status>
            </div>
            <J2Button
              type="button"
              onClick={() => {
                toggleFirmPermission("clientDownloadDefault");
                toast.success(
                  isAr ? "تم تحديث الصلاحية" : "Permission updated"
                );
              }}
            >
              {isAr ? "تبديل الصلاحية" : "Toggle access"}
            </J2Button>
          </div>
        </div>

        {/* Staff hearing updates */}
        <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised p-[16px]">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[12px] font-bold text-identity-accent">
              {isAr ? "موظف تنسيق الجلسات" : "Scheduling staff"}
            </span>
            <span className="text-[17px] font-bold text-ink">
              {isAr
                ? "تحديث مواعيد الجلسات المعيّنة"
                : "Update assigned hearing dates"}
            </span>
            <span className="text-[13px] text-j2-muted">
              {isAr
                ? "داخل المكتب الحالي والقضايا المسندة فقط."
                : "Only in this firm and for assigned matters."}
            </span>
          </div>

          <div className="flex items-center gap-[12px]">
            <div className="flex flex-col items-end">
              <span className="text-[11px] text-j2-muted">
                {isAr ? "الحالة الحالية" : "Current state"}
              </span>
              <J2Status
                tone={
                  state.firmPermissions.staffUpdateHearings
                    ? "positive"
                    : "neutral"
                }
              >
                {state.firmPermissions.staffUpdateHearings
                  ? isAr
                    ? "مسموح"
                    : "Allowed"
                  : isAr
                  ? "غير ممنوح"
                  : "Not granted"}
              </J2Status>
            </div>
            <J2Button
              type="button"
              onClick={() => {
                toggleFirmPermission("staffUpdateHearings");
                toast.success(
                  isAr ? "تم تحديث الصلاحية" : "Permission updated"
                );
              }}
            >
              {isAr ? "تبديل الصلاحية" : "Toggle access"}
            </J2Button>
          </div>
        </div>

        <div className="flex justify-end">
          <Link href="/firm/members">
            <J2Button type="button" j2Variant="firm">
              {isAr ? "أعضاء المكتب" : "Firm members"}
            </J2Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-[4px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
        <p className="text-[15px] font-bold text-ink">
          {isAr
            ? "الصلاحيات الحساسة منفصلة"
            : "Sensitive permissions are separate"}
        </p>
        <p className="text-[13px] text-j2-muted">
          {isAr
            ? "مافيش تغيير بيدي حق مشاهدة كلمات مرور أو سجلات مكتب تاني."
            : "No change grants access to passwords or other firms’ records."}
        </p>
      </div>
    </WorkspaceShell>
  );
}
