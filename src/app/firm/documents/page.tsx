"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { DocumentRecord, MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { createDocumentSchema } from "@/lib/schemas";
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

type DocumentFormValues = {
  matterId: string;
  titleAr: string;
  meta: string;
  status: "in_review" | "shared";
};

export default function FirmDocumentsPage() {
  const {
    state,
    addDocument,
    updateDocument,
    deleteDocument,
    toggleDocumentStatus,
  } = useAppStore();
  const isAr = state.locale === "ar";
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentRecord | null>(null);
  const [previewDocId, setPreviewDocId] = useState<string | null>(null);
  const [docToDelete, setDocToDelete] = useState<DocumentRecord | null>(null);
  const [tableLoading, setTableLoading] = useState(false);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

  const activeMatters = state.matters.filter((m) => !m.trashed);
  const defaultMatterId = activeMatters[0]?.id ?? "C-2418";

  const previewDoc = useMemo(
    () =>
      previewDocId
        ? state.documents.find((d) => d.id === previewDocId) ?? null
        : null,
    [previewDocId, state.documents]
  );

  const pageCount = Math.max(
    1,
    Math.ceil(state.documents.length / pagination.pageSize)
  );
  const safePageIndex = Math.min(pagination.pageIndex, pageCount - 1);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DocumentFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createDocumentSchema(state.locale)),
    defaultValues: {
      matterId: defaultMatterId,
      titleAr: "",
      meta: "PDF · 1.2 MB",
      status: "in_review",
    },
  });

  const watchedDoc = useWatch({ control });

  useEffect(() => {
    reset(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, reset]);

  const openCreateModal = () => {
    setEditingDoc(null);
    reset({
      matterId: defaultMatterId,
      titleAr: "",
      meta: "PDF · 1.2 MB",
      status: "in_review",
    });
    setDialogOpen(true);
  };

  const openEditModal = (doc: DocumentRecord) => {
    setEditingDoc(doc);
    reset({
      matterId: doc.matterId,
      titleAr: isAr ? doc.titleAr : doc.titleEn,
      meta: doc.meta,
      status: doc.status,
    });
    setDialogOpen(true);
  };

  const onSaveDocument = (values: DocumentFormValues) => {
    const editingTarget = editingDoc;
    setDialogOpen(false);
    setEditingDoc(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateDocument(editingTarget.id, {
          matterId: values.matterId,
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          meta: values.meta,
          status: values.status,
        });
        toast.success(
          isAr
            ? `تم تحديث المستند ${editingTarget.id}`
            : `Updated document ${editingTarget.id}`
        );
      } else {
        const newId = `D-${String(63 + state.documents.length).padStart(3, "0")}`;
        addDocument({
          id: newId,
          matterId: values.matterId,
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          meta: values.meta,
          status: values.status,
        });
        setPagination((p) => ({ ...p, pageIndex: 0 }));
        toast.success(
          isAr
            ? `تمت إضافة المستند ${newId} إلى القضية ${values.matterId}`
            : `Added document ${newId} to ${values.matterId}`
        );
      }
      setTableLoading(false);
    }, 280);
  };

  const handleToggleSharing = (doc: DocumentRecord) => {
    const nextShared = doc.status !== "shared";
    toggleDocumentStatus(doc.id);
    toast.success(
      nextShared
        ? isAr
          ? `تم اعتماد المستند ${doc.id} في ملف القضية`
          : `Approved document ${doc.id} in case file`
        : isAr
        ? `تم تحويل المستند ${doc.id} للمراجعة الداخلية`
        : `Set document ${doc.id} to internal review`
    );
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [8, 6, 9, 7, 11, 12].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const inReviewCount = state.documents.filter(
    (d) => d.status === "in_review"
  ).length;
  const sharedCount = state.documents.filter(
    (d) => d.status === "shared"
  ).length;

  const paginatedDocs = useMemo(() => {
    const start = safePageIndex * pagination.pageSize;
    return state.documents.slice(start, start + pagination.pageSize);
  }, [state.documents, safePageIndex, pagination.pageSize]);

  const getLinkedMatterLabel = (matterId: string) => {
    const found = state.matters.find((m) => m.id === matterId);
    if (!found) return matterId;
    return `${matterId} · ${isAr ? found.titleAr : found.titleEn}`;
  };

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "المستندات" : "Documents"}
        subtitle={
          isAr
            ? "ملفات القضايا والمذكرات والمرفقات، مرتبطة بكل قضية."
            : "Matter files, briefs, and attachments organized by case."
        }
        extraHeaderAction={
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={openCreateModal}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            {isAr ? "إضافة مستند" : "Add document"}
          </J2Button>
        }
        kpis={[
          {
            label: isAr ? "إجمالي الملفات" : "Total files",
            value: String(state.documents.length),
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "بانتظار المراجعة" : "For review",
            value: String(inReviewCount),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "مستندات معتمدة" : "Approved documents",
            value: String(sharedCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={
          isAr ? "المستندات المضافة شهريًا" : "Documents added by month"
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
        tableTitle={isAr ? "مكتبة المستندات" : "Document library"}
        tableCountLabel={
          isAr
            ? `${state.documents.length} ملفات مسجلة`
            : `${state.documents.length} files`
        }
        tableLoading={tableLoading}
        customTableContent={
          state.documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
              <p className="text-[16px] font-bold text-ink">
                {isAr ? "لا توجد مستندات مسجلة حاليًا" : "No documents yet"}
              </p>
              <J2Button type="button" j2Variant="firm" onClick={openCreateModal}>
                <PlusIcon className="size-4" />
                {isAr ? "إضافة مستند" : "Add document"}
              </J2Button>
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-line">
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "المستند" : "Document"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "القضية" : "Matter"}
                      </TableHead>
                      <TableHead className="text-start text-[12px] font-bold text-j2-muted">
                        {isAr ? "الصيغة والحجم" : "Format & size"}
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
                    {paginatedDocs.map((doc, idx) => {
                      const isShared = doc.status === "shared";
                      return (
                        <TableRow
                          key={doc.id}
                          className={cn(
                            "border-line transition-colors",
                            idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                          )}
                        >
                          <TableCell className="py-[10px] whitespace-normal">
                            <div className="flex flex-col gap-[2px]">
                              <span className="text-[14px] font-bold text-ink">
                                {isAr ? doc.titleAr : doc.titleEn}
                              </span>
                              <span
                                dir="ltr"
                                className="font-latin w-fit text-[11px] text-j2-muted"
                              >
                                {doc.id}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <Link
                              href={`/firm/matters/${doc.matterId}`}
                              dir="ltr"
                              className="font-latin inline-block rounded-[6px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-identity-accent hover:underline"
                            >
                              {doc.matterId}
                            </Link>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <span
                              dir="ltr"
                              className="font-latin text-[13px] text-j2-muted"
                            >
                              {doc.meta}
                            </span>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2Status
                              tone={isShared ? "positive" : "attention"}
                            >
                              {isShared
                                ? isAr
                                  ? "معتمد"
                                  : "Approved"
                                : isAr
                                ? "بانتظار مراجعة"
                                : "In review"}
                            </J2Status>
                          </TableCell>
                          <TableCell className="py-[10px]">
                            <J2RowActions
                              isAr={isAr}
                              itemLabel={isAr ? doc.titleAr : doc.titleEn}
                              activeToggle={{
                                checked: isShared,
                                onChange: () => handleToggleSharing(doc),
                                ariaLabel: isAr
                                  ? `تبديل اعتماد المستند ${doc.id}`
                                  : `Toggle approval for ${doc.id}`,
                                tooltip: isShared
                                  ? isAr
                                    ? "معتمد · اضغط للإعادة للمراجعة"
                                    : "Approved · click to mark in review"
                                  : isAr
                                  ? "قيد المراجعة · اضغط للاعتماد"
                                  : "In review · click to approve",
                              }}
                              onPreview={() => setPreviewDocId(doc.id)}
                              onEdit={() => openEditModal(doc)}
                              onDelete={() => setDocToDelete(doc)}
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
                totalItems={state.documents.length}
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

      {/* Preview Document Details Dialog */}
      <Dialog
        open={Boolean(previewDoc)}
        onOpenChange={(open) => !open && setPreviewDocId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[640px]">
          {previewDoc && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewDoc.id}
                  </span>
                  <J2Status
                    tone={
                      previewDoc.status === "shared" ? "positive" : "attention"
                    }
                  >
                    {previewDoc.status === "shared"
                      ? isAr
                        ? "معتمد في الملف"
                        : "Approved"
                      : isAr
                      ? "بانتظار مراجعة"
                      : "In review"}
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewDoc.titleAr : previewDoc.titleEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? "معاينة بيانات المستند وحالة اعتماده داخل ملف القضية."
                    : "Preview document details and approval status inside the matter file."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <J2PreviewField
                  label={isAr ? "القضية المرتبطة" : "Linked matter"}
                  value={getLinkedMatterLabel(previewDoc.matterId)}
                />
                <J2PreviewField
                  label={isAr ? "الصيغة والحجم" : "Type & size"}
                  dir="ltr"
                  value={previewDoc.meta}
                />
              </div>

              <div className="flex items-center justify-between gap-[12px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[13px] font-bold text-ink">
                    {isAr ? "اعتماد المستند في الملف" : "Approve matter document"}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {previewDoc.status === "shared"
                      ? isAr
                        ? "معتمد وجاهز ضمن مستندات القضية"
                        : "Approved and ready in the matter file"
                      : isAr
                      ? "قيد المراجعة الداخلية لدى فريق المكتب"
                      : "Pending internal review by the legal team"}
                  </span>
                </div>
                <Switch
                  checked={previewDoc.status === "shared"}
                  onCheckedChange={() => handleToggleSharing(previewDoc)}
                  aria-label={
                    isAr ? "تبديل مشاركة المستند" : "Toggle document sharing"
                  }
                />
              </div>

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <J2Button
                    type="button"
                    j2Variant="critical"
                    onClick={() => {
                      const target = previewDoc;
                      setPreviewDocId(null);
                      setDocToDelete(target);
                    }}
                  >
                    {isAr ? "حذف" : "Delete"}
                  </J2Button>
                  <J2Button
                    type="button"
                    onClick={() => {
                      const target = previewDoc;
                      setPreviewDocId(null);
                      openEditModal(target);
                    }}
                  >
                    {isAr ? "تعديل" : "Edit"}
                  </J2Button>
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href={`/firm/matters/${previewDoc.matterId}`}>
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "فتح القضية" : "Open matter"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewDocId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Large Guided Add / Edit Document Dialog */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingDoc(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[780px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingDoc
                ? isAr
                  ? `تعديل المستند ${editingDoc.id}`
                  : `Edit document ${editingDoc.id}`
                : isAr
                ? "إضافة مستند جديد لملف القضية"
                : "Attach document to matter"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "اختر القضية ومستوى المشاركة؛ سيوضح النظام لمن يظهر هذا الملف قبل الحفظ."
                : "Choose the linked matter and visibility scope before saving."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveDocument)}
            className="flex flex-col gap-[16px]"
          >
            <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[1.3fr_0.9fr]">
              <div className="flex flex-col gap-[12px]">
                <J2FormField
                  id="doc-matter"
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
                            id="doc-matter"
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
                  id="doc-title"
                  label={isAr ? "عنوان المستند" : "Document title"}
                  error={errors.titleAr?.message}
                >
                  <J2Input
                    id="doc-title"
                    placeholder={
                      isAr
                        ? "مثال: لائحة دعوى محررة"
                        : "e.g. Draft statement of claim"
                    }
                    hasError={Boolean(errors.titleAr)}
                    {...register("titleAr")}
                  />
                </J2FormField>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <J2FormField
                    id="doc-meta"
                    label={isAr ? "الصيغة والحجم" : "Type & size"}
                    error={errors.meta?.message}
                  >
                    <J2Input
                      id="doc-meta"
                      dir="ltr"
                      className="font-latin text-start"
                      hasError={Boolean(errors.meta)}
                      {...register("meta")}
                    />
                  </J2FormField>

                  <J2FormField
                    id="doc-status"
                    label={isAr ? "حالة المستند" : "Document status"}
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
                            id="doc-status"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {field.value === "shared"
                                ? isAr
                                  ? "معتمد وجاهز"
                                  : "Approved"
                                : isAr
                                ? "بانتظار مراجعة"
                                : "In review"}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            <SelectItem value="in_review">
                              {isAr ? "بانتظار مراجعة" : "In review"}
                            </SelectItem>
                            <SelectItem value="shared">
                              {isAr ? "معتمد وجاهز" : "Approved"}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>
                </div>
              </div>

              {/* System Visibility Explanation */}
              <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[16px] text-[12px] leading-[19px] text-j2-muted">
                <div className="flex items-center gap-[7px] text-identity-accent">
                  <InfoIcon className="size-4 shrink-0" />
                  <h3 className="text-[14px] font-bold">
                    {isAr
                      ? "صلاحيات المستندات في السيستم"
                      : "Document visibility rules"}
                  </h3>
                </div>
                <div className="rounded-[10px] border border-line/70 bg-surface p-[10px]">
                  <p className="font-bold text-ink">
                    {isAr ? "بانتظار مراجعة (مسودة)" : "In review (Draft)"}
                  </p>
                  <p>
                    {isAr
                      ? "مستند قيد الإعداد والمراجعة الداخلية لدى المحامي المسؤول."
                      : "Document under preparation and internal attorney review."}
                  </p>
                </div>
                <div className="rounded-[10px] border border-line/70 bg-surface p-[10px]">
                  <p className="font-bold text-ink">
                    {isAr ? "معتمد وجاهز" : "Approved & ready"}
                  </p>
                  <p>
                    {isAr
                      ? "مستند معتمد ومؤرشف ضمن ملف القضية وصفحة الموكل."
                      : "Approved and archived inside the matter and client record."}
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
                    ? "ملخص المستند الذي سيتم تسجيله:"
                    : "Summary of document to save:"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-[16px] gap-y-[4px] sm:grid-cols-4">
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "القضية:" : "Matter:"}{" "}
                  </span>
                  <strong dir="ltr" className="font-latin text-ink">
                    {watchedDoc.matterId}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "العنوان:" : "Title:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedDoc.titleAr?.trim() || (isAr ? "غير محدد" : "—")}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الملف:" : "Meta:"}{" "}
                  </span>
                  <strong dir="ltr" className="font-latin text-ink">
                    {watchedDoc.meta || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">
                    {isAr ? "الرؤية:" : "Visibility:"}{" "}
                  </span>
                  <strong className="text-ink">
                    {watchedDoc.status === "shared"
                      ? isAr
                        ? "معتمد وجاهز"
                        : "Approved"
                      : isAr
                      ? "بانتظار مراجعة"
                      : "In review"}
                  </strong>
                </div>
              </div>
            </div>

            <DialogFooter className="border-t border-line bg-transparent px-0 pt-[12px] pb-0">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {editingDoc
                  ? isAr
                    ? "حفظ التعديلات"
                    : "Save changes"
                  : isAr
                  ? "تأكيد وحفظ المستند"
                  : "Confirm & save document"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Document Confirmation */}
      <AlertDialog
        open={Boolean(docToDelete)}
        onOpenChange={(open) => !open && setDocToDelete(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {docToDelete
                ? `${isAr ? docToDelete.titleAr : docToDelete.titleEn} · ${docToDelete.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف المستند؟" : "Delete document?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف المستند من مكتبة المكتب في هذه التجربة."
                : "This removes the document from the firm library."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!docToDelete) return;
                const removed = docToDelete;
                deleteDocument(removed.id);
                setDocToDelete(null);
                toast.warning(
                  isAr
                    ? `تم حذف المستند ${removed.id}`
                    : `Deleted document ${removed.id}`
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
