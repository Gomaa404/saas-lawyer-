"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2Button,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { Switch } from "@/components/ui/switch";
import {
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  FileTextIcon,
  ScaleIcon,
} from "lucide-react";
import { toast } from "sonner";

function ClientProfileContent() {
  const params = useParams<{ id: string }>();
  const { state, hydrated, toggleClientActive } = useAppStore();
  const isAr = state.locale === "ar";

  const client = state.clients.find((c) => c.id === params.id);

  const clientMatters = useMemo(() => {
    if (!client) return [];
    return state.matters.filter(
      (m) =>
        !m.trashed &&
        (m.clientAr === client.nameAr ||
          m.clientEn === client.nameEn ||
          m.clientAr === client.nameEn)
    );
  }, [client, state.matters]);

  const matterIds = useMemo(
    () => new Set(clientMatters.map((m) => m.id)),
    [clientMatters]
  );

  const clientHearings = useMemo(
    () => state.hearings.filter((h) => matterIds.has(h.matterId)),
    [state.hearings, matterIds]
  );

  const clientDocuments = useMemo(
    () => state.documents.filter((d) => matterIds.has(d.matterId)),
    [state.documents, matterIds]
  );

  const assignedLawyers = useMemo(() => {
    const names = new Set(clientMatters.map((m) => m.lawyerAr));
    return state.lawyers.filter(
      (l) => names.has(l.nameAr) || names.has(l.nameEn)
    );
  }, [clientMatters, state.lawyers]);

  if (!hydrated) {
    return (
      <WorkspaceShell mode="firm" useFirmBrandTitle>
        <WorkspaceSkeleton variant="dashboard" rows={3} />
      </WorkspaceShell>
    );
  }

  if (!client) {
    return (
      <WorkspaceShell mode="firm" useFirmBrandTitle>
        <div className="flex flex-col items-center justify-center gap-[12px] rounded-[18px] border border-line bg-surface p-[36px] text-center">
          <h1 className="text-[22px] font-bold text-ink">
            {isAr ? "الموكل غير موجود" : "Client not found"}
          </h1>
          <p className="text-[14px] text-j2-muted">
            {isAr
              ? "ربما تم حذف هذا السجل أو تغيّر معرّفه."
              : "This client record may have been removed."}
          </p>
          <Link href="/firm/clients">
            <J2Button type="button" j2Variant="firm">
              {isAr ? "العودة إلى الموكلين" : "Back to clients"}
            </J2Button>
          </Link>
        </div>
      </WorkspaceShell>
    );
  }

  const isActive = client.status !== "inactive";
  const displayName = isAr ? client.nameAr : client.nameEn;
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      {/* Unified Client Profile Cover Header */}
      <section className="shrink-0 overflow-hidden rounded-[20px] border border-line bg-surface">
        <div className="h-[88px] w-full bg-gradient-to-l from-[#092b26] via-[#0f5147] to-[#092b26]" />

        <div className="relative z-10 px-[28px] pb-[22px] pt-[14px] max-sm:px-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-[16px]">
            <div className="flex flex-wrap items-center gap-[14px]">
              <div className="-mt-[46px] flex size-[72px] shrink-0 items-center justify-center rounded-[18px] bg-identity-accent text-[22px] font-bold text-identity-on-accent ring-4 ring-surface shadow-md">
                {initials || <Building2Icon className="size-7" />}
              </div>
              <div className="flex flex-col gap-[3px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <h1 className="text-[24px] font-bold text-ink">
                    {displayName}
                  </h1>
                  <J2Status tone={isActive ? "positive" : "neutral"}>
                    {isActive
                      ? isAr
                        ? "نشط"
                        : "Active"
                      : isAr
                      ? "غير نشط"
                      : "Inactive"}
                  </J2Status>
                </div>
                <p className="text-[13px] text-j2-muted">
                  <span dir="ltr" className="font-latin font-bold">
                    {client.id}
                  </span>{" "}
                  · {isAr ? client.kindAr : client.kindEn} ·{" "}
                  {isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[10px]">
              <div className="flex items-center gap-[10px] rounded-full border border-line bg-raised/70 px-[12px] py-[6px]">
                <span className="text-[12px] font-bold text-ink">
                  {isAr ? "تفعيل الملف" : "Active"}
                </span>
                <Switch
                  checked={isActive}
                  onCheckedChange={() => {
                    toggleClientActive(client.id);
                    toast.success(
                      isActive
                        ? isAr
                          ? `تم إيقاف نشاط ${client.nameAr}`
                          : `Marked ${client.nameEn} inactive`
                        : isAr
                        ? `تم تفعيل ${client.nameAr}`
                        : `Activated ${client.nameEn}`
                    );
                  }}
                  aria-label={isAr ? "تبديل حالة الموكل" : "Toggle client status"}
                />
              </div>

              <Link href="/firm/clients">
                <J2Button type="button">
                  {isAr ? "رجوع للموكلين" : "Back to clients"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Horizontal Stat Strip (Hairline Dividers, Zero Nested Cards) */}
      <section className="grid shrink-0 grid-cols-1 divide-y divide-line overflow-hidden rounded-[18px] border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
        {[
          {
            label: isAr ? "القضايا المرتبطة" : "Linked matters",
            value: String(clientMatters.length),
            sub: isAr ? "مسجلة باسم الموكل" : "Under this client",
            icon: BriefcaseIcon,
          },
          {
            label: isAr ? "الجلسات القادمة" : "Linked hearings",
            value: String(clientHearings.length),
            sub: isAr ? "مواعيد المحاكم" : "Court calendar",
            icon: CalendarClockIcon,
          },
          {
            label: isAr ? "المستندات والملفات" : "Documents",
            value: String(clientDocuments.length),
            sub: isAr ? "مرفقات القضايا" : "Case briefs & contracts",
            icon: FileTextIcon,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-[12px] px-[22px] py-[18px]"
            >
              <div className="flex flex-col gap-[2px]">
                <span className="text-[12.5px] font-bold text-j2-muted">
                  {stat.label}
                </span>
                <span className="font-latin text-[30px] font-bold tabular-nums leading-[1.2] text-ink">
                  {stat.value}
                </span>
                <span className="text-[11.5px] text-j2-muted">{stat.sub}</span>
              </div>
              <span className="flex size-[40px] items-center justify-center rounded-[12px] bg-identity-tint text-identity-accent">
                <Icon className="size-5" />
              </span>
            </div>
          );
        })}
      </section>

      {/* Clean Split Content Surface */}
      <section className="grid shrink-0 grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-surface lg:grid-cols-[1.25fr_330px] lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
        {/* Main Column: Matters + Hearings + Docs */}
        <div className="flex flex-col gap-[24px] p-[24px] max-sm:p-[18px]">
          {/* Matters List */}
          <div>
            <div className="mb-[10px] flex items-center justify-between gap-[8px]">
              <h2 className="text-[18px] font-bold text-ink">
                {isAr ? "قضايا الموكل" : "Client matters"}
              </h2>
              <Link
                href="/firm/matters"
                className="text-[12.5px] font-bold text-identity-accent hover:underline"
              >
                {isAr ? "عرض سجل القضايا" : "All matters"}
              </Link>
            </div>

            {clientMatters.length === 0 ? (
              <p className="border-t border-line py-[16px] text-[13px] text-j2-muted">
                {isAr
                  ? "لا توجد قضايا مسجلة حاليًا لهذا الموكل."
                  : "No active matters recorded for this client yet."}
              </p>
            ) : (
              <div className="divide-y divide-line border-t border-line">
                {clientMatters.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-[12px] py-[13px]"
                  >
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[15px] font-bold text-ink">
                        {isAr ? m.titleAr : m.titleEn}
                      </span>
                      <span className="text-[12px] text-j2-muted">
                        <span dir="ltr" className="font-latin font-bold">
                          {m.id}
                        </span>{" "}
                        · {isAr ? m.lawyerAr : m.lawyerEn} ·{" "}
                        {isAr ? m.courtAr : m.courtEn}
                      </span>
                    </div>
                    <div className="flex items-center gap-[8px]">
                      <J2Status
                        tone={
                          m.status === "in_progress"
                            ? "positive"
                            : m.status === "scheduled"
                            ? "attention"
                            : "neutral"
                        }
                      >
                        {m.status === "in_progress"
                          ? isAr
                            ? "قيد المتابعة"
                            : "In progress"
                          : m.status === "scheduled"
                          ? isAr
                            ? "جلسة قادمة"
                            : "Scheduled"
                          : isAr
                          ? "مغلقة"
                          : "Closed"}
                      </J2Status>
                      <Link href={`/firm/matters/${m.id}`}>
                        <J2Button type="button" j2Variant="firm" className="min-h-[34px] px-[12px] py-[6px] text-[12px]">
                          {isAr ? "فتح القضية" : "Open"}
                        </J2Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hearings + Documents Side-by-Side */}
          <div className="grid grid-cols-1 gap-[24px] border-t border-line pt-[20px] md:grid-cols-2">
            <div>
              <div className="mb-[8px] flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-ink">
                  {isAr ? "الجلسات المرتبطة" : "Linked hearings"}
                </h3>
                <Link
                  href="/firm/hearings"
                  className="text-[12px] font-bold text-identity-accent hover:underline"
                >
                  {isAr ? "عرض الكل" : "View all"}
                </Link>
              </div>
              {clientHearings.length === 0 ? (
                <p className="text-[13px] text-j2-muted">
                  {isAr ? "لا توجد جلسات مجدولة" : "No scheduled hearings"}
                </p>
              ) : (
                <div className="divide-y divide-line border-t border-line">
                  {clientHearings.map((h) => (
                    <div key={h.id} className="flex flex-col gap-[2px] py-[10px]">
                      <span className="text-[13.5px] font-bold text-ink">
                        {isAr ? h.titleAr : h.titleEn}
                      </span>
                      <span
                        dir="ltr"
                        className="font-latin w-fit text-[11.5px] text-j2-muted"
                      >
                        {h.dateTime} · {h.matterId}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="mb-[8px] flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-ink">
                  {isAr ? "المستندات" : "Documents"}
                </h3>
                <Link
                  href="/firm/documents"
                  className="text-[12px] font-bold text-identity-accent hover:underline"
                >
                  {isAr ? "عرض الكل" : "View all"}
                </Link>
              </div>
              {clientDocuments.length === 0 ? (
                <p className="text-[13px] text-j2-muted">
                  {isAr ? "لا توجد مستندات مرفقة" : "No attached documents"}
                </p>
              ) : (
                <div className="divide-y divide-line border-t border-line">
                  {clientDocuments.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-[8px] py-[10px]"
                    >
                      <div className="flex flex-col gap-[1px]">
                        <span className="text-[13.5px] font-bold text-ink">
                          {isAr ? d.titleAr : d.titleEn}
                        </span>
                        <span
                          dir="ltr"
                          className="font-latin w-fit text-[11px] text-j2-muted"
                        >
                          {d.meta}
                        </span>
                      </div>
                      <J2Status
                        tone={d.status === "shared" ? "positive" : "attention"}
                      >
                        {d.status === "shared"
                          ? isAr
                            ? "معتمد"
                            : "Approved"
                          : isAr
                          ? "مراجعة"
                          : "Review"}
                      </J2Status>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Side Column: Assigned Attorneys & Scope Note */}
        <aside className="flex flex-col gap-[16px] bg-raised/35 p-[24px]">
          <div>
            <div className="flex items-center gap-[7px]">
              <ScaleIcon className="size-4 text-identity-accent" />
              <h3 className="text-[16px] font-bold text-ink">
                {isAr ? "المحامون المسؤولون" : "Assigned attorneys"}
              </h3>
            </div>
            <p className="mt-1 text-[12px] leading-[18px] text-j2-muted">
              {isAr
                ? "بيانات الموكل وملفاته تُدار بالكامل داخل مكتب المحاماة ومن خلال المحامي المسؤول."
                : "Managed strictly inside the firm by assigned counsel."}
            </p>
          </div>

          {assignedLawyers.length === 0 ? (
            <p className="border-t border-line pt-[12px] text-[13px] text-j2-muted">
              {isAr ? "لم يُسند محامٍ بعد لقضايا هذا الموكل." : "No attorneys assigned yet."}
            </p>
          ) : (
            <div className="divide-y divide-line border-t border-line">
              {assignedLawyers.map((lw) => (
                <Link
                  key={lw.id}
                  href={`/firm/lawyers/${lw.id}`}
                  className="flex items-center justify-between gap-[10px] py-[12px] transition-colors hover:text-identity-accent"
                >
                  <div className="flex items-center gap-[10px]">
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-identity-tint text-[11px] font-bold text-identity-accent">
                      {(isAr ? lw.nameAr : lw.nameEn).slice(0, 2)}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[13.5px] font-bold text-ink">
                        {isAr ? lw.nameAr : lw.nameEn}
                      </span>
                      <span className="text-[11.5px] text-j2-muted">
                        {isAr ? lw.roleTitleAr : lw.roleTitleEn}
                      </span>
                    </div>
                  </div>
                  <J2Status tone="neutral">
                    {isAr ? lw.badgeAr : lw.badgeEn}
                  </J2Status>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </section>
    </WorkspaceShell>
  );
}

export default function ClientDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-[24px]">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </div>
      }
    >
      <ClientProfileContent />
    </Suspense>
  );
}
