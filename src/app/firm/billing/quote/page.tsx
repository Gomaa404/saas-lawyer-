"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import { createCustomQuoteSchema, SEAT_RANGE_OPTIONS } from "@/lib/schemas";
import { JourneyShell } from "@/components/shells/JourneyShell";
import { J2Button, J2HeroBanner } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input, J2Textarea } from "@/components/shared/FormField";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

type QuoteValues = {
  firmName: string;
  contactEmail: string;
  expectedSeats: (typeof SEAT_RANGE_OPTIONS)[number];
  firmNeeds: string;
};

export default function CustomQuotePage() {
  const { state, submitCustomQuote } = useAppStore();
  const isAr = state.locale === "ar";
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createCustomQuoteSchema(state.locale)),
    defaultValues: {
      firmName: isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn,
      contactEmail: state.signedInEmail || "partner@alrashed.law",
      expectedSeats: "25+",
      firmNeeds: isAr
        ? "مقاعد أكثر ودعم إعداد"
        : "More seats and onboarding support",
    },
  });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const onSubmit = async (values: QuoteValues) => {
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale: state.locale }),
      });
      if (!res.ok) {
        toast.error(
          isAr ? "تحقق من تفاصيل الطلب" : "Please verify your quote details"
        );
        return;
      }
      submitCustomQuote(values.expectedSeats, values.firmNeeds);
      setSubmitted(true);
      toast.success(
        isAr ? "تم تسجيل طلب العرض بنجاح" : "Custom quote request recorded"
      );
    } catch {
      toast.error(isAr ? "حدث خطأ غير متوقع" : "Unexpected error");
    }
  };

  return (
    <JourneyShell backHref="/" backLabelAr="الموقع الرئيسي" backLabelEn="Main site">
      <div className="mx-auto flex w-full max-w-[1328px] flex-col gap-[16px] px-[28px] py-[24px] max-sm:px-[16px]">
        <J2HeroBanner
          tone="admin"
          eyebrow="BILLING / CUSTOM QUOTE"
          title={
            isAr
              ? "اطلب عرضًا على مقاس مكتبك"
              : "Request a quote tailored to your firm"
          }
          subtitle={
            isAr
              ? "الطلب مش اشتراك ولا موافقة على دفع. الباقة الحالية تفضل زي ما هي."
              : "A quote request is not a subscription or a payment approval. Your current plan stays unchanged."
          }
        />

        <div className="grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[350px_1fr]">
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[20px]">
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-surface px-[16px] py-[12px]">
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "بعد الطلب" : "What happens next"}
              </p>
              <p className="text-[14px] leading-[20px] text-j2-muted">
                {isAr
                  ? "في المنتج الفعلي الفريق يراجع الطلب ويتواصل مع مسؤول المكتب. مفيش مبلغ بيتحصّل من الإجراء ده."
                  : "In production our team reviews the request and contacts the firm owner. No charge is made for this action."}
              </p>
            </div>
            <p className="text-[16px] font-bold text-admin">
              {isAr ? "عرض تجريبي" : "Prototype demo"}
            </p>
            <p className="text-[14px] leading-[20px] text-j2-muted">
              {isAr
                ? "الحقول هنا معبّاة للتجربة. لا تستخدم بيانات حقيقية."
                : "Fields are prefilled for the demo. Don’t use real details."}
            </p>
          </div>

          {!submitted ? (
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]"
            >
              <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <J2FormField
                  id="quote-firm-name"
                  label={isAr ? "اسم المكتب" : "Firm name"}
                  error={errors.firmName?.message}
                >
                  <J2Input
                    id="quote-firm-name"
                    placeholder={
                      isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm"
                    }
                    hasError={Boolean(errors.firmName)}
                    {...register("firmName")}
                  />
                </J2FormField>

                <J2FormField
                  id="quote-email"
                  label={isAr ? "بريد التواصل" : "Contact email"}
                  error={errors.contactEmail?.message}
                >
                  <J2Input
                    id="quote-email"
                    type="email"
                    dir="ltr"
                    className="font-latin text-start"
                    placeholder="billing@firm.law"
                    hasError={Boolean(errors.contactEmail)}
                    {...register("contactEmail")}
                  />
                </J2FormField>
              </div>

              <J2FormField
                id="quote-seats"
                label={isAr ? "المقاعد المتوقعة" : "Expected seats"}
                error={errors.expectedSeats?.message}
              >
                <Controller
                  name="expectedSeats"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="quote-seats"
                        className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[16px] font-bold text-ink"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {SEAT_RANGE_OPTIONS.map((opt) => (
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

              <J2FormField
                id="quote-needs"
                label={isAr ? "احتياج المكتب" : "What your firm needs"}
                error={errors.firmNeeds?.message}
              >
                <J2Textarea
                  id="quote-needs"
                  placeholder={
                    isAr
                      ? "مقاعد أكثر ودعم إعداد"
                      : "More seats and onboarding support"
                  }
                  hasError={Boolean(errors.firmNeeds)}
                  {...register("firmNeeds")}
                />
              </J2FormField>

              <div className="flex flex-wrap justify-end gap-[8px] pt-2">
                <Link href="/firm/billing">
                  <J2Button type="button">
                    {isAr ? "إلغاء والعودة" : "Cancel and go back"}
                  </J2Button>
                </Link>
                <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
                  {isAr ? "محاكاة إرسال الطلب" : "Simulate quote request"}
                </J2Button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
              <div className="flex flex-col gap-[4px] rounded-[12px] bg-success-soft px-[16px] py-[12px] text-success">
                <p className="text-[16px] font-bold">
                  {isAr
                    ? "تم استلام طلب العرض المخصص"
                    : "Custom quote request submitted"}
                </p>
                <p className="text-[14px]">
                  {isAr
                    ? "باقتك الحالية لم تتغير ولم يتم تحصيل أي مبلغ."
                    : "Your current plan remains unchanged and no charge was made."}
                </p>
              </div>
              <div className="flex justify-end gap-[8px]">
                <Link href="/firm/billing">
                  <J2Button type="button" j2Variant="firm">
                    {isAr ? "العودة للفوترة" : "Back to billing"}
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
