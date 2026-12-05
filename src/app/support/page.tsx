"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppStore } from "@/lib/store";
import {
  createPublicTicketSchema,
  TICKET_CATEGORY_OPTIONS,
  TICKET_PRIORITY_OPTIONS,
} from "@/lib/schemas";
import {
  TICKET_CATEGORY_LABELS,
  TICKET_PRIORITY_LABELS,
} from "@/lib/tickets";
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
  PhoneIcon,
} from "lucide-react";
import { toast } from "sonner";

type SupportFormValues = {
  fullName: string;
  email: string;
  phone: string;
  firmName: string;
  subject: string;
  category: (typeof TICKET_CATEGORY_OPTIONS)[number];
  priority: (typeof TICKET_PRIORITY_OPTIONS)[number];
  description: string;
};

export default function SupportAndCustomerCarePage() {
  const { state, createTicket } = useAppStore();
  const isAr = state.locale === "ar";
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const schema = useMemo(() => createPublicTicketSchema(state.locale), [state.locale]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SupportFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema) as never,
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      firmName: "",
      subject: "",
      category: "technical",
      priority: "normal",
      description: "",
    },
  });

  const onSubmit = (values: SupportFormValues) => {
    const matchedFirm = state.adminFirms.find(
      (firm) =>
        firm.nameAr.trim() === values.firmName.trim() ||
        firm.nameEn.trim().toLowerCase() === values.firmName.trim().toLowerCase()
    );
    const ticket = createTicket({
      firmId: matchedFirm?.id,
      firmNameAr: matchedFirm?.nameAr ?? values.firmName,
      firmNameEn: matchedFirm?.nameEn ?? values.firmName,
      requesterName: values.fullName,
      requesterEmail: values.email,
      requesterPhone: values.phone,
      subject: values.subject,
      description: values.description,
      category: values.category,
      priority: values.priority,
    });
    setSubmittedTicket(ticket.id);
    toast.success(
      isAr
        ? `تم تسجيل تذكرة الدعم رقم ${ticket.id} بنجاح`
        : `Support ticket ${ticket.id} created successfully`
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
            <div className="flex flex-col gap-[6px]">
              <h2 className="text-[16px] font-bold text-ink">
                {isAr ? "التواصل المباشر" : "Direct contact"}
              </h2>
              <a
                href="mailto:care@qadayana.sa"
                dir="ltr"
                className="font-latin text-[13px] font-bold text-firm hover:underline"
              >
                care@qadayana.sa
              </a>
              <a
                href="tel:+966920012345"
                dir="ltr"
                className="font-latin inline-flex items-center gap-[5px] text-[13px] font-bold text-firm hover:underline"
              >
                <PhoneIcon className="size-3.5" />
                920 012 345
              </a>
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
            className="flex flex-col gap-[16px] rounded-[16px] border border-line bg-surface p-[28px] max-sm:p-[20px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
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
                  autoComplete="name"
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
                  autoComplete="email"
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
                  autoComplete="organization"
                  hasError={Boolean(errors.firmName)}
                  placeholder={isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm"}
                  {...register("firmName")}
                />
              </J2FormField>

              <J2FormField
                id="sup-phone"
                label={isAr ? "رقم الجوال (اختياري)" : "Mobile number (optional)"}
                error={errors.phone?.message}
                hint={isAr ? "مثال: 0512345678" : "Example: 0512345678"}
              >
                <J2Input
                  id="sup-phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  hasError={Boolean(errors.phone)}
                  placeholder="05XXXXXXXX"
                  {...register("phone")}
                />
              </J2FormField>
            </div>

            <J2FormField
              id="sup-subject"
              label={isAr ? "عنوان التذكرة" : "Ticket subject"}
              error={errors.subject?.message}
            >
              <J2Input
                id="sup-subject"
                hasError={Boolean(errors.subject)}
                placeholder={
                  isAr
                    ? "مثال: طلب تفعيل مقعد إضافي لمحامٍ"
                    : "e.g., Activate an additional lawyer seat"
                }
                {...register("subject")}
              />
            </J2FormField>

            <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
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
                            ? TICKET_CATEGORY_LABELS[field.value].ar
                            : TICKET_CATEGORY_LABELS[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {TICKET_CATEGORY_OPTIONS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {isAr
                              ? TICKET_CATEGORY_LABELS[key].ar
                              : TICKET_CATEGORY_LABELS[key].en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>

              <J2FormField
                id="sup-priority"
                label={isAr ? "الأولوية" : "Priority"}
                error={errors.priority?.message}
              >
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger
                        id="sup-priority"
                        className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? TICKET_PRIORITY_LABELS[field.value].ar
                            : TICKET_PRIORITY_LABELS[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {TICKET_PRIORITY_OPTIONS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {isAr
                              ? TICKET_PRIORITY_LABELS[key].ar
                              : TICKET_PRIORITY_LABELS[key].en}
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
              error={errors.description?.message}
              hint={
                isAr
                  ? "كلما كانت التفاصيل أوضح، كان الرد أسرع وأدق."
                  : "The clearer the details, the faster and more accurate the response."
              }
            >
              <J2Textarea
                id="sup-msg"
                rows={4}
                hasError={Boolean(errors.description)}
                placeholder={
                  isAr
                    ? "اشرح ما تحتاج المساعدة بشأنه وسيتواصل معك فريق خدمة العملاء..."
                    : "Describe how we can help your firm..."
                }
                {...register("description")}
              />
            </J2FormField>

            <div className="flex flex-wrap items-center justify-between gap-[10px] pt-[6px]">
              <span className="inline-flex items-center gap-[6px] text-[12px] text-j2-muted">
                <CheckCircle2Icon className="size-4 text-success" />
                {isAr
                  ? "تذكرة موثّقة يمكن متابعتها من صفحة تذاكر المكتب"
                  : "A tracked ticket you can follow from the firm tickets page"}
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
