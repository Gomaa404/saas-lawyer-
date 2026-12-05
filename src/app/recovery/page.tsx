"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import { createRecoverySchema } from "@/lib/schemas";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import { toast } from "sonner";

type RecoveryValues = {
  email: string;
};

export default function RecoveryPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecoveryValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createRecoverySchema(state.locale)),
    defaultValues: { email: "name@example.com" },
  });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const onSubmit = async (values: RecoveryValues) => {
    try {
      const res = await fetch("/api/auth/recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale: state.locale }),
      });
      if (!res.ok) {
        toast.error(
          isAr ? "أدخل بريدًا إلكترونيًا صحيحًا" : "Enter a valid email address"
        );
        return;
      }
      setSubmitted(true);
    } catch {
      toast.error(isAr ? "تعذر إرسال الطلب" : "Failed to submit request");
    }
  };

  return (
    <JourneyShell
      showThemeToggle
      backHref="/sign-in"
      backLabelAr="رجوع للدخول"
      backLabelEn="Back to sign-in"
    >
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="firm"
          eyebrow={isAr ? "الدخول / الاستعادة" : "SIGN-IN / RECOVERY"}
          title={
            submitted
              ? isAr
                ? "تم استلام طلب الاستعادة"
                : "Recovery request received"
              : isAr
              ? "استعادة الحساب"
              : "Recover your account"
          }
          subtitle={
            submitted
              ? isAr
                ? "راجع بريدك واتبع التعليمات إن وصلتك رسالة."
                : "Check your inbox and follow the instructions if a message arrives."
              : isAr
              ? "استخدم بريدك المسجّل. مش هنطلب كلمة المرور الحالية."
              : "Use your registered email. We won’t ask for your current password."
          }
        />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          {/* Guidance panel */}
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <h2 className="text-[18px] font-bold text-ink">
              {isAr
                ? "الاستعادة بتفضل تحت سيطرتك"
                : "Recovery stays in your control"}
            </h2>
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[16px] py-[12px]">
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "الرابط لمرة واحدة" : "Single-use link"}
              </p>
              <p className="text-[14px] leading-[20px] text-j2-muted">
                {isAr
                  ? "في التطبيق الرابط يوصلك على بريدك الموثّق، وما تشاركوش مع حد."
                  : "In production the link goes to your verified email. Do not share it."}
              </p>
            </div>
          </div>

          {/* Form or Confirmation Card */}
          {!submitted ? (
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
            >
              <J2FormField
                id="recovery-email"
                label={isAr ? "البريد الإلكتروني" : "Email address"}
                error={errors.email?.message}
              >
                <J2Input
                  id="recovery-email"
                  type="email"
                  dir="ltr"
                  placeholder="name@example.com"
                  hasError={Boolean(errors.email)}
                  {...register("email")}
                />
              </J2FormField>

              <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[16px] py-[12px]">
                <p className="text-[15px] font-bold text-ink">
                  {isAr ? "دي محاكاة فقط" : "Simulation only"}
                </p>
                <p className="text-[14px] text-j2-muted">
                  {isAr
                    ? "ما تدخلش بريد حقيقي. الطلب التجريبي ما بيبعتش رسالة."
                    : "Don’t enter a real email. The demo does not send a message."}
                </p>
              </div>

              <div className="flex justify-end">
                <J2Button type="submit" j2Variant="firm" disabled={isSubmitting}>
                  {isAr
                    ? "محاكاة طلب الاستعادة"
                    : "Simulate recovery request"}
                </J2Button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
              <h2 className="text-[22px] font-bold text-ink">
                {isAr ? "راجع بريدك" : "Check your inbox"}
              </h2>
              <div className="flex flex-col gap-[4px] rounded-[12px] bg-success-soft px-[16px] py-[12px] text-success">
                <p className="text-[15px] font-bold">
                  {isAr ? "الرد واحد لكل الطلبات" : "Uniform response"}
                </p>
                <p className="text-[14px]">
                  {isAr
                    ? "لو البريد مرتبط بحساب مؤهّل، هيوصله رابط مؤقت. رسالة التأكيد ما بتكشفش إذا كان الحساب موجودًا."
                    : "If the email belongs to an eligible account, it receives a temporary link without confirming whether the account exists."}
                </p>
              </div>
              <div className="flex justify-end gap-[8px]">
                <J2Button type="button" onClick={() => setSubmitted(false)}>
                  {isAr ? "طلب جديد" : "New request"}
                </J2Button>
                <Link href="/sign-in">
                  <J2Button type="button" j2Variant="firm">
                    {isAr ? "العودة إلى تسجيل الدخول" : "Return to sign-in"}
                  </J2Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </JourneyShell>
  );
}
