import type {
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from "./demo-data";

type J2Tone = "positive" | "neutral" | "attention" | "critical";

export const TICKET_CATEGORY_LABELS: Record<
  TicketCategory,
  { ar: string; en: string }
> = {
  technical: { ar: "دعم فني", en: "Technical" },
  billing: { ar: "الفوترة والاشتراك", en: "Billing & subscription" },
  onboarding: { ar: "الإعداد والتدريب", en: "Onboarding" },
  account: { ar: "الحسابات والمقاعد", en: "Accounts & seats" },
  matters: { ar: "القضايا والجلسات", en: "Matters & hearings" },
  other: { ar: "أخرى", en: "Other" },
};

export const TICKET_PRIORITY_LABELS: Record<
  TicketPriority,
  { ar: string; en: string }
> = {
  urgent: { ar: "عاجلة", en: "Urgent" },
  high: { ar: "عالية", en: "High" },
  normal: { ar: "عادية", en: "Normal" },
  low: { ar: "منخفضة", en: "Low" },
};

export const TICKET_STATUS_LABELS: Record<
  TicketStatus,
  { ar: string; en: string }
> = {
  open: { ar: "مفتوحة", en: "Open" },
  in_progress: { ar: "قيد المعالجة", en: "In progress" },
  resolved: { ar: "تم الحل", en: "Resolved" },
  closed: { ar: "مغلقة", en: "Closed" },
};

export function ticketStatusTone(status: TicketStatus): J2Tone {
  if (status === "resolved") return "positive";
  if (status === "open") return "attention";
  if (status === "in_progress") return "neutral";
  return "neutral";
}

export function ticketPriorityTone(priority: TicketPriority): J2Tone {
  if (priority === "urgent") return "critical";
  if (priority === "high") return "attention";
  return "neutral";
}

export function formatTicketDate(iso: string, isAr: boolean): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(
    isAr ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }
  ).format(date);
}

export function formatSubscriptionDate(iso: string, isAr: boolean): string {
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(
    isAr ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  ).format(date);
}

export function addSubscriptionCycle(
  fromISO: string,
  cycle: "monthly" | "annual"
): string {
  const date = new Date(`${fromISO}T12:00:00`);
  const base = Number.isNaN(date.getTime()) ? new Date() : date;
  const months = cycle === "annual" ? 12 : 1;
  base.setMonth(base.getMonth() + months);
  return base.toISOString().slice(0, 10);
}

export function daysUntilDate(iso: string): number {
  const target = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return Math.max(
    0,
    Math.ceil((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000))
  );
}

export const PLAN_LABELS: Record<
  "free" | "essential" | "professional",
  { ar: string; en: string }
> = {
  free: { ar: "المجانية", en: "Free" },
  essential: { ar: "الأساسية", en: "Essential" },
  professional: { ar: "الاحترافية", en: "Professional" },
};
