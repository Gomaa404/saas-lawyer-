"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { J2Button, J2Status } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input, J2Textarea } from "@/components/shared/FormField";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2Icon,
  ClockIcon,
  HeadphonesIcon,
  MailIcon,
  MessageSquareIcon,
} from "lucide-react";
import { toast } from "sonner";

function createSupportSchema(isAr: boolean) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, isAr ? "الاسم الكامل مطلوب (حرفان على الأقل)" : "Full name is required"),
    email: z
      .string()
      .trim()
      .email(isAr ? "أدخل بريدًا إلكترونيًا صحيحًا" : "Enter a valid email address"),
    firmName: z
      .string()
      .trim()
      .min(2, isAr ? "اسم المكتب أو الجهة مطلوب" : "Firm name is required"),
    category: z.enum(["technical", "billing", "onboarding", "account"]),
    message: z
      .string()
      .trim()
      .min(10, isAr ? "اكتب تفاصيل الطلب (10 أحرف على الأقل)" : "Describe your request (min 10 characters)"),
  });
}

type SupportFormValues = z.infer<ReturnType<typeof createSupportSchema>>;

export default function SupportAndCustomerCarePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [ticketSeq, setTicketSeq] = useState(2048);

  const schema = useMemo(() => createSupportSchema(isAr), [isAr]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SupportFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      firmName: "",
      category: "technical",
      message: "",
    },
  });

  const categoryLabels: Record<SupportFormValues["category"], { ar: string; en: string }> = {
    technical: { ar: "دعم فني وتقني", en: "Technical support" },
    billing: { ar: "الفوترة والباقات", en: "Billing & subscriptions" },
    onboarding: { ar: "إعداد وتدريب المكتب", en: "Firm onboarding" },
    account: { ar: "الصلاحيات والحسابات", en: "Roles & accounts" },
  };

  const onSubmit = (values: SupportFormValues) => {
    const ticketId = `TK-${ticketSeq}`;
    setTicketSeq((n) => n + 1);
    setSubmittedTicket(`${ticketId} · ${values.firmName}`);
    toast.success(
      isAr
        ? `تم تسجيل تذكرة خدمة العملاء رقم ${ticketId} بنجاح`
        : `Support ticket ${ticketId} created successfully`
    );
    reset();
  };

  return (
    <PublicSiteShell activeNav="support">
      <section className="w-full bg-gradient-to-b from-[#0b2925] to-[#0f3d37] px-[80px] pb-[56px] pt-[132px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[14px]">
          <span className="inline-flex w-fit items-center rounded-full bg-[#d4f1ea] px-[14px] py-[4px] text-[12px] font-bold text-[#0e6b5e]">
            {isAr ? "الدعم الفني وخدمة العملاء" : "SUPPORT & CUSTOMER CARE"}
          </span>
          <h1 className="text-[40px] font-bold leading-[1.3] max-sm:text-[30px]">
            {isAr
              ? "فريق قضايانا جاهز لمساعدة مكتبك"
              : "Qadayana Customer Care & Technical Support"}
          </h1>
          <p className="max-w-[660px] text-[16px] leading-[1.7] text-[#cbe5df]">
            {isAr
              ? "أرسل تذكرة دعم مباشر أو تواصل معنا بشأن الإعداد، نقل بيانات المكتب، أو الفواتير والصلاحيات."
              : "Open a support ticket or connect with our onboarding specialists for workspace setup, data import, or billing questions."}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] px-[80px] py-[48px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <ClockIcon className="size-5" />
            </span>
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[16px] font-bold text-ink">
                {isAr ? "زمن الاستجابة" : "Response SLA"}
              </h2>
              <p className="text-[13px] text-j2-muted">
                {isAr
                  ? "رد فوري خلال ساعتين في أوقات العمل الرسمية من الأحد للخميس."
                  : "Guaranteed response within 2 business hours, Sun–Thu."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <HeadphonesIcon className="size-5" />
            </span>
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[16px] font-bold text-ink">
                {isAr ? "مختص إعداد المكاتب" : "Dedicated Onboarding"}
              </h2>
              <p className="text-[13px] text-j2-muted">
                {isAr
                  ? "جلسة إعداد مجانية لنقل القضايا وتوزيع صلاحيات المحامين."
                  : "Complimentary onboarding session for importing matters and team roles."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <MailIcon className="size-5" />
            </span>
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[16px] font-bold text-ink">
                {isAr ? "البريد المباشر" : "Direct Email"}
              </h2>
              <p dir="ltr" className="font-latin text-[13px] font-bold text-firm">
                care@qadayana.sa
              </p>
            </div>
          </div>
        </div>

        <div
          id="ticket-form"
          className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[1.2fr_0.8fr]"
        >
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[16px] rounded-[16px] border border-line bg-surface p-[28px]"
          >
            <div className="flex items-center justify-between gap-[10px]">
              <div>
                <h2 className="text-[22px] font-bold text-ink">
                  {isAr ? "افتح تذكرة دعم أو تواصل" : "Open a customer care ticket"}
                </h2>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "يتم التحقق من كافة الحقول قبل الإرسال."
                    : "All fields are validated before submission."}
                </p>
              </div>
              {submittedTicket && (
                <J2Status tone="positive" className="font-latin">
                  {submittedTicket}
                </J2Status>
              )}
            </div>

            <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
              <J2FormField
                id="sup-name"
                label={isAr ? "الاسم الكامل" : "Full name"}
                error={errors.fullName?.message}
              >
                <J2Input
                  id="sup-name"
                  hasError={Boolean(errors.fullName)}
                  placeholder={isAr ? "أحمد العتيبي" : "Ahmad Al-Otaibi"}
                  {...register("fullName")}
                />
              </J2FormField>

              <J2FormField
                id="sup-email"
                label={isAr ? "البريد الإلكتروني" : "Work email"}
                error={errors.email?.message}
              >
                <J2Input
                  id="sup-email"
                  type="email"
                  dir="ltr"
                  hasError={Boolean(errors.email)}
                  placeholder="name@firm.sa"
                  {...register("email")}
                />
              </J2FormField>
            </div>

            <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
              <J2FormField
                id="sup-firm"
                label={isAr ? "اسم المكتب" : "Law firm name"}
                error={errors.firmName?.message}
              >
                <J2Input
                  id="sup-firm"
                  hasError={Boolean(errors.firmName)}
                  placeholder={isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm"}
                  {...register("firmName")}
                />
              </J2FormField>

              <J2FormField
                id="sup-category"
                label={isAr ? "تصنيف الطلب" : "Request category"}
                error={errors.category?.message}
              >
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger
                        id="sup-category"
                        className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? categoryLabels[field.value].ar
                            : categoryLabels[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {(
                          Object.keys(categoryLabels) as SupportFormValues["category"][]
                        ).map((k) => (
                          <SelectItem key={k} value={k}>
                            {isAr ? categoryLabels[k].ar : categoryLabels[k].en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>
            </div>

            <J2FormField
              id="sup-msg"
              label={isAr ? "تفاصيل الطلب أو الاستفسار" : "Details & message"}
              error={errors.message?.message}
            >
              <J2Textarea
                id="sup-msg"
                rows={4}
                hasError={Boolean(errors.message)}
                placeholder={
                  isAr
                    ? "اشرح ما تحتاج المساعدة بشأنه وسيتواصل معك فريق خدمة العملاء..."
                    : "Describe how we can help your firm..."
                }
                {...register("message")}
              />
            </J2FormField>

            <div className="flex items-center justify-between gap-[10px] pt-[6px]">
              <span className="inline-flex items-center gap-[6px] text-[12px] text-j2-muted">
                <CheckCircle2Icon className="size-4 text-success" />
                {isAr
                  ? "استجابة أولى مضمونة لنفس اليوم"
                  : "Same-day response guarantee"}
              </span>
              <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
                {isAr ? "إرسال التذكرة" : "Submit ticket"}
              </J2Button>
            </div>
          </form>

          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[24px]">
            <h3 className="flex items-center gap-[8px] text-[18px] font-bold text-ink">
              <MessageSquareIcon className="size-4 text-firm" />
              <span>{isAr ? "أسئلة سريعة شائعة" : "Quick FAQs"}</span>
            </h3>
            <div className="flex flex-col gap-[12px]">
              {[
                {
                  qAr: "هل يمكن تجربة المنصة قبل الدفع؟",
                  qEn: "Can we test the platform before paying?",
                  aAr: "نعم، الباقة المجانية متاحة فورًا بدون بطاقة ائتمان.",
                  aEn: "Yes, the Free plan starts immediately without any card.",
                },
                {
                  qAr: "كيف ننقل ملفات المكتب من Excel؟",
                  qEn: "How do we import existing firm matters?",
                  aAr: "يساعدك فريق الإعداد في استيراد القضايا والموكلين خلال يوم واحد.",
                  aEn: "Our onboarding team helps import your records within 1 day.",
                },
                {
                  qAr: "ما العملة المعتمدة في الاشتراكات؟",
                  qEn: "Which currency are plans billed in?",
                  aAr: "جميع الأسعار بالريال السعودي وبخطط شهرية أو مخصصة واضحة.",
                  aEn: "All plans are priced in Saudi Riyal with transparent billing.",
                },
              ].map((item) => (
                <div
                  key={item.qAr}
                  className="rounded-[12px] bg-raised p-[14px]"
                >
                  <p className="text-[14px] font-bold text-ink">
                    {isAr ? item.qAr : item.qEn}
                  </p>
                  <p className="mt-1 text-[13px] text-j2-muted">
                    {isAr ? item.aAr : item.aEn}
                  </p>
                </div>
              ))}
            </div>
            <Link href="/guide" className="text-[13px] font-bold text-firm hover:underline">
              {isAr ? "تصفح دليل التشغيل الكامل ←" : "Browse the full platform guide →"}
            </Link>
          </div>
        </div>
      </section>
    </PublicSiteShell>
  );
}
