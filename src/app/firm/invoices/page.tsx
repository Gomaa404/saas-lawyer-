"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import { createInvoiceSchema } from "@/lib/schemas";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2Price,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { J2FormField, J2Input } from "@/components/shared/FormField";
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
  CreditCardIcon,
  PlusIcon,
  ReceiptTextIcon,
  SearchIcon,
} from "lucide-react";
import { toast } from "sonner";

interface FirmInvoiceItem {
  id: string;
  clientAr: string;
  clientEn: string;
  matterId: string;
  amount: number;
  status: "paid" | "pending";
  dueDate: string;
}

const INITIAL_INVOICES: FirmInvoiceItem[] = [
  {
    id: "INV-9041",
    clientAr: "شركة مدار للتجارة",
    clientEn: "Madar Trading Co.",
    matterId: "C-2418",
    amount: 14500,
    status: "paid",
    dueDate: "18 Oct 2026",
  },
  {
    id: "INV-9042",
    clientAr: "محمد العمري",
    clientEn: "Mohammed Al-Omari",
    matterId: "C-2413",
    amount: 7200,
    status: "pending",
    dueDate: "28 Oct 2026",
  },
  {
    id: "INV-9043",
    clientAr: "مجموعة الأفق",
    clientEn: "Al-Ofoq Group",
    matterId: "C-2415",
    amount: 18000,
    status: "paid",
    dueDate: "15 Oct 2026",
  },
  {
    id: "INV-9044",
    clientAr: "شركة الضفاف",
    clientEn: "Al-Difaf Co.",
    matterId: "C-2416",
    amount: 9500,
    status: "pending",
    dueDate: "04 Nov 2026",
  },
];

let nextInvNum = 9045;

type InvoiceFormValues = z.infer<ReturnType<typeof createInvoiceSchema>>;

