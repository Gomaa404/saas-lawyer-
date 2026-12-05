"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { LawyerRecord, MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { createLawyerSchema } from "@/lib/schemas";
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
import { CheckCircle2Icon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

type LawyerFormValues = {
  nameAr: string;
  roleTitleAr: string;
  badgeAr: string;
  mattersCount: number;
  nextHearingAr?: string;
  status: "active" | "inactive";
};

export default function FirmLawyersPage() {
  const {
    state,
    addLawyer,
    updateLawyer,
    deleteLawyer,
    toggleLawyerActive,
  } = useAppStore();
  const isAr = state.locale === "ar";
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLawyer, setEditingLawyer] = useState<LawyerRecord | null>(null);
  const [previewLawyerId, setPreviewLawyerId] = useState<string | null>(null);
  const [lawyerToDelete, setLawyerToDelete] = useState<LawyerRecord | null>(
    null
  );
  const [tableLoading, setTableLoading] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const previewLawyer = useMemo(
    () =>
      previewLawyerId
        ? state.lawyers.find((l) => l.id === previewLawyerId) ?? null
        : null,
    [previewLawyerId, state.lawyers]
  );

  const pageCount = Math.max(
    1,
    Math.ceil(state.lawyers.length / pagination.pageSize)
  );
  const safePageIndex = Math.min(pagination.pageIndex, pageCount - 1);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LawyerFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createLawyerSchema(state.locale)) as never,
    defaultValues: {
      nameAr: "",
      roleTitleAr: isAr ? "محامٍ" : "Attorney",
      badgeAr: isAr ? "محامٍ" : "Lawyer",
      mattersCount: 0,
      nextHearingAr: "",
      status: "active",
    },
  });

  const watchedLawyer = useWatch({ control });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const openCreateModal = () => {
    setEditingLawyer(null);
    reset({
      nameAr: "",
      roleTitleAr: isAr ? "محامٍ" : "Attorney",
      badgeAr: isAr ? "محامٍ" : "Lawyer",
      mattersCount: 0,
      nextHearingAr: "",
      status: "active",
    });
    setDialogOpen(true);
  };

  const openEditModal = (lawyer: LawyerRecord) => {
    setEditingLawyer(lawyer);
    reset({
      nameAr: isAr ? lawyer.nameAr : lawyer.nameEn,
      roleTitleAr: isAr ? lawyer.roleTitleAr : lawyer.roleTitleEn,
      badgeAr: isAr ? lawyer.badgeAr : lawyer.badgeEn,
      mattersCount: lawyer.mattersCount,
      nextHearingAr:
        (isAr ? lawyer.nextHearingAr : lawyer.nextHearingEn) ?? "",
      status: lawyer.status ?? "active",
    });
    setDialogOpen(true);
  };

  const onSaveLawyer = (values: LawyerFormValues) => {
    const editingTarget = editingLawyer;
    setDialogOpen(false);
    setEditingLawyer(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateLawyer(editingTarget.id, {
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          roleTitleAr: values.roleTitleAr,
          roleTitleEn: values.roleTitleAr,
          badgeAr: values.badgeAr,
          badgeEn: values.badgeAr,
          mattersCount: Number(values.mattersCount) || 0,
          nextHearingAr: values.nextHearingAr?.trim() || undefined,
          nextHearingEn: values.nextHearingAr?.trim() || undefined,
          status: editingTarget.isCurrentUser ? "active" : values.status,
        });
        toast.success(
          isAr
            ? `تم تحديث بيانات المحامي ${editingTarget.id}`
            : `Updated lawyer ${editingTarget.id}`
        );
      } else {
        const newId = `L-${String(7 + state.lawyers.length).padStart(3, "0")}`;
        addLawyer({
          id: newId,
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          roleTitleAr: values.roleTitleAr,
          roleTitleEn: values.roleTitleAr,
          badgeAr: values.badgeAr,
          badgeEn: values.badgeAr,
          mattersCount: Number(values.mattersCount) || 0,
          nextHearingAr: values.nextHearingAr?.trim() || undefined,
          nextHearingEn: values.nextHearingAr?.trim() || undefined,
          status: values.status,
        });
        setPagination((p) => ({ ...p, pageIndex: 0 }));
        toast.success(
          isAr
            ? `تمت إضافة المحامي ${values.nameAr} (${newId})`
            : `Added lawyer ${values.nameAr} (${newId})`
        );
      }
      setTableLoading(false);
    }, 280);
  };

  const handleToggleActive = (lawyer: LawyerRecord) => {
    if (lawyer.isCurrentUser) {
      toast.info(
        isAr
          ? "لا يمكن إيقاف نشاط حسابك الحالي"
          : "Your current account cannot be deactivated"
      );
      return;
    }
    const nextActive = (lawyer.status ?? "active") !== "active";
    toggleLawyerActive(lawyer.id);
    toast.success(
      nextActive
        ? isAr
          ? `تم تفعيل المحامي ${lawyer.nameAr}`
          : `Activated ${lawyer.nameEn}`
        : isAr
        ? `تم إيقاف نشاط المحامي ${lawyer.nameAr}`
        : `Marked ${lawyer.nameEn} inactive`
    );
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [4, 6, 5, 8, 7, 10].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const activeLawyersCount = state.lawyers.filter(
    (l) => (l.status ?? "active") === "active"
  ).length;
  const inactiveLawyersCount = state.lawyers.filter(
    (l) => l.status === "inactive"
  ).length;
  const totalAssignedMatters = state.lawyers.reduce(
    (acc, l) => acc + l.mattersCount,
    0
  );

  const paginatedLawyers = useMemo(() => {
    const start = safePageIndex * pagination.pageSize;
    return state.lawyers.slice(start, start + pagination.pageSize);
  }, [state.lawyers, safePageIndex, pagination.pageSize]);

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "المحامون" : "Lawyers"}
        subtitle={
          isAr
            ? "متابعة توزيع القضايا بين المحامين وأدوارهم وحالة نشاطهم."
            : "Track caseload, roles, and active status across attorneys."
        }
        extraHeaderAction={
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={openCreateModal}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            {isAr ? "إضافة محامٍ" : "Add lawyer"}
          </J2Button>
        }
        kpis={[
          {
            label: isAr ? "محامون نشطون" : "Active lawyers",
            value: String(activeLawyersCount),
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "قضايا مسندة" : "Assigned matters",
            value: String(totalAssignedMatters),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "غير نشطين" : "Inactive",
            value: String(inactiveLawyersCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={isAr ? "القضايا المسندة شهريًا" : "Assignments by month"}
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
        tableTitle={isAr ? "فريق المحامين" : "Lawyer roster"}
        tableCountLabel={
          isAr
            ? `${state.lawyers.length} محامين مسجلين`
            : `${state.lawyers.length} lawyers`
        }
        tableLoading={tableLoading}
        customTableContent={
          state.lawyers.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
              <p className="text-[16px] font-bold text-ink">
                {isAr ? "لا يوجد محامون مسجلون" : "No lawyers registered"}
              </p>
              <J2Button type="button" j2Variant="firm" onClick={openCreateModal}>
                <PlusIcon className="size-4" />
                {isAr ? "إضافة محامٍ" : "Add lawyer"}
              </J2Button>
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-line">
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "المحامي" : "Lawyer"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الدور والصفة" : "Role & badge"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "القضايا المسندة" : "Assigned matters"}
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
                    {paginatedLawyers.map((lawyer, idx) => {
                      const isActive = (lawyer.status ?? "active") === "active";
                      return (
                        <TableRow
                          key={lawyer.id}
                          className={cn(
                            "border-line transition-colors",
                            idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                          )}
                        >
                          <TableCell className="py-[10px] whitespace-normal">
                            <Link
                              href={`/firm/lawyers/${lawyer.id}`}
                              className="flex flex-col gap-[2px] hover:underline"
                            >
                              <span className="text-[14px] font-bold text-ink">
                                {isAr ? lawyer.nameAr : lawyer.nameEn}
                              </span>
                              <span
                                dir="ltr"
                                className="font-latin w-fit text-[11px] text-j2-muted"
                              >
                                {lawyer.id}
                              </span>
                            </Link>
                          </TableCell>
                          <TableCell className="py-[10px] whitespace-normal">
                            <div className="flex flex-wrap items-center gap-[6px]">
                              <span className="text-[13px] text-j2-muted">
                                {isAr
                                  ? lawyer.roleTitleAr
                                  : lawyer.roleTitleEn}
                              </span>
                              <J2Status
                                tone={
                                  lawyer.isCurrentUser ? "positive" : "neutral"
                                }
                              >
                                {isAr ? lawyer.badgeAr : lawyer.badgeEn}
                              </J2Status>
                            </div>
                          </TableCell>
                          <TableCell className="py-[10px] text-[13px] font-medium text-ink">
                            {isAr
                              ? `${lawyer.mattersCount} قضايا`
                              : `${lawyer.mattersCount} matters`}
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2Status tone={isActive ? "positive" : "neutral"}>
                              {isActive
                                ? isAr
                                  ? "نشط"
                                  : "Active"
                                : isAr
                                ? "غير نشط"
                                : "Inactive"}
                            </J2Status>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2RowActions
                              isAr={isAr}
                              itemLabel={isAr ? lawyer.nameAr : lawyer.nameEn}
                              activeToggle={{
                                checked: isActive,
                                disabled: Boolean(lawyer.isCurrentUser),
                                onChange: () => handleToggleActive(lawyer),
                                ariaLabel: isAr
                                  ? `تبديل نشاط ${lawyer.nameAr}`
                                  : `Toggle active status for ${lawyer.nameEn}`,
                                tooltip: lawyer.isCurrentUser
                                  ? isAr
                                    ? "حسابك الحالي محمي"
                                    : "Current account is protected"
                                  : isActive
                                  ? isAr
                                    ? "نشط · اضغط للإيقاف"
                                    : "Active · click to deactivate"
                                  : isAr
                                  ? "غير نشط · اضغط للتفعيل"
                                  : "Inactive · click to activate",
                              }}
                              onPreview={() => setPreviewLawyerId(lawyer.id)}
                              onEdit={() => openEditModal(lawyer)}
                              onDelete={() => setLawyerToDelete(lawyer)}
                              deleteDisabled={Boolean(lawyer.isCurrentUser)}
                              deleteTooltip={
                                lawyer.isCurrentUser
                                  ? isAr
                                    ? "لا يمكن حذف حسابك الحالي"
                                    : "Cannot delete your current account"
                                  : isAr
                                  ? "حذف"
                                  : "Delete"
                              }
                              href={`/firm/lawyers/${lawyer.id}`}
                              hrefTooltip={
                                isAr ? "عرض ملف المحامي" : "View profile"
                              }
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
                totalItems={state.lawyers.length}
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

      {/* Preview Lawyer Details Dialog */}
      <Dialog
        open={Boolean(previewLawyer)}
        onOpenChange={(open) => !open && setPreviewLawyerId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[620px]">
          {previewLawyer && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewLawyer.id}
                  </span>
                  <J2Status
                    tone={
                      (previewLawyer.status ?? "active") === "active"
                        ? "positive"
                        : "neutral"
                    }
                  >
                    {(previewLawyer.status ?? "active") === "active"
                      ? isAr
                        ? "نشط"
                        : "Active"
                      : isAr
                      ? "غير نشط"
                      : "Inactive"}
                  </J2Status>
                  <J2Status
                    tone={previewLawyer.isCurrentUser ? "positive" : "neutral"}
                  >
                    {isAr ? previewLawyer.badgeAr : previewLawyer.badgeEn}
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewLawyer.nameAr : previewLawyer.nameEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? previewLawyer.roleTitleAr
                    : previewLawyer.roleTitleEn}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <J2PreviewField
                  label={isAr ? "القضايا المسندة" : "Assigned matters"}
                  value={
                    isAr
                      ? `${previewLawyer.mattersCount} قضايا`
                      : `${previewLawyer.mattersCount} matters`
                  }
                />
                <J2PreviewField
                  label={isAr ? "الجلسة القادمة" : "Next hearing"}
                  value={
                    (isAr
                      ? previewLawyer.nextHearingAr
                      : previewLawyer.nextHearingEn) ||
                    (isAr ? "غير محدد" : "Not scheduled")
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[13px] font-bold text-ink">
                    {isAr ? "حالة نشاط المحامي" : "Attorney active state"}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {previewLawyer.isCurrentUser
                      ? isAr
                        ? "حسابك الحالي محمي ولا يمكن تعطيله"
                        : "Your current account is protected"
                      : (previewLawyer.status ?? "active") === "active"
                      ? isAr
                        ? "نشط ومتاح لإسناد القضايا"
                        : "Active and available for case assignment"
                      : isAr
                      ? "غير نشط حاليًا"
                      : "Currently inactive"}
                  </span>
                </div>
                <Switch
                  checked={(previewLawyer.status ?? "active") === "active"}
                  disabled={Boolean(previewLawyer.isCurrentUser)}
                  onCheckedChange={() => handleToggleActive(previewLawyer)}
                  aria-label={
                    isAr
                      ? "تبديل حالة نشاط المحامي"
                      : "Toggle lawyer active state"
                  }
                />
              </div>

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  {!previewLawyer.isCurrentUser && (
                    <J2Button
                      type="button"
                      j2Variant="critical"
                      onClick={() => {
                        const target = previewLawyer;
                        setPreviewLawyerId(null);
                        setLawyerToDelete(target);
                      }}
                    >
                      {isAr ? "حذف" : "Delete"}
                    </J2Button>
                  )}
                  <J2Button
                    type="button"
                    onClick={() => {
                      const target = previewLawyer;
                      setPreviewLawyerId(null);
                      openEditModal(target);
                    }}
                  >
                    {isAr ? "تعديل" : "Edit"}
                  </J2Button>
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href={`/firm/lawyers/${previewLawyer.id}`}>
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "عرض الملف الكامل" : "Full profile"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewLawyerId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Lawyer Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingLawyer(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[660px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingLawyer
                ? isAr
                  ? `تعديل بيانات المحامي ${editingLawyer.id}`
                  : `Edit lawyer ${editingLawyer.id}`
                : isAr
                ? "إضافة محامٍ جديد"
                : "Add new lawyer"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "أدخل بيانات المحامي والمسمى الوظيفي وحالة النشاط داخل المكتب."
                : "Enter attorney details, role title, and active status."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveLawyer)}
            className="flex flex-col gap-[14px]"
          >
            <J2FormField
              id="lawyer-name"
              label={isAr ? "اسم المحامي" : "Attorney name"}
              error={errors.nameAr?.message}
            >
              <J2Input
                id="lawyer-name"
                placeholder={
                  isAr ? "مثال: خالد العتيبي" : "e.g. Khalid Al-Otaibi"
                }
                hasError={Boolean(errors.nameAr)}
                {...register("nameAr")}
              />
            </J2FormField>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              <J2FormField
                id="lawyer-role"
                label={isAr ? "المسمى الوظيفي" : "Role title"}
                error={errors.roleTitleAr?.message}
              >
                <J2Input
                  id="lawyer-role"
                  hasError={Boolean(errors.roleTitleAr)}
                  {...register("roleTitleAr")}
                />
              </J2FormField>

              <J2FormField
                id="lawyer-badge"
                label={isAr ? "الصفة المهنية" : "Badge"}
                error={errors.badgeAr?.message}
              >
                <J2Input
                  id="lawyer-badge"
                  hasError={Boolean(errors.badgeAr)}
                  {...register("badgeAr")}
                />
              </J2FormField>
            </div>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              <J2FormField
                id="lawyer-matters-count"
                label={isAr ? "القضايا المسندة" : "Assigned matters"}
                error={errors.mattersCount?.message}
              >
                <J2Input
                  id="lawyer-matters-count"
                  type="number"
                  min={0}
                  dir="ltr"
                  className="font-latin text-start"
                  hasError={Boolean(errors.mattersCount)}
                  {...register("mattersCount", { valueAsNumber: true })}
                />
              </J2FormField>

              <J2FormField
                id="lawyer-status"
                label={isAr ? "حالة النشاط" : "Active status"}
                error={errors.status?.message}
              >
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      disabled={Boolean(editingLawyer?.isCurrentUser)}
                      onValueChange={(v) => v && field.onChange(v)}
                    >
                      <SelectTrigger
                        id="lawyer-status"
                        className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {field.value === "active"
                            ? isAr
                              ? "نشط"
                              : "Active"
                            : isAr
                            ? "غير نشط"
                            : "Inactive"}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        <SelectItem value="active">
                          {isAr ? "نشط" : "Active"}
                        </SelectItem>
                        <SelectItem value="inactive">
                          {isAr ? "غير نشط" : "Inactive"}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>
            </div>

            <J2FormField
              id="lawyer-next-hearing"
              label={isAr ? "الجلسة القادمة (اختياري)" : "Next hearing (optional)"}
              error={errors.nextHearingAr?.message}
            >
              <J2Input
                id="lawyer-next-hearing"
                placeholder={
                  isAr
                    ? "مثال: 2 نوفمبر · 10:00 صباحًا"
                    : "e.g. 2 Nov · 10:00 AM"
                }
                {...register("nextHearingAr")}
              />
            </J2FormField>

            <div className="flex flex-col gap-[6px] rounded-[14px] border border-identity-accent/25 bg-identity-tint/45 px-[16px] py-[12px] text-[12px]">
              <div className="flex items-center gap-[7px] font-bold text-identity-accent">
                <CheckCircle2Icon className="size-4 shrink-0" />
                <span>
                  {isAr ? "ملخص السجل:" : "Summary to save:"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-x-[16px] gap-y-[4px] sm:grid-cols-3">
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الاسم:" : "Name:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedLawyer.nameAr?.trim() || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الصفة:" : "Badge:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedLawyer.badgeAr?.trim() || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الحالة:" : "Status:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedLawyer.status === "active"
                      ? isAr
                        ? "نشط"
                        : "Active"
                      : isAr
                      ? "غير نشط"
                      : "Inactive"}
                  </strong>
                </div>
              </div>
            </div>

            <DialogFooter className="border-t border-line bg-transparent px-0 pt-[12px] pb-0">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {editingLawyer
                  ? isAr
                    ? "حفظ التعديلات"
                    : "Save changes"
                  : isAr
                  ? "تأكيد وإضافة المحامي"
                  : "Confirm & add lawyer"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Lawyer Confirmation */}
      <AlertDialog
        open={Boolean(lawyerToDelete)}
        onOpenChange={(open) => !open && setLawyerToDelete(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {lawyerToDelete
                ? `${isAr ? lawyerToDelete.nameAr : lawyerToDelete.nameEn} · ${lawyerToDelete.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف سجل المحامي؟" : "Delete lawyer record?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف المحامي من قائمة المكتب في هذه التجربة."
                : "This removes the attorney from the firm roster."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!lawyerToDelete) return;
                const removed = lawyerToDelete;
                deleteLawyer(removed.id);
                setLawyerToDelete(null);
                toast.warning(
                  isAr
                    ? `تم حذف المحامي ${removed.id}`
                    : `Deleted lawyer ${removed.id}`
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
