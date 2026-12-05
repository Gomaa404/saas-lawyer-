"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { ClientDirectoryRecord, MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { createClientSchema } from "@/lib/schemas";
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
import { CheckCircle2Icon, InfoIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

type ClientFormValues = {
  nameAr: string;
  kind: "company" | "individual";
  status: "active" | "inactive";
};

function getClientStatusMeta(
  status: ClientDirectoryRecord["status"],
  isAr: boolean
): { label: string; tone: J2StatusTone } {
  if (status !== "inactive") {
    return { label: isAr ? "نشط" : "Active", tone: "positive" };
  }
  return { label: isAr ? "غير نشط" : "Inactive", tone: "neutral" };
}

export default function FirmClientsPage() {
  const { state, addClient, updateClient, deleteClient, toggleClientActive } =
    useAppStore();
  const isAr = state.locale === "ar";
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingClient, setEditingClient] =
    useState<ClientDirectoryRecord | null>(null);
  const [previewClientId, setPreviewClientId] = useState<string | null>(null);
  const [clientToDelete, setClientToDelete] =
    useState<ClientDirectoryRecord | null>(null);
  const [tableLoading, setTableLoading] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const previewClient = useMemo(
    () =>
      previewClientId
        ? state.clients.find((c) => c.id === previewClientId) ?? null
        : null,
    [previewClientId, state.clients]
  );

  const pageCount = Math.max(
    1,
    Math.ceil(state.clients.length / pagination.pageSize)
  );
  const safePageIndex = Math.min(pagination.pageIndex, pageCount - 1);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createClientSchema(state.locale)),
    defaultValues: {
      nameAr: "",
      kind: "company",
      status: "active",
    },
  });

  const watchedClient = useWatch({ control });

  const openCreateModal = () => {
    setEditingClient(null);
    reset({
      nameAr: "",
      kind: "company",
      status: "active",
    });
    setDialogOpen(true);
  };

  const openEditModal = (cl: ClientDirectoryRecord) => {
    setEditingClient(cl);
    const isIndividual =
      cl.kindEn.toLowerCase().includes("individual") ||
      cl.kindAr.includes("فرد");
    reset({
      nameAr: isAr ? cl.nameAr : cl.nameEn,
      kind: isIndividual ? "individual" : "company",
      status: cl.status === "inactive" ? "inactive" : "active",
    });
    setDialogOpen(true);
  };

  const onSaveClient = (values: ClientFormValues) => {
    const editingTarget = editingClient;
    const isCompany = values.kind === "company";
    setDialogOpen(false);
    setEditingClient(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateClient(editingTarget.id, {
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          kindAr: isCompany ? "شركة" : "فرد",
          kindEn: isCompany ? "Organization" : "Individual",
          status: values.status,
        });
        toast.success(
          isAr
            ? `تم تحديث بيانات الموكل ${editingTarget.id}`
            : `Updated client ${editingTarget.id}`
        );
      } else {
        const newId = `CL-${String(17 + state.clients.length).padStart(3, "0")}`;
        addClient({
          id: newId,
          nameAr: values.nameAr,
          nameEn: values.nameAr,
          kindAr: isCompany ? "شركة" : "فرد",
          kindEn: isCompany ? "Organization" : "Individual",
          mattersLabelAr: "قضية جديدة",
          mattersLabelEn: "New matter",
          status: values.status,
        });
        setPagination((p) => ({ ...p, pageIndex: 0 }));
        toast.success(
          isAr
            ? `تمت إضافة الموكل ${values.nameAr} (${newId})`
            : `Added client ${values.nameAr} (${newId})`
        );
      }
      setTableLoading(false);
    }, 280);
  };

  const handleToggleActive = (cl: ClientDirectoryRecord) => {
    const nextIsActive = cl.status === "inactive";
    toggleClientActive(cl.id);
    toast.success(
      nextIsActive
        ? isAr
          ? `تم تفعيل الموكل ${cl.nameAr}`
          : `Activated client ${cl.nameEn}`
        : isAr
        ? `تم إيقاف نشاط الموكل ${cl.nameAr}`
        : `Marked client ${cl.nameEn} inactive`
    );
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [1, 3, 2, 4, 3, 5].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const organizationsCount = state.clients.filter(
    (c) =>
      c.kindEn.toLowerCase().includes("company") ||
      c.kindEn.toLowerCase().includes("organization") ||
      c.kindAr.includes("شركة")
  ).length;
  const individualsCount = state.clients.filter(
    (c) =>
      c.kindEn.toLowerCase().includes("individual") || c.kindAr.includes("فرد")
  ).length;
  const activeClientsCount = state.clients.filter(
    (c) => c.status !== "inactive"
  ).length;

  const getClientMattersLabel = (cl: ClientDirectoryRecord) => {
    const count = state.matters.filter(
      (m) =>
        !m.trashed &&
        (m.clientAr === cl.nameAr ||
          m.clientEn === cl.nameEn ||
          m.clientAr === cl.nameEn)
    ).length;
    if (count > 0) {
      return isAr ? `${count} قضايا` : `${count} matters`;
    }
    return isAr ? cl.mattersLabelAr : cl.mattersLabelEn;
  };

  const paginatedClients = useMemo(() => {
    const start = safePageIndex * pagination.pageSize;
    return state.clients.slice(start, start + pagination.pageSize);
  }, [state.clients, safePageIndex, pagination.pageSize]);

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "الموكلون" : "Clients"}
        subtitle={
          isAr
            ? "إدارة ملفات الموكلين وربطهم بقضايا المكتب والمحامين المسؤولين."
            : "Manage client files and link them to firm matters and assigned lawyers."
        }
        extraHeaderAction={
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={openCreateModal}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            {isAr ? "إضافة موكل" : "Add client"}
          </J2Button>
        }
        kpis={[
          {
            label: isAr ? "موكلون مسجلون" : "Registered clients",
            value: String(state.clients.length),
            subtext: isAr
              ? `${activeClientsCount} نشطون حاليًا`
              : `${activeClientsCount} currently active`,
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "شركات" : "Organizations",
            value: String(organizationsCount),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "أفراد" : "Individuals",
            value: String(individualsCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={isAr ? "الموكلون الجدد حسب الشهر" : "New clients by month"}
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
        tableTitle={isAr ? "دليل الموكلين" : "Client directory"}
        tableCountLabel={
          isAr
            ? `${state.clients.length} سجلات مسجلة`
            : `${state.clients.length} records`
        }
        tableLoading={tableLoading}
        customTableContent={
          state.clients.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
              <p className="text-[16px] font-bold text-ink">
                {isAr
                  ? "لا يوجد موكلون مسجلون حاليًا"
                  : "No clients registered yet"}
              </p>
              <J2Button type="button" j2Variant="firm" onClick={openCreateModal}>
                <PlusIcon className="size-4" />
                {isAr ? "إضافة موكل" : "Add client"}
              </J2Button>
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-line">
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الموكل" : "Client"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "النوع" : "Type"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "القضايا" : "Matters"}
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
                    {paginatedClients.map((cl, idx) => {
                      const statusMeta = getClientStatusMeta(cl.status, isAr);
                      const isActive = cl.status !== "inactive";
                      return (
                        <TableRow
                          key={cl.id}
                          className={cn(
                            "border-line transition-colors",
                            idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                          )}
                        >
                          <TableCell className="py-[10px] whitespace-normal">
                            <Link
                              href={`/firm/clients/${cl.id}`}
                              className="flex flex-col gap-[2px] hover:underline"
                            >
                              <span className="text-[14px] font-bold text-ink">
                                {isAr ? cl.nameAr : cl.nameEn}
                              </span>
                              <span
                                dir="ltr"
                                className="font-latin w-fit text-[11px] text-j2-muted"
                              >
                                {cl.id}
                              </span>
                            </Link>
                          </TableCell>
                          <TableCell className="py-[10px] whitespace-normal text-[13px] text-j2-muted">
                            {isAr ? cl.kindAr : cl.kindEn}
                          </TableCell>
                          <TableCell className="py-[10px] whitespace-normal text-[13px] text-j2-muted">
                            {getClientMattersLabel(cl)}
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2Status tone={statusMeta.tone}>
                              {statusMeta.label}
                            </J2Status>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2RowActions
                              isAr={isAr}
                              itemLabel={isAr ? cl.nameAr : cl.nameEn}
                              activeToggle={{
                                checked: isActive,
                                onChange: () => handleToggleActive(cl),
                                ariaLabel: isAr
                                  ? `تبديل حالة نشاط ${cl.nameAr}`
                                  : `Toggle active status for ${cl.nameEn}`,
                                tooltip: isActive
                                  ? isAr
                                    ? "نشط · اضغط للإيقاف"
                                    : "Active · click to deactivate"
                                  : isAr
                                  ? "غير نشط · اضغط للتفعيل"
                                  : "Inactive · click to activate",
                              }}
                              onPreview={() => setPreviewClientId(cl.id)}
                              onEdit={() => openEditModal(cl)}
                              onDelete={() => setClientToDelete(cl)}
                              href={`/firm/clients/${cl.id}`}
                              hrefTooltip={
                                isAr ? "فتح صفحة الموكل" : "Open client page"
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
                totalItems={state.clients.length}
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

      {/* Preview Client Details Dialog */}
      <Dialog
        open={Boolean(previewClient)}
        onOpenChange={(open) => !open && setPreviewClientId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[620px]">
          {previewClient && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewClient.id}
                  </span>
                  <J2Status
                    tone={getClientStatusMeta(previewClient.status, isAr).tone}
                  >
                    {getClientStatusMeta(previewClient.status, isAr).label}
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewClient.nameAr : previewClient.nameEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? "معاينة بيانات الموكل وحالة النشاط والقضايا المرتبطة به."
                    : "Preview client record, active state, and linked matters."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <J2PreviewField
                  label={isAr ? "نوع الموكل" : "Client type"}
                  value={isAr ? previewClient.kindAr : previewClient.kindEn}
                />
                <J2PreviewField
                  label={isAr ? "القضايا المرتبطة" : "Linked matters"}
                  value={getClientMattersLabel(previewClient)}
                />
              </div>

              <div className="flex items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[13px] font-bold text-ink">
                    {isAr ? "حالة نشاط الموكل" : "Client active state"}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {previewClient.status !== "inactive"
                      ? isAr
                        ? "نشط في سجل المكتب"
                        : "Active in firm directory"
                      : isAr
                      ? "موقوف مؤقتًا (غير نشط)"
                      : "Temporarily inactive"}
                  </span>
                </div>
                <Switch
                  checked={previewClient.status !== "inactive"}
                  onCheckedChange={() => handleToggleActive(previewClient)}
                  aria-label={
                    isAr
                      ? "تبديل حالة نشاط الموكل"
                      : "Toggle client active state"
                  }
                />
              </div>

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <J2Button
                    type="button"
                    j2Variant="critical"
                    onClick={() => {
                      const target = previewClient;
                      setPreviewClientId(null);
                      setClientToDelete(target);
                    }}
                  >
                    {isAr ? "حذف" : "Delete"}
                  </J2Button>
                  <J2Button
                    type="button"
                    onClick={() => {
                      const target = previewClient;
                      setPreviewClientId(null);
                      openEditModal(target);
                    }}
                  >
                    {isAr ? "تعديل" : "Edit"}
                  </J2Button>
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href={`/firm/clients/${previewClient.id}`}>
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "فتح صفحة الموكل" : "Open client page"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewClientId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Large Guided Add / Edit Client Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingClient(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[760px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingClient
                ? isAr
                  ? `تعديل بيانات الموكل ${editingClient.id}`
                  : `Edit client ${editingClient.id}`
                : isAr
                ? "تسجيل موكل جديد"
                : "Register new client"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "أضف أو حدّث بيانات الموكل لربطه بملفات القضايا والمحامين داخل المكتب."
                : "Register or update client details for firm matters and assigned lawyers."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveClient)}
            className="flex flex-col gap-[16px]"
          >
            <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[1.25fr_0.9fr]">
              <div className="flex flex-col gap-[12px]">
                <J2FormField
                  id="client-name"
                  label={
                    isAr ? "اسم الموكل أو الشركة" : "Client or organization name"
                  }
                  error={errors.nameAr?.message}
                >
                  <J2Input
                    id="client-name"
                    placeholder={
                      isAr
                        ? "مثال: شركة النخبة للاستثمار"
                        : "e.g. Elite Investments Co."
                    }
                    hasError={Boolean(errors.nameAr)}
                    {...register("nameAr")}
                  />
                </J2FormField>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <J2FormField
                    id="client-kind"
                    label={isAr ? "نوع الموكل" : "Client type"}
                    error={errors.kind?.message}
                  >
                    <Controller
                      name="kind"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={(v) => v && field.onChange(v)}
                        >
                          <SelectTrigger
                            id="client-kind"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {field.value === "company"
                                ? isAr
                                  ? "شركة / منشأة"
                                  : "Organization"
                                : isAr
                                ? "فرد"
                                : "Individual"}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            <SelectItem value="company">
                              {isAr ? "شركة / منشأة" : "Organization"}
                            </SelectItem>
                            <SelectItem value="individual">
                              {isAr ? "فرد" : "Individual"}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>

                  <J2FormField
                    id="client-status"
                    label={isAr ? "حالة النشاط" : "Status"}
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
                            id="client-status"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {getClientStatusMeta(field.value, isAr).label}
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
              </div>

              {/* System Isolation Guide */}
              <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[16px] text-[12px] leading-[19px] text-j2-muted">
                <div className="flex items-center gap-[7px] text-identity-accent">
                  <InfoIcon className="size-4 shrink-0" />
                  <h3 className="text-[14px] font-bold">
                    {isAr
                      ? "نطاق بيانات الموكل عند المحامي"
                      : "Client data scope"}
                  </h3>
                </div>
                <div className="rounded-[10px] border border-line/70 bg-surface p-[10px]">
                  <p className="font-bold text-ink">
                    {isAr ? "إدارة كاملة داخل المكتب" : "Managed by Your Firm"}
                  </p>
                  <p>
                    {isAr
                      ? "كل ملفات الموكل وقضاياه وجلساته محفوظة لدى المحامي والمكتب فقط داخل مساحة العمل."
                      : "All client files, matters, and hearings are managed internally by assigned attorneys."}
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
                    : "Summary of client to save:"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-x-[16px] gap-y-[4px] sm:grid-cols-3">
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الاسم:" : "Name:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedClient.nameAr?.trim() ||
                      (isAr ? "غير محدد" : "—")}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "النوع:" : "Type:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedClient.kind === "company"
                      ? isAr
                        ? "شركة / منشأة"
                        : "Organization"
                      : isAr
                      ? "فرد"
                      : "Individual"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الحالة:" : "Status:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {
                      getClientStatusMeta(
                        (watchedClient.status ?? "active") as ClientDirectoryRecord["status"],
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
                {editingClient
                  ? isAr
                    ? "حفظ التعديلات"
                    : "Save changes"
                  : isAr
                  ? "تأكيد وحفظ الموكل"
                  : "Confirm & save client"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Client Confirmation */}
      <AlertDialog
        open={Boolean(clientToDelete)}
        onOpenChange={(open) => !open && setClientToDelete(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {clientToDelete
                ? `${isAr ? clientToDelete.nameAr : clientToDelete.nameEn} · ${clientToDelete.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف سجل الموكل؟" : "Delete client record?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف الموكل من دليل المكتب في هذه الجلسة التجريبية."
                : "This removes the client from the firm directory."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!clientToDelete) return;
                const removed = clientToDelete;
                deleteClient(removed.id);
                setClientToDelete(null);
                toast.warning(
                  isAr
                    ? `تم حذف الموكل ${removed.id}`
                    : `Deleted client ${removed.id}`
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
