"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { FirmPlanKey, useAppStore } from "@/lib/store";
import { J2Button, J2Price } from "@/components/shared/Jam3takPrimitives";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  BriefcaseIcon,
  ChevronDownIcon,
  CrownIcon,
  FileTextIcon,
  ScaleIcon,
  UsersIcon,
} from "lucide-react";

interface PlanQuotaSpec {
  nameAr: string;
  nameEn: string;
  cycleAr: string;
  cycleEn: string;
  daysLeft: number;
  maxMatters: number;
  maxLawyers: number;
  maxClients: number;
  maxDocs: number;
}

const PLAN_SPECS: Record<FirmPlanKey, PlanQuotaSpec> = {
  free: {
    nameAr: "المجانية",
    nameEn: "Free",
    cycleAr: "تجريبية",
    cycleEn: "Trial",
    daysLeft: 14,
    maxMatters: 20,
    maxLawyers: 5,
    maxClients: 15,
    maxDocs: 40,
  },
  essential: {
    nameAr: "الأساسية",
    nameEn: "Essential",
    cycleAr: "شهرية",
    cycleEn: "Monthly",
    daysLeft: 21,
    maxMatters: 50,
    maxLawyers: 3,
    maxClients: 50,
    maxDocs: 150,
  },
  professional: {
    nameAr: "الاحترافية",
    nameEn: "Professional",
    cycleAr: "شهرية",
    cycleEn: "Monthly",
    daysLeft: 26,
    maxMatters: 200,
    maxLawyers: 12,
    maxClients: 200,
    maxDocs: 600,
  },
  custom: {
    nameAr: "المؤسسات",
    nameEn: "Enterprise",
    cycleAr: "سنوية مخصصة",
    cycleEn: "Custom annual",
    daysLeft: 180,
    maxMatters: 500,
    maxLawyers: 50,
    maxClients: 500,
    maxDocs: 2000,
  },
};

