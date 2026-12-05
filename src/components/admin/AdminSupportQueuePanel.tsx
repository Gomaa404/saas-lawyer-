"use client";

import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { createTicketReplySchema } from "@/lib/schemas";
import {
  formatTicketDate,
  TICKET_CATEGORY_LABELS,
  TICKET_PRIORITY_LABELS,
  ticketPriorityTone,
  TICKET_STATUS_LABELS,
  ticketStatusTone,
} from "@/lib/tickets";
import type { TicketRecord, TicketStatus } from "@/lib/demo-data";
import {
  J2Button,
  J2KpiCard,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { TicketThread } from "@/components/shared/TicketThread";
import { J2FormField, J2Textarea } from "@/components/shared/FormField";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2Icon,
  ClockIcon,
  HeadphonesIcon,
  MessageSquareIcon,
  SearchIcon,
  SendIcon,
  SignalHighIcon,
  UserRoundCheckIcon,
  UserRoundIcon,
} from "lucide-react";
import { toast } from "sonner";

type ReplyFormValues = z.infer<ReturnType<typeof createTicketReplySchema>>;

const STATUS_FILTERS: Array<{ id: "all" | TicketStatus; ar: string; en: string }> = [
  { id: "all", ar: "الكل", en: "All" },
  { id: "open", ar: "مفتوحة", en: "Open" },
  { id: "in_progress", ar: "قيد المعالجة", en: "In progress" },
  { id: "resolved", ar: "تم الحل", en: "Resolved" },
  { id: "closed", ar: "مغلقة", en: "Closed" },
];

function AdminTicketReplyForm({
  ticket,
  isAr,
}: {
  ticket: TicketRecord;
  isAr: boolean;
}) {
  const { state, replyToTicket } = useAppStore();
  const schema = useMemo(
    () => createTicketReplySchema(state.locale),
    [state.locale]
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReplyFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(schema),
    defaultValues: { body: "" },
  });

  const author =
    state.platformMembers.find((member) => member.id === ticket.assigneeId) ??
    state.platformMembers.find((member) => member.id === "PLT-001") ??
    state.platformMembers[0];

  const onSubmit = (values: ReplyFormValues) => {
    replyToTicket(ticket.id, {
      authorRole: "admin",
      authorNameAr: author?.nameAr ?? "فريق الدعم",
      authorNameEn: author?.nameEn ?? "Support team",
      bodyAr: values.body,
      bodyEn: values.body,
    });
    reset();
    toast.success(isAr ? "تم إرسال الرد إلى المكتب" : "Reply sent to the firm");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-[8px] border-t border-line pt-[12px]"
    >
      <J2FormField
        id="admin-ticket-reply"
        label={isAr ? "رد فريق الدعم" : "Support reply"}
        error={errors.body?.message}
      >
        <J2Textarea
          id="admin-ticket-reply"
          rows={2}
          hasError={Boolean(errors.body)}
          placeholder={
            isAr
              ? "اكتب ردًا واضحًا للمكتب مع الخطوات التالية..."
              : "Write a clear reply for the firm with next steps..."
          }
          {...register("body")}
        />
      </J2FormField>
      <div className="flex justify-end">
        <J2Button type="submit" j2Variant="admin" disabled={isSubmitting}>
          <SendIcon className="size-4" />
          <span>{isAr ? "إرسال الرد" : "Send reply"}</span>
        </J2Button>
      </div>
    </form>
  );
}

