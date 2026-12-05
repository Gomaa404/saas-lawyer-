"use client";

import React, { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import type { AdminFirmRecord } from "@/lib/demo-data";
import {
  formatSubscriptionDate,
  daysUntilDate,
  PLAN_LABELS,
} from "@/lib/tickets";
import {
  createCancelSubscriptionSchema,
  createRenewSubscriptionSchema,
  createUpgradeSubscriptionSchema,
} from "@/lib/schemas";
import {
  J2Button,
  J2KpiCard,
  J2Price,
  J2RiyalIcon,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input, J2Textarea } from "@/components/shared/FormField";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarClockIcon,
  CreditCardIcon,
  SearchIcon,
  TrendingUpIcon,
  XCircleIcon,
} from "lucide-react";
import { toast } from "sonner";

type RenewValues = z.infer<ReturnType<typeof createRenewSubscriptionSchema>>;
type UpgradeValues = z.infer<ReturnType<typeof createUpgradeSubscriptionSchema>>;
type CancelValues = z.infer<ReturnType<typeof createCancelSubscriptionSchema>>;

type SubscriptionFilter = "all" | "active" | "trial" | "cancelled";

function cycleLabel(cycle: "monthly" | "annual", isAr: boolean): string {
  if (cycle === "annual") return isAr ? "سنوي" : "Annual";
  return isAr ? "شهري" : "Monthly";
}

function subscriptionStatusMeta(firm: AdminFirmRecord, isAr: boolean) {
  if (firm.subscriptionStatus === "cancelled") {
    return {
      tone: "critical" as const,
      label: isAr ? "ملغي التجديد" : "Cancelling",
    };
  }
  if (firm.status === "in_trial") {
    return { tone: "attention" as const, label: isAr ? "فترة تجربة" : "Trial" };
  }
  return { tone: "positive" as const, label: isAr ? "نشط" : "Active" };
}

