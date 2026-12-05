"use client";

import React, { useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import {
  J2KpiCard,
  J2PageHeader,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  ActivityIcon,
  BriefcaseIcon,
  CalendarClockIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "lucide-react";

type AuditCategory = "all" | "matters" | "hearings" | "team";

export default function FirmAuditLogPage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [filter, setFilter] = useState<AuditCategory>("all");
  const [search, setSearch] = useState("");

  const entries = useMemo(() => {
    const matterEvents = state.matters.slice(0, 3).map((m, idx) => ({
      id: `aud-m-${m.id}`,
      category: "matters" as const,
      titleAr: `تحديث ملف القضية ${m.id} (${m.titleAr})`,
      titleEn: `Updated matter ${m.id} (${m.titleEn})`,
      actorAr: m.lawyerAr,
      actorEn: m.lawyerEn,
      time: idx === 0 ? "10:42 AM" : idx === 1 ? "09:15 AM" : "Yesterday",
    }));

    const hearingEvents = state.hearings.slice(0, 2).map((h) => ({
      id: `aud-h-${h.id}`,
      category: "hearings" as const,
      titleAr: `جدولة وتأكيد ${h.titleAr} (${h.courtAr})`,
      titleEn: `Scheduled ${h.titleEn} (${h.courtEn})`,
      actorAr: state.ownerName || "سارة الرشيد",
      actorEn: state.ownerName || "Sara Al-Rashid",
      time: h.dateTime,
    }));

    const teamEvents = [
      {
        id: "aud-t-perms",
        category: "team" as const,
        titleAr: state.firmPermissions.staffUpdateHearings
          ? "تفعيل صلاحية تحديث الجلسات لطاقم المكتب"
          : "تقييد تحديث الجلسات للمحامين فقط",
        titleEn: state.firmPermissions.staffUpdateHearings
          ? "Enabled staff hearing updates permission"
          : "Restricted hearing updates to lawyers",
        actorAr: state.ownerName || "سارة الرشيد",
        actorEn: state.ownerName || "Sara Al-Rashid",
        time: "Today",
      },
      {
        id: "aud-t-brand",
        category: "team" as const,
        titleAr: `تحديث إعدادات هوية ${state.firmProfile.nameAr}`,
        titleEn: `Updated brand identity for ${state.firmProfile.nameEn}`,
        actorAr: state.ownerName || "سارة الرشيد",
        actorEn: state.ownerName || "Sara Al-Rashid",
        time: "22 Oct",
      },
    ];

    return [...matterEvents, ...hearingEvents, ...teamEvents];
  }, [
    state.matters,
    state.hearings,
    state.firmPermissions.staffUpdateHearings,
    state.ownerName,
    state.firmProfile.nameAr,
    state.firmProfile.nameEn,
  ]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((item) => {
      if (filter !== "all" && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.titleAr.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.actorAr.toLowerCase().includes(q)
      );
    });
  }, [entries, filter, search]);

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <J2PageHeader
        title={isAr ? "سجل النشاط والرقابة" : "Firm activity & audit log"}
        subtitle={
          isAr
            ? `تتبّع فوري لجميع التعديلات على القضايا، الجلسات، والصلاحيات في ${state.firmProfile.nameAr}.`
            : `Real-time operational audit history inside ${state.firmProfile.nameEn}.`
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "أحداث مسجلة" : "Recorded events"}
          value={String(entries.length)}
          icon={<ActivityIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "تحديثات القضايا" : "Matter changes"}
          value={String(entries.filter((e) => e.category === "matters").length)}
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "أحداث الفريق" : "Governance events"}
          value={String(entries.filter((e) => e.category === "team").length)}
          icon={<ShieldCheckIcon className="size-[18px]" />}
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
                isAr ? "ابحث في السجل أو باسم المنفّذ..." : "Search log or actor..."
              }
              className="h-[38px] w-full rounded-[10px] border border-line bg-raised ps-9 pe-3 text-[13px] text-ink focus:border-identity-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-[6px]">
            {(
              [
                { key: "all", ar: "الكل", en: "All" },
                { key: "matters", ar: "القضايا", en: "Matters" },
                { key: "hearings", ar: "الجلسات", en: "Hearings" },
                { key: "team", ar: "الصلاحيات والهوية", en: "Governance" },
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
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-[10px] py-[13px]"
            >
              <div className="flex items-start gap-[10px]">
                <span className="mt-0.5 flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-identity-tint text-identity-accent">
                  {item.category === "hearings" ? (
                    <CalendarClockIcon className="size-4" />
                  ) : (
                    <ActivityIcon className="size-4" />
                  )}
                </span>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-bold text-ink">
                    {isAr ? item.titleAr : item.titleEn}
                  </span>
                  <span className="text-[12px] text-j2-muted">
                    {isAr ? "بواسطة:" : "By:"}{" "}
                    {isAr ? item.actorAr : item.actorEn}
                  </span>
                </div>
              </div>
              <J2Status tone="neutral" className="font-latin">
                {item.time}
              </J2Status>
            </div>
          ))}
        </div>
      </section>
    </WorkspaceShell>
  );
}
