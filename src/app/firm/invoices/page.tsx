"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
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

export default function FirmInvoicesPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [invoices, setInvoices] = useState<FirmInvoiceItem[]>(INITIAL_INVOICES);
  const [filter, setFilter] = useState<"all" | "paid" | "pending">("all");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const [newClientName, setNewClientName] = useState(
    state.clients[0]?.nameAr ?? "شركة مدار للتجارة"
  );
  const [newMatterId, setNewMatterId] = useState(
    state.matters[0]?.id ?? "C-2418"
  );
  const [newAmount, setNewAmount] = useState("6500");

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

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Math.max(Number(newAmount) || 0, 100);
    const id = `INV-${nextInvNum++}`;
    const matchedClient = state.clients.find(
      (c) => c.nameAr === newClientName || c.nameEn === newClientName
    );
    setInvoices((prev) => [
      {
        id,
        clientAr: matchedClient?.nameAr ?? newClientName,
        clientEn: matchedClient?.nameEn ?? newClientName,
        matterId: newMatterId,
        amount: numericAmount,
        status: "pending",
        dueDate: "15 Nov 2026",
      },
      ...prev,
    ]);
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

          <form onSubmit={handleCreate} className="flex flex-col gap-[12px]">
            <J2FormField id="inv-client" label={isAr ? "الموكل" : "Client"}>
              <Select
                value={newClientName}
                onValueChange={(v) => v && setNewClientName(v)}
              >
                <SelectTrigger className="h-[40px] w-full rounded-[10px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink">
                  <SelectValue>{newClientName}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {state.clients.map((c) => (
                    <SelectItem key={c.id} value={isAr ? c.nameAr : c.nameEn}>
                      {isAr ? c.nameAr : c.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </J2FormField>

            <J2FormField id="inv-matter" label={isAr ? "القضية" : "Matter"}>
              <Select
                value={newMatterId}
                onValueChange={(v) => v && setNewMatterId(v)}
              >
                <SelectTrigger className="h-[40px] w-full rounded-[10px] border border-line bg-raised px-[12px] text-[13px] font-bold text-ink">
                  <SelectValue>{newMatterId}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {state.matters.filter((m) => !m.trashed).map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      {m.id} · {isAr ? m.titleAr : m.titleEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </J2FormField>

            <J2FormField
              id="inv-amount"
              label={isAr ? "المبلغ (ريال سعودي)" : "Amount (SAR)"}
            >
              <J2Input
                id="inv-amount"
                type="number"
                dir="ltr"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
              />
            </J2FormField>

            <DialogFooter className="mt-2 flex gap-[8px]">
              <J2Button type="button" onClick={() => setDialogOpen(false)}>
                {isAr ? "إلغاء" : "Cancel"}
              </J2Button>
              <J2Button type="submit" j2Variant="firm">
                {isAr ? "حفظ وإصدار" : "Issue"}
              </J2Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </WorkspaceShell>
  );
}
