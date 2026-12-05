"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { HearingRecord, MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { createHearingSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { ModuleDashboardLayout } from "@/components/firm/ModuleDashboardLayout";
import { J2Button, J2Status } from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
import {
  J2PreviewField,
  J2RowActions,
} from "@/components/shared/RowActionsCell";
import { J2TablePagination } from "@/components/shared/TablePagination";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2Icon, InfoIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

type HearingFormValues = {
  matterId: string;
  titleAr: string;
  dateTime: string;
  courtAr: string;
  status: "confirmed" | "awaiting_confirmation";
};

export default function FirmHearingsPage() {
  const {
    state,
    addHearing,
    updateHearing,
    deleteHearing,
    toggleHearingStatus,
  } = useAppStore();
  const isAr = state.locale === "ar";
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingHearing, setEditingHearing] = useState<HearingRecord | null>(
    null
  );
  const [previewHearingId, setPreviewHearingId] = useState<string | null>(null);
  const [hearingToDelete, setHearingToDelete] = useState<HearingRecord | null>(
    null
  );
  const [tableLoading, setTableLoading] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const activeMatters = state.matters.filter((m) => !m.trashed);
  const defaultMatterId = activeMatters[0]?.id ?? "C-2418";

  const previewHearing = useMemo(
    () =>
      previewHearingId
        ? state.hearings.find((h) => h.id === previewHearingId) ?? null
        : null,
    [previewHearingId, state.hearings]
  );

  const pageCount = Math.max(
    1,
    Math.ceil(state.hearings.length / pagination.pageSize)
  );
  const safePageIndex = Math.min(pagination.pageIndex, pageCount - 1);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HearingFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createHearingSchema(state.locale)),
    defaultValues: {
      matterId: defaultMatterId,
      titleAr: "",
      dateTime: "30 Oct · 11:00",
      courtAr: isAr ? "المحكمة التجارية · الرياض" : "Commercial court · Riyadh",
      status: "confirmed",
    },
  });

  const watchedHearing = useWatch({ control });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const openCreateModal = () => {
    setEditingHearing(null);
    reset({
      matterId: defaultMatterId,
      titleAr: "",
      dateTime: "30 Oct · 11:00",
      courtAr: isAr ? "المحكمة التجارية · الرياض" : "Commercial court · Riyadh",
      status: "confirmed",
    });
    setDialogOpen(true);
  };

  const openEditModal = (h: HearingRecord) => {
    setEditingHearing(h);
    reset({
      matterId: h.matterId,
      titleAr: isAr ? h.titleAr : h.titleEn,
      dateTime: h.dateTime,
      courtAr: isAr ? h.courtAr : h.courtEn,
      status: h.status,
    });
    setDialogOpen(true);
  };

  const onSaveHearing = (values: HearingFormValues) => {
    const editingTarget = editingHearing;
    setDialogOpen(false);
    setEditingHearing(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateHearing(editingTarget.id, {
          matterId: values.matterId,
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          dateTime: values.dateTime,
          courtAr: values.courtAr,
          courtEn: values.courtAr,
          status: values.status,
        });
        toast.success(
          isAr
            ? `تم تحديث الجلسة ${editingTarget.id}`
            : `Updated hearing ${editingTarget.id}`
        );
      } else {
        const newId = `H-${103 + state.hearings.length}`;
        addHearing({
          id: newId,
          matterId: values.matterId,
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          dateTime: values.dateTime,
          courtAr: values.courtAr,
          courtEn: values.courtAr,
          status: values.status,
        });
        setPagination((p) => ({ ...p, pageIndex: 0 }));
        toast.success(
          isAr
            ? `تمت جدولة الجلسة ${newId} للقضية ${values.matterId}`
            : `Scheduled hearing ${newId} for ${values.matterId}`
        );
      }
      setTableLoading(false);
    }, 280);
  };

  const handleToggleConfirmed = (h: HearingRecord) => {
    const nextConfirmed = h.status !== "confirmed";
    toggleHearingStatus(h.id);
    toast.success(
      nextConfirmed
        ? isAr
          ? `تم تأكيد موعد الجلسة ${h.id}`
          : `Confirmed hearing ${h.id}`
        : isAr
        ? `تم تحويل الجلسة ${h.id} إلى بانتظار تأكيد`
        : `Marked hearing ${h.id} awaiting confirmation`
    );
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [3, 6, 4, 8, 5, 7].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const confirmedCount = state.hearings.filter(
    (h) => h.status === "confirmed"
  ).length;
  const awaitingCount = state.hearings.filter(
    (h) => h.status === "awaiting_confirmation"
  ).length;

  const paginatedHearings = useMemo(() => {
    const start = safePageIndex * pagination.pageSize;
    return state.hearings.slice(start, start + pagination.pageSize);
  }, [state.hearings, safePageIndex, pagination.pageSize]);

  const getLinkedMatterLabel = (matterId: string) => {
    const found = state.matters.find((m) => m.id === matterId);
    if (!found) return matterId;
    return `${matterId} · ${isAr ? found.titleAr : found.titleEn}`;
  };

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "الجلسات" : "Hearings"}
        subtitle={
          isAr
            ? "الجدول القضائي والجلسات المقبلة المرتبطة بالقضايا."
            : "Court dates and upcoming hearings linked to firm matters."
        }
        extraHeaderAction={
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={openCreateModal}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            {isAr ? "إضافة جلسة" : "Schedule hearing"}
          </J2Button>
        }
        kpis={[
          {
            label: isAr ? "إجمالي الجلسات" : "Total hearings",
            value: String(state.hearings.length),
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "مؤكدة" : "Confirmed",
            value: String(confirmedCount),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "بانتظار تأكيد" : "Awaiting confirmation",
            value: String(awaitingCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={isAr ? "الجلسات حسب الشهر" : "Hearings by month"}
        chartSubtitle={
          isAr ? "آخر 6 أشهر · أعداد السجلات" : "Last 6 months · record count"
        }
        chartData={chartData}
        focusEyebrow={isAr ? "التقارير" : "REPORTS"}
        focusTitle={isAr ? "مؤشرات هذا القسم" : "Module metrics"}
        focusDescription={
          isAr
            ? "بيانات تجريبية · آخر تحديث 24 أكتوبر"
            : "Demo data · updated 24 October"
        }
        focusButtonLabel={isAr ? "إحصائيات المكتب" : "Firm analytics"}
        focusButtonHref="/firm/analytics"
        tableTitle={isAr ? "قائمة الجلسات" : "Hearing schedule"}
        tableCountLabel={
          isAr
            ? `${state.hearings.length} جلسات مجدولة`
            : `${state.hearings.length} hearings`
        }
        tableLoading={tableLoading}
        customTableContent={
          state.hearings.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
              <p className="text-[16px] font-bold text-ink">
                {isAr ? "لا توجد جلسات مجدولة حاليًا" : "No hearings scheduled"}
              </p>
              <J2Button type="button" j2Variant="firm" onClick={openCreateModal}>
                <PlusIcon className="size-4" />
                {isAr ? "إضافة جلسة" : "Schedule hearing"}
              </J2Button>
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-line">
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الجلسة" : "Hearing"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "القضية" : "Matter"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الموعد" : "Date & time"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "المحكمة / الجهة" : "Court"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الحالة" : "Status"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الإجراءات" : "Actions"}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedHearings.map((h, idx) => {
                      const isConfirmed = h.status === "confirmed";
                      return (
                        <TableRow
                          key={h.id}
                          className={cn(
                            "border-line transition-colors",
                            idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                          )}
                        >
                          <TableCell className="py-[10px] whitespace-normal">
                            <div className="flex flex-col gap-[2px]">
                              <span className="text-[14px] font-bold text-ink">
                                {isAr ? h.titleAr : h.titleEn}
                              </span>
                              <span
                                dir="ltr"
                                className="font-latin w-fit text-[11px] text-j2-muted"
                              >
                                {h.id}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <Link
                              href={`/firm/matters/${h.matterId}`}
                              dir="ltr"
                              className="font-latin inline-block rounded-[6px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-identity-accent hover:underline"
                            >
                              {h.matterId}
                            </Link>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <span
                              dir="ltr"
                              className="font-latin text-[13px] font-medium text-ink"
                            >
                              {h.dateTime}
                            </span>
                          </TableCell>
                          <TableCell className="py-[10px] whitespace-normal text-[13px] text-j2-muted">
                            {isAr ? h.courtAr : h.courtEn}
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2Status
                              tone={isConfirmed ? "positive" : "attention"}
                            >
                              {isConfirmed
                                ? isAr
                                  ? "مؤكدة"
                                  : "Confirmed"
                                : isAr
                                ? "بانتظار تأكيد"
                                : "Awaiting"}
                            </J2Status>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2RowActions
                              isAr={isAr}
                              itemLabel={isAr ? h.titleAr : h.titleEn}
                              activeToggle={{
                                checked: isConfirmed,
                                onChange: () => handleToggleConfirmed(h),
                                ariaLabel: isAr
                                  ? `تبديل تأكيد الجلسة ${h.id}`
                                  : `Toggle confirmation for ${h.id}`,
                                tooltip: isConfirmed
                                  ? isAr
                                    ? "مؤكدة · اضغط للتعليق"
                                    : "Confirmed · click to mark pending"
                                  : isAr
                                  ? "بانتظار تأكيد · اضغط للتأكيد"
                                  : "Awaiting · click to confirm",
                              }}
                              onPreview={() => setPreviewHearingId(h.id)}
                              onEdit={() => openEditModal(h)}
                              onDelete={() => setHearingToDelete(h)}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <J2TablePagination
                isAr={isAr}
                totalItems={state.hearings.length}
                pageIndex={safePageIndex}
                pageSize={pagination.pageSize}
                onPageIndexChange={(nextIndex) =>
                  setPagination((p) => ({ ...p, pageIndex: nextIndex }))
                }
                onPageSizeChange={(nextSize) =>
                  setPagination({ pageIndex: 0, pageSize: nextSize })
                }
              />
            </div>
          )
        }
      />

      {/* Preview Hearing Details Dialog */}
      <Dialog
        open={Boolean(previewHearing)}
        onOpenChange={(open) => !open && setPreviewHearingId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[640px]">
          {previewHearing && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewHearing.id}
                  </span>
                  <J2Status
                    tone={
                      previewHearing.status === "confirmed"
                        ? "positive"
                        : "attention"
                    }
                  >
                    {previewHearing.status === "confirmed"
                      ? isAr
                        ? "مؤكدة"
                        : "Confirmed"
                      : isAr
                      ? "بانتظار تأكيد"
                      : "Awaiting confirmation"}
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewHearing.titleAr : previewHearing.titleEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? "معاينة تفاصيل الجلسة القضائية والقضية المرتبطة."
                    : "Preview hearing details and linked matter."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <J2PreviewField
                  label={isAr ? "القضية المرتبطة" : "Linked matter"}
                  value={getLinkedMatterLabel(previewHearing.matterId)}
                />
                <J2PreviewField
                  label={isAr ? "الموعد" : "Date & time"}
                  dir="ltr"
                  value={previewHearing.dateTime}
                />
                <J2PreviewField
                  label={isAr ? "المحكمة / الجهة" : "Court / Venue"}
                  className="flex flex-col gap-[4px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[10px] sm:col-span-2"
                  value={
                    isAr ? previewHearing.courtAr : previewHearing.courtEn
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[13px] font-bold text-ink">
                    {isAr ? "تأكيد موعد الجلسة" : "Hearing confirmation"}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {previewHearing.status === "confirmed"
                      ? isAr
                        ? "الجلسة مؤكدة وتظهر في الجدول النهائي"
                        : "Confirmed on the court calendar"
                      : isAr
                      ? "بانتظار تأكيد المحامي المسؤول"
                      : "Awaiting attorney confirmation"}
                  </span>
                </div>
                <Switch
                  checked={previewHearing.status === "confirmed"}
                  onCheckedChange={() => handleToggleConfirmed(previewHearing)}
                  aria-label={
                    isAr
                      ? "تبديل تأكيد الجلسة"
                      : "Toggle hearing confirmation"
                  }
                />
              </div>

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <J2Button
                    type="button"
                    j2Variant="critical"
                    onClick={() => {
                      const target = previewHearing;
                      setPreviewHearingId(null);
                      setHearingToDelete(target);
                    }}
                  >
                    {isAr ? "حذف" : "Delete"}
                  </J2Button>
                  <J2Button
                    type="button"
                    onClick={() => {
                      const target = previewHearing;
                      setPreviewHearingId(null);
                      openEditModal(target);
                    }}
                  >
                    {isAr ? "تعديل" : "Edit"}
                  </J2Button>
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href={`/firm/matters/${previewHearing.matterId}`}>
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "فتح القضية" : "Open matter"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewHearingId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Large Guided Add / Edit Hearing Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingHearing(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[780px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingHearing
                ? isAr
                  ? `تعديل الجلسة ${editingHearing.id}`
                  : `Edit hearing ${editingHearing.id}`
                : isAr
                ? "جدولة جلسة قضائية جديدة"
                : "Schedule new hearing"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "اربط الجلسة بملف القضية وحدد الموعد والمحكمة، مع توضيح تأثير الحفظ في النظام."
                : "Link this hearing to an active matter and review how the system schedules it."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveHearing)}
            className="flex flex-col gap-[16px]"
          >
            <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[1.3fr_0.9fr]">
              <div className="flex flex-col gap-[12px]">
                <J2FormField
                  id="hearing-matter"
                  label={isAr ? "القضية المرتبطة" : "Linked matter"}
                  error={errors.matterId?.message}
                >
                  <Controller
                    name="matterId"
                    control={control}
                    render={({ field }) => {
                      const selected = activeMatters.find(
                        (m) => m.id === field.value
                      );
                      return (
                        <Select
                          value={field.value}
                          onValueChange={(v) => v && field.onChange(v)}
                        >
                          <SelectTrigger
                            id="hearing-matter"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {selected
                                ? `${selected.id} · ${
                                    isAr ? selected.titleAr : selected.titleEn
                                  }`
                                : field.value}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            {activeMatters.map((m) => (
                              <SelectItem key={m.id} value={m.id}>
                                {`${m.id} · ${isAr ? m.titleAr : m.titleEn}`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      );
                    }}
                  />
                </J2FormField>

                <J2FormField
                  id="hearing-title"
                  label={isAr ? "عنوان الجلسة" : "Hearing title"}
                  error={errors.titleAr?.message}
                >
                  <J2Input
                    id="hearing-title"
                    placeholder={
                      isAr ? "مثال: جلسة مرافعة أولى" : "e.g. Initial pleading"
                    }
                    hasError={Boolean(errors.titleAr)}
                    {...register("titleAr")}
                  />
                </J2FormField>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <J2FormField
                    id="hearing-datetime"
                    label={isAr ? "التاريخ والوقت" : "Date & time"}
                    error={errors.dateTime?.message}
                  >
                    <J2Input
                      id="hearing-datetime"
                      dir="ltr"
                      className="font-latin text-start"
                      hasError={Boolean(errors.dateTime)}
                      {...register("dateTime")}
                    />
                  </J2FormField>

                  <J2FormField
                    id="hearing-status"
                    label={isAr ? "حالة التأكيد" : "Confirmation"}
                    error={errors.status?.message}
                  >
                    <Controller
                      name="status"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={(v) => v && field.onChange(v)}
                        >
                          <SelectTrigger
                            id="hearing-status"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {field.value === "confirmed"
                                ? isAr
                                  ? "مؤكدة"
                                  : "Confirmed"
                                : isAr
                                ? "بانتظار تأكيد"
                                : "Awaiting confirmation"}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            <SelectItem value="confirmed">
                              {isAr ? "مؤكدة" : "Confirmed"}
                            </SelectItem>
                            <SelectItem value="awaiting_confirmation">
                              {isAr
                                ? "بانتظار تأكيد"
                                : "Awaiting confirmation"}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>
                </div>

                <J2FormField
                  id="hearing-court"
                  label={isAr ? "المحكمة / الجهة" : "Court / Venue"}
                  error={errors.courtAr?.message}
                >
                  <J2Input
                    id="hearing-court"
                    hasError={Boolean(errors.courtAr)}
                    {...register("courtAr")}
                  />
                </J2FormField>
              </div>

              {/* System Guide Side Card */}
              <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[16px] text-[12px] leading-[19px] text-j2-muted">
                <div className="flex items-center gap-[7px] text-identity-accent">
                  <InfoIcon className="size-4 shrink-0" />
                  <h3 className="text-[14px] font-bold">
                    {isAr
                      ? "كيف تُسجَّل الجلسة في النظام؟"
                      : "How hearings integrate"}
                  </h3>
                </div>
                <div className="rounded-[10px] border border-line/70 bg-surface p-[10px]">
                  <p className="font-bold text-ink">
                    {isAr ? "1. الربط بالقضية" : "1. Matter Binding"}
                  </p>
                  <p>
                    {isAr
                      ? "تظهر الجلسة مباشرة تحت ملف القضية المرتبطة وفي شريط «التالي في الجدول»."
                      : "Appears directly under the linked matter and the Upcoming Hearing spotlight."}
                  </p>
                </div>
                <div className="rounded-[10px] border border-line/70 bg-surface p-[10px]">
                  <p className="font-bold text-ink">
                    {isAr ? "2. حالة التأكيد" : "2. Confirmation Flow"}
                  </p>
                  <p>
                    {isAr
                      ? "يمكن تأكيد الجلسة أو تعديل حالتها مباشرة من جدول الإجراءات أو من المعاينة."
                      : "Confirm or toggle hearing status directly from the Actions column or Preview."}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Live Summary */}
            <div className="flex flex-col gap-[6px] rounded-[14px] border border-identity-accent/25 bg-identity-tint/45 px-[16px] py-[12px] text-[12px]">
              <div className="flex items-center gap-[7px] font-bold text-identity-accent">
                <CheckCircle2Icon className="size-4 shrink-0" />
                <span>
                  {isAr
                    ? "ملخص ما سيتم تسجيله الآن:"
                    : "Summary of what will be saved:"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-[16px] gap-y-[4px] sm:grid-cols-4">
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "القضية:" : "Matter:"}{" "}
                  </span>
                  <strong dir="ltr" className="font-latin text-ink">
                    {watchedHearing.matterId}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الجلسة:" : "Title:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedHearing.titleAr?.trim() ||
                      (isAr ? "غير محدد" : "—")}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الموعد:" : "Time:"}{" "}
                  </span>
                  <strong dir="ltr" className="font-latin text-ink">
                    {watchedHearing.dateTime || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الحالة:" : "Status:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedHearing.status === "confirmed"
                      ? isAr
                        ? "مؤكدة"
                        : "Confirmed"
                      : isAr
                      ? "بانتظار تأكيد"
                      : "Pending"}
                  </strong>
                </div>
              </div>
            </div>

            <DialogFooter className="border-t border-line bg-transparent px-0 pt-[12px] pb-0">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {editingHearing
                  ? isAr
                    ? "حفظ التعديلات"
                    : "Save changes"
                  : isAr
                  ? "تأكيد وحفظ الجلسة"
                  : "Confirm & save hearing"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Hearing Confirmation */}
      <AlertDialog
        open={Boolean(hearingToDelete)}
        onOpenChange={(open) => !open && setHearingToDelete(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {hearingToDelete
                ? `${isAr ? hearingToDelete.titleAr : hearingToDelete.titleEn} · ${hearingToDelete.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف الجلسة؟" : "Delete hearing?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف هذه الجلسة من الجدول القضائي للمكتب."
                : "This removes the hearing from the firm schedule."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!hearingToDelete) return;
                const removed = hearingToDelete;
                deleteHearing(removed.id);
                setHearingToDelete(null);
                toast.warning(
                  isAr
                    ? `تم حذف الجلسة ${removed.id}`
                    : `Deleted hearing ${removed.id}`
                );
              }}
              className="rounded-[99px] bg-critical font-bold text-white hover:opacity-90"
            >
              {isAr ? "تأكيد الحذف" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WorkspaceShell>
  );
}
