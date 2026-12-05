"use client";

import React, { useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input, J2Textarea } from "@/components/shared/FormField";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CheckCircle2Icon,
  ClockIcon,
  HeadphonesIcon,
  PlusIcon,
} from "lucide-react";
import { toast } from "sonner";

interface FirmTicketItem {
  id: string;
  subjectAr: string;
  subjectEn: string;
  categoryAr: string;
  categoryEn: string;
  priority: "high" | "normal";
  status: "open" | "resolved";
  updatedAt: string;
}

const INITIAL_FIRM_TICKETS: FirmTicketItem[] = [
  {
    id: "TK-4012",
    subjectAr: "تفعيل مقعد إضافي لمحامٍ متدرب",
    subjectEn: "Activate additional associate lawyer seat",
    categoryAr: "الباقات والمقاعد",
    categoryEn: "Plan & seats",
    priority: "high",
    status: "open",
    updatedAt: "اليوم · 10:15",
  },
  {
    id: "TK-4008",
    subjectAr: "استيراد ملفات قضايا قديمة من جدول Excel",
    subjectEn: "Import legacy case files from Excel",
    categoryAr: "دعم فني",
    categoryEn: "Technical",
    priority: "normal",
    status: "open",
    updatedAt: "أمس · 16:40",
  },
  {
    id: "TK-4001",
    subjectAr: "إصدار فاتورة ضريبية معتمدة للربع الحالي",
    subjectEn: "Official quarterly tax invoice copy",
    categoryAr: "الفوترة",
    categoryEn: "Billing",
    priority: "normal",
    status: "resolved",
    updatedAt: "24 Oct",
  },
];

let nextTicketSeq = 4013;

export default function FirmTicketsPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [tickets, setTickets] = useState<FirmTicketItem[]>(INITIAL_FIRM_TICKETS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  const openCount = useMemo(
    () => tickets.filter((t) => t.status === "open").length,
    [tickets]
  );
  const resolvedCount = tickets.length - openCount;

  const toggleStatus = (id: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "open" ? "resolved" : "open" }
          : t
      )
    );
    toast.success(
      isAr ? "تم تحديث حالة التذكرة" : "Support ticket status updated"
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = subject.trim();
    if (trimmed.length < 4) {
      toast.error(
        isAr ? "أدخل عنوانًا واضحًا للطلب" : "Enter a brief ticket subject"
      );
      return;
    }
    const id = `TK-${nextTicketSeq++}`;
    setTickets((prev) => [
      {
        id,
        subjectAr: trimmed,
        subjectEn: trimmed,
        categoryAr: "دعم فني",
        categoryEn: "Technical",
        priority: "normal",
        status: "open",
        updatedAt: isAr ? "الآن" : "Just now",
      },
      ...prev,
    ]);
    setSubject("");
    setDetails("");
    setDialogOpen(false);
    toast.success(
      isAr ? `تم رفع التذكرة رقم ${id}` : `Ticket ${id} submitted`
    );
  };

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "تذاكر الدعم والطلبات" : "Support tickets & requests"}
        subtitle={
          isAr
            ? `تواصل مباشر مع فريق دعم قضايانا ومتابعة طلبات ${state.firmProfile.nameAr}.`
            : `Direct escalation channel and active tickets for ${state.firmProfile.nameEn}.`
        }
        action={
          <J2Button
            type="button"
            j2Variant="firm"
            onClick={() => setDialogOpen(true)}
          >
            <PlusIcon className="size-4" />
            <span>{isAr ? "تذكرة جديدة" : "New ticket"}</span>
          </J2Button>
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "إجمالي الطلبات" : "Total tickets"}
          value={String(tickets.length)}
          icon={<HeadphonesIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "تذاكر مفتوحة" : "Open queue"}
          value={String(openCount)}
          icon={<ClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "تم إغلاقها" : "Resolved"}
          value={String(resolvedCount)}
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
      </div>

      <section className="rounded-[16px] border border-line bg-surface p-[20px]">
        <div className="divide-y divide-line">
          {tickets.map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-[12px] py-[14px]"
            >
              <div className="flex min-w-[200px] flex-1 flex-col gap-[3px]">
                <span className="text-[15px] font-bold text-ink">
                  {isAr ? t.subjectAr : t.subjectEn}
                </span>
                <span className="text-[12px] text-j2-muted">
                  <span dir="ltr" className="font-latin font-bold">
                    {t.id}
                  </span>{" "}
                  · {isAr ? t.categoryAr : t.categoryEn} · {t.updatedAt}
                </span>
              </div>
              <div className="flex items-center gap-[8px]">
                <J2Status
                  tone={t.status === "open" ? "attention" : "positive"}
                >
                  {t.status === "open"
                    ? isAr
                      ? "قيد المتابعة"
                      : "Open"
                    : isAr
                    ? "تم الحل"
                    : "Resolved"}
                </J2Status>
                <J2Button
                  type="button"
                  onClick={() => toggleStatus(t.id)}
                  className="min-h-[34px] px-[12px] py-[6px] text-[12px]"
                >
                  {t.status === "open"
                    ? isAr
                      ? "تحديد كمحلولة"
                      : "Mark resolved"
                    : isAr
                    ? "إعادة فتح"
                    : "Reopen"}
                </J2Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-[460px] rounded-[20px] border border-line bg-surface p-[24px]">
          <DialogHeader>
            <DialogTitle className="text-[20px] font-bold text-ink">
              {isAr ? "فتح تذكرة دعم للمكتب" : "Open support ticket"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "سيستجيب فريق قضايانا الفني خلال ساعتين عمل."
                : "Qadayana support specialists respond within 2 business hours."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[12px]">
            <J2FormField
              id="tk-subject"
              label={isAr ? "موضوع الطلب" : "Ticket subject"}
            >
              <J2Input
                id="tk-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  isAr
                    ? "مثال: طلب تفعيل صلاحية تصدير التقارير"
                    : "e.g., Requesting bulk import assistance"
                }
              />
            </J2FormField>

            <J2FormField
              id="tk-details"
              label={isAr ? "تفاصيل إضافية" : "Additional details"}
            >
              <J2Textarea
                id="tk-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={
                  isAr ? "اشرح التفاصيل المطلوبة..." : "Add details..."
                }
              />
            </J2FormField>

            <DialogFooter className="mt-2 flex gap-[8px]">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {isAr ? "إرسال التذكرة" : "Submit"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </WorkspaceShell>
  );
}