function RenewDialog({
  firm,
  isAr,
  onClose,
}: {
  firm: AdminFirmRecord;
  isAr: boolean;
  onClose: () => void;
}) {
  const { state, renewSubscription } = useAppStore();
  const schema = useMemo(
    () => createRenewSubscriptionSchema(state.locale),
    [state.locale]
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RenewValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema) as never,
    defaultValues: {
      cycle: firm.billingCycle,
      seats: firm.seatsTotal,
      note: "",
    },
  });

  const onSubmit = (values: RenewValues) => {
    renewSubscription(firm.id, values.cycle, values.seats);
    toast.success(
      isAr
        ? `تم تجديد اشتراك ${firm.nameAr}`
        : `Subscription renewed for ${firm.nameEn}`
    );
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[480px] rounded-[20px] border border-line bg-surface p-[24px]">
        <DialogHeader>
          <DialogTitle className="text-[19px] font-bold text-ink">
            {isAr ? "تجديد الاشتراك" : "Renew subscription"}
          </DialogTitle>
          <DialogDescription className="text-[13px] text-j2-muted">
            {isAr
              ? `${firm.nameAr} · ينتهي الاشتراك الحالي في ${formatSubscriptionDate(
                  firm.subscriptionEndDate,
                  true
                )}. سيبدأ التجديد من اليوم.`
              : `${firm.nameEn} · current term ends ${formatSubscriptionDate(
                  firm.subscriptionEndDate,
                  false
                )}. The new term starts today.`}
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[14px]"
        >
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
            <J2FormField
              id="renew-cycle"
              label={isAr ? "دورة الفوترة" : "Billing cycle"}
              error={errors.cycle?.message}
            >
              <Controller
                name="cycle"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(value) => value && field.onChange(value)}
                  >
                    <SelectTrigger
                      id="renew-cycle"
                      className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                    >
                      <SelectValue>
                        {cycleLabel(field.value, isAr)}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-[12px] border border-line bg-surface">
                      <SelectItem value="monthly">
                        {isAr ? "شهري" : "Monthly"}
                      </SelectItem>
                      <SelectItem value="annual">
                        {isAr ? "سنوي (خصم 20%)" : "Annual (20% off)"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </J2FormField>

            <J2FormField
              id="renew-seats"
              label={isAr ? "عدد المقاعد" : "Seats"}
              error={errors.seats?.message}
            >
              <J2Input
                id="renew-seats"
                type="number"
                min={Math.max(1, firm.seatsUsed)}
                max={500}
                dir="ltr"
                hasError={Boolean(errors.seats)}
                {...register("seats")}
              />
            </J2FormField>
          </div>

          <J2FormField
            id="renew-note"
            label={isAr ? "ملاحظة داخلية (اختياري)" : "Internal note (optional)"}
            error={errors.note?.message}
          >
            <J2Textarea
              id="renew-note"
              rows={2}
              hasError={Boolean(errors.note)}
              placeholder={
                isAr
                  ? "مثال: تجديد بعد ترقية المقاعد..."
                  : "e.g., Renewal after seat upgrade..."
              }
              {...register("note")}
            />
          </J2FormField>

          <DialogFooter className="flex-row-reverse justify-start">
            <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
              {isAr ? "تأكيد التجديد" : "Confirm renewal"}
            </J2Button>
            <J2Button type="button" onClick={onClose}>
              {isAr ? "إلغاء" : "Cancel"}
            </J2Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function UpgradeDialog({
  firm,
  isAr,
  onClose,
}: {
  firm: AdminFirmRecord;
  isAr: boolean;
  onClose: () => void;
}) {
  const { state, changeSubscriptionPlan } = useAppStore();
  const schema = useMemo(
    () => createUpgradeSubscriptionSchema(state.locale),
    [state.locale]
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpgradeValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema) as never,
    defaultValues: {
      planKey: firm.planKey === "professional" ? "professional" : "essential",
      cycle: firm.billingCycle,
      seats: firm.seatsTotal,
    },
  });

  const onSubmit = (values: UpgradeValues) => {
    changeSubscriptionPlan(firm.id, values.planKey, values.cycle, values.seats);
    toast.success(
      isAr
        ? `تم تحديث باقة ${firm.nameAr} إلى ${PLAN_LABELS[values.planKey].ar}`
        : `${firm.nameEn} moved to ${PLAN_LABELS[values.planKey].en}`
    );
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[480px] rounded-[20px] border border-line bg-surface p-[24px]">
        <DialogHeader>
          <DialogTitle className="text-[19px] font-bold text-ink">
            {isAr ? "تغيير الباقة" : "Change plan"}
          </DialogTitle>
          <DialogDescription className="text-[13px] text-j2-muted">
            {isAr
              ? `${firm.nameAr} · الباقة الحالية ${PLAN_LABELS[firm.planKey].ar}. سيبدأ احتساب الدورة الجديدة من اليوم.`
              : `${firm.nameEn} · current plan ${PLAN_LABELS[firm.planKey].en}. The new term starts today.`}
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[14px]"
        >
          <J2FormField
            id="upgrade-plan"
            label={isAr ? "الباقة" : "Plan"}
            error={errors.planKey?.message}
          >
            <Controller
              name="planKey"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(value) => value && field.onChange(value)}
                >
                  <SelectTrigger
                    id="upgrade-plan"
                    className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                  >
                    <SelectValue>
                      {isAr
                        ? PLAN_LABELS[field.value].ar
                        : PLAN_LABELS[field.value].en}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="rounded-[12px] border border-line bg-surface">
                    <SelectItem value="essential">
                      {isAr ? "الأساسية" : "Essential"}
                    </SelectItem>
                    <SelectItem value="professional">
                      {isAr ? "الاحترافية" : "Professional"}
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </J2FormField>

          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
            <J2FormField
              id="upgrade-cycle"
              label={isAr ? "دورة الفوترة" : "Billing cycle"}
              error={errors.cycle?.message}
            >
              <Controller
                name="cycle"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(value) => value && field.onChange(value)}
                  >
                    <SelectTrigger
                      id="upgrade-cycle"
                      className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                    >
                      <SelectValue>{cycleLabel(field.value, isAr)}</SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-[12px] border border-line bg-surface">
                      <SelectItem value="monthly">
                        {isAr ? "شهري" : "Monthly"}
                      </SelectItem>
                      <SelectItem value="annual">
                        {isAr ? "سنوي (خصم 20%)" : "Annual (20% off)"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </J2FormField>

            <J2FormField
              id="upgrade-seats"
              label={isAr ? "عدد المقاعد" : "Seats"}
              error={errors.seats?.message}
            >
              <J2Input
                id="upgrade-seats"
                type="number"
                min={Math.max(1, firm.seatsUsed)}
                max={500}
                dir="ltr"
                hasError={Boolean(errors.seats)}
                {...register("seats")}
              />
            </J2FormField>
          </div>

          <DialogFooter className="flex-row-reverse justify-start">
            <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
              {isAr ? "تأكيد التغيير" : "Confirm change"}
            </J2Button>
            <J2Button type="button" onClick={onClose}>
              {isAr ? "إلغاء" : "Cancel"}
            </J2Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function CancelDialog({
  firm,
  isAr,
  onClose,
}: {
  firm: AdminFirmRecord;
  isAr: boolean;
  onClose: () => void;
}) {
  const { state, cancelSubscription } = useAppStore();
  const schema = useMemo(
    () => createCancelSubscriptionSchema(state.locale),
    [state.locale]
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CancelValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema),
    defaultValues: { reason: "" },
  });

  const onSubmit = (values: CancelValues) => {
    cancelSubscription(firm.id, values.reason);
    toast.success(
      isAr
        ? `تم إلغاء تجديد ${firm.nameAr}. يبقى الوصول حتى نهاية الفترة.`
        : `Renewal cancelled for ${firm.nameEn}. Access remains until term end.`
    );
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[480px] rounded-[20px] border border-line bg-surface p-[24px]">
        <DialogHeader>
          <DialogTitle className="text-[19px] font-bold text-ink">
            {isAr ? "إلغاء تجديد الاشتراك" : "Cancel subscription renewal"}
          </DialogTitle>
          <DialogDescription className="text-[13px] leading-[1.7] text-j2-muted">
            {isAr
              ? `${firm.nameAr} سيحتفظ بالوصول حتى ${formatSubscriptionDate(
                  firm.subscriptionEndDate,
                  true
                )}، ثم يتوقف التجديد التلقائي.`
              : `${firm.nameEn} keeps access until ${formatSubscriptionDate(
                  firm.subscriptionEndDate,
                  false
                )}, then auto-renewal stops.`}
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-[14px]"
        >
          <J2FormField
            id="cancel-reason"
            label={isAr ? "سبب الإلغاء" : "Cancellation reason"}
            error={errors.reason?.message}
            hint={
              isAr
                ? "يُساعد الفريق على تحسين الخدمة ومتابعة المكتب عند الحاجة."
                : "Helps the team improve service and follow up with the firm."
            }
          >
            <J2Textarea
              id="cancel-reason"
              rows={3}
              hasError={Boolean(errors.reason)}
              placeholder={
                isAr
                  ? "مثال: توقف المكتب مؤقتًا عن العمل..."
                  : "e.g., The firm is pausing operations temporarily..."
              }
              {...register("reason")}
            />
          </J2FormField>

          <DialogFooter className="flex-row-reverse justify-start">
            <J2Button
              type="submit"
              j2Variant="critical"
              disabled={isSubmitting}
            >
              {isAr ? "تأكيد إلغاء التجديد" : "Confirm cancellation"}
            </J2Button>
            <J2Button type="button" onClick={onClose}>
              {isAr ? "رجوع" : "Back"}
            </J2Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function AdminSubscriptionsPanel() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SubscriptionFilter>("all");
  const [renewFirm, setRenewFirm] = useState<AdminFirmRecord | null>(null);
  const [upgradeFirm, setUpgradeFirm] = useState<AdminFirmRecord | null>(null);
  const [cancelFirm, setCancelFirm] = useState<AdminFirmRecord | null>(null);

  const firms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.adminFirms.filter((firm) => {
      if (filter === "active") {
        if (firm.status !== "active" || firm.subscriptionStatus === "cancelled") {
          return false;
        }
      }
      if (filter === "trial" && firm.status !== "in_trial") return false;
      if (filter === "cancelled" && firm.subscriptionStatus !== "cancelled") {
        return false;
      }
      if (!q) return true;
      return (
        firm.nameAr.toLowerCase().includes(q) ||
        firm.nameEn.toLowerCase().includes(q) ||
        firm.id.toLowerCase().includes(q)
      );
    });
  }, [state.adminFirms, query, filter]);

  const activeCount = state.adminFirms.filter(
    (firm) => firm.status === "active" && firm.subscriptionStatus === "active"
  ).length;
  const trialCount = state.adminFirms.filter(
    (firm) => firm.status === "in_trial"
  ).length;
  const cancelledCount = state.adminFirms.filter(
    (firm) => firm.subscriptionStatus === "cancelled"
  ).length;
  const renewingSoon = state.adminFirms.filter(
    (firm) =>
      firm.subscriptionStatus === "active" &&
      daysUntilDate(firm.subscriptionEndDate) <= 14
  ).length;

  const estimatedMrr = state.adminFirms.reduce((sum, firm) => {
    if (firm.subscriptionStatus === "cancelled") return sum;
    if (firm.planKey === "professional") return sum + state.publishedPrices.professional;
    if (firm.planKey === "essential") return sum + state.publishedPrices.essential;
    return sum;
  }, 0);

  const filterItems: Array<{
    id: SubscriptionFilter;
    ar: string;
    en: string;
  }> = [
    { id: "all", ar: "الكل", en: "All" },
    { id: "active", ar: "نشط", en: "Active" },
    { id: "trial", ar: "تجربة", en: "Trial" },
    { id: "cancelled", ar: "ملغي التجديد", en: "Cancelling" },
  ];

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="grid grid-cols-2 gap-[12px] xl:grid-cols-4">
        <J2KpiCard
          tone="admin"
          label={isAr ? "اشتراكات نشطة" : "Active subscriptions"}
          value={String(activeCount)}
          icon={<CreditCardIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={
            <span className="inline-flex items-center gap-1">
              <span>{isAr ? "الإيراد الشهري" : "Monthly revenue"}</span>
              <J2RiyalIcon />
            </span>
          }
          value={
            <J2Price
              amount={estimatedMrr}
              isAr={isAr}
              iconClassName="size-[0.72em]"
            />
          }
          icon={<TrendingUpIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "تجديد خلال 14 يومًا" : "Renewing in 14d"}
          value={String(renewingSoon)}
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "فترات تجربة وملغاة" : "Trial & cancelled"}
          value={`${trialCount + cancelledCount}`}
          icon={<XCircleIcon className="size-[18px]" />}
        />
      </div>

      <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <div>
            <h2 className="text-[19px] font-bold text-ink">
              {isAr
                ? "الاشتراكات والمشتركون"
                : "Subscriptions & subscribers"}
            </h2>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "تابع الباقة، الحالة، تواريخ البداية والنهاية، وجدّد أو غيّر الباقة أو أوقف التجديد."
                : "Track plan, status, start and end dates, then renew, change plan, or stop renewal."}
            </p>
          </div>
          <J2Status tone="positive">
            {isAr
              ? `${state.adminFirms.length} اشتراك متابع`
              : `${state.adminFirms.length} tracked`}
          </J2Status>
        </div>

        <div className="flex flex-wrap items-center gap-[8px]">
          <div className="relative min-w-[220px] flex-1">
            <SearchIcon className="pointer-events-none absolute start-[12px] top-1/2 size-4 -translate-y-1/2 text-j2-muted" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                isAr
                  ? "ابحث باسم المكتب أو رقم الاشتراك..."
                  : "Search by firm name or subscription ID..."
              }
              className="h-[40px] bg-raised ps-[36px]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-[6px]">
            {filterItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={cn(
                  "cursor-pointer rounded-full border px-[11px] py-[5px] text-[11.5px] font-bold transition-colors",
                  filter === item.id
                    ? "border-admin bg-admin text-on-admin"
                    : "border-line bg-raised text-j2-muted hover:border-admin/40 hover:text-ink"
                )}
              >
                {isAr ? item.ar : item.en}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-[8px]">
          {firms.length === 0 ? (
            <div className="flex flex-col items-center gap-[6px] rounded-[12px] bg-raised px-[16px] py-[28px] text-center">
              <CreditCardIcon className="size-5 text-j2-muted" />
              <p className="text-[13px] font-bold text-ink">
                {isAr ? "لا توجد اشتراكات مطابقة" : "No matching subscriptions"}
              </p>
              <p className="text-[12px] text-j2-muted">
                {isAr
                  ? "جرّب تغيير البحث أو الفلتر."
                  : "Try a different search or filter."}
              </p>
            </div>
          ) : (
            firms.map((firm) => {
              const status = subscriptionStatusMeta(firm, isAr);
              const daysLeft = daysUntilDate(firm.subscriptionEndDate);
              return (
                <div
                  key={firm.id}
                  className="flex flex-col gap-[10px] rounded-[12px] border border-line bg-raised px-[14px] py-[12px]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-[8px]">
                    <div className="flex min-w-[200px] flex-1 flex-col gap-[2px]">
                      <div className="flex flex-wrap items-center gap-[8px]">
                        <span className="text-[14.5px] font-bold text-ink">
                          {isAr ? firm.nameAr : firm.nameEn}
                        </span>
                        <span dir="ltr" className="font-latin text-[11px] font-bold text-j2-muted">
                          {firm.id}
                        </span>
                      </div>
                      <p className="flex flex-wrap items-center gap-[6px] text-[12px] text-j2-muted">
                        <span>
                          {isAr
                            ? PLAN_LABELS[firm.planKey].ar
                            : PLAN_LABELS[firm.planKey].en}
                        </span>
                        <span>·</span>
                        <span>{cycleLabel(firm.billingCycle, isAr)}</span>
                        <span>·</span>
                        <span>
                          {firm.seatsUsed}/{firm.seatsTotal}{" "}
                          {isAr ? "مقعد" : "seats"}
                        </span>
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-[6px]">
                      <J2Status tone={status.tone}>{status.label}</J2Status>
                      <J2Status tone="neutral">
                        {isAr
                          ? PLAN_LABELS[firm.planKey].ar
                          : PLAN_LABELS[firm.planKey].en}
                      </J2Status>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-[8px] md:grid-cols-4">
                    <div className="rounded-[8px] bg-surface px-[10px] py-[7px]">
                      <p className="text-[10px] font-bold text-j2-muted">
                        {isAr ? "بداية الاشتراك" : "Start date"}
                      </p>
                      <p className="text-[12px] font-semibold text-ink">
                        {formatSubscriptionDate(firm.subscriptionStartDate, isAr)}
                      </p>
                    </div>
                    <div className="rounded-[8px] bg-surface px-[10px] py-[7px]">
                      <p className="text-[10px] font-bold text-j2-muted">
                        {isAr ? "نهاية الاشتراك" : "End date"}
                      </p>
                      <p className="text-[12px] font-semibold text-ink">
                        {formatSubscriptionDate(firm.subscriptionEndDate, isAr)}
                      </p>
                    </div>
                    <div className="rounded-[8px] bg-surface px-[10px] py-[7px]">
                      <p className="text-[10px] font-bold text-j2-muted">
                        {isAr ? "المتبقي" : "Remaining"}
                      </p>
                      <p
                        className={cn(
                          "text-[12px] font-semibold",
                          daysLeft <= 14 ? "text-admin" : "text-ink"
                        )}
                      >
                        {isAr ? `${daysLeft} يومًا` : `${daysLeft} days`}
                      </p>
                    </div>
                    <div className="rounded-[8px] bg-surface px-[10px] py-[7px]">
                      <p className="text-[10px] font-bold text-j2-muted">
                        {isAr ? "حالة التجديد" : "Renewal"}
                      </p>
                      <p className="text-[12px] font-semibold text-ink">
                        {firm.subscriptionStatus === "cancelled"
                          ? isAr
                            ? "موقوف"
                            : "Stopped"
                          : isAr
                          ? "تلقائي"
                          : "Automatic"}
                      </p>
                    </div>
                  </div>

                  {firm.subscriptionStatus === "cancelled" &&
                    firm.cancelReason && (
                      <p className="rounded-[8px] bg-critical-soft/60 px-[10px] py-[6px] text-[11.5px] text-critical">
                        <span className="font-bold">
                          {isAr ? "سبب الإلغاء: " : "Cancel reason: "}
                        </span>
                        {firm.cancelReason}
                      </p>
                    )}

                  <div className="flex flex-wrap items-center justify-end gap-[6px]">
                    <J2Button
                      type="button"
                      onClick={() => setRenewFirm(firm)}
                      className="min-h-[32px] px-[10px] py-[5px] text-[11px]"
                    >
                      {isAr ? "تجديد" : "Renew"}
                    </J2Button>
                    <J2Button
                      type="button"
                      onClick={() => setUpgradeFirm(firm)}
                      className="min-h-[32px] px-[10px] py-[5px] text-[11px]"
                    >
                      {isAr ? "تغيير الباقة" : "Change plan"}
                    </J2Button>
                    {firm.subscriptionStatus !== "cancelled" && (
                      <J2Button
                        type="button"
                        j2Variant="critical"
                        onClick={() => setCancelFirm(firm)}
                        className="min-h-[32px] px-[10px] py-[5px] text-[11px]"
                      >
                        {isAr ? "إلغاء التجديد" : "Cancel renewal"}
                      </J2Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {renewFirm && (
        <RenewDialog
          firm={renewFirm}
          isAr={isAr}
          onClose={() => setRenewFirm(null)}
        />
      )}
      {upgradeFirm && (
        <UpgradeDialog
          firm={upgradeFirm}
          isAr={isAr}
          onClose={() => setUpgradeFirm(null)}
        />
      )}
      {cancelFirm && (
        <CancelDialog
          firm={cancelFirm}
          isAr={isAr}
          onClose={() => setCancelFirm(null)}
        />
      )}
    </div>
  );
}