export default function FirmInvoicesPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [invoices, setInvoices] = useState<FirmInvoiceItem[]>(INITIAL_INVOICES);
  const [filter, setFilter] = useState<"all" | "paid" | "pending">("all");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(createInvoiceSchema(state.locale)) as never,
    defaultValues: {
      clientId: state.clients[0]?.id ?? "",
      matterId: state.matters[0]?.id ?? "",
      amount: 6500,
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (filter !== "all" && inv.status !== filter) return false;
      if (!q) return true;
      return (
        inv.id.toLowerCase().includes(q) ||
        inv.clientAr.toLowerCase().includes(q) ||
        inv.clientEn.toLowerCase().includes(q) ||
        inv.matterId.toLowerCase().includes(q)
      );
    });
  }, [invoices, filter, search]);

  const paidTotal = useMemo(
    () =>
      invoices
        .filter((i) => i.status === "paid")
        .reduce((s, i) => s + i.amount, 0),
    [invoices]
  );
  const pendingTotal = useMemo(
    () =>
      invoices
        .filter((i) => i.status === "pending")
        .reduce((s, i) => s + i.amount, 0),
    [invoices]
  );

  const handleTogglePaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "paid" ? "pending" : "paid" }
          : item
      )
    );
    toast.success(
      isAr ? "تم تحديث حالة تحصيل الفاتورة" : "Invoice collection status updated"
    );
  };

  const handleCreate = (values: InvoiceFormValues) => {
    const id = `INV-${nextInvNum++}`;
    const matchedClient = state.clients.find((c) => c.id === values.clientId);
    setInvoices((prev) => [
      {
        id,
        clientAr: matchedClient?.nameAr ?? values.clientId,
        clientEn: matchedClient?.nameEn ?? values.clientId,
        matterId: values.matterId,
        amount: values.amount,
        status: "pending",
        dueDate: "15 Nov 2026",
      },
      ...prev,
    ]);
    reset();
    setDialogOpen(false);
    toast.success(
      isAr ? `تم إصدار الفاتورة ${id} بنجاح` : `Invoice ${id} issued`
    );
  };

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "الفواتير والتحصيل" : "Invoices & collections"}
        subtitle={
          isAr
            ? `متابعة أتعاب القضايا والمستحقات المالية لعملاء ${state.firmProfile.nameAr}.`
            : `Track legal retainers and fee collections across ${state.firmProfile.nameEn}.`
        }
        action={
          <div className="flex flex-wrap items-center gap-[8px]">
            <Link href="/firm/billing">
              <J2Button type="button">
                {isAr ? "باقة الاشتراك" : "Firm plan"}
              </J2Button>
            </Link>
            <J2Button
              type="button"
              j2Variant="firm"
              onClick={() => setDialogOpen(true)}
            >
              <PlusIcon className="size-4" />
              <span>{isAr ? "إصدار فاتورة" : "Issue invoice"}</span>
            </J2Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "إجمالي الفواتير" : "Total billed"}
          value={<J2Price amount={paidTotal + pendingTotal} isAr={isAr} iconClassName="size-[0.72em]" />}
          icon={<ReceiptTextIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "المبالغ المحصّلة" : "Collected"}
          value={<J2Price amount={paidTotal} isAr={isAr} iconClassName="size-[0.72em]" />}
          badgeTone="positive"
          icon={<CheckCircle2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "قيد التحصيل" : "Pending"}
          value={<J2Price amount={pendingTotal} isAr={isAr} iconClassName="size-[0.72em]" />}
          badgeTone="attention"
          icon={<CreditCardIcon className="size-[18px]" />}
        />
      </div>

      <section className="rounded-[16px] border border-line bg-surface p-[20px]">
        <div className="mb-[14px] flex flex-wrap items-center justify-between gap-[10px]">
          <div className="relative min-w-[220px] flex-1 max-w-[340px]">
            <SearchIcon className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-j2-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isAr ? "بحث برقم الفاتورة أو الموكل..." : "Search invoice or client..."
              }
              className="h-[38px] w-full rounded-[10px] border border-line bg-raised ps-9 pe-3 text-[13px] text-ink focus:border-identity-accent focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-[6px]">
            {(
              [
                { key: "all", ar: "الكل", en: "All" },
                { key: "paid", ar: "محصّلة", en: "Paid" },
                { key: "pending", ar: "قيد التحصيل", en: "Pending" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={
                  filter === tab.key
                    ? "cursor-pointer rounded-[9px] bg-identity-accent px-[12px] py-[6px] text-[12px] font-bold text-identity-on-accent"
                    : "cursor-pointer rounded-[9px] border border-line bg-raised px-[12px] py-[6px] text-[12px] font-bold text-j2-muted hover:text-ink"
                }
              >
                {isAr ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-line">
          {filtered.map((inv) => (
            <div
              key={inv.id}
              className="flex flex-wrap items-center justify-between gap-[12px] py-[13px]"
            >
              <div className="flex min-w-[180px] flex-1 flex-col gap-[2px]">
                <span className="text-[15px] font-bold text-ink">
                  {isAr ? inv.clientAr : inv.clientEn}
                </span>
                <span className="text-[12px] text-j2-muted">
                  <span dir="ltr" className="font-latin font-bold">
                    {inv.id}
                  </span>{" "}
                  ·{" "}
                  <Link
                    href={`/firm/matters/${inv.matterId}`}
                    className="font-latin hover:text-identity-accent hover:underline"
                  >
                    {inv.matterId}
                  </Link>{" "}
                  · {inv.dueDate}
                </span>
              </div>

              <div className="flex items-center gap-[12px]">
                <span className="text-[16px] font-bold text-ink">
                  <J2Price amount={inv.amount} isAr={isAr} iconClassName="size-[0.76em]" />
                </span>
                <J2Status tone={inv.status === "paid" ? "positive" : "attention"}>
                  {inv.status === "paid"
                    ? isAr
                      ? "محصّلة"
                      : "Paid"
                    : isAr
                    ? "قيد التحصيل"
                    : "Pending"}
                </J2Status>
                <J2Button
                  type="button"
                  onClick={() => handleTogglePaid(inv.id)}
                  className="min-h-[34px] px-[12px] py-[6px] text-[12px]"
                >
                  {inv.status === "paid"
                    ? isAr
                      ? "إعادة للمعلّق"
                      : "Mark pending"
                    : isAr
                    ? "تأكيد التحصيل"
                    : "Mark paid"}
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
              {isAr ? "إصدار فاتورة أتعاب جديدة" : "Issue fee invoice"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-j2-muted">
              {isAr
                ? "اربط الفاتورة بالموكل والقضية لتظهر ضمن سجل تحصيل المكتب."
                : "Link this invoice to a client and matter in the collection ledger."}
            </DialogDescription>
          </DialogHeader>

          <form
            noValidate
            onSubmit={handleSubmit(handleCreate)}
            className="flex flex-col gap-[12px]"
          >
            <J2FormField
              id="inv-client"
              label={isAr ? "الموكل" : "Client"}
              error={errors.clientId?.message}
            >
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => {
                  const selectedClient = state.clients.find(
                    (client) => client.id === field.value
                  );
                  return (
                    <Select
                      value={field.value}
                      onValueChange={(value) => value && field.onChange(value)}
                    >
                      <SelectTrigger
                        id="inv-client"
                        className="h-[40px] w-full rounded-[10px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {selectedClient
                            ? isAr
                              ? selectedClient.nameAr
                              : selectedClient.nameEn
                            : isAr
                            ? "اختر الموكل"
                            : "Select client"}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {state.clients.map((client) => (
                          <SelectItem key={client.id} value={client.id}>
                            {isAr ? client.nameAr : client.nameEn}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  );
                }}
              />
            </J2FormField>

            <J2FormField
              id="inv-matter"
              label={isAr ? "القضية" : "Matter"}
              error={errors.matterId?.message}
            >
              <Controller
                name="matterId"
                control={control}
                render={({ field }) => {
                  const selectedMatter = state.matters.find(
                    (matter) => matter.id === field.value
                  );
                  return (
                    <Select
                      value={field.value}
                      onValueChange={(value) => value && field.onChange(value)}
                    >
                      <SelectTrigger
                        id="inv-matter"
                        className="h-[40px] w-full rounded-[10px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink"
                      >
                        <SelectValue>
                          {selectedMatter
                            ? `${selectedMatter.id} · ${
                                isAr
                                  ? selectedMatter.titleAr
                                  : selectedMatter.titleEn
                              }`
                            : isAr
                            ? "اختر القضية"
                            : "Select matter"}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {state.matters
                          .filter((matter) => !matter.trashed)
                          .map((matter) => (
                            <SelectItem key={matter.id} value={matter.id}>
                              {matter.id} ·{" "}
                              {isAr ? matter.titleAr : matter.titleEn}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  );
                }}
              />
            </J2FormField>

            <J2FormField
              id="inv-amount"
              label={isAr ? "المبلغ (ريال سعودي)" : "Amount (SAR)"}
              error={errors.amount?.message}
              hint={
                isAr
                  ? "الحد الأدنى 100 ر.س"
                  : "Minimum SAR 100"
              }
            >
              <J2Input
                id="inv-amount"
                type="number"
                min={100}
                max={1000000}
                dir="ltr"
                hasError={Boolean(errors.amount)}
                {...register("amount", { valueAsNumber: true })}
              />
            </J2FormField>

            <DialogFooter className="mt-2 flex gap-[8px]">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm" disabled={isSubmitting}>
                {isAr ? "حفظ وإصدار" : "Issue"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </WorkspaceShell>
  );
}
