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
  MessageSquareWarningIcon,
  ShieldAlertIcon,
} from "lucide-react";
import { toast } from "sonner";

let complaintSeq = 2041;
function nextComplaintRef(): string {
  complaintSeq += 1;
  return `CMP-${complaintSeq}`;
}

function createComplaintSchema(isAr: boolean) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, isAr ? "الاسم الكامل مطلوب" : "Full name is required"),
    email: z
      .string()
      .trim()
      .email(isAr ? "أدخل بريدًا إلكترونيًا صحيحًا" : "Enter a valid email"),
    firmName: z
      .string()
      .trim()
      .min(2, isAr ? "اسم مكتب المحاماة مطلوب" : "Firm name is required"),
    category: z.enum(["service", "billing", "technical", "privacy", "suggestion"]),
    priority: z.enum(["normal", "urgent"]),
    referenceCode: z.string().trim().optional(),
    details: z
      .string()
      .trim()
      .min(
        12,
        isAr
          ? "اكتب تفاصيل الشكوى أو الملاحظة (12 حرفًا على الأقل)"
          : "Describe the complaint details (min 12 characters)"
      ),
  });
}

type ComplaintValues = z.infer<ReturnType<typeof createComplaintSchema>>;

export default function ComplaintsPlatformPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [submittedRecord, setSubmittedRecord] = useState<{
    ref: string;
    firm: string;
    priority: ComplaintValues["priority"];
  } | null>(null);

  const schema = useMemo(() => createComplaintSchema(isAr), [isAr]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ComplaintValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      firmName: "",
      category: "service",
      priority: "normal",
      referenceCode: "",
      details: "",
    },
  });

  const categoryLabels: Record<
    ComplaintValues["category"],
    { ar: string; en: string }
  > = {
    service: { ar: "جودة الخدمة والمتابعة", en: "Service quality & follow-up" },
    billing: { ar: "الفوترة والاشتراكات", en: "Billing & subscription" },
    technical: { ar: "عطل تقني أو أداء", en: "Technical issue / outage" },
    privacy: { ar: "الخصوصية وحماية البيانات", en: "Privacy & data security" },
    suggestion: { ar: "مقترح تطوير وتحسين", en: "Feature suggestion" },
  };

  const priorityLabels: Record<
    ComplaintValues["priority"],
    { ar: string; en: string }
  > = {
    normal: { ar: "عادية (خلال 48 ساعة)", en: "Normal (48h SLA)" },
    urgent: { ar: "عاجلة (أولوية قصوى)", en: "Urgent (Priority escalation)" },
  };

  const onSubmit = (values: ComplaintValues) => {
    const ref = nextComplaintRef();
    setSubmittedRecord({
      ref,
      firm: values.firmName,
      priority: values.priority,
    });
    toast.success(
      isAr
        ? `تم تسجيل البلاغ رقم ${ref} في منصة الشكاوى بنجاح`
        : `Complaint ${ref} submitted successfully`
    );
    reset();
  };

  return (
    <PublicSiteShell activeNav="complaints">
      <section className="w-full bg-gradient-to-b from-[#08221e] via-[#0c2f2a] to-[#0f3d37] px-[80px] pb-[52px] pt-[132px] text-white max-xl:px-[32px] max-sm:px-[16px]">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-[12px]">
          <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#e2f5f1] px-[14px] py-[4px] text-[12px] font-bold text-[#0e6b5e]">
            {isAr ? "منصة الشكاوى والتصعيد · قضايانا" : "COMPLAINTS & ESCALATIONS"}
          </span>
          <h1 className="text-[38px] font-bold leading-[1.3] max-sm:text-[28px]">
            {isAr
              ? "منصة الشكاوى والمقترحات الرسمية"
              : "Official Complaints & Feedback Platform"}
          </h1>
          <p className="max-w-[660px] text-[15px] leading-[1.75] text-[#cbe5df]">
            {isAr
              ? "نلتزم بمعالجة كل شكوى أو ملاحظة بشفافية كاملة مع رقم مرجعي واضح والتزام زمني محدد للرد والحل."
              : "Every complaint or escalation receives a tracked reference ID and guaranteed SLA resolution timeline."}
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1160px] flex-col gap-[24px] px-[32px] py-[44px] max-sm:px-[16px]">
        {/* SLA Cards */}
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[18px]">
            <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <MessageSquareWarningIcon className="size-5" />
            </span>
            <div>
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "قيد فوري وبرقم مرجعي" : "Instant reference ID"}
              </p>
              <p className="text-[12px] text-j2-muted">
                {isAr
                  ? "تستلم رقمًا مرجعيًا مباشرًا لمتابعة شكواك."
                  : "Receive an immediate tracking code upon submission."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[18px]">
            <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <ClockIcon className="size-5" />
            </span>
            <div>
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "مراجعة أولية خلال 4 ساعات" : "4-hour initial triage"}
              </p>
              <p className="text-[12px] text-j2-muted">
                {isAr
                  ? "تُحال الشكوى مباشرة إلى مدير ضمان الجودة المختص."
                  : "Routed directly to the quality & compliance desk."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[12px] rounded-[16px] border border-line bg-surface p-[18px]">
            <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-firm-soft text-firm">
              <ShieldAlertIcon className="size-5" />
            </span>
            <div>
              <p className="text-[15px] font-bold text-ink">
                {isAr ? "معالجة وإغلاق خلال 48 ساعة" : "48-hour resolution SLA"}
              </p>
              <p className="text-[12px] text-j2-muted">
                {isAr
                  ? "رد مكتوب بالحل والإجراء المتخذ لضمان عدم التكرار."
                  : "Written resolution and corrective follow-up."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-[20px] lg:grid-cols-[1fr_340px]">
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-[16px] rounded-[18px] border border-line bg-surface p-[28px] max-sm:p-[20px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-[8px]">
              <h2 className="text-[22px] font-bold text-ink">
                {isAr ? "تقديم شكوى أو تصعيد" : "File a complaint or escalation"}
              </h2>
              <J2Status tone="positive">
                {isAr ? "متاح على مدار الساعة" : "24/7 Desk"}
              </J2Status>
            </div>

            {submittedRecord && (
              <div className="flex items-start gap-[10px] rounded-[14px] border border-firm/30 bg-firm-soft p-[14px] text-ink">
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-firm" />
                <div className="flex flex-col gap-[3px] text-[13px]">
                  <p className="font-bold">
                    {isAr
                      ? `تم استلام شكوى ${submittedRecord.firm} بنجاح`
                      : `Complaint received for ${submittedRecord.firm}`}
                  </p>
                  <p className="text-j2-muted">
                    {isAr ? "الرقم المرجعي:" : "Reference:"}{" "}
                    <span dir="ltr" className="font-latin font-bold text-firm">
                      {submittedRecord.ref}
                    </span>
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <J2FormField
                id="cmp-name"
                label={isAr ? "الاسم الكامل" : "Full name"}
                error={errors.fullName?.message}
              >
                <J2Input
                  id="cmp-name"
                  placeholder={isAr ? "سارة الرشيد" : "Sara Al-Rashid"}
                  hasError={Boolean(errors.fullName)}
                  {...register("fullName")}
                />
              </J2FormField>

              <J2FormField
                id="cmp-email"
                label={isAr ? "البريد الإلكتروني" : "Email address"}
                error={errors.email?.message}
              >
                <J2Input
                  id="cmp-email"
                  type="email"
                  dir="ltr"
                  placeholder="name@firm.sa"
                  hasError={Boolean(errors.email)}
                  {...register("email")}
                />
              </J2FormField>

              <J2FormField
                id="cmp-firm"
                label={isAr ? "اسم المكتب" : "Law firm name"}
                error={errors.firmName?.message}
              >
                <J2Input
                  id="cmp-firm"
                  placeholder={isAr ? "مكتب الرشيد للمحاماة" : "Al-Rashid Law Firm"}
                  hasError={Boolean(errors.firmName)}
                  {...register("firmName")}
                />
              </J2FormField>

              <J2FormField
                id="cmp-ref"
                label={isAr ? "مرجع سابق / رقم فاتورة (اختياري)" : "Reference / Invoice ID (optional)"}
              >
                <J2Input
                  id="cmp-ref"
                  dir="ltr"
                  placeholder="TK-1024 / INV-908"
                  {...register("referenceCode")}
                />
              </J2FormField>

              <J2FormField
                id="cmp-cat"
                label={isAr ? "تصنيف الشكوى" : "Complaint category"}
              >
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(v) => v && field.onChange(v)}
                    >
                      <SelectTrigger
                        id="cmp-cat"
                        className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? categoryLabels[field.value].ar
                            : categoryLabels[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {(Object.keys(categoryLabels) as ComplaintValues["category"][]).map(
                          (key) => (
                            <SelectItem key={key} value={key}>
                              {isAr
                                ? categoryLabels[key].ar
                                : categoryLabels[key].en}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>

              <J2FormField
                id="cmp-priority"
                label={isAr ? "درجة الأهمية" : "Priority"}
              >
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(v) => v && field.onChange(v)}
                    >
                      <SelectTrigger
                        id="cmp-priority"
                        className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? priorityLabels[field.value].ar
                            : priorityLabels[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        <SelectItem value="normal">
                          {isAr ? priorityLabels.normal.ar : priorityLabels.normal.en}
                        </SelectItem>
                        <SelectItem value="urgent">
                          {isAr ? priorityLabels.urgent.ar : priorityLabels.urgent.en}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>
            </div>

            <J2FormField
              id="cmp-details"
              label={isAr ? "تفاصيل الشكوى والنتيجة المتوقعة" : "Complaint details & expected resolution"}
              error={errors.details?.message}
            >
              <J2Textarea
                id="cmp-details"
                rows={4}
                placeholder={
                  isAr
                    ? "اشرح الموضوع بدقة، والتاريخ، وما الإجراء الذي تتوقعه لحل الشكوى..."
                    : "Describe what occurred, timestamps, and the resolution you expect..."
                }
                hasError={Boolean(errors.details)}
                {...register("details")}
              />
            </J2FormField>

            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <span className="text-[12px] text-j2-muted">
                {isAr
                  ? "تُعامل جميع البلاغات بسرية تامة وفق سياسة الخصوصية."
                  : "Handled in strict confidence under Qadayana's Privacy Policy."}
              </span>
              <J2Button type="submit" j2Variant="firm" disabled={isSubmitting}>
                {isAr ? "إرسال الشكوى الآن" : "Submit complaint"}
              </J2Button>
            </div>
          </form>

          {/* Right Info Sidebar */}
          <div className="flex flex-col gap-[12px]">
            <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
              <h3 className="text-[17px] font-bold text-ink">
                {isAr ? "روابط قد تفيدك أولًا" : "Helpful links"}
              </h3>
              <p className="text-[13px] leading-[1.65] text-j2-muted">
                {isAr
                  ? "قد تجد إجابة فورية في مركز المساعدة أو مراجعة بنود اتفاقية الاستخدام وسياسة الخصوصية."
                  : "Browse the Help Center, Terms of Use Agreement, or Privacy Policy anytime."}
              </p>
              <div className="flex flex-col gap-[8px] pt-1">
                <Link href="/help">
                  <J2Button type="button" className="w-full justify-center">
                    {isAr ? "مركز المساعدة" : "Help Center"}
                  </J2Button>
                </Link>
                <Link href="/terms">
                  <J2Button type="button" className="w-full justify-center">
                    {isAr ? "اتفاقية الاستخدام" : "Terms of Use"}
                  </J2Button>
                </Link>
                <Link href="/privacy">
                  <J2Button type="button" className="w-full justify-center">
                    {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                  </J2Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicSiteShell>
  );
}
