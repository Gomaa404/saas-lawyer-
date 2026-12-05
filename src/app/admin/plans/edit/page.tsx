"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import { createEditPriceSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2Price,
  J2RiyalIcon,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import { toast } from "sonner";

type EditPriceValues = {
  planId: "essential" | "professional";
  proposedPrice: number;
};

export default function EditPlanPricePage() {
  const { state, setDraftPrice } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const activePlanId = state.draftPriceEdit.planId;
  const currentPublished = state.publishedPrices[activePlanId];

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditPriceValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createEditPriceSchema(state.locale)) as never,
    defaultValues: {
      planId: activePlanId,
      proposedPrice: state.draftPriceEdit.proposedPrice || 379,
    },
  });

  useEffect(() => {
    reset(
      {
        planId: activePlanId,
        proposedPrice: state.draftPriceEdit.proposedPrice || 379,
      },
      { keepErrors: false }
    );
  }, [state.locale, activePlanId, state.draftPriceEdit.proposedPrice, reset]);

  const liveProposed = useWatch({ control, name: "proposedPrice" });

  const onSubmit = async (values: EditPriceValues) => {
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          actorRole: "admin",
          locale: state.locale,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toast.error(
          json.error ??
            (isAr ? "أدخل سعرًا صحيحًا للمراجعة" : "Enter a valid price")
        );
        return;
      }
      setDraftPrice(values.planId, values.proposedPrice);
      router.push("/admin/plans/review");
    } catch {
      toast.error(isAr ? "تعذر التحقق من السعر" : "Validation request failed");
    }
  };

  const planTitle =
    activePlanId === "essential"
      ? isAr
        ? "الباقة الأساسية"
        : "Essential"
      : isAr
      ? "الباقة الاحترافية"
      : "Professional";

  return (
    <WorkspaceShell mode="admin">
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div>
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px]">
            {isAr
              ? `تعديل سعر ${planTitle}`
              : `Edit ${planTitle} pricing`}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "وضع المراجعة لا يغيّر السعر العام حتى تؤكد النشر."
              : "Reviewing a draft won’t change the public price until you publish."}
          </p>
        </div>
        <Link href="/admin/plans">
          <J2Button type="button">
            {isAr ? "رجوع للباقات" : "Back to plans"}
          </J2Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={
            <span className="inline-flex items-center gap-[4px]">
              <span>{isAr ? "السعر المنشور" : "Current price"}</span>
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
              <span>{isAr ? "السعر المقترح" : "Proposed price"}</span>
              <J2RiyalIcon />
              <span>{isAr ? "/ شهر" : "/ month"}</span>
            </span>
          }
          value={
            <J2Price
              amount={Number(liveProposed) || 0}
              isAr={isAr}
              iconClassName="size-[0.72em]"
            />
          }
        />
        <J2KpiCard
          label={isAr ? "دورية الفوترة" : "Billing cadence"}
          value={isAr ? "شهري" : "Monthly"}
        />
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
      >
        <h2 className="text-[20px] font-bold text-ink">
          {isAr ? "تفاصيل التعديل" : "Change details"}
        </h2>
        <p className="text-[14px] font-bold text-ink">
          {isAr ? `الباقة · ${planTitle}` : `Plan · ${planTitle}`}
        </p>

        <J2FormField
          id="edit-price-input"
          label={
            isAr
              ? "السعر المقترح · ريال سعودي شهريًا"
              : "Proposed price · Saudi riyals per month"
          }
          error={errors.proposedPrice?.message}
          hint={
            isAr
              ? "القيمة معبّاة للتجربة. في المنتج الفعلي يكتبها المشرف المخوّل."
              : "The demo uses a preset amount. In production, an authorized admin enters it."
          }
        >
          <input type="hidden" {...register("planId")} />
          <J2Input
            id="edit-price-input"
            type="number"
            dir="ltr"
            hasError={Boolean(errors.proposedPrice)}
            className="max-w-[220px]"
            {...register("proposedPrice", { valueAsNumber: true })}
          />
        </J2FormField>

        <div className="flex justify-end">
          <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
            {isAr ? "متابعة للمراجعة" : "Continue to review"}
          </J2Button>
        </div>
      </form>
    </WorkspaceShell>
  );
}
