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

export default function AdminPermissionsPage() {
  const { state, togglePlatformPermission } = useAppStore();
  const isAr = state.locale === "ar";
  const granted = state.platformPermissions.supportViewReports;

  return (
    <WorkspaceShell mode="admin">
      <J2PageHeader
        title={isAr ? "صلاحيات فريق المنصة" : "Platform team permissions"}
        subtitle={
          isAr
            ? "إدارة ما يقدر فريق المنصة يشوفه. الوصول للمكاتب مسار منفصل."
            : "Manage platform staff access. Firm-account access is a separate flow."
        }
        action={
          <>
            <Link href="/admin/members">
              <J2Button type="button">
                {isAr ? "أعضاء المنصة" : "Platform members"}
              </J2Button>
            </Link>
            <Link href="/admin">
              <J2Button type="button">
                {isAr ? "رجوع للإدارة" : "Back to admin"}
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

        <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised p-[16px]">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[12px] font-bold text-admin">
              {isAr ? "مسؤول دعم المنصة" : "Platform support agent"}
            </span>
            <span className="text-[17px] font-bold text-ink">
              {isAr ? "عرض تقارير الاشتراك" : "View subscription reports"}
            </span>
            <span className="text-[13px] text-j2-muted">
              {isAr
                ? "قراءة مؤشرات عامة، من غير نشر الأسعار أو فتح قضايا المكاتب."
                : "Read aggregate reports; this does not publish pricing or open firm matters."}
            </span>
          </div>

          <div className="flex items-center gap-[12px]">
            <div className="flex flex-col items-end">
              <span className="text-[11px] text-j2-muted">
                {isAr ? "الحالة الحالية" : "Current state"}
              </span>
              <J2Status tone={granted ? "positive" : "neutral"}>
                {granted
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
                togglePlatformPermission();
                toast.success(
                  isAr ? "تم تحديث صلاحية المنصة" : "Platform permission updated"
                );
              }}
            >
              {isAr ? "تبديل الصلاحية" : "Toggle access"}
            </J2Button>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-[8px]">
          <Link href="/admin/firms/FIR-0104/clients">
            <J2Button type="button">
              {isAr ? "إدارة وصول عملاء المكاتب" : "Manage firm client access"}
            </J2Button>
          </Link>
          <Link href="/admin/plans">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "الباقات والتسعير" : "Plans and pricing"}
            </J2Button>
          </Link>
          <Link href="/admin/members">
            <J2Button type="button" j2Variant="admin">
              {isAr ? "أعضاء المنصة" : "Platform members"}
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
