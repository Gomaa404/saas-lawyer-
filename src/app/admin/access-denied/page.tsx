"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import { TenantBoundaryStrip } from "@/components/admin/TenantAccessBanner";

export default function AccessDeniedPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const firm =
    state.adminFirms.find((f) => f.id === state.selectedAdminFirmId) ??
    state.adminFirms[0];

  return (
    <JourneyShell
      brandLabel={isAr ? "قضايانا / إدارة الوصول" : "Qadayana / Access management"}
      showThemeToggle
      backHref={`/admin/firms/${firm.id}/clients`}
      backLabelAr="رجوع للعملاء"
      backLabelEn="Back to clients"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow={
            isAr ? "إدارة الوصول / الخصوصية" : "ACCESS MANAGEMENT / PRIVACY"
          }
          title={isAr ? "الوصول مرفوض" : "Access denied"}
          subtitle={
            isAr
              ? "الطلب خارج نطاق المكتب أو الصلاحيات المتاحة."
              : "The request is outside the firm scope or available permissions."
          }
        />

        <TenantBoundaryStrip firm={firm} />

        <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
          <div className="flex flex-col gap-[4px] rounded-[12px] bg-critical-soft px-[16px] py-[12px] text-critical">
            <p className="text-[15px] font-bold">
              {isAr ? "لم يتم عرض أي بيانات" : "No records displayed"}
            </p>
            <p className="text-[14px]">
              {isAr
                ? "ما بنأكدش وجود الحساب أو الملف المطلوب خارج النطاق. ارجع للمكتب المتاح لك أو اطلب الصلاحية من المسؤول."
                : "We do not confirm whether an out-of-scope account or file exists. Return to your authorized firm or request permission."}
            </p>
          </div>

          <div className="flex justify-end">
            <Link href={`/admin/firms/${firm.id}/clients`}>
              <J2Button type="button" j2Variant="admin">
                {isAr ? "الرجوع للمكتب المحدد" : "Return to selected firm"}
              </J2Button>
            </Link>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}
