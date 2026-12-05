"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import { createAccountSetupSchema } from "@/lib/schemas";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import { toast } from "sonner";

type AccountValues = {
  name: string;
  workEmail: string;
};

export default function AccountSetupPage() {
  const { state, updateOnboardingAccount } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AccountValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createAccountSetupSchema(state.locale)),
    defaultValues: {
      name: state.ownerName || (isAr ? "سارة الرشيد" : "Sara Al-Rashid"),
      workEmail: state.signedInEmail || "owner@example.com",
    },
  });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const onSubmit = async (values: AccountValues) => {
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: "account",
          locale: state.locale,
          ...values,
        }),
      });
      if (!res.ok) {
        toast.error(
          isAr ? "تحقق من البيانات المدخلة" : "Please check your inputs"
        );
        return;
      }
      updateOnboardingAccount(values.name, values.workEmail);
      router.push("/setup/firm");
    } catch {
      toast.error(isAr ? "حدث خطأ غير متوقع" : "Unexpected error");
    }
  };

  return (
    <JourneyShell backHref="/" backLabelAr="الموقع الرئيسي" backLabelEn="Main site">
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="01 / ACCOUNT"
          title={isAr ? "ابدأ إنشاء مكتبك" : "Start setting up your firm"}
          subtitle={
            isAr
              ? "ابدأ بحسابك الشخصي، وبعده أنشئ مساحة مكتبك. الدفع مش جزء من الخطوة دي."
              : "Start with your own account, then create the firm workspace. No payment at this step."
          }
        />

        {/* Setup Progress (60:7057) */}
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <div className="rounded-[8px] bg-admin-soft px-[14px] py-[8px] text-[14px] font-bold text-admin">
            {isAr ? "01   الحساب" : "01   Account"}
          </div>
          <div className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted">
            {isAr ? "02   إنشاء المكتب" : "02   Create firm"}
          </div>
          <div className="rounded-[8px] bg-raised px-[14px] py-[8px] text-[14px] font-bold text-j2-muted">
            {isAr ? "03   الباقة" : "03   Plan"}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          {/* Setup Guidance */}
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
                {isAr ? "عندك مكتب بالفعل؟" : "Already have a firm?"}
              </p>
              <p className="text-[14px] text-j2-muted">
                {isAr
                  ? "ادخل لحسابك الحالي بدل إنشاء مساحة جديدة."
                  : "Sign in to your existing workspace instead of creating another."}
              </p>
            </div>
            <div className="flex justify-end">
              <Link href="/sign-in">
                <J2Button type="button">
                  {isAr
                    ? "تسجيل الدخول للمكتب الحالي"
                    : "Sign in to existing firm"}
                </J2Button>
              </Link>
            </div>
          </div>

          {/* Account Setup Form */}
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
          >
            <h2 className="text-[23px] font-bold leading-[32px] text-ink">
              {isAr ? "حساب مالك المكتب" : "Firm owner account"}
            </h2>

            <J2FormField
              id="setup-name"
              label={isAr ? "الاسم" : "Name"}
              error={errors.name?.message}
            >
              <J2Input
                id="setup-name"
                placeholder={isAr ? "سارة الرشيد" : "Sara Al-Rashid"}
                hasError={Boolean(errors.name)}
                {...register("name")}
              />
            </J2FormField>

            <J2FormField
              id="setup-email"
              label={isAr ? "البريد المهني" : "Work email"}
              error={errors.workEmail?.message}
            >
              <J2Input
                id="setup-email"
                type="email"
                dir="ltr"
                placeholder="owner@example.com"
                hasError={Boolean(errors.workEmail)}
                {...register("workEmail")}
              />
            </J2FormField>

            <div className="flex flex-wrap items-center justify-end gap-[8px] pt-2">
              <J2Button
                type="button"
                onClick={() => {
                  updateOnboardingAccount(
                    isAr ? "سارة الرشيد" : "Sara Al-Rashid",
                    "owner@example.com"
                  );
                  router.push("/setup/firm");
                }}
              >
                {isAr
                  ? "استخدام حساب تجريبي موجود"
                  : "Use existing demo account"}
              </J2Button>
              <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
                {isAr ? "إنشاء حساب تجريبي" : "Create demo account"}
              </J2Button>
            </div>
          </form>
        </div>
      </div>
    </JourneyShell>
  );
}