export function AdminSupportQueuePanel() {
  const { state, assignTicket, updateTicketStatus } = useAppStore();
  const isAr = state.locale === "ar";
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TicketStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    state.tickets[0]?.id ?? null
  );

  const tickets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...state.tickets]
      .filter((ticket) => {
        if (statusFilter !== "all" && ticket.status !== statusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          ticket.id.toLowerCase().includes(q) ||
          ticket.subjectAr.toLowerCase().includes(q) ||
          ticket.subjectEn.toLowerCase().includes(q) ||
          ticket.firmNameAr.toLowerCase().includes(q) ||
          ticket.firmNameEn.toLowerCase().includes(q) ||
          ticket.requesterName.toLowerCase().includes(q) ||
          ticket.requesterEmail.toLowerCase().includes(q)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  }, [state.tickets, query, statusFilter]);

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedId) ?? tickets[0] ?? null;

  const openCount = state.tickets.filter(
    (ticket) => ticket.status === "open" || ticket.status === "in_progress"
  ).length;
  const urgentCount = state.tickets.filter(
    (ticket) =>
      (ticket.priority === "urgent" || ticket.priority === "high") &&
      (ticket.status === "open" || ticket.status === "in_progress")
  ).length;
  const resolvedCount = state.tickets.filter(
    (ticket) => ticket.status === "resolved" || ticket.status === "closed"
  ).length;

  const handleAssign = (ticket: TicketRecord, assigneeId: string) => {
    assignTicket(ticket.id, assigneeId === "__unassigned__" ? null : assigneeId);
    toast.success(
      isAr
        ? `تم تحديث مسؤول التذكرة ${ticket.id}`
        : `Updated assignee for ${ticket.id}`
    );
  };

  const handleSelfAssign = (ticket: TicketRecord) => {
    assignTicket(ticket.id, "PLT-001");
    toast.success(
      isAr ? `تم إسناد التذكرة ${ticket.id} إليك` : `Ticket ${ticket.id} assigned to you`
    );
  };

  const handleStatus = (ticket: TicketRecord, status: TicketStatus) => {
    if (status === ticket.status) return;
    updateTicketStatus(ticket.id, status);
    toast.success(
      isAr
        ? `تم تحديث حالة التذكرة ${ticket.id}`
        : `Updated status for ${ticket.id}`
    );
  };

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="grid grid-cols-2 gap-[12px] xl:grid-cols-4">
        <J2KpiCard
          tone="admin"
          label={isAr ? "إجمالي التذاكر" : "Total tickets"}
          value={String(state.tickets.length)}
          icon={<HeadphonesIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "قيد المتابعة" : "Open queue"}
          value={String(openCount)}
          icon={<ClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "أولوية عالية" : "High priority"}
          value={String(urgentCount)}
          icon={<SignalHighIcon className="size-[18px]" />}
        />
        <J2KpiCard
          tone="admin"
          label={isAr ? "تم حلها" : "Resolved"}
          value={String(resolvedCount)}
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
      </div>

      <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <div>
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? "تذاكر الدعم الفني الواردة" : "Incoming support tickets"}
            </h2>
            <p className="text-[13px] text-j2-muted">
              {isAr
                ? "راجع التذاكر، أسندها، وحدّث الحالة وردّ على المكتب من مكان واحد."
                : "Review, assign, update status, and reply to firms from one queue."}
            </p>
          </div>
          <J2Status tone="attention">
            {isAr ? `${openCount} قيد المتابعة` : `${openCount} active`}
          </J2Status>
        </div>

        <div className="flex flex-col gap-[10px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            <div className="relative min-w-[220px] flex-1">
              <SearchIcon className="pointer-events-none absolute start-[12px] top-1/2 size-4 -translate-y-1/2 text-j2-muted" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  isAr
                    ? "ابحث بالرقم، الموضوع، المكتب، أو البريد..."
                    : "Search by ID, subject, firm, or email..."
                }
                className="h-[40px] bg-raised ps-[36px]"
              />
            </div>
            <div className="flex flex-wrap items-center gap-[6px]">
              {STATUS_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setStatusFilter(filter.id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-[11px] py-[5px] text-[11.5px] font-bold transition-colors",
                    statusFilter === filter.id
                      ? "border-admin bg-admin text-on-admin"
                      : "border-line bg-raised text-j2-muted hover:border-admin/40 hover:text-ink"
                  )}
                >
                  {isAr ? filter.ar : filter.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[12px] xl:grid-cols-[0.86fr_1.14fr]">
            <div className="flex max-h-[560px] flex-col gap-[6px] overflow-y-auto pe-[4px]">
              {tickets.length === 0 ? (
                <div className="flex flex-col items-center gap-[6px] rounded-[12px] bg-raised px-[16px] py-[28px] text-center">
                  <MessageSquareIcon className="size-5 text-j2-muted" />
                  <p className="text-[13px] font-bold text-ink">
                    {isAr ? "لا توجد تذاكر مطابقة" : "No matching tickets"}
                  </p>
                  <p className="text-[12px] text-j2-muted">
                    {isAr
                      ? "جرّب تغيير البحث أو فلتر الحالة."
                      : "Try a different search or status filter."}
                  </p>
                </div>
              ) : (
                tickets.map((ticket) => {
                  const isSelected = selectedTicket?.id === ticket.id;
                  return (
                    <button
                      key={ticket.id}
                      type="button"
                      onClick={() => setSelectedId(ticket.id)}
                      className={cn(
                        "flex w-full cursor-pointer flex-col gap-[7px] rounded-[12px] border px-[12px] py-[11px] text-start transition-colors",
                        isSelected
                          ? "border-admin/35 bg-admin-soft/40"
                          : "border-transparent bg-raised hover:border-line hover:bg-surface"
                      )}
                    >
                      <div className="flex items-center justify-between gap-[8px]">
                        <span dir="ltr" className="font-latin text-[11px] font-bold text-admin">
                          {ticket.id}
                        </span>
                        <J2Status tone={ticketStatusTone(ticket.status)}>
                          {isAr
                            ? TICKET_STATUS_LABELS[ticket.status].ar
                            : TICKET_STATUS_LABELS[ticket.status].en}
                        </J2Status>
                      </div>
                      <span className="line-clamp-2 text-[13.5px] font-bold leading-[1.5] text-ink">
                        {isAr ? ticket.subjectAr : ticket.subjectEn}
                      </span>
                      <div className="flex flex-wrap items-center gap-[6px] text-[11px] text-j2-muted">
                        <span className="font-semibold">
                          {isAr ? ticket.firmNameAr : ticket.firmNameEn}
                        </span>
                        <span>·</span>
                        <span>
                          {isAr
                            ? TICKET_CATEGORY_LABELS[ticket.category].ar
                            : TICKET_CATEGORY_LABELS[ticket.category].en}
                        </span>
                        <J2Status
                          tone={ticketPriorityTone(ticket.priority)}
                          className="px-[7px] py-[2px] text-[10px]"
                        >
                          {isAr
                            ? TICKET_PRIORITY_LABELS[ticket.priority].ar
                            : TICKET_PRIORITY_LABELS[ticket.priority].en}
                        </J2Status>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-[6px] text-[10.5px] text-j2-muted">
                        <span>{formatTicketDate(ticket.updatedAt, isAr)}</span>
                        <span className="inline-flex items-center gap-[4px]">
                          <UserRoundIcon className="size-3" />
                          {isAr
                            ? ticket.assigneeNameAr ?? "غير مسندة"
                            : ticket.assigneeNameEn ?? "Unassigned"}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {selectedTicket ? (
              <div className="flex flex-col gap-[12px] rounded-[14px] border border-line bg-raised/60 p-[16px]">
                <div className="flex flex-wrap items-start justify-between gap-[10px]">
                  <div className="flex min-w-0 flex-col gap-[5px]">
                    <div className="flex flex-wrap items-center gap-[8px]">
                      <span dir="ltr" className="font-latin text-[12px] font-bold text-admin">
                        {selectedTicket.id}
                      </span>
                      <J2Status tone={ticketStatusTone(selectedTicket.status)}>
                        {isAr
                          ? TICKET_STATUS_LABELS[selectedTicket.status].ar
                          : TICKET_STATUS_LABELS[selectedTicket.status].en}
                      </J2Status>
                      <J2Status tone={ticketPriorityTone(selectedTicket.priority)}>
                        {isAr
                          ? TICKET_PRIORITY_LABELS[selectedTicket.priority].ar
                          : TICKET_PRIORITY_LABELS[selectedTicket.priority].en}
                      </J2Status>
                    </div>
                    <h3 className="text-[17px] font-bold leading-[1.5] text-ink">
                      {isAr ? selectedTicket.subjectAr : selectedTicket.subjectEn}
                    </h3>
                    <p className="text-[12px] text-j2-muted">
                      {isAr ? selectedTicket.firmNameAr : selectedTicket.firmNameEn} ·{" "}
                      {isAr
                        ? TICKET_CATEGORY_LABELS[selectedTicket.category].ar
                        : TICKET_CATEGORY_LABELS[selectedTicket.category].en}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[6px] rounded-[10px] border border-line bg-surface px-[12px] py-[9px]">
                    <span className="text-[10.5px] font-bold text-j2-muted">
                      {isAr ? "المسؤول عن التذكرة" : "Assignee"}
                    </span>
                    <Select
                      value={selectedTicket.assigneeId ?? "__unassigned__"}
                      onValueChange={(value) =>
                        value && handleAssign(selectedTicket, value)
                      }
                    >
                      <SelectTrigger className="h-[36px] w-full rounded-[8px] border border-line bg-raised px-[10px] text-[12px] font-semibold text-ink">
                        <SelectValue>
                          {isAr
                            ? selectedTicket.assigneeNameAr ?? "غير مسندة"
                            : selectedTicket.assigneeNameEn ?? "Unassigned"}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[10px] border border-line bg-surface">
                        <SelectItem value="__unassigned__">
                          {isAr ? "غير مسندة" : "Unassigned"}
                        </SelectItem>
                        {state.platformMembers.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {isAr ? member.nameAr : member.nameEn}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedTicket.assigneeId !== "PLT-001" && (
                      <button
                        type="button"
                        onClick={() => handleSelfAssign(selectedTicket)}
                        className="inline-flex w-fit cursor-pointer items-center gap-[4px] text-[11px] font-bold text-admin hover:underline"
                      >
                        <UserRoundCheckIcon className="size-3.5" />
                        {isAr ? "إسناد إليّ" : "Assign to me"}
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-[6px] rounded-[10px] border border-line bg-surface px-[12px] py-[9px]">
                    <span className="text-[10.5px] font-bold text-j2-muted">
                      {isAr ? "حالة التذكرة" : "Ticket status"}
                    </span>
                    <Select
                      value={selectedTicket.status}
                      onValueChange={(value) =>
                        value && handleStatus(selectedTicket, value as TicketStatus)
                      }
                    >
                      <SelectTrigger className="h-[36px] w-full rounded-[8px] border border-line bg-raised px-[10px] text-[12px] font-semibold text-ink">
                        <SelectValue>
                          {isAr
                            ? TICKET_STATUS_LABELS[selectedTicket.status].ar
                            : TICKET_STATUS_LABELS[selectedTicket.status].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[10px] border border-line bg-surface">
                        {(Object.keys(TICKET_STATUS_LABELS) as TicketStatus[]).map(
                          (status) => (
                            <SelectItem key={status} value={status}>
                              {isAr
                                ? TICKET_STATUS_LABELS[status].ar
                                : TICKET_STATUS_LABELS[status].en}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[6px] rounded-[10px] border border-line bg-surface px-[12px] py-[9px] text-[11.5px] text-j2-muted sm:grid-cols-2">
                  <p>
                    <span className="font-bold text-ink">
                      {isAr ? "مقدم الطلب: " : "Requester: "}
                    </span>
                    {selectedTicket.requesterName}
                  </p>
                  <p dir="ltr" className="font-latin text-start">
                    {selectedTicket.requesterEmail}
                  </p>
                  {selectedTicket.requesterPhone && (
                    <p dir="ltr" className="font-latin text-start">
                      {selectedTicket.requesterPhone}
                    </p>
                  )}
                  <p>
                    <span className="font-bold text-ink">
                      {isAr ? "أُنشئت: " : "Created: "}
                    </span>
                    {formatTicketDate(selectedTicket.createdAt, isAr)}
                  </p>
                </div>

                <div className="rounded-[10px] border border-line bg-surface px-[12px] py-[10px]">
                  <p className="text-[11px] font-bold text-j2-muted">
                    {isAr ? "وصف المشكلة" : "Issue description"}
                  </p>
                  <p className="mt-[4px] whitespace-pre-wrap text-[12.5px] leading-[1.75] text-ink">
                    {isAr
                      ? selectedTicket.descriptionAr
                      : selectedTicket.descriptionEn}
                  </p>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <p className="text-[11px] font-bold text-j2-muted">
                    {isAr ? "سجل التذكرة والمحادثة" : "Ticket history & conversation"}
                  </p>
                  <TicketThread
                    messages={selectedTicket.messages}
                    isAr={isAr}
                    maxHeightClassName="max-h-[260px]"
                  />
                </div>

                <AdminTicketReplyForm
                  key={selectedTicket.id}
                  ticket={selectedTicket}
                  isAr={isAr}
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-[6px] rounded-[14px] border border-line bg-raised/60 px-[16px] py-[36px] text-center">
                <MessageSquareIcon className="size-5 text-j2-muted" />
                <p className="text-[13px] font-bold text-ink">
                  {isAr ? "اختر تذكرة لعرض التفاصيل" : "Select a ticket to view details"}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
