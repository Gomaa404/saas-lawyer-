"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import {
  AccessBoundarySidebar,
  TenantBoundaryStrip,
} from "@/components/admin/TenantAccessBanner";

function AdminSecureResetContent() {
  const params = useParams<{ id: string; clientId: string }>();
  const { state, recordClientResetRequest } = useAppStore();
  const isAr = state.locale === "ar";
  const [confirmed, setConfirmed] = useState(false);

  const firm =
    state.adminFirms.find((f) => f.id === params.id) ?? state.adminFirms[0];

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
              ? "إدارة الوصول / الاستعادة"
              : "ACCESS MANAGEMENT / RECOVERY"
          }
          title={
            confirmed
              ? isAr
                ? "تم تسجيل طلب إعادة التعيين"
                : "Password reset request recorded"
              : isAr
              ? "طلب إعادة تعيين كلمة المرور"
              : "Request password reset"
          }
          subtitle={
            confirmed
              ? isAr
                ? "محاكاة لإرسال الرابط من غير عرض الرابط نفسه."
                : "Simulated link dispatch without exposing the link itself."
              : isAr
              ? "راجع العميل والوجهة المقنّعة قبل التأكيد."
              : "Review the client and masked destination before confirming."
          }
        />

        <TenantBoundaryStrip firm={firm} />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <AccessBoundarySidebar />

          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <h2 className="text-[22px] font-bold text-ink">
              {confirmed
                ? isAr
                  ? "الخطوة التالية للعميل"
                  : "Next step for the client"
                : isAr
                ? "وجهة إرسال الرابط"
                : "Recovery destination"}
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

            {!confirmed ? (
              <>
                <div className="flex flex-col gap-[4px] rounded-[12px] bg-admin-soft px-[16px] py-[12px] text-admin">
                  <p className="text-[15px] font-bold">
                    {isAr
                      ? "إعادة تعيين، مش كشف لكلمة المرور"
                      : "Reset, never reveal"}
                  </p>
                  <p className="text-[14px]">
                    {isAr
                      ? "بعد التأكيد يُرسل رابط صالح لمدة قصيرة ولمرة واحدة للبريد الموثّق فقط."
                      : "On confirmation, a short-lived single-use link goes only to the verified email."}
                  </p>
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
                      recordClientResetRequest(firm.id);
                      setConfirmed(true);
                    }}
                  >
                    {isAr
                      ? "تأكيد طلب إعادة التعيين"
                      : "Confirm reset request"}
                  </J2Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-[4px] rounded-[12px] bg-success-soft px-[16px] py-[12px] text-success">
                  <p className="text-[15px] font-bold">
                    {isAr ? "الرابط خاص بالعميل" : "Link is private to client"}
                  </p>
                  <p className="text-[14px]">
                    {isAr
                      ? "العميل يختار كلمة مرور جديدة من الرابط المرسل لبريده الموثّق. البروتوتايب لا يرسل بريدًا حقيقيًا."
                      : "The client chooses a new password from the link sent to their verified email. The demo sends no real email."}
                  </p>
                </div>

                <div className="flex justify-end">
                  <Link
                    href={`/admin/firms/${firm.id}/clients/${firm.client.id}`}
                  >
                    <J2Button type="button" j2Variant="admin">
                      {isAr ? "العودة لحساب العميل" : "Back to client account"}
                    </J2Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </JourneyShell>
  );
}

export default function AdminSecureResetPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <AdminSecureResetContent />
    </Suspense>
  );
}
