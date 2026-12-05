"use client";

import React from "react";
import { AdminFirmRecord } from "@/lib/demo-data";
import { useAppStore } from "@/lib/store";

export function TenantBoundaryStrip({ firm }: { firm: AdminFirmRecord }) {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  return (
    <div className="flex flex-wrap items-center gap-[14px] rounded-[12px] bg-admin-soft px-[16px] py-[10px] text-admin">
      <span className="text-[11px] font-bold">
        {isAr ? "المكتب المحدد" : "ACTIVE FIRM"}
      </span>
      <span className="text-[16px] font-bold">
        {isAr ? firm.nameAr : firm.nameEn}
      </span>
      <span dir="ltr" className="font-latin text-[12px] font-bold">
        {firm.id}
      </span>
    </div>
  );
}

export function AccessBoundarySidebar({
  extraAction,
}: {
  extraAction?: React.ReactNode;
}) {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  return (
    <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
      <h2 className="text-[20px] font-bold text-ink">
        {isAr ? "حدود الوصول" : "Access boundary"}
      </h2>
      <p className="text-[13px] text-j2-muted">
        {isAr
          ? "إدارة الحساب مش دخول بحساب العميل."
          : "Managing an account does not sign you in as that client."}
      </p>

      <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[12px]">
        <p className="text-[14px] font-bold text-ink">
          {isAr ? "كلمة المرور غير قابلة للعرض" : "Passwords are not viewable"}
        </p>
        <p className="text-[13px] leading-[19px] text-j2-muted">
          {isAr
            ? "المشرف ما يشوفش كلمة المرور الحالية، ولا رابط الاستعادة، ولا رموز التحقق."
            : "Admins cannot see the current password, recovery link, or verification codes."}
        </p>
      </div>

      <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[12px]">
        <p className="text-[14px] font-bold text-ink">
          {isAr ? "مكتب واحد فقط" : "One firm only"}
        </p>
        <p className="text-[13px] leading-[19px] text-j2-muted">
          {isAr
            ? "ملفات القضايا الخاصة وسجلات المكاتب الأخرى خارج النطاق."
            : "Private matter files and records from other firms are out of scope."}
        </p>
      </div>

      {extraAction}
    </div>
  );
}