export function PlanQuotaPopover({ isAr }: { isAr: boolean }) {
  const { state } = useAppStore();
  const [open, setOpen] = useState(false);

  const planKey = state.firmProfile.plan;
  const spec = PLAN_SPECS[planKey] ?? PLAN_SPECS.free;

  const activeMattersCount = useMemo(
    () => state.matters.filter((m) => !m.trashed).length,
    [state.matters]
  );
  const lawyersCount = state.lawyers.length;
  const clientsCount = state.clients.length;
  const docsCount = state.documents.length;

  const mattersRemaining = Math.max(spec.maxMatters - activeMattersCount, 0);

  const planMonthlyPrice =
    planKey === "essential"
      ? state.publishedPrices.essential
      : planKey === "professional"
      ? state.publishedPrices.professional
      : 0;

  const quotaRows = [
    {
      id: "matters",
      label: isAr ? "القضايا المسجلة" : "Matters",
      used: activeMattersCount,
      limit: spec.maxMatters,
      unitAr: "قضية",
      unitEn: "matters",
      icon: BriefcaseIcon,
    },
    {
      id: "lawyers",
      label: isAr ? "مقاعد المحامين" : "Attorney seats",
      used: lawyersCount,
      limit: spec.maxLawyers,
      unitAr: "مقعد",
      unitEn: "seats",
      icon: ScaleIcon,
    },
    {
      id: "clients",
      label: isAr ? "سجل الموكلين" : "Clients",
      used: clientsCount,
      limit: spec.maxClients,
      unitAr: "موكل",
      unitEn: "clients",
      icon: UsersIcon,
    },
    {
      id: "docs",
      label: isAr ? "المستندات" : "Documents",
      used: docsCount,
      limit: spec.maxDocs,
      unitAr: "ملف",
      unitEn: "files",
      icon: FileTextIcon,
    },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-testid="plan-quota-trigger"
            aria-label={
              isAr
                ? `تفاصيل الباقة الحالية: ${spec.nameAr}`
                : `Current plan usage: ${spec.nameEn}`
            }
            className={cn(
              "hidden cursor-pointer items-center gap-[7px] rounded-[10px] border px-[10px] py-[5px] transition-colors sm:flex",
              open
                ? "border-identity-accent/45 bg-identity-tint/50 text-ink ring-2 ring-identity-accent/15"
                : "border-line bg-raised/70 text-ink hover:border-identity-accent/35 hover:bg-raised"
            )}
          />
        }
      >
        <CrownIcon className="size-[14px] shrink-0 text-identity-accent" />
        <span className="text-[12px] font-bold leading-[18px] text-ink">
          {isAr ? `الباقة: ${spec.nameAr}` : `Plan: ${spec.nameEn}`}
        </span>
        <span className="text-line">·</span>
        <span className="text-[11px] font-bold text-identity-accent">
          {isAr ? `متبقٍ ${mattersRemaining}` : `${mattersRemaining} left`}
        </span>
        <ChevronDownIcon
          className={cn(
            "size-3.5 text-j2-muted transition-transform duration-150",
            open && "rotate-180 text-ink"
          )}
        />
      </PopoverTrigger>

      <PopoverContent
        align={isAr ? "start" : "end"}
        className="w-[346px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[20px] border border-line bg-surface p-0 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-[10px] border-b border-line bg-identity-tint/45 px-[16px] py-[12px]">
          <div className="flex items-center gap-[9px]">
            <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[10px] bg-identity-accent text-identity-on-accent">
              <CrownIcon className="size-4" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-ink">
                {isAr ? `الباقة ${spec.nameAr}` : `${spec.nameEn} Plan`}
              </p>
              <p className="text-[11px] text-j2-muted">
                {isAr
                  ? `متبقٍ ${spec.daysLeft} يومًا (${spec.cycleAr})`
                  : `${spec.daysLeft} days left · ${spec.cycleEn}`}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-surface px-[10px] py-[4px] text-[11px] font-bold text-identity-accent ring-1 ring-identity-accent/25">
            {planKey === "custom" ? (
              isAr ? (
                "مخصصة"
              ) : (
                "Custom"
              )
            ) : planKey === "free" ? (
              isAr ? (
                "مجانية"
              ) : (
                "Free"
              )
            ) : (
              <span className="inline-flex items-center gap-[3px]">
                <J2Price
                  amount={planMonthlyPrice}
                  isAr={isAr}
                  iconClassName="size-[11px]"
                />
                <span>{isAr ? "/ش" : "/mo"}</span>
              </span>
            )}
          </span>
        </div>

        {/* Live Quota Progress Bars */}
        <div className="flex flex-col gap-[12px] p-[16px]">
          {quotaRows.map((row) => {
            const Icon = row.icon;
            const remaining = Math.max(row.limit - row.used, 0);
            const pct = Math.min(
              Math.round((row.used / Math.max(row.limit, 1)) * 100),
              100
            );
            const isNearLimit = pct >= 80;
            const isFull = remaining === 0;

            return (
              <div key={row.id} className="flex flex-col gap-[5px]">
                <div className="flex items-center justify-between gap-[8px] text-[12px]">
                  <span className="flex items-center gap-[6px] font-bold text-ink">
                    <Icon className="size-3.5 text-j2-muted" />
                    <span>{row.label}</span>
                  </span>
                  <div className="flex items-center gap-[6px]">
                    <span className="font-latin text-[11px] font-bold text-j2-muted">
                      {row.used} / {row.limit}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-[7px] py-[1px] text-[10px] font-bold",
                        isFull
                          ? "bg-critical/12 text-critical"
                          : isNearLimit
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          : "bg-identity-tint text-identity-accent"
                      )}
                    >
                      {isAr
                        ? `متبقٍ ${remaining} ${row.unitAr}`
                        : `${remaining} left`}
                    </span>
                  </div>
                </div>
                <div className="h-[7px] w-full overflow-hidden rounded-full bg-raised">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      isFull
                        ? "bg-critical"
                        : isNearLimit
                        ? "bg-amber-500"
                        : "bg-identity-accent"
                    )}
                    style={{ width: `${Math.max(pct, 6)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-[8px] border-t border-line bg-raised/60 px-[14px] py-[10px]">
          <Link
            href="/firm/billing"
            onClick={() => setOpen(false)}
            className="flex-1"
          >
            <J2Button
              type="button"
              j2Variant="firm"
              className="w-full justify-center py-[7px] text-[12px]"
            >
              {isAr ? "إدارة وترقية الباقة" : "Manage & upgrade"}
            </J2Button>
          </Link>
          <Link href="/pricing" onClick={() => setOpen(false)}>
            <J2Button type="button" className="py-[7px] text-[12px]">
              {isAr ? "الباقات" : "Plans"}
            </J2Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}
