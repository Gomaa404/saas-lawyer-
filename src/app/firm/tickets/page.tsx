"use client";

import React, { useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import {
  createTicketReplySchema,
  createTicketSchema,
  TICKET_CATEGORY_OPTIONS,
  TICKET_PRIORITY_OPTIONS,
} from "@/lib/schemas";
import {
  formatTicketDate,
  TICKET_CATEGORY_LABELS,
  TICKET_PRIORITY_LABELS,
  ticketPriorityTone,
  TICKET_STATUS_LABELS,
  ticketStatusTone,
} from "@/lib/tickets";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { TicketThread } from "@/components/shared/TicketThread";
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
  PlusIcon,
  SendIcon,
  UserRoundIcon,
} from "lucide-react";
import { toast } from "sonner";

type TicketFormValues = z.infer<ReturnType<typeof createTicketSchema>>;
type ReplyFormValues = z.infer<ReturnType<typeof createTicketReplySchema>>;

export default function FirmTicketsPage() {
  const {
    state,
    createTicket,
    replyToTicket,
    updateTicketStatus,
  } = useAppStore();
  const isAr = state.locale === "ar";
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const ticketSchema = useMemo(
    () => createTicketSchema(state.locale),
    [state.locale]
  );
  const replySchema = useMemo(
    () => createTicketReplySchema(state.locale),
    [state.locale]
  );

  const createForm = useForm<TicketFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      subject: "",
      description: "",
      category: "technical",
      priority: "normal",
    },
  });

  const replyForm = useForm<ReplyFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(replySchema),
    defaultValues: { body: "" },
  });

  const firmTickets = useMemo(
    () =>
      state.tickets
        .filter((ticket) => ticket.firmId === state.firmProfile.id)
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        ),
    [state.tickets, state.firmProfile.id]
  );

  const selectedTicket =
    firmTickets.find((ticket) => ticket.id === selectedTicketId) ?? null;
  const openCount = firmTickets.filter(
    (ticket) => ticket.status === "open" || ticket.status === "in_progress"
  ).length;
  const resolvedCount = firmTickets.filter(
    (ticket) => ticket.status === "resolved" || ticket.status === "closed"
  ).length;

  const handleCreate = (values: TicketFormValues) => {
    const ticket = createTicket({
      firmId: state.firmProfile.id,
      firmNameAr: state.firmProfile.nameAr,
      firmNameEn: state.firmProfile.nameEn,
      requesterName: state.ownerName,
      requesterEmail: state.signedInEmail,
      subject: values.subject,
      description: values.description,
      category: values.category,
      priority: values.priority,
    });
    createForm.reset();
    setCreateOpen(false);
    setSelectedTicketId(ticket.id);
    toast.success(
      isAr ? `تم رفع التذكرة رقم ${ticket.id}` : `Ticket ${ticket.id} submitted`
    );
  };

  const handleReply = (values: ReplyFormValues) => {
    if (!selectedTicket) return;
    replyToTicket(selectedTicket.id, {
      authorRole: "firm",
      authorNameAr: state.ownerName,
      authorNameEn: state.ownerName,
      bodyAr: values.body,
      bodyEn: values.body,
    });
    replyForm.reset();
    toast.success(isAr ? "تم إرسال الرد" : "Reply sent");
  };

  const handleReopen = () => {
    if (!selectedTicket) return;
    updateTicketStatus(selectedTicket.id, "open");
    toast.success(
      isAr ? `تمت إعادة فتح التذكرة ${selectedTicket.id}` : `Ticket ${selectedTicket.id} reopened`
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
            onClick={() => setCreateOpen(true)}
          >
            <PlusIcon className="size-4" />
            <span>{isAr ? "تذكرة جديدة" : "New ticket"}</span>
          </J2Button>
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "إجمالي الطلبات" : "Total tickets"}
          value={String(firmTickets.length)}
          icon={<HeadphonesIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "تذاكر مفتوحة" : "Open queue"}
          value={String(openCount)}
          icon={<ClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "تم حلها أو إغلاقها" : "Resolved & closed"}
          value={String(resolvedCount)}
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
      </div>

      <section className="rounded-[16px] border border-line bg-surface p-[20px]">
        <div className="mb-[8px] flex flex-wrap items-center justify-between gap-[8px]">
          <h2 className="text-[17px] font-bold text-ink">
            {isAr ? "تذاكر مكتبك" : "Your firm's tickets"}
          </h2>
          <span className="text-[12px] text-j2-muted">
            {isAr
              ? "اضغط على أي تذكرة لعرض المحادثة وسجل الحالة"
              : "Select any ticket to view the conversation and status history"}
          </span>
        </div>

        {firmTickets.length === 0 ? (
          <div className="flex flex-col items-center gap-[8px] rounded-[12px] bg-raised px-[16px] py-[32px] text-center">
            <MessageSquareIcon className="size-5 text-j2-muted" />
            <p className="text-[14px] font-bold text-ink">
              {isAr ? "لا توجد تذاكر بعد" : "No tickets yet"}
            </p>
            <p className="text-[12px] text-j2-muted">
              {isAr
                ? "افتح أول تذكرة وسيتابعها فريق الدعم معك."
                : "Open your first ticket and the support team will follow up."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {firmTickets.map((ticket) => (
              <button
                key={ticket.id}
                type="button"
                onClick={() => setSelectedTicketId(ticket.id)}
                className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-[12px] py-[14px] text-start transition-colors hover:bg-raised/60"
              >
                <div className="flex min-w-[220px] flex-1 flex-col gap-[4px]">
                  <span className="flex flex-wrap items-center gap-[8px]">
                    <span className="text-[15px] font-bold text-ink">
                      {isAr ? ticket.subjectAr : ticket.subjectEn}
                    </span>
                    <J2Status tone={ticketPriorityTone(ticket.priority)}>
                      {isAr
                        ? TICKET_PRIORITY_LABELS[ticket.priority].ar
                        : TICKET_PRIORITY_LABELS[ticket.priority].en}
                    </J2Status>
                  </span>
                  <span className="flex flex-wrap items-center gap-[6px] text-[12px] text-j2-muted">
                    <span dir="ltr" className="font-latin font-bold">
                      {ticket.id}
                    </span>
                    <span>·</span>
                    <span>
                      {isAr
                        ? TICKET_CATEGORY_LABELS[ticket.category].ar
                        : TICKET_CATEGORY_LABELS[ticket.category].en}
                    </span>
                    <span>·</span>
                    <span>{formatTicketDate(ticket.updatedAt, isAr)}</span>
                    {ticket.assigneeNameAr && (
                      <>
                        <span>·</span>
                        <span>
                          {isAr
                            ? `مسندة إلى ${ticket.assigneeNameAr}`
                            : `Assigned to ${ticket.assigneeNameEn}`}
                        </span>
                      </>
                    )}
                  </span>
                </div>
                <J2Status tone={ticketStatusTone(ticket.status)}>
                  {isAr
                    ? TICKET_STATUS_LABELS[ticket.status].ar
                    : TICKET_STATUS_LABELS[ticket.status].en}
                </J2Status>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* New ticket dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-[560px] rounded-[20px] border border-line bg-surface p-[24px] max-sm:max-w-[calc(100vw-24px)]">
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

          <form
            noValidate
            onSubmit={createForm.handleSubmit(handleCreate)}
            className="flex flex-col gap-[14px]"
          >
            <J2FormField
              id="tk-subject"
              label={isAr ? "موضوع الطلب" : "Ticket subject"}
              error={createForm.formState.errors.subject?.message}
            >
              <J2Input
                id="tk-subject"
                hasError={Boolean(createForm.formState.errors.subject)}
                placeholder={
                  isAr
                    ? "مثال: طلب تفعيل صلاحية تصدير التقارير"
                    : "e.g., Requesting bulk import assistance"
                }
                {...createForm.register("subject")}
              />
            </J2FormField>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              <J2FormField
                id="tk-category"
                label={isAr ? "التصنيف" : "Category"}
                error={createForm.formState.errors.category?.message}
              >
                <Controller
                  name="category"
                  control={createForm.control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger
                        id="tk-category"
                        className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? TICKET_CATEGORY_LABELS[field.value].ar
                            : TICKET_CATEGORY_LABELS[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {TICKET_CATEGORY_OPTIONS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {isAr
                              ? TICKET_CATEGORY_LABELS[key].ar
                              : TICKET_CATEGORY_LABELS[key].en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>

              <J2FormField
                id="tk-priority"
                label={isAr ? "الأولوية" : "Priority"}
                error={createForm.formState.errors.priority?.message}
              >
                <Controller
                  name="priority"
                  control={createForm.control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger
                        id="tk-priority"
                        className="h-[44px] w-full rounded-[12px] border border-line bg-raised px-[14px] text-[14px] font-semibold text-ink"
                      >
                        <SelectValue>
                          {isAr
                            ? TICKET_PRIORITY_LABELS[field.value].ar
                            : TICKET_PRIORITY_LABELS[field.value].en}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent className="rounded-[12px] border border-line bg-surface">
                        {TICKET_PRIORITY_OPTIONS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {isAr
                              ? TICKET_PRIORITY_LABELS[key].ar
                              : TICKET_PRIORITY_LABELS[key].en}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </J2FormField>
            </div>

            <J2FormField
              id="tk-details"
              label={isAr ? "تفاصيل الطلب" : "Request details"}
              error={createForm.formState.errors.description?.message}
              hint={
                isAr
                  ? "اذكر أرقام القضايا أو أسماء المستخدمين المرتبطة بالطلب إن وجدت."
                  : "Include related matter numbers or usernames if relevant."
              }
            >
              <J2Textarea
                id="tk-details"
                rows={4}
                hasError={Boolean(createForm.formState.errors.description)}
                placeholder={
                  isAr
                    ? "اشرح المشكلة أو الطلب بالتفصيل..."
                    : "Describe the issue or request in detail..."
                }
                {...createForm.register("description")}
              />
            </J2FormField>

            <DialogFooter className="mt-1 flex flex-row-reverse justify-start gap-[8px]">
              <J2Button
                type="submit"
                j2Variant="firm"
                disabled={createForm.formState.isSubmitting}
              >
                {isAr ? "إرسال التذكرة" : "Submit"}
              </J2Button>
              <J2Button type="button" onClick={() => setCreateOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Ticket details dialog */}
      <Dialog
        open={Boolean(selectedTicket)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTicketId(null);
            replyForm.reset();
          }
        }}
      >
        <DialogContent className="max-w-[680px] rounded-[20px] border border-line bg-surface p-[24px] max-sm:max-w-[calc(100vw-24px)]">
          {selectedTicket && (
            <>
              <DialogHeader>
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
                <DialogTitle className="mt-1 text-[20px] font-bold leading-[1.5] text-ink">
                  {isAr ? selectedTicket.subjectAr : selectedTicket.subjectEn}
                </DialogTitle>
                <DialogDescription className="text-[12px] text-j2-muted">
                  {isAr
                    ? TICKET_CATEGORY_LABELS[selectedTicket.category].ar
                    : TICKET_CATEGORY_LABELS[selectedTicket.category].en}{" "}
                  ·{" "}
                  {isAr
                    ? `أُنشئت في ${formatTicketDate(selectedTicket.createdAt, true)}`
                    : `Created ${formatTicketDate(selectedTicket.createdAt, false)}`}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center gap-[10px] rounded-[12px] bg-raised px-[14px] py-[10px]">
                <span className="inline-flex items-center gap-[6px] text-[12px] font-semibold text-ink">
                  <UserRoundIcon className="size-3.5 text-j2-muted" />
                  {isAr
                    ? selectedTicket.assigneeNameAr ?? "غير مسندة بعد"
                    : selectedTicket.assigneeNameEn ?? "Not assigned yet"}
                </span>
                {selectedTicket.status === "resolved" ||
                selectedTicket.status === "closed" ? (
                  <J2Button
                    type="button"
                    onClick={handleReopen}
                    className="ms-auto min-h-[30px] px-[10px] py-[4px] text-[11px]"
                  >
                    {isAr ? "إعادة فتح التذكرة" : "Reopen ticket"}
                  </J2Button>
                ) : null}
              </div>

              <TicketThread
                messages={selectedTicket.messages}
                isAr={isAr}
                maxHeightClassName="max-h-[300px]"
              />

              {selectedTicket.status === "closed" ? (
                <p className="rounded-[10px] bg-raised px-[12px] py-[8px] text-[12px] text-j2-muted">
                  {isAr
                    ? "هذه التذكرة مغلقة. أعد فتحها للرد أو متابعة الطلب."
                    : "This ticket is closed. Reopen it to reply or continue."}
                </p>
              ) : (
                <form
                  noValidate
                  onSubmit={replyForm.handleSubmit(handleReply)}
                  className="flex flex-col gap-[8px] border-t border-line pt-[12px]"
                >
                  <J2FormField
                    id="tk-reply"
                    label={isAr ? "رد المكتب" : "Firm reply"}
                    error={replyForm.formState.errors.body?.message}
                  >
                    <J2Textarea
                      id="tk-reply"
                      rows={2}
                      hasError={Boolean(replyForm.formState.errors.body)}
                      placeholder={
                        isAr
                          ? "اكتب ردك أو أي تفاصيل إضافية..."
                          : "Write your reply or additional details..."
                      }
                      {...replyForm.register("body")}
                    />
                  </J2FormField>
                  <div className="flex justify-end">
                    <J2Button type="submit" j2Variant="firm">
                      <SendIcon className="size-4" />
                      <span>{isAr ? "إرسال الرد" : "Send reply"}</span>
                    </J2Button>
                  </div>
                </form>
              )}

              <DialogFooter className="flex-row-reverse justify-start">
                <J2Button type="button" onClick={() => setSelectedTicketId(null)}>
                  {isAr ? "إغلاق النافذة" : "Close"}
                </J2Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </WorkspaceShell>
  );
}
