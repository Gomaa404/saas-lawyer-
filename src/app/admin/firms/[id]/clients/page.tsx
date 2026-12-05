"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import {
  AccessBoundarySidebar,
  TenantBoundaryStrip,
} from "@/components/admin/TenantAccessBanner";

function FirmClientAccountsContent() {
  const params = useParams<{ id: string }>();
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const firm =
    state.adminFirms.find((f) => f.id === params.id) ?? state.adminFirms[0];

  return (
    <JourneyShell
      brandLabel={isAr ? "قضايانا / إدارة الوصول" : "Qadayana / Access management"}
      showThemeToggle
      backHref="/admin/firms"
      backLabelAr="كل المكاتب"
      backLabelEn="All firms"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow={
            isAr ? "إدارة المنصة / المكاتب" : "PLATFORM / LAW FIRMS"
          }
          title={isAr ? "عملاء المكتب" : "Firm client accounts"}
          subtitle={
            isAr
              ? "اختار العميل من المكتب المحدد لإدارة حسابه وصلاحياته."
              : "Choose a client in the selected firm to manage their account and permissions."
          }
        />

        <TenantBoundaryStrip firm={firm} />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <AccessBoundarySidebar
            extraAction={
              <Link href="/admin/access-denied" className="pt-1">
                <J2Button type="button" className="w-full">
                  {isAr ? "تجربة وصول خارج النطاق" : "Try out-of-scope access"}
                </J2Button>
              </Link>
            }
          />

          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <div>
              <h2 className="text-[22px] font-bold text-ink">
                {isAr
                  ? "حسابات العملاء في نطاق المكتب"
                  : "Accounts in this firm"}
              </h2>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "بيانات تجريبية؛ كل مكتب هنا له حساب عميل مستقل."
                  : "Demo data; each example firm has a separate client account."}
              </p>
            </div>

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

            <div className="flex justify-end">
              <Link href={`/admin/firms/${firm.id}/clients/${firm.client.id}`}>
                <J2Button type="button" j2Variant="admin">
                  {isAr ? "إدارة حساب العميل" : "Manage client account"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function FirmClientAccountsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <FirmClientAccountsContent />
    </Suspense>
  );
}
