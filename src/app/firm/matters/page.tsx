"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import {
  createMatterSchema,
  MATTER_CATEGORY_OPTIONS,
  MATTER_PRIORITY_OPTIONS,
} from "@/lib/schemas";
import {
  MatterCategory,
  MatterPriority,
  MatterRecord,
  MatterStatus,
  MONTHS_AR,
  MONTHS_EN,
} from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2BarChart,
  J2Button,
  J2KpiCard,
  J2RefreshButton,
  J2Status,
  J2StatusTone,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input, J2Textarea } from "@/components/shared/FormField";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2PreviewField,
  J2RowActions,
} from "@/components/shared/RowActionsCell";
import { J2TablePagination } from "@/components/shared/TablePagination";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import {
  BriefcaseIcon,
  CalendarClockIcon,
  CheckCircle2Icon,
  InfoIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";

type MatterFormValues = {
  titleAr: string;
  clientNameAr: string;
  lawyerNameAr: string;
  courtAr: string;
  category: MatterCategory;
  priority: MatterPriority;
  status: MatterStatus;
  nextHearingDate?: string;
  notesAr?: string;
};

interface MatterFiltersState {
  statuses: MatterStatus[];
  categories: MatterCategory[];
  priorities: MatterPriority[];
  lawyers: string[];
}

const EMPTY_FILTERS: MatterFiltersState = {
  statuses: [],
  categories: [],
  priorities: [],
  lawyers: [],
};

function formatNum(value: number, _isAr?: boolean): string {
  void _isAr;
  return String(value);
}

function getMatterStatusMeta(
  status: MatterStatus,
  isAr: boolean
): { label: string; tone: J2StatusTone } {
  if (status === "in_progress") {
    return {
      label: isAr ? "قيد المتابعة" : "In progress",
      tone: "positive",
    };
  }
  if (status === "scheduled") {
    return {
      label: isAr ? "جلسة قادمة" : "Scheduled",
      tone: "attention",
    };
  }
  return {
    label: isAr ? "مغلقة" : "Closed",
    tone: "neutral",
  };
}

function getCategoryLabel(category: MatterCategory, isAr: boolean): string {
  const labels: Record<MatterCategory, { ar: string; en: string }> = {
    commercial: { ar: "تجاري", en: "Commercial" },
    labor: { ar: "عمالي", en: "Labor" },
    real_estate: { ar: "عقاري", en: "Real estate" },
    administrative: { ar: "إداري", en: "Administrative" },
    corporate: { ar: "شركات", en: "Corporate" },
  };
  return isAr ? labels[category].ar : labels[category].en;
}

function getPriorityMeta(
  priority: MatterPriority,
  isAr: boolean
): { label: string; tone: J2StatusTone } {
  if (priority === "urgent") {
    return { label: isAr ? "عاجلة" : "Urgent", tone: "critical" };
  }
  if (priority === "normal") {
    return { label: isAr ? "عادية" : "Normal", tone: "neutral" };
  }
  return { label: isAr ? "منخفضة" : "Low", tone: "neutral" };
}

export default function FirmMattersPage() {
  const {
    state,
    hydrated,
    moveMatterToTrash,
    restoreMatterFromTrash,
    addMatter,
    addHearing,
    updateMatter,
    deleteMatterPermanently,
  } = useAppStore();
  const isAr = state.locale === "ar";
  const ownerDisplay = state.ownerName || (isAr ? "سارة الرشيد" : "Sara Al-Rashid");

  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [tableLoading, setTableLoading] = useState(false);
  const isSearching = searchInput.trim().toLowerCase() !== debouncedQuery;
  const [appliedFilters, setAppliedFilters] =
    useState<MatterFiltersState>(EMPTY_FILTERS);
  const [draftFilters, setDraftFilters] =
    useState<MatterFiltersState>(EMPTY_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewTrash, setViewTrash] = useState(false);

  const [matterToTrash, setMatterToTrash] = useState<MatterRecord | null>(null);
  const [matterToDeletePerm, setMatterToDeletePerm] =
    useState<MatterRecord | null>(null);
  const [matterModalOpen, setMatterModalOpen] = useState(false);
  const [editingMatter, setEditingMatter] = useState<MatterRecord | null>(null);
  const [previewMatterId, setPreviewMatterId] = useState<string | null>(null);

  const previewMatter = useMemo(
    () =>
      previewMatterId
        ? state.matters.find((m) => m.id === previewMatterId) ?? null
        : null,
    [previewMatterId, state.matters]
  );

  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
  const [refreshing, setRefreshing] = useState(false);
  const searchRequestSeq = useRef(0);

  const handleRefreshMatters = () => {
    setRefreshing(true);
    setTableLoading(true);
    setTimeout(() => {
      setRefreshing(false);
      setTableLoading(false);
      toast.success(
        isAr ? "تم تحديث قائمة القضايا" : "Matters register refreshed"
      );
    }, 320);
  };

  // 300ms debounced search
  useEffect(() => {
    const seq = ++searchRequestSeq.current;
    const timer = setTimeout(() => {
      if (seq === searchRequestSeq.current) {
        setDebouncedQuery(searchInput.trim().toLowerCase());
        setPagination((p) => ({ ...p, pageIndex: 0 }));
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Dynamic unique lawyer options for full filter popup & form
  const lawyerOptions = useMemo(() => {
    const unique = new Set<string>();
    state.matters.forEach((m) => unique.add(m.lawyerAr));
    state.lawyers.forEach((l) => unique.add(l.nameAr));
    return Array.from(unique);
  }, [state.matters, state.lawyers]);

  const activeFilterCount =
    appliedFilters.statuses.length +
    appliedFilters.categories.length +
    appliedFilters.priorities.length +
    appliedFilters.lawyers.length;

  const handleFilterOpenChange = (open: boolean) => {
    if (open) {
      setDraftFilters(appliedFilters);
    }
    setFilterOpen(open);
  };

  const applyDraftFilters = () => {
    setAppliedFilters(draftFilters);
    setPagination((p) => ({ ...p, pageIndex: 0 }));
    setFilterOpen(false);
  };

  const clearAllFilters = () => {
    setAppliedFilters(EMPTY_FILTERS);
    setDraftFilters(EMPTY_FILTERS);
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const resetAllFiltersAndSearch = () => {
    setSearchInput("");
    setDebouncedQuery("");
    clearAllFilters();
    toast.info(isAr ? "تمت إعادة ضبط البحث والفلاتر" : "Filters & search reset");
  };

  const toggleQuickStatus = (status: MatterStatus) => {
    setAppliedFilters((prev) => {
      const exists = prev.statuses.includes(status);
      return {
        ...prev,
        statuses: exists
          ? prev.statuses.filter((s) => s !== status)
          : [status],
      };
    });
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const toggleQuickUrgent = () => {
    setAppliedFilters((prev) => {
      const exists = prev.priorities.includes("urgent");
      return {
        ...prev,
        priorities: exists ? [] : ["urgent"],
      };
    });
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const toggleQuickMyMatters = () => {
    setAppliedFilters((prev) => {
      const target = "سارة الرشيد";
      const exists = prev.lawyers.includes(target);
      return {
        ...prev,
        lawyers: exists ? [] : [target],
      };
    });
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const filteredMatters = useMemo(() => {
    return state.matters.filter((m) => {
      const inTrash = Boolean(m.trashed);
      if (viewTrash !== inTrash) return false;

      if (!viewTrash) {
        if (
          appliedFilters.statuses.length > 0 &&
          !appliedFilters.statuses.includes(m.status)
        ) {
          return false;
        }
        if (
          appliedFilters.categories.length > 0 &&
          !appliedFilters.categories.includes(m.category ?? "commercial")
        ) {
          return false;
        }
        if (
          appliedFilters.priorities.length > 0 &&
          !appliedFilters.priorities.includes(m.priority ?? "normal")
        ) {
          return false;
        }
        if (
          appliedFilters.lawyers.length > 0 &&
          !appliedFilters.lawyers.includes(m.lawyerAr)
        ) {
          return false;
        }
      }

      if (debouncedQuery) {
        const haystack = [
          m.id,
          m.titleAr,
          m.titleEn,
          m.clientAr,
          m.clientEn,
          m.lawyerAr,
          m.lawyerEn,
          m.courtAr,
          m.courtEn,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(debouncedQuery)) return false;
      }

      return true;
    });
  }, [state.matters, viewTrash, appliedFilters, debouncedQuery]);

  // Keep valid page index after deletions or filter changes
  useEffect(() => {
    const pageCount = Math.max(
      1,
      Math.ceil(filteredMatters.length / pagination.pageSize)
    );
    if (pagination.pageIndex >= pageCount) {
      setPagination((p) => ({ ...p, pageIndex: pageCount - 1 }));
    }
  }, [filteredMatters.length, pagination.pageIndex, pagination.pageSize]);

  const {
    register,
    control,
    handleSubmit,
    reset: resetMatterForm,
    formState: { errors },
  } = useForm<MatterFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createMatterSchema(state.locale)),
    defaultValues: {
      titleAr: "",
      clientNameAr: "",
      lawyerNameAr: "سارة الرشيد",
      courtAr: "المحكمة التجارية · الرياض",
      category: "commercial",
      priority: "normal",
      status: "in_progress",
      nextHearingDate: "2026-11-02 · 10:30",
      notesAr: "",
    },
  });

  const watchedMatter = useWatch({ control });

  useEffect(() => {
    resetMatterForm(undefined, { keepValues: true, keepErrors: false });
  }, [state.locale, resetMatterForm]);

  const openCreateModal = () => {
    setEditingMatter(null);
    resetMatterForm({
      titleAr: "",
      clientNameAr: "",
      lawyerNameAr: ownerDisplay === "Sara Al-Rashid" ? "سارة الرشيد" : "سارة الرشيد",
      courtAr: isAr ? "المحكمة التجارية · الرياض" : "Commercial court · Riyadh",
      category: "commercial",
      priority: "normal",
      status: "in_progress",
      nextHearingDate: "2026-11-02 · 10:30",
      notesAr: "",
    });
    setMatterModalOpen(true);
  };

  const openEditModal = (matter: MatterRecord) => {
    setEditingMatter(matter);
    resetMatterForm({
      titleAr: isAr ? matter.titleAr : matter.titleEn,
      clientNameAr: isAr ? matter.clientAr : matter.clientEn,
      lawyerNameAr: matter.lawyerAr,
      courtAr: isAr ? matter.courtAr : matter.courtEn,
      category: matter.category ?? "commercial",
      priority: matter.priority ?? "normal",
      status: matter.status,
      nextHearingDate: matter.nextHearingDate ?? "2026-11-02 · 10:30",
      notesAr: matter.notesAr ?? "",
    });
    setMatterModalOpen(true);
  };

  const onSaveMatter = (values: MatterFormValues) => {
    const editingTarget = editingMatter;
    setMatterModalOpen(false);
    setEditingMatter(null);
    setTableLoading(true);
    setTimeout(() => {
      if (editingTarget) {
        updateMatter(editingTarget.id, {
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          clientAr: values.clientNameAr,
          clientEn: values.clientNameAr,
          lawyerAr: values.lawyerNameAr,
          lawyerEn: values.lawyerNameAr,
          courtAr: values.courtAr,
          courtEn: values.courtAr,
          category: values.category,
          priority: values.priority,
          status: values.status,
          nextHearingDate: values.nextHearingDate,
          notesAr: values.notesAr,
        });
        toast.success(
          isAr
            ? `تم تحديث بيانات القضية ${editingTarget.id}`
            : `Updated matter ${editingTarget.id}`
        );
      } else {
        const newId = `C-${2419 + state.matters.length}`;
        const hasDate = Boolean(values.nextHearingDate?.trim());
        addMatter({
          id: newId,
          titleAr: values.titleAr,
          titleEn: values.titleAr,
          clientAr: values.clientNameAr,
          clientEn: values.clientNameAr,
          lawyerAr: values.lawyerNameAr,
          lawyerEn: values.lawyerNameAr,
          courtAr: values.courtAr,
          courtEn: values.courtAr,
          category: values.category,
          priority: values.priority,
          status: values.status,
          nextHearingDate: values.nextHearingDate,
          notesAr: values.notesAr,
          hearingsCount: hasDate ? 1 : 0,
          documentsCount: 1,
          tasksCount: 1,
        });
        if (hasDate) {
          addHearing({
            id: `H-${103 + state.hearings.length}`,
            matterId: newId,
            titleAr: values.titleAr,
            titleEn: values.titleAr,
            dateTime: values.nextHearingDate!.trim(),
            courtAr: values.courtAr,
            courtEn: values.courtAr,
            status:
              values.status === "scheduled"
                ? "awaiting_confirmation"
                : "confirmed",
          });
        }
        toast.success(
          isAr ? `تمت إضافة القضية ${newId}` : `Created matter ${newId}`
        );
        setPagination((p) => ({ ...p, pageIndex: 0 }));
      }
      setTableLoading(false);
    }, 280);
  };

  const columns = useMemo<ColumnDef<MatterRecord>[]>(
    () => [
      {
        id: "title",
        header: () => (isAr ? "القضية" : "Matter"),
        cell: ({ row }) => {
          const m = row.original;
          return (
            <Link
              href={`/firm/matters/${m.id}`}
              className="flex flex-col gap-[3px] hover:underline"
            >
              <span className="text-[14px] font-bold text-ink">
                {isAr ? m.titleAr : m.titleEn}
              </span>
              <div className="flex flex-wrap items-center gap-[6px]">
                <span dir="ltr" className="font-latin text-[11px] text-j2-muted">
                  {m.id}
                </span>
                <span className="rounded-[6px] bg-raised px-[6px] py-[1px] text-[11px] font-semibold text-j2-muted">
                  {getCategoryLabel(m.category ?? "commercial", isAr)}
                </span>
              </div>
            </Link>
          );
        },
      },
      {
        id: "client",
        header: () => (isAr ? "الموكل" : "Client"),
        cell: ({ row }) => (
          <span className="text-[13px] text-j2-muted">
            {isAr ? row.original.clientAr : row.original.clientEn}
          </span>
        ),
      },
      {
        id: "lawyer",
        header: () => (isAr ? "المحامي المسؤول" : "Lawyer"),
        cell: ({ row }) => (
          <span className="text-[13px] text-j2-muted">
            {isAr ? row.original.lawyerAr : row.original.lawyerEn}
          </span>
        ),
      },
      {
        id: "priority",
        header: () => (isAr ? "الأولوية" : "Priority"),
        cell: ({ row }) => {
          const pMeta = getPriorityMeta(row.original.priority ?? "normal", isAr);
          return <J2Status tone={pMeta.tone}>{pMeta.label}</J2Status>;
        },
      },
      {
        id: "status",
        header: () => (isAr ? "الحالة" : "Status"),
        cell: ({ row }) => {
          const meta = getMatterStatusMeta(row.original.status, isAr);
          return <J2Status tone={meta.tone}>{meta.label}</J2Status>;
        },
      },
      {
        id: "actions",
        header: () => (isAr ? "الإجراءات" : "Actions"),
        cell: ({ row }) => {
          const m = row.original;
          if (viewTrash) {
            return (
              <div className="flex items-center gap-[6px]">
                <J2RowActions
                  isAr={isAr}
                  itemLabel={isAr ? m.titleAr : m.titleEn}
                  onPreview={() => setPreviewMatterId(m.id)}
                  onDelete={() => setMatterToDeletePerm(m)}
                  deleteTooltip={isAr ? "حذف نهائي" : "Delete permanently"}
                />
                <J2Button
                  type="button"
                  onClick={() => {
                    restoreMatterFromTrash(m.id);
                    toast.success(
                      isAr
                        ? `تمت استعادة القضية ${m.id}`
                        : `Restored matter ${m.id}`
                    );
                  }}
                  className="min-h-[34px] gap-1.5 px-[10px] py-[6px] text-[12px]"
                >
                  <RotateCcwIcon className="size-3.5" />
                  {isAr ? "استعادة" : "Restore"}
                </J2Button>
              </div>
            );
          }

          return (
            <J2RowActions
              isAr={isAr}
              itemLabel={isAr ? m.titleAr : m.titleEn}
              onPreview={() => setPreviewMatterId(m.id)}
              onEdit={() => openEditModal(m)}
              onDelete={() => setMatterToTrash(m)}
              deleteTooltip={isAr ? "نقل إلى المهملات" : "Move to trash"}
              href={`/firm/matters/${m.id}`}
              hrefTooltip={isAr ? "فتح ملف القضية" : "Open matter file"}
            />
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isAr, viewTrash, restoreMatterFromTrash]
  );

  const table = useReactTable({
    data: filteredMatters,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const activeMatters = state.matters.filter((m) => !m.trashed);
  const openCount = activeMatters.filter((m) => m.status !== "closed").length;
  const scheduledCount = activeMatters.filter(
    (m) => m.status === "scheduled"
  ).length;
  const closedCount = activeMatters.filter((m) => m.status === "closed").length;
  const trashedCount = state.matters.filter((m) => m.trashed).length;

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [3, 5, 4, 8, 6, 9].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const isInProgressQuick = appliedFilters.statuses.includes("in_progress");
  const isScheduledQuick = appliedFilters.statuses.includes("scheduled");
  const isClosedQuick = appliedFilters.statuses.includes("closed");
  const isUrgentQuick = appliedFilters.priorities.includes("urgent");
  const isMyMattersQuick = appliedFilters.lawyers.includes("سارة الرشيد");

  return (
    <WorkspaceShell mode="firm">
      {/* Page Title & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <h1 className="text-[36px] font-bold leading-[49px] text-ink max-sm:text-[28px] max-sm:leading-[38px]">
            {isAr ? "القضايا" : "Matters"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "أضف القضايا، ابحث بسرعة، وصفِّ حسب الحالة والتصنيف والأولوية."
              : "Create matters, filter quickly, and track cases by status, category, and priority."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[8px]">
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={openCreateModal}
            className="gap-1.5"
          >
            <PlusIcon className="size-4" />
            {isAr ? "إضافة قضية" : "New matter"}
          </J2Button>

          <J2RefreshButton
            isAr={isAr}
            refreshing={refreshing}
            onRefresh={handleRefreshMatters}
          />

          <J2Button
            type="button"
            j2Variant={viewTrash ? "admin" : "outline"}
            onClick={() => {
              setViewTrash((t) => !t);
              setPagination((p) => ({ ...p, pageIndex: 0 }));
            }}
          >
            {isAr
              ? `المهملات (${formatNum(trashedCount, isAr)})`
              : `Trash (${trashedCount})`}
          </J2Button>
        </div>
      </div>

      {/* Large Guided Add / Edit Matter Dialog */}
      <Dialog
        open={matterModalOpen}
        onOpenChange={(open) => {
          setMatterModalOpen(open);
          if (!open) setEditingMatter(null);
        }}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[26px] shadow-2xl sm:max-w-[880px]">
          <DialogHeader className="border-b border-line pb-[12px]">
            <DialogTitle className="text-[22px] font-bold text-ink">
              {editingMatter
                ? isAr
                  ? `تعديل ملف القضية ${editingMatter.id}`
                  : `Edit matter ${editingMatter.id}`
                : isAr
                ? "تسجيل قضية جديدة في المكتب"
                : "Register a new legal matter"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "املأ بيانات القضية والموعد المبدئي؛ سيوضح لك الدليل الجانبي والملخص السفلي كيف يربط النظام هذه البيانات قبل الحفظ."
                : "Enter matter details and initial date; the system guide and bottom summary show exactly what is recorded before saving."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(onSaveMatter)}
            className="flex flex-col gap-[16px]"
          >
            <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[1.35fr_0.9fr]">
              {/* Left/Start Form Controls */}
              <div className="flex flex-col gap-[12px]">
                <J2FormField
                  id="matter-title"
                  label={isAr ? "عنوان القضية" : "Matter title"}
                  error={errors.titleAr?.message}
                >
                  <J2Input
                    id="matter-title"
                    placeholder={
                      isAr ? "مثال: نزاع عقد مقاولات" : "e.g. Contracting dispute"
                    }
                    hasError={Boolean(errors.titleAr)}
                    {...register("titleAr")}
                  />
                </J2FormField>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <J2FormField
                    id="matter-client"
                    label={isAr ? "اسم الموكل" : "Client name"}
                    error={errors.clientNameAr?.message}
                  >
                    <J2Input
                      id="matter-client"
                      placeholder={
                        isAr ? "شركة مدار للتجارة" : "Madar Trading"
                      }
                      hasError={Boolean(errors.clientNameAr)}
                      {...register("clientNameAr")}
                    />
                  </J2FormField>

                  <J2FormField
                    id="matter-lawyer"
                    label={isAr ? "المحامي المسؤول" : "Assigned lawyer"}
                    error={errors.lawyerNameAr?.message}
                  >
                    <J2Input
                      id="matter-lawyer"
                      hasError={Boolean(errors.lawyerNameAr)}
                      {...register("lawyerNameAr")}
                    />
                  </J2FormField>
                </div>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                  <J2FormField
                    id="matter-court"
                    label={isAr ? "المحكمة أو الجهة" : "Court / Authority"}
                    error={errors.courtAr?.message}
                  >
                    <J2Input
                      id="matter-court"
                      hasError={Boolean(errors.courtAr)}
                      {...register("courtAr")}
                    />
                  </J2FormField>

                  <J2FormField
                    id="matter-hearing-date"
                    label={
                      isAr
                        ? "موعد القضية / الجلسة القادمة"
                        : "Matter date / Next hearing"
                    }
                    error={errors.nextHearingDate?.message}
                  >
                    <J2Input
                      id="matter-hearing-date"
                      dir="ltr"
                      className="font-latin text-start"
                      placeholder="2026-11-02 · 10:30"
                      {...register("nextHearingDate")}
                    />
                  </J2FormField>
                </div>

                <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
                  <J2FormField
                    id="matter-category"
                    label={isAr ? "التصنيف" : "Category"}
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
                            id="matter-category"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {getCategoryLabel(field.value, isAr)}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            {MATTER_CATEGORY_OPTIONS.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {getCategoryLabel(cat, isAr)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>

                  <J2FormField
                    id="matter-priority"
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
                            id="matter-priority"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {getPriorityMeta(field.value, isAr).label}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            {MATTER_PRIORITY_OPTIONS.map((p) => (
                              <SelectItem key={p} value={p}>
                                {getPriorityMeta(p, isAr).label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>

                  <J2FormField
                    id="matter-status"
                    label={isAr ? "الحالة" : "Status"}
                    error={errors.status?.message}
                  >
                    <Controller
                      name="status"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={(val) => val && field.onChange(val)}
                        >
                          <SelectTrigger
                            id="matter-status"
                            className="h-[42px] w-full rounded-[12px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink"
                          >
                            <SelectValue>
                              {getMatterStatusMeta(field.value, isAr).label}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="rounded-[12px] border border-line bg-surface">
                            <SelectItem value="in_progress">
                              {isAr ? "قيد المتابعة" : "In progress"}
                            </SelectItem>
                            <SelectItem value="scheduled">
                              {isAr ? "جلسة قادمة" : "Scheduled"}
                            </SelectItem>
                            <SelectItem value="closed">
                              {isAr ? "مغلقة" : "Closed"}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </J2FormField>
                </div>

                <J2FormField
                  id="matter-notes"
                  label={isAr ? "ملاحظات أولية ومهام المتابعة" : "Initial notes & action items"}
                  error={errors.notesAr?.message}
                >
                  <J2Textarea
                    id="matter-notes"
                    className="min-h-[70px]"
                    placeholder={
                      isAr
                        ? "اكتب أي مهلة نظامية أو تفاصيل أولية يطلع عليها فريق المكتب..."
                        : "Statutory deadlines or background notes for the firm team..."
                    }
                    {...register("notesAr")}
                  />
                </J2FormField>
              </div>

              {/* Right/End System Overview Guide */}
              <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-raised p-[16px]">
                <div className="flex items-center gap-[8px] text-identity-accent">
                  <InfoIcon className="size-4 shrink-0" />
                  <h3 className="text-[14px] font-bold">
                    {isAr
                      ? "كيف يعمل النظام عند التسجيل؟"
                      : "How Qadayana organizes this record"}
                  </h3>
                </div>

                <div className="flex flex-col gap-[10px] text-[12px] leading-[19px] text-j2-muted">
                  <div className="rounded-[10px] bg-surface p-[10px] border border-line/70">
                    <p className="font-bold text-ink">
                      {isAr ? "1. سجل المكتب ولوحة المتابعة" : "1. Firm Register & KPIs"}
                    </p>
                    <p>
                      {isAr
                        ? "تحصل القضية على رقم تسلسلي تلقائي وتُحدّث مؤشرات القضايا المفتوحة ونشاط المكتب فورًا."
                        : "The matter gets an automatic reference ID and immediately updates open-matter KPIs."}
                    </p>
                  </div>

                  <div className="rounded-[10px] bg-surface p-[10px] border border-line/70">
                    <p className="font-bold text-ink">
                      {isAr ? "2. ربط المواعيد بالجلسات" : "2. Linked Court Schedule"}
                    </p>
                    <p>
                      {isAr
                        ? "عند تسجيل موعد قضية أو جلسة قادمة، يُدرج الموعد تلقائيًا في تبويب الجلسات لمتابعته وتأكيده."
                        : "Entering a scheduled date automatically creates a linked hearing entry in the Hearings module."}
                    </p>
                  </div>

                  <div className="rounded-[10px] bg-surface p-[10px] border border-line/70">
                    <p className="font-bold text-ink">
                      {isAr ? "3. حدود الصلاحيات والعزل" : "3. Firm & Attorney Isolation"}
                    </p>
                    <p>
                      {isAr
                        ? "كل التفاصيل والملفات تبقى خاصة بمكتبك والمحامي المسؤول عن القضية."
                        : "All details stay isolated to your firm and assigned attorney."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Live Summary: What you are recording */}
            <div className="flex flex-col gap-[8px] rounded-[14px] border border-identity-accent/25 bg-identity-tint/45 px-[16px] py-[12px]">
              <div className="flex flex-wrap items-center justify-between gap-[8px]">
                <div className="flex items-center gap-[7px] text-[13px] font-bold text-identity-accent">
                  <CheckCircle2Icon className="size-4 shrink-0" />
                  <span>
                    {isAr
                      ? "ملخص ما سيتم تسجيله الآن في النظام:"
                      : "Summary of what will be recorded:"}
                  </span>
                </div>
                {watchedMatter.nextHearingDate && (
                  <span className="flex items-center gap-1 rounded-[99px] bg-surface px-[10px] py-[2px] text-[11px] font-bold text-ink border border-line">
                    <CalendarClockIcon className="size-3.5 text-identity-accent" />
                    <span dir="ltr" className="font-latin">
                      {watchedMatter.nextHearingDate}
                    </span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-x-[16px] gap-y-[6px] text-[12px] sm:grid-cols-3 lg:grid-cols-6">
                <div>
                  <span className="text-j2-muted">{isAr ? "القضية:" : "Title:"} </span>
                  <strong className="text-ink">
                    {watchedMatter.titleAr?.trim() ||
                      (isAr ? "غير محددة بعد" : "Not entered")}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">{isAr ? "الموكل:" : "Client:"} </span>
                  <strong className="text-ink">
                    {watchedMatter.clientNameAr?.trim() ||
                      (isAr ? "غير محدد" : "Not entered")}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">{isAr ? "المسؤول:" : "Lawyer:"} </span>
                  <strong className="text-ink">
                    {watchedMatter.lawyerNameAr || "—"}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">{isAr ? "التصنيف:" : "Type:"} </span>
                  <strong className="text-ink">
                    {getCategoryLabel(
                      (watchedMatter.category ?? "commercial") as MatterCategory,
                      isAr
                    )}
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">{isAr ? "الأولوية:" : "Priority:"} </span>
                  <strong className="text-ink">
                    {
                      getPriorityMeta(
                        (watchedMatter.priority ?? "normal") as MatterPriority,
                        isAr
                      ).label
                    }
                  </strong>
                </div>
                <div>
                  <span className="text-j2-muted">{isAr ? "الحالة:" : "Status:"} </span>
                  <strong className="text-ink">
                    {
                      getMatterStatusMeta(
                        (watchedMatter.status ?? "in_progress") as MatterStatus,
                        isAr
                      ).label
                    }
                  </strong>
                </div>
              </div>
            </div>

            <DialogFooter className="border-t border-line bg-transparent px-0 pt-[12px] pb-0">
              <J2Button
                type="button"
                onClick={() => setMatterModalOpen(false)}
              >
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {editingMatter
                  ? isAr
                    ? "تأكيد وحفظ التعديلات"
                    : "Confirm & save changes"
                  : isAr
                  ? "تأكيد وتسجيل القضية"
                  : "Confirm & create matter"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Live KPIs with harmonized icons */}
      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "قضايا نشطة" : "Active matters"}
          value={formatNum(openCount, isAr)}
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "بانتظار جلسة" : "Awaiting hearing"}
          value={formatNum(scheduledCount, isAr)}
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "قضايا مغلقة" : "Closed matters"}
          value={formatNum(closedCount, isAr)}
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
      </div>

      {/* Chart + Analytics Shortcut */}
      <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_284px]">
        <J2BarChart
          title={isAr ? "القضايا الجديدة حسب الشهر" : "New matters by month"}
          subtitle={
            isAr
              ? "آخر 6 أشهر · أعداد السجلات"
              : "Last 6 months · record count"
          }
          data={chartData}
          tone="firm"
        />
        <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-identity-accent">
              {isAr ? "التقارير" : "REPORTS"}
            </p>
            <p className="text-[19px] font-bold text-ink">
              {isAr ? "مؤشرات هذا القسم" : "Module metrics"}
            </p>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "بيانات تجريبية · آخر تحديث 24 أكتوبر"
                : "Demo data · updated 24 October"}
            </p>
          </div>
          <Link href="/firm/analytics">
            <J2Button type="button" j2Variant="firm">
              {isAr ? "إحصائيات المكتب" : "Firm analytics"}
            </J2Button>
          </Link>
        </div>
      </div>

      {/* ~46-50% Search on Start + All Filters + Reset Icon packed cleanly on Far End (Left in RTL) */}
      <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[12px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px] xl:flex-nowrap">
          {/* Wide Search Input */}
          <div className="flex w-full shrink-0 items-center gap-[8px] rounded-[12px] border border-line bg-raised px-[12px] py-[8px] md:w-[44%] lg:w-[45%]">
            <SearchIcon className="size-4 shrink-0 text-j2-muted" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label={
                isAr
                  ? "بحث سريع باسم القضية أو رقمها"
                  : "Quick search by matter or ID"
              }
              placeholder={
                isAr
                  ? "ابحث باسم القضية أو رقمها أو اسم الموكل أو المحامي..."
                  : "Search by matter title, ID, client, or lawyer..."
              }
              className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-j2-muted"
            />
            {searchInput && (
              <button
                type="button"
                aria-label={isAr ? "مسح البحث" : "Clear search"}
                onClick={() => setSearchInput("")}
                className="cursor-pointer rounded-md p-0.5 text-j2-muted hover:bg-j2-neutral"
              >
                <XIcon className="size-3.5" />
              </button>
            )}
          </div>

          {/* All Filters Packed at Far End (Left in RTL / Right in LTR) */}
          {!viewTrash && (
            <div className="ms-auto flex flex-wrap items-center justify-end gap-[5px] xl:flex-nowrap">
              {/* Quick Filters */}
              <button
                type="button"
                onClick={clearAllFilters}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  activeFilterCount === 0
                    ? "border-identity-accent bg-identity-tint text-identity-accent"
                    : "border-line bg-raised text-j2-muted hover:text-ink"
                )}
              >
                {isAr ? "الكل" : "All"}
              </button>

              <button
                type="button"
                onClick={() => toggleQuickStatus("in_progress")}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  isInProgressQuick
                    ? "border-identity-accent bg-identity-tint text-identity-accent"
                    : "border-line bg-raised text-ink hover:bg-j2-neutral"
                )}
              >
                {isAr ? "قيد المتابعة" : "In progress"}
              </button>

              <button
                type="button"
                onClick={() => toggleQuickStatus("scheduled")}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  isScheduledQuick
                    ? "border-identity-accent bg-identity-tint text-identity-accent"
                    : "border-line bg-raised text-ink hover:bg-j2-neutral"
                )}
              >
                {isAr ? "جلسة قادمة" : "Scheduled"}
              </button>

              <button
                type="button"
                onClick={() => toggleQuickStatus("closed")}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  isClosedQuick
                    ? "border-identity-accent bg-identity-tint text-identity-accent"
                    : "border-line bg-raised text-ink hover:bg-j2-neutral"
                )}
              >
                {isAr ? "مغلقة" : "Closed"}
              </button>

              <button
                type="button"
                onClick={toggleQuickUrgent}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  isUrgentQuick
                    ? "border-critical bg-critical-soft text-critical"
                    : "border-line bg-raised text-ink hover:bg-j2-neutral"
                )}
              >
                {isAr ? "عاجلة" : "Urgent"}
              </button>

              <button
                type="button"
                onClick={toggleQuickMyMatters}
                className={cn(
                  "min-h-[32px] cursor-pointer whitespace-nowrap rounded-[99px] border px-[10px] py-[3px] text-[12px] font-bold transition-colors",
                  isMyMattersQuick
                    ? "border-identity-accent bg-identity-tint text-identity-accent"
                    : "border-line bg-raised text-ink hover:bg-j2-neutral"
                )}
              >
                {isAr ? "قضاياي" : "My matters"}
              </button>

              {/* All Filters Popover */}
              <Popover open={filterOpen} onOpenChange={handleFilterOpenChange}>
                <PopoverTrigger
                  render={
                    <J2Button
                      type="button"
                      className="min-h-[34px] gap-[6px] whitespace-nowrap px-[10px] py-[5px] text-[12px]"
                    />
                  }
                >
                  <SlidersHorizontalIcon className="size-4 text-j2-muted" />
                  <span>{isAr ? "كل الفلاتر" : "All filters"}</span>
                  {activeFilterCount > 0 && (
                    <J2Status
                      tone="positive"
                      className="px-[7px] py-[1px] text-[11px]"
                    >
                      {formatNum(activeFilterCount, isAr)}
                    </J2Status>
                  )}
                </PopoverTrigger>

                <PopoverContent
                  align="end"
                  className="w-[340px] max-w-[calc(100vw-32px)] rounded-[16px] border border-line bg-surface p-[14px] shadow-lg"
                >
                  <div className="flex flex-col gap-[12px]">
                    <div className="flex items-center justify-between border-b border-line pb-[8px]">
                      <h3 className="text-[16px] font-bold text-ink">
                        {isAr ? "تصفية شاملة للقضايا" : "Filter matters"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        className="cursor-pointer text-[12px] font-bold text-j2-muted hover:text-ink"
                      >
                        {isAr ? "إغلاق" : "Close"}
                      </button>
                    </div>

                    <div className="flex max-h-[340px] flex-col gap-[12px] overflow-y-auto pe-1">
                      {/* 1. Status Filter */}
                      <div className="flex flex-col gap-[4px]">
                        <p className="text-[12px] font-bold text-j2-muted">
                          {isAr ? "الحالة" : "Status"}
                        </p>
                        {(
                          [
                            {
                              key: "in_progress" as MatterStatus,
                              label: isAr ? "قيد المتابعة" : "In progress",
                            },
                            {
                              key: "scheduled" as MatterStatus,
                              label: isAr ? "جلسة قادمة" : "Scheduled",
                            },
                            {
                              key: "closed" as MatterStatus,
                              label: isAr ? "مغلقة" : "Closed",
                            },
                          ] as const
                        ).map((item) => {
                          const checked = draftFilters.statuses.includes(item.key);
                          return (
                            <label
                              key={item.key}
                              className="flex cursor-pointer items-center justify-between rounded-[8px] px-[8px] py-[5px] hover:bg-raised"
                            >
                              <span className="text-[13px] text-ink">
                                {item.label}
                              </span>
                              <Checkbox
                                checked={checked}
                                onCheckedChange={(val) =>
                                  setDraftFilters((prev) => ({
                                    ...prev,
                                    statuses: val
                                      ? [...prev.statuses, item.key]
                                      : prev.statuses.filter(
                                          (s) => s !== item.key
                                        ),
                                  }))
                                }
                              />
                            </label>
                          );
                        })}
                      </div>

                      {/* 2. Category Filter */}
                      <div className="flex flex-col gap-[4px] border-t border-line pt-[8px]">
                        <p className="text-[12px] font-bold text-j2-muted">
                          {isAr ? "التصنيف" : "Category"}
                        </p>
                        <div className="grid grid-cols-2 gap-[4px]">
                          {MATTER_CATEGORY_OPTIONS.map((cat) => {
                            const checked =
                              draftFilters.categories.includes(cat);
                            return (
                              <label
                                key={cat}
                                className="flex cursor-pointer items-center justify-between rounded-[8px] px-[8px] py-[5px] hover:bg-raised"
                              >
                                <span className="text-[13px] text-ink">
                                  {getCategoryLabel(cat, isAr)}
                                </span>
                                <Checkbox
                                  checked={checked}
                                  onCheckedChange={(val) =>
                                    setDraftFilters((prev) => ({
                                      ...prev,
                                      categories: val
                                        ? [...prev.categories, cat]
                                        : prev.categories.filter(
                                            (c) => c !== cat
                                          ),
                                    }))
                                  }
                                />
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* 3. Priority Filter */}
                      <div className="flex flex-col gap-[4px] border-t border-line pt-[8px]">
                        <p className="text-[12px] font-bold text-j2-muted">
                          {isAr ? "الأولوية" : "Priority"}
                        </p>
                        <div className="grid grid-cols-3 gap-[4px]">
                          {MATTER_PRIORITY_OPTIONS.map((prio) => {
                            const checked =
                              draftFilters.priorities.includes(prio);
                            return (
                              <label
                                key={prio}
                                className="flex cursor-pointer items-center justify-between rounded-[8px] px-[6px] py-[5px] hover:bg-raised"
                              >
                                <span className="text-[12px] text-ink">
                                  {getPriorityMeta(prio, isAr).label}
                                </span>
                                <Checkbox
                                  checked={checked}
                                  onCheckedChange={(val) =>
                                    setDraftFilters((prev) => ({
                                      ...prev,
                                      priorities: val
                                        ? [...prev.priorities, prio]
                                        : prev.priorities.filter(
                                            (p) => p !== prio
                                          ),
                                    }))
                                  }
                                />
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* 4. Lawyer Filter */}
                      <div className="flex flex-col gap-[4px] border-t border-line pt-[8px]">
                        <p className="text-[12px] font-bold text-j2-muted">
                          {isAr ? "المحامي المسؤول" : "Assigned lawyer"}
                        </p>
                        {lawyerOptions.map((lawyerName) => {
                          const checked =
                            draftFilters.lawyers.includes(lawyerName);
                          return (
                            <label
                              key={lawyerName}
                              className="flex cursor-pointer items-center justify-between rounded-[8px] px-[8px] py-[5px] hover:bg-raised"
                            >
                              <span className="text-[13px] text-ink">
                                {lawyerName}
                              </span>
                              <Checkbox
                                checked={checked}
                                onCheckedChange={(val) =>
                                  setDraftFilters((prev) => ({
                                    ...prev,
                                    lawyers: val
                                      ? [...prev.lawyers, lawyerName]
                                      : prev.lawyers.filter(
                                          (l) => l !== lawyerName
                                        ),
                                  }))
                                }
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-[8px] border-t border-line pt-[10px]">
                      <J2Button
                        type="button"
                        onClick={() => {
                          clearAllFilters();
                          setFilterOpen(false);
                        }}
                        className="min-h-[34px] gap-1.5 px-[12px] py-[6px] text-[13px]"
                      >
                        <RotateCcwIcon className="size-3.5" />
                        {isAr ? "إعادة ضبط" : "Reset"}
                      </J2Button>
                      <J2Button
                        type="button"
                        j2Variant="firm"
                        onClick={applyDraftFilters}
                        className="min-h-[34px] px-[14px] py-[6px] text-[13px]"
                      >
                        {isAr ? "تطبيق" : "Apply"}
                      </J2Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {/* Dedicated Reset Filter Icon Button */}
              <Tooltip>
                <TooltipTrigger
                  render={
                    <button
                      type="button"
                      data-testid="matters-filter-reset"
                      aria-label={
                        isAr ? "إعادة ضبط الفلاتر والبحث" : "Reset filters & search"
                      }
                      onClick={resetAllFiltersAndSearch}
                      className={cn(
                        "flex size-[36px] cursor-pointer items-center justify-center rounded-[12px] border border-line transition-colors",
                        activeFilterCount > 0 || searchInput
                          ? "border-critical/40 bg-critical-soft text-critical hover:opacity-90"
                          : "bg-raised text-j2-muted hover:bg-j2-neutral hover:text-ink"
                      )}
                    />
                  }
                >
                  <RotateCcwIcon className="size-4" />
                </TooltipTrigger>
                <TooltipContent>
                  {isAr ? "إعادة ضبط الفلاتر والبحث" : "Reset filters & search"}
                </TooltipContent>
              </Tooltip>
            </div>
          )}
        </div>

        {/* Active Filter Summary Chips (Removable Individually) */}
        {!viewTrash && activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-[6px] border-t border-line pt-[8px]">
            <span className="text-[12px] font-bold text-j2-muted">
              {isAr ? "التصفية النشطة:" : "Active:"}
            </span>
            {appliedFilters.statuses.map((s) => (
              <button
                key={`s-${s}`}
                type="button"
                onClick={() =>
                  setAppliedFilters((p) => ({
                    ...p,
                    statuses: p.statuses.filter((x) => x !== s),
                  }))
                }
                className="flex cursor-pointer items-center gap-1 rounded-[99px] bg-identity-tint px-[10px] py-[3px] text-[12px] font-bold text-identity-accent"
              >
                {getMatterStatusMeta(s, isAr).label}
                <XIcon className="size-3" />
              </button>
            ))}
            {appliedFilters.categories.map((c) => (
              <button
                key={`c-${c}`}
                type="button"
                onClick={() =>
                  setAppliedFilters((p) => ({
                    ...p,
                    categories: p.categories.filter((x) => x !== c),
                  }))
                }
                className="flex cursor-pointer items-center gap-1 rounded-[99px] bg-identity-tint px-[10px] py-[3px] text-[12px] font-bold text-identity-accent"
              >
                {getCategoryLabel(c, isAr)}
                <XIcon className="size-3" />
              </button>
            ))}
            {appliedFilters.priorities.map((pr) => (
              <button
                key={`p-${pr}`}
                type="button"
                onClick={() =>
                  setAppliedFilters((p) => ({
                    ...p,
                    priorities: p.priorities.filter((x) => x !== pr),
                  }))
                }
                className="flex cursor-pointer items-center gap-1 rounded-[99px] bg-critical-soft px-[10px] py-[3px] text-[12px] font-bold text-critical"
              >
                {getPriorityMeta(pr, isAr).label}
                <XIcon className="size-3" />
              </button>
            ))}
            {appliedFilters.lawyers.map((lw) => (
              <button
                key={`l-${lw}`}
                type="button"
                onClick={() =>
                  setAppliedFilters((p) => ({
                    ...p,
                    lawyers: p.lawyers.filter((x) => x !== lw),
                  }))
                }
                className="flex cursor-pointer items-center gap-1 rounded-[99px] bg-raised px-[10px] py-[3px] text-[12px] font-bold text-ink"
              >
                {lw}
                <XIcon className="size-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ms-1 cursor-pointer text-[12px] font-bold text-critical hover:underline"
            >
              {isAr ? "مسح الكل" : "Clear all"}
            </button>
          </div>
        )}
      </div>

      {/* TanStack Matter Register Table */}
      <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[18px]">
        <div className="flex items-center justify-between gap-[8px]">
          <h2 className="text-[19px] font-bold text-ink">
            {viewTrash
              ? isAr
                ? "سلة المهملات"
                : "Trash register"
              : isAr
              ? "قائمة القضايا"
              : "Matter register"}
          </h2>
          <J2Status tone="neutral">
            {isAr
              ? `${formatNum(filteredMatters.length, isAr)} نتيجة`
              : `${filteredMatters.length} results`}
          </J2Status>
        </div>

        {!hydrated || isSearching || tableLoading ? (
          <WorkspaceSkeleton variant="table" rows={pagination.pageSize} />
        ) : filteredMatters.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-line bg-raised p-[28px] text-center">
            <p className="text-[16px] font-bold text-ink">
              {viewTrash
                ? isAr
                  ? "المهملات فارغة حاليًا"
                  : "Trash is empty"
                : isAr
                ? "لا توجد قضايا مطابقة للبحث أو التصفية"
                : "No matters match your search or filters"}
            </p>
            <p className="text-[13px] text-j2-muted">
              {viewTrash
                ? isAr
                  ? "السجلات المنقولة للمهملات تظهر هنا ويمكن استعادتها أو حذفها نهائيًا."
                  : "Moved records appear here and can be restored or permanently deleted."
                : isAr
                ? "جرّب مسح البحث أو إعادة ضبط الفلاتر لعرض جميع السجلات."
                : "Try clearing search or resetting filters to view all matters."}
            </p>
            {(searchInput || activeFilterCount > 0) && (
              <J2Button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedQuery("");
                  clearAllFilters();
                }}
              >
                {isAr ? "عرض كل القضايا" : "Reset search & filters"}
              </J2Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id} className="border-line">
                    {hg.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className="text-start text-[12px] font-bold text-j2-muted"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.map((row, idx) => (
                  <TableRow
                    key={row.id}
                    className={cn(
                      "border-line transition-colors duration-150",
                      idx % 2 === 0 ? "bg-raised/60" : "bg-surface"
                    )}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          "py-[10px]",
                          (cell.column.id === "title" ||
                            cell.column.id === "client" ||
                            cell.column.id === "lawyer") &&
                            "whitespace-normal"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        <J2TablePagination
          isAr={isAr}
          totalItems={filteredMatters.length}
          pageIndex={pagination.pageIndex}
          pageSize={pagination.pageSize}
          onPageIndexChange={(nextIndex) =>
            setPagination((p) => ({ ...p, pageIndex: nextIndex }))
          }
          onPageSizeChange={(nextSize) =>
            setPagination({ pageIndex: 0, pageSize: nextSize })
          }
        />
      </div>

      {/* Preview Matter Details Dialog */}
      <Dialog
        open={Boolean(previewMatter)}
        onOpenChange={(open) => !open && setPreviewMatterId(null)}
      >
        <DialogContent className="w-[calc(100vw-28px)] rounded-[22px] border border-line bg-surface p-[24px] shadow-2xl sm:max-w-[680px]">
          {previewMatter && (
            <>
              <DialogHeader className="border-b border-line pb-[12px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span
                    dir="ltr"
                    className="font-latin rounded-[8px] bg-raised px-[8px] py-[2px] text-[12px] font-bold text-j2-muted"
                  >
                    {previewMatter.id}
                  </span>
                  <J2Status
                    tone={getMatterStatusMeta(previewMatter.status, isAr).tone}
                  >
                    {getMatterStatusMeta(previewMatter.status, isAr).label}
                  </J2Status>
                  <J2Status
                    tone={
                      getPriorityMeta(
                        previewMatter.priority ?? "normal",
                        isAr
                      ).tone
                    }
                  >
                    {
                      getPriorityMeta(
                        previewMatter.priority ?? "normal",
                        isAr
                      ).label
                    }
                  </J2Status>
                </div>
                <DialogTitle className="mt-1 text-[22px] font-bold text-ink">
                  {isAr ? previewMatter.titleAr : previewMatter.titleEn}
                </DialogTitle>
                <DialogDescription className="text-[13px] text-j2-muted">
                  {isAr
                    ? "معاينة كاملة لبيانات القضية المضافة وتفاصيل المتابعة."
                    : "Full preview of matter details and tracking information."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                <J2PreviewField
                  label={isAr ? "الموكل" : "Client"}
                  value={isAr ? previewMatter.clientAr : previewMatter.clientEn}
                />
                <J2PreviewField
                  label={isAr ? "المحامي المسؤول" : "Assigned lawyer"}
                  value={isAr ? previewMatter.lawyerAr : previewMatter.lawyerEn}
                />
                <J2PreviewField
                  label={isAr ? "المحكمة / الجهة" : "Court / Authority"}
                  value={isAr ? previewMatter.courtAr : previewMatter.courtEn}
                />
                <J2PreviewField
                  label={isAr ? "التصنيف القانوني" : "Category"}
                  value={getCategoryLabel(
                    previewMatter.category ?? "commercial",
                    isAr
                  )}
                />
                <J2PreviewField
                  label={isAr ? "موعد الجلسة القادمة" : "Next hearing"}
                  dir="ltr"
                  value={
                    previewMatter.nextHearingDate?.trim() ||
                    (isAr ? "غير محدد" : "Not scheduled")
                  }
                />
                <J2PreviewField
                  label={isAr ? "العناصر المرتبطة" : "Linked items"}
                  value={
                    isAr
                      ? `${previewMatter.hearingsCount} جلسات · ${previewMatter.documentsCount} مستندات · ${previewMatter.tasksCount} مهام`
                      : `${previewMatter.hearingsCount} hearings · ${previewMatter.documentsCount} docs · ${previewMatter.tasksCount} tasks`
                  }
                />
              </div>

              <div className="flex flex-col gap-[6px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[10px]">
                <span className="text-[11px] font-bold text-j2-muted">
                  {isAr ? "الملاحظات الأولية ومهام المتابعة" : "Notes & action items"}
                </span>
                <p className="text-[13px] leading-[20px] text-ink">
                  {previewMatter.notesAr?.trim() ||
                    (isAr
                      ? "لا توجد ملاحظات مسجلة لهذه القضية."
                      : "No additional notes recorded for this matter.")}
                </p>
              </div>

              {!previewMatter.trashed && (
                <div className="flex flex-wrap items-center justify-between gap-[10px] rounded-[12px] border border-line bg-raised px-[14px] py-[10px]">
                  <span className="text-[12px] font-bold text-j2-muted">
                    {isAr ? "تحديث حالة القضية:" : "Quick status update:"}
                  </span>
                  <Select
                    value={previewMatter.status}
                    onValueChange={(val) => {
                      if (!val) return;
                      updateMatter(previewMatter.id, {
                        status: val as MatterStatus,
                      });
                      toast.success(
                        isAr ? "تم تحديث حالة القضية" : "Matter status updated"
                      );
                    }}
                  >
                    <SelectTrigger className="h-[36px] w-[160px] rounded-[10px] border border-line bg-surface px-[10px] text-[12px] font-bold text-ink">
                      <SelectValue>
                        {getMatterStatusMeta(previewMatter.status, isAr).label}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-[12px] border border-line bg-surface">
                      <SelectItem value="in_progress">
                        {isAr ? "قيد المتابعة" : "In progress"}
                      </SelectItem>
                      <SelectItem value="scheduled">
                        {isAr ? "جلسة قادمة" : "Scheduled"}
                      </SelectItem>
                      <SelectItem value="closed">
                        {isAr ? "مغلقة" : "Closed"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <DialogFooter className="flex-wrap justify-between gap-[8px] border-t border-line bg-transparent px-0 pt-[12px] pb-0 sm:justify-between">
                <div className="flex flex-wrap items-center gap-[8px]">
                  {previewMatter.trashed ? (
                    <>
                      <J2Button
                        type="button"
                        j2Variant="firm"
                        onClick={() => {
                          restoreMatterFromTrash(previewMatter.id);
                          setPreviewMatterId(null);
                          toast.success(
                            isAr
                              ? `تمت استعادة القضية ${previewMatter.id}`
                              : `Restored matter ${previewMatter.id}`
                          );
                        }}
                      >
                        <RotateCcwIcon className="size-4" />
                        {isAr ? "استعادة" : "Restore"}
                      </J2Button>
                      <J2Button
                        type="button"
                        j2Variant="critical"
                        onClick={() => {
                          const target = previewMatter;
                          setPreviewMatterId(null);
                          setMatterToDeletePerm(target);
                        }}
                      >
                        <Trash2Icon className="size-4" />
                        {isAr ? "حذف نهائي" : "Delete permanently"}
                      </J2Button>
                    </>
                  ) : (
                    <>
                      <J2Button
                        type="button"
                        j2Variant="critical"
                        onClick={() => {
                          const target = previewMatter;
                          setPreviewMatterId(null);
                          setMatterToTrash(target);
                        }}
                      >
                        {isAr ? "نقل للمهملات" : "Move to trash"}
                      </J2Button>
                      <J2Button
                        type="button"
                        onClick={() => {
                          const target = previewMatter;
                          setPreviewMatterId(null);
                          openEditModal(target);
                        }}
                      >
                        {isAr ? "تعديل البيانات" : "Edit matter"}
                      </J2Button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-[8px]">
                  <Link href={`/firm/matters/${previewMatter.id}`}>
                    <J2Button type="button" j2Variant="firm">
                      {isAr ? "فتح ملف القضية" : "Open matter file"}
                    </J2Button>
                  </Link>
                  <J2Button
                    type="button"
                    onClick={() => setPreviewMatterId(null)}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </J2Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm Move to Trash AlertDialog */}
      <AlertDialog
        open={Boolean(matterToTrash)}
        onOpenChange={(open) => !open && setMatterToTrash(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {matterToTrash
                ? `${isAr ? matterToTrash.titleAr : matterToTrash.titleEn} · ${matterToTrash.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-ink">
              {isAr ? "نقل القضية إلى المهملات؟" : "Move matter to trash?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "يمكنك استعادتها لاحقًا من سلة المهملات. هذا الإجراء ليس حذفًا نهائيًا."
                : "You can restore it later from Trash. This is not permanent deletion."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!matterToTrash) return;
                const moved = matterToTrash;
                moveMatterToTrash(moved.id);
                setMatterToTrash(null);
                toast.warning(
                  isAr
                    ? `نُقلت القضية ${moved.id} إلى المهملات`
                    : `Moved ${moved.id} to trash`,
                  {
                    action: {
                      label: isAr ? "تراجع" : "Undo",
                      onClick: () => restoreMatterFromTrash(moved.id),
                    },
                  }
                );
              }}
              className="rounded-[99px] bg-critical-soft font-bold text-critical hover:opacity-90"
            >
              {isAr ? "انقل للمهملات" : "Move to trash"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Confirm Permanent Delete AlertDialog (in Trash) */}
      <AlertDialog
        open={Boolean(matterToDeletePerm)}
        onOpenChange={(open) => !open && setMatterToDeletePerm(null)}
      >
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <p className="text-[13px] font-bold text-j2-muted">
              {matterToDeletePerm
                ? `${isAr ? matterToDeletePerm.titleAr : matterToDeletePerm.titleEn} · ${matterToDeletePerm.id}`
                : ""}
            </p>
            <AlertDialogTitle className="text-[19px] font-bold text-critical">
              {isAr ? "حذف القضية نهائيًا؟" : "Delete matter permanently?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيتم حذف السجل نهائيًا ولا يمكن التراجع عن هذا الإجراء."
                : "This permanently removes the record and cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!matterToDeletePerm) return;
                const removed = matterToDeletePerm;
                deleteMatterPermanently(removed.id);
                setMatterToDeletePerm(null);
                toast.warning(
                  isAr
                    ? `تم حذف القضية ${removed.id} نهائيًا`
                    : `Permanently deleted ${removed.id}`
                );
              }}
              className="rounded-[99px] bg-critical font-bold text-white hover:opacity-90"
            >
              {isAr ? "حذف نهائي" : "Delete permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WorkspaceShell>
  );
}
