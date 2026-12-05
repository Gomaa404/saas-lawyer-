"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2Price,
  J2RiyalIcon,
} from "@/components/shared/Jam3takPrimitives";
import { toast } from "sonner";

export default function ReviewPublicationPage() {
  const { state, publishDraftPrice } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const planId = state.draftPriceEdit.planId;
  const currentPublished = state.publishedPrices[planId];
  const proposed = state.draftPriceEdit.proposedPrice;

  const planTitle =
    planId === "essential"
      ? isAr
        ? "الباقة الأساسية · الفوترة الشهرية"
        : "Essential plan · Monthly billing"
      : isAr
      ? "الباقة الاحترافية · الفوترة الشهرية"
      : "Professional plan · Monthly billing";

  return (
    <WorkspaceShell mode="admin">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px]">
            {isAr ? "مراجعة النشر" : "Review publication"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "تأكد من السعر الذي سيظهر على صفحة الأسعار العامة."
              : "Confirm the price visitors will see on the public pricing page."}
          </p>
        </div>
        <Link href="/admin/plans/edit">
          <J2Button type="button">
            {isAr ? "رجوع للتعديل" : "Back to edit"}
          </J2Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
        <J2KpiCard
          label={
            <span className="inline-flex items-center gap-[4px]">
              <span>{isAr ? "السعر العام الآن" : "Current public price"}</span>
              <J2RiyalIcon />
              <span>{isAr ? "/ شهر" : "/ month"}</span>
            </span>
          }
          value={
            <J2Price
              amount={currentPublished}
              isAr={isAr}
              iconClassName="size-[0.72em]"
            />
          }
        />
        <J2KpiCard
          label={
            <span className="inline-flex items-center gap-[4px]">
              <span>{isAr ? "السعر بعد النشر" : "Price after publication"}</span>
              <J2RiyalIcon />
              <span>{isAr ? "/ شهر" : "/ month"}</span>
            </span>
          }
          value={
            <J2Price
              amount={proposed}
              isAr={isAr}
              iconClassName="size-[0.72em]"
            />
          }
        />
      </div>

      <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[24px]">
        <h2 className="text-[20px] font-bold text-ink">{planTitle}</h2>
        <p className="text-[14px] text-j2-muted">
          {isAr
            ? "النشر يحدّث السعر المعروض للزوار. إدارة العقود الحالية خارج نطاق هذه التجربة."
            : "Publishing updates the price shown to visitors. Existing contracts are outside this demo."}
        </p>
        <div className="flex flex-wrap justify-end gap-[8px]">
          <Link href="/admin/plans">
            <J2Button type="button">{isAr ? "إلغاء" : "Cancel"}</J2Button>
          </Link>
          <J2Button
            type="button"
            j2Variant="admin"
            onClick={() => {
              publishDraftPrice();
              toast.success(
                isAr
                  ? "تم نشر السعر الجديد على صفحة الأسعار العامة"
                  : "Published new price to public pricing"
              );
              router.push("/pricing");
            }}
          >
            {isAr ? "انشر واعرض الموقع" : "Publish and view site"}
          </J2Button>
        </div>
      </div>
    </WorkspaceShell>
  );
}
