"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import { createFirmSchema, TEAM_SIZE_OPTIONS } from "@/lib/schemas";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

type FirmValues = {
  firmName: string;
  city: string;
  teamSize: (typeof TEAM_SIZE_OPTIONS)[number];
};

export default function CreateFirmPage() {
  const { state, updateOnboardingFirm } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FirmValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createFirmSchema(state.locale)),
    defaultValues: {
      firmName: isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn,
      city: isAr ? state.firmProfile.city : "Riyadh",
      teamSize: "2–12",
    },
  });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const onSubmit = async (values: FirmValues) => {
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: "firm",
          locale: state.locale,
          ...values,
        }),
      });
      if (!res.ok) {
        toast.error(
          isAr ? "تحقق من بيانات المكتب" : "Please verify firm details"
        );
        return;
      }
      updateOnboardingFirm(values.firmName, values.city, values.teamSize);
      router.push("/setup/plan");
    } catch {
      toast.error(isAr ? "حدث خطأ غير متوقع" : "Unexpected error");
    }
  };

  return (
    <JourneyShell backHref="/" backLabelAr="الموقع الرئيسي" backLabelEn="Main site">
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="02 / WORKSPACE"
          title={isAr ? "أنشئ مساحة مكتبك" : "Create your firm workspace"}
          subtitle={
            isAr
              ? "الفوترة مرتبطة بالمكتب، مش بحساب شخص بعينه. أنشئ المكتب أولًا."
              : "Billing belongs to the firm, not an individual account. Create the firm first."
          }
        />

        {/* Setup Progress (60:7161) */}
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <Link
            href="/setup/account"
            className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted transition-colors hover:text-ink"
          >
            {isAr ? "✓   الحساب" : "✓   Account"}
          </Link>
          <div className="rounded-[8px] bg-admin-soft px-[14px] py-[8px] text-[14px] font-bold text-admin">
            {isAr ? "02   إنشاء المكتب" : "02   Create firm"}
          </div>
          <div className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted">
            {isAr ? "03   الباقة" : "03   Plan"}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[20px]">
            <p className="text-[16px] font-bold text-admin">
              {isAr ? "عرض تجريبي" : "Prototype demo"}
            </p>
            <p className="text-[14px] leading-[20px] text-j2-muted">
              {isAr
                ? "الحقول هنا معبّاة للتجربة. لا تستخدم بيانات حقيقية."
                : "Fields are prefilled for the demo. Don’t use real details."}
            </p>
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface px-[16px] py-[12px]">
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "الخطوة التالية اختيارية" : "The next step is optional"}
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "تقدر تكمل مجانًا من غير بطاقة. الاسم والهوية متاحين للتخصيص من داخل المكتب."
                  : "Continue free without a card. You can customize the firm brand from your workspace."}
              </p>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
          >
            <h2 className="text-[23px] font-bold leading-[32px] text-ink">
              {isAr ? "بيانات المكتب" : "Firm details"}
            </h2>

            <J2FormField
              id="firm-name"
              label={isAr ? "اسم المكتب" : "Firm name"}
              error={errors.firmName?.message}
            >
              <J2Input
                id="firm-name"
                placeholder={
                  isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm"
                }
                hasError={Boolean(errors.firmName)}
                {...register("firmName")}
              />
            </J2FormField>

            <J2FormField
              id="firm-city"
              label={isAr ? "مدينة المكتب" : "City"}
              error={errors.city?.message}
            >
              <J2Input
                id="firm-city"
                placeholder={isAr ? "الرياض" : "Riyadh"}
                hasError={Boolean(errors.city)}
                {...register("city")}
              />
            </J2FormField>

            <J2FormField
              id="firm-team-size"
              label={isAr ? "حجم الفريق" : "Team size"}
              error={errors.teamSize?.message}
            >
              <Controller
                name="teamSize"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="firm-team-size"
                      className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[16px] text-[14px] font-bold text-ink"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-[12px] border border-line bg-surface">
                      {TEAM_SIZE_OPTIONS.map((opt) => (
                        <SelectItem
                          key={opt}
                          value={opt}
                          className="font-bold text-ink"
                        >
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </J2FormField>

            <div className="flex flex-wrap items-center justify-end gap-[8px] pt-2">
              <Link href="/setup/account">
                <J2Button type="button">
                  {isAr ? "رجوع للحساب" : "Back to account"}
                </J2Button>
              </Link>
              <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
                {isAr ? "إنشاء المكتب ومتابعة" : "Create firm and continue"}
              </J2Button>
            </div>
          </form>
        </div>
      </div>
    </JourneyShell>
  );
}
