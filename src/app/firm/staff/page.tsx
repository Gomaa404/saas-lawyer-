"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN, StaffRecord } from "@/lib/demo-data";
import { createStaffSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { ModuleDashboardLayout } from "@/components/firm/ModuleDashboardLayout";
import {
  J2Button,
  J2Status,
  J2StatusTone,
} from "@/components/shared/Jam3takPrimitives";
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

type StaffFormValues = {
  nameAr: string;
  departmentAr: string;
  status: "active" | "invite_pending" | "inactive";
};

function getStaffStatusMeta(
  status: StaffRecord["status"],
  isAr: boolean
): { label: string; tone: J2StatusTone } {
  if (status === "active") {
    return { label: isAr ? "نشط" : "Active", tone: "positive" };
  }
  if (status === "invite_pending") {
    return {
      label: isAr ? "دعوة معلّقة" : "Invite pending",
      tone: "attention",
    };
  }
  return { label: isAr ? "غير نشط" : "Inactive", tone: "neutral" };
}

export default function FirmStaffPage() {
  const { state, addStaff, updateStaff, deleteStaff, toggleStaffActive } =
    useAppStore();
  const isAr = state.locale === "ar";
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffRecord | null>(null);
  const [previewStaffId, setPreviewStaffId] = useState<string | null>(null);
  const [staffToDelete, setStaffToDelete] = useState<StaffRecord | null>(null);
  const [tableLoading, setTableLoading] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const previewStaff = useMemo(
    () =>
      previewStaffId
        ? state.staff.find((s) => s.id === previewStaffId) ?? null
        : null,
    [previewStaffId, state.staff]
  );

  const pageCount = Math.max(
    1,
    Math.ceil(state.staff.length / pagination.pageSize)
  );
  const safePageIndex = Math.min(pagination.pageIndex, pageCount - 1);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StaffFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createStaffSchema(state.locale)),
    defaultValues: {
      nameAr: "",
      departmentAr: isAr ? "تنسيق الجلسات" : "Scheduling",
      status: "active",
    },
  });

  const watchedStaff = useWatch({ control });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const openCreateModal = () => {
    setEditingStaff(null);
    reset({
      nameAr: "",
      departmentAr: isAr ? "تنسيق الجلسات" : "Scheduling",
      status: "active",
    });
    setDialogOpen(true);
  };

  const openEditModal = (st: StaffRecord) => {
    setEditingStaff(st);
    reset({
      nameAr: isAr ? st.nameAr : st.nameEn,
      departmentAr: isAr ? st.departmentAr : st.departmentEn,
      status: st.status,
    });
    setDialogOpen(true);
  };

  const onSaveStaff = (values: StaffFormValues) => {
    const editingTarget = editingStaff;
    setDialogOpen(false);
    setEditingStaff(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateStaff(editingTarget.id, {
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          departmentAr: values.departmentAr,
          departmentEn: values.departmentAr,
          status: values.status,
        });
        toast.success(
          isAr
            ? `تم تحديث بيانات الموظف ${editingTarget.id}`
            : `Updated staff member ${editingTarget.id}`
        );
      } else {
        const newId = `ST-${String(12 + state.staff.length).padStart(3, "0")}`;
        addStaff({
          id: newId,
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          departmentAr: values.departmentAr,
          departmentEn: values.departmentAr,
          status: values.status,
        });
        setPagination((p) => ({ ...p, pageIndex: 0 }));
        toast.success(
          isAr
            ? `تمت إضافة الموظف ${values.nameAr} (${newId})`
            : `Added staff member ${values.nameAr} (${newId})`
        );
      }
      setTableLoading(false);
    }, 280);
  };

  const handleToggleActive = (st: StaffRecord) => {
    const nextActive = st.status === "inactive";
    toggleStaffActive(st.id);
    toast.success(
      nextActive
        ? isAr
          ? `تم تفعيل الموظف ${st.nameAr}`
          : `Activated ${st.nameEn}`
        : isAr
        ? `تم إيقاف نشاط الموظف ${st.nameAr}`
        : `Marked ${st.nameEn} inactive`
    );
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [1, 2, 1, 3, 2, 4].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const activeStaffCount = state.staff.filter(
    (s) => s.status === "active"
  ).length;
  const pendingStaffCount = state.staff.filter(
    (s) => s.status === "invite_pending"
  ).length;
  const inactiveStaffCount = state.staff.filter(
    (s) => s.status === "inactive"
  ).length;

  const paginatedStaff = useMemo(() => {
    const start = safePageIndex * pagination.pageSize;
    return state.staff.slice(start, start + pagination.pageSize);
  }, [state.staff, safePageIndex, pagination.pageSize]);

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "الموظفون" : "Staff"}
        subtitle={
          isAr
            ? "أدوار فريق التشغيل والوصول إلى مساحة المكتب."
            : "Manage operations staff and their workspace access."
        }
        extraHeaderAction={
          <div className="flex flex-wrap items-center gap-[8px]">
            <J2Button
              type="button"
              j2Variant="firm"
              onClick={openCreateModal}
              className="gap-1.5"
            >
              <PlusIcon className="size-4" />
              {isAr ? "إضافة موظف" : "Add staff"}
            </J2Button>
            <Link href="/firm/members">
              <J2Button type="button">
                {isAr ? "إدارة العضويات" : "Manage memberships"}
              </J2Button>
            </Link>
          </div>
        }
        kpis={[
          {
            label: isAr ? "موظفون نشطون" : "Active staff",
            value: String(activeStaffCount),
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "دعوات معلّقة" : "Pending invitations",
            value: String(pendingStaffCount),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "غير نشطين" : "Inactive",
            value: String(inactiveStaffCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={
          isAr ? "طلبات الوصول حسب الشهر" : "Access requests by month"
        }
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
        tableTitle={isAr ? "دليل الموظفين" : "Staff directory"}
        tableCountLabel={
          isAr
            ? `${state.staff.length} موظفين مسجلين`
            : `${state.staff.length} staff members`
        }
        tableLoading={tableLoading}
        customTableContent={
          state.staff.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
              <p className="text-[16px] font-bold text-ink">
                {isAr ? "لا يوجد موظفون مسجلون" : "No staff members yet"}
              </p>
              <J2Button type="button" j2Variant="firm" onClick={openCreateModal}>
                <PlusIcon className="size-4" />
                {isAr ? "إضافة موظف" : "Add staff"}
              </J2Button>
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-line">
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الموظف" : "Staff member"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "القسم / التخصص" : "Department"}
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
                    {paginatedStaff.map((st, idx) => {
                      const statusMeta = getStaffStatusMeta(st.status, isAr);
                      const isActive = st.status !== "inactive";
                      return (
                        <TableRow
                          key={st.id}
                          className={cn(
                            "border-line transition-colors",
                            idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                          )}
                        >
                          <TableCell className="py-[10px] whitespace-normal">
                            <div className="flex flex-col gap-[2px]">
                              <span className="text-[14px] font-bold text-ink">
                                {isAr ? st.nameAr : st.nameEn}
                              </span>
                              <span
                                dir="ltr"
                                className="font-latin w-fit text-[11px] text-j2-muted"
                              >
                                {st.id}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="py-[10px] whitespace-normal text-[13px] text-j2-muted">
                            {isAr ? st.departmentAr : st.departmentEn}
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2Status tone={statusMeta.tone}>
                              {statusMeta.label}
                            </J2Status>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2RowActions
                              isAr={isAr}
                              itemLabel={isAr ? st.nameAr : st.nameEn}
                              activeToggle={{
                                checked: isActive,
                                onChange: () => handleToggleActive(st),
                                ariaLabel: isAr
                                  ? `تبديل حالة نشاط ${st.nameAr}`
                                  : `Toggle active status for ${st.nameEn}`,
                                tooltip: isActive
                                  ? isAr
                                    ? "نشط · اضغط للإيقاف"
                                    : "Active · click to deactivate"
                                  : isAr
                                  ? "غير نشط · اضغط للتفعيل"
                                  : "Inactive · click to activate",
                              }}
                              onPreview={() => setPreviewStaffId(st.id)}
                              onEdit={() => openEditModal(st)}
                              onDelete={() => setStaffToDelete(st)}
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
                totalItems={state.staff.length}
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

      {/* Preview Staff Details Dialog */}
      <Dialog
        open={Boolean(previewStaff)}
        onOpenChange={(open) => !open && setPreviewStaffId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[580px]">
          {previewStaff && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewStaff.id}
                  </span>
                  <J2Status
                    tone={getStaffStatusMeta(previewStaff.status, isAr).tone}
                  >
                    {getStaffStatusMeta(previewStaff.status, isAr).label}
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewStaff.nameAr : previewStaff.nameEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? "معاينة بيانات الموظف وحالة الوصول للنظام."
                    : "Preview staff member details and workspace access status."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px]">
                <J2PreviewField
                  label={isAr ? "القسم / الدور التشغيلي" : "Department / Role"}
                  value={
                    isAr
                      ? previewStaff.departmentAr
                      : previewStaff.departmentEn
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[13px] font-bold text-ink">
                    {isAr ? "حالة نشاط الموظف" : "Staff active state"}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {previewStaff.status !== "inactive"
                      ? isAr
                        ? "نشط ضمن فريق التشغيل"
                        : "Active in operations team"
                      : isAr
                      ? "موقوف حاليًا (غير نشط)"
                      : "Currently inactive"}
                  </span>
                </div>
                <Switch
                  checked={previewStaff.status !== "inactive"}
                  onCheckedChange={() => handleToggleActive(previewStaff)}
                  aria-label={
                    isAr
                      ? "تبديل حالة نشاط الموظف"
                      : "Toggle staff active state"
                  }
                />
              </div>

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <J2Button
                    type="button"
                    j2Variant="critical"
                    onClick={() => {
                      const target = previewStaff;
                      setPreviewStaffId(null);
                      setStaffToDelete(target);
                    }}
                  >
                    {isAr ? "حذف" : "Delete"}
                  </J2Button>
                  <J2Button
                    type="button"
                    onClick={() => {
                      const target = previewStaff;
                      setPreviewStaffId(null);
                      openEditModal(target);
                    }}
                  >
                    {isAr ? "تعديل" : "Edit"}
                  </J2Button>
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href="/firm/members">
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "إدارة العضويات" : "Memberships"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewStaffId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Staff Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingStaff(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[600px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingStaff
                ? isAr
                  ? `تعديل بيانات الموظف ${editingStaff.id}`
                  : `Edit staff member ${editingStaff.id}`
                : isAr
                ? "إضافة موظف جديد"
                : "Add staff member"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "أدخل اسم الموظف والقسم التشغيلي وحالة النشاط."
                : "Enter staff name, department, and active status."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveStaff)}
            className="flex flex-col gap-[14px]"
          >
            <J2FormField
              id="staff-name"
              label={isAr ? "اسم الموظف" : "Staff name"}
              error={errors.nameAr?.message}
            >
              <J2Input
                id="staff-name"
                placeholder={isAr ? "مثال: ياسمين عادل" : "e.g. Yasmin Adel"}
                hasError={Boolean(errors.nameAr)}
                {...register("nameAr")}
              />
            </J2FormField>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              <J2FormField
                id="staff-department"
                label={isAr ? "القسم / التخصص" : "Department"}
                error={errors.departmentAr?.message}
              >
                <J2Input
                  id="staff-department"
                  hasError={Boolean(errors.departmentAr)}
                  {...register("departmentAr")}
                />
              </J2FormField>

              <J2FormField
                id="staff-status"
                label={isAr ? "الحالة" : "Status"}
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
                        id="staff-status"
                        className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {getStaffStatusMeta(field.value, isAr).label}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        <SelectItem value="active">
                          {isAr ? "نشط" : "Active"}
                        </SelectItem>
                        <SelectItem value="invite_pending">
                          {isAr ? "دعوة معلّقة" : "Invite pending"}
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

            <div className="flex flex-col gap-[6px] rounded-[14px] border border-identity-accent/25 bg-identity-tint/45 px-[16px] py-[12px] text-[12px]">
              <div className="flex items-center gap-[7px] font-bold text-identity-accent">
                <CheckCircle2Icon className="size-4 shrink-0" />
                <span>{isAr ? "ملخص السجل:" : "Summary to save:"}</span>
              </div>
              <div className="grid grid-cols-1 gap-x-[16px] gap-y-[4px] sm:grid-cols-3">
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الاسم:" : "Name:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedStaff.nameAr?.trim() || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "القسم:" : "Dept:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedStaff.departmentAr?.trim() || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الحالة:" : "Status:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {
                      getStaffStatusMeta(
                        (watchedStaff.status ?? "active") as StaffRecord["status"],
                        isAr
                      ).label
                    }
                  </strong>
                </div>
              </div>
            </div>

            <DialogFooter className="border-t border-line bg-transparent px-0 pt-[12px] pb-0">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {editingStaff
                  ? isAr
                    ? "حفظ التعديلات"
                    : "Save changes"
                  : isAr
                  ? "تأكيد وإضافة الموظف"
                  : "Confirm & add staff"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Staff Confirmation */}
      <AlertDialog
        open={Boolean(staffToDelete)}
        onOpenChange={(open) => !open && setStaffToDelete(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {staffToDelete
                ? `${isAr ? staffToDelete.nameAr : staffToDelete.nameEn} · ${staffToDelete.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف سجل الموظف؟" : "Delete staff record?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف الموظف من دليل التشغيل في هذه التجربة."
                : "This removes the staff member from the operations directory."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!staffToDelete) return;
                const removed = staffToDelete;
                deleteStaff(removed.id);
                setStaffToDelete(null);
                toast.warning(
                  isAr
                    ? `تم حذف الموظف ${removed.id}`
                    : `Deleted staff member ${removed.id}`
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
