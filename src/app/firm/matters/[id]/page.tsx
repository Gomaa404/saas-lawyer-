"use client";

import React, { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { MatterStatus, WEEKS_AR, WEEKS_EN } from "@/lib/demo-data";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { ModuleDashboardLayout } from "@/components/firm/ModuleDashboardLayout";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import { J2Button } from "@/components/shared/Jam3takPrimitives";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

function MatterDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { state, updateMatter, moveMatterToTrash, restoreMatterFromTrash } =
    useAppStore();
  const isAr = state.locale === "ar";
  const [confirmTrash, setConfirmTrash] = useState(false);

  const matter =
    state.matters.find((m) => m.id === params.id) ?? state.matters[0];
  const weeks = isAr ? WEEKS_AR : WEEKS_EN;
  const chartData = [1, 3, 2, 2, 4, 3].map((v, i) => ({
    label: weeks[i],
    value: v,
    active: i === 5,
  }));

  return (
    <WorkspaceShell mode="firm">
      <ModuleDashboardLayout
        title={isAr ? "ملف القضية" : "Matter file"}
        subtitle={
          isAr
            ? `القضية ${matter.id} · ${matter.titleAr}`
            : `${matter.id} · ${matter.titleEn}`
        }
        topActionHref="/firm/matters"
        topActionLabel={isAr ? "كل القضايا" : "All matters"}
        extraHeaderAction={
          <div className="flex flex-wrap items-center gap-[8px]">
            <Select
              value={matter.status}
              onValueChange={(val) => {
                if (!val) return;
                updateMatter(matter.id, { status: val as MatterStatus });
                toast.success(
                  isAr ? "تم تحديث حالة القضية" : "Matter status updated"
                );
              }}
            >
              <SelectTrigger
                aria-label={isAr ? "تغيير حالة القضية" : "Change matter status"}
                className="h-[40px] w-[150px] rounded-[12px] border border-line bg-surface px-[12px] text-[13px] font-bold text-ink"
              >
                <SelectValue>
                  {matter.status === "in_progress"
                    ? isAr
                      ? "قيد المتابعة"
                      : "In progress"
                    : matter.status === "scheduled"
                    ? isAr
                      ? "جلسة قادمة"
                      : "Scheduled"
                    : isAr
                    ? "مغلقة"
                    : "Closed"}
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
            <J2Button
              type="button"
              j2Variant="critical"
              onClick={() => setConfirmTrash(true)}
            >
              {isAr ? "نقل للمهملات" : "Move to trash"}
            </J2Button>
          </div>
        }
        kpis={[
          {
            label: isAr ? "جلسات مجدولة" : "Scheduled hearings",
            value: String(matter.hearingsCount),
            iconSrc: "/assets/figma/c6b0d.svg",
          },
          {
            label: isAr ? "مستندات مرتبطة" : "Linked documents",
            value: String(matter.documentsCount),
            iconSrc: "/assets/figma/26e7d.svg",
          },
          {
            label: isAr ? "مهام مفتوحة" : "Open tasks",
            value: String(matter.tasksCount),
            iconSrc: "/assets/figma/cffcc.svg",
          },
        ]}
        chartTitle={
          isAr
            ? "نشاط القضية خلال الأسابيع الستة"
            : "Matter activity over six weeks"
        }
        chartSubtitle={isAr ? "آخر 6 أسابيع" : "Last 6 weeks"}
        chartData={chartData}
        focusEyebrow={isAr ? "مسؤول القضية" : "MATTER OWNER"}
        focusTitle={isAr ? matter.lawyerAr : matter.lawyerEn}
        focusDescription={isAr ? matter.courtAr : matter.courtEn}
        focusButtonLabel={isAr ? "فريق المحامين" : "Lawyer roster"}
        focusButtonHref="/firm/lawyers"
        tableTitle={isAr ? "الروابط والسجل" : "Related records"}
        tableCountLabel={isAr ? "3 سجلات معروضة" : "3 records shown"}
        rows={[
          {
            id: "CL-014",
            title: isAr ? matter.clientAr : matter.clientEn,
            subtitle: isAr ? "موكل القضية" : "Linked client",
            meta: "",
            statusLabel: isAr ? "نشط" : "Active",
            statusTone: "positive",
            href: "/firm/clients",
            actionLabel: isAr ? "←" : "→",
          },
          {
            id: "H-103",
            title: isAr ? "الجلسة القادمة" : "Upcoming hearing",
            subtitle: "24 Oct · 10:30",
            meta: "",
            statusLabel: isAr ? "مؤكدة" : "Confirmed",
            statusTone: "positive",
            href: "/firm/hearings",
            actionLabel: isAr ? "←" : "→",
          },
          {
            id: "D-062",
            title: isAr ? "مذكرة جلسة" : "Hearing brief",
            subtitle: "PDF · 1.4 MB",
            meta: "",
            statusLabel: isAr ? "بانتظار مراجعة" : "In review",
            statusTone: "attention",
            href: "/firm/documents",
            actionLabel: isAr ? "←" : "→",
          },
        ]}
      />

      {(matter.nextHearingDate || matter.notesAr) && (
        <div className="grid grid-cols-1 gap-[12px] rounded-[16px] border border-line bg-surface px-[18px] py-[14px] md:grid-cols-2">
          {matter.nextHearingDate && (
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[10px]">
              <span className="text-[11px] font-bold text-j2-muted">
                {isAr ? "موعد الجلسة القادمة" : "Next hearing"}
              </span>
              <span dir="ltr" className="font-latin w-fit text-[14px] font-bold text-ink">
                {matter.nextHearingDate}
              </span>
            </div>
          )}
          {matter.notesAr && (
            <div className="flex flex-col gap-[4px] rounded-[12px] bg-raised px-[14px] py-[10px]">
              <span className="text-[11px] font-bold text-j2-muted">
                {isAr ? "الملاحظات ومهام المتابعة" : "Notes & action items"}
              </span>
              <p className="text-[13px] text-ink">{matter.notesAr}</p>
            </div>
          )}
        </div>
      )}

      <AlertDialog open={confirmTrash} onOpenChange={setConfirmTrash}>
        <AlertDialogContent className="rounded-[18px] border border-line bg-surface p-[20px]">
          <AlertDialogHeader className="place-items-start text-start">
            <AlertDialogTitle className="text-[19px] font-bold text-ink">
              {isAr ? "نقل القضية إلى المهملات؟" : "Move matter to trash?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "يمكنك استعادتها في أي وقت من سلة المهملات."
                : "You can restore it anytime from Trash."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-2 border-0 bg-transparent p-0">
            <AlertDialogCancel className="rounded-[12px] border-line bg-surface font-bold text-ink">
              {isAr ? "إلغاء" : "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                moveMatterToTrash(matter.id);
                setConfirmTrash(false);
                toast.success(
                  isAr
                    ? `نُقلت القضية ${matter.id} إلى المهملات`
                    : `Moved ${matter.id} to trash`,
                  {
                    action: {
                      label: isAr ? "تراجع" : "Undo",
                      onClick: () => restoreMatterFromTrash(matter.id),
                    },
                  }
                );
                router.push("/firm/matters");
              }}
              className="rounded-[99px] bg-critical-soft font-bold text-critical hover:opacity-90"
            >
              {isAr ? "نقل للمهملات" : "Move to trash"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WorkspaceShell>
  );
}

export default function MatterDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-[24px]">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </div>
      }
    >
      <MatterDetailContent />
    </Suspense>
  );
}
