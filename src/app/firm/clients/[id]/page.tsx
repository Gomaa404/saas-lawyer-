"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2Button,
  J2HeroBanner,
  J2KpiCard,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import { Switch } from "@/components/ui/switch";
import {
  BriefcaseIcon,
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
        <div className="flex flex-col items-center justify-center gap-[12px] rounded-[16px] border border-line bg-surface p-[32px] text-center">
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

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <p className="text-[13px] font-bold text-j2-muted">
          {isAr ? "صفحة الموكل · ملفات القضايا" : "Client file · Matters & docs"}
        </p>
        <Link href="/firm/clients">
          <J2Button type="button">
            {isAr ? "رجوع للموكلين" : "Back to clients"}
          </J2Button>
        </Link>
      </div>

      <J2HeroBanner
        tone="firm"
        eyebrow={`CLIENTS / ${client.id}`}
        title={isAr ? client.nameAr : client.nameEn}
        subtitle={
          isAr
            ? `${client.kindAr} · ${state.firmProfile.nameAr}`
            : `${client.kindEn} · ${state.firmProfile.nameEn}`
        }
        action={
          <J2Status tone={isActive ? "positive" : "neutral"}>
            {isActive
              ? isAr
                ? "نشط"
                : "Active"
              : isAr
              ? "غير نشط"
              : "Inactive"}
          </J2Status>
        }
      />

      <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
        <J2KpiCard
          label={isAr ? "القضايا المرتبطة" : "Linked matters"}
          value={String(clientMatters.length)}
          subtext={isAr ? "قضايا مسجلة باسم الموكل" : "Active cases for this client"}
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "الجلسات المرتبطة" : "Linked hearings"}
          value={String(clientHearings.length)}
          subtext={isAr ? "مواعيد المحاكم القادمة" : "Court sessions"}
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "المستندات" : "Documents"}
          value={String(clientDocuments.length)}
          subtext={isAr ? "مرفقات ومذكرات القضايا" : "Case files & briefs"}
          icon={<FileTextIcon className="size-[18px]" />}
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-[12px] lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-[14px]">
          {/* Client Matters */}
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex items-center justify-between gap-[8px]">
              <h2 className="text-[19px] font-bold text-ink">
                {isAr ? "قضايا الموكل" : "Client matters"}
              </h2>
              <Link href="/firm/matters">
                <J2Button type="button">
                  {isAr ? "كل القضايا" : "All matters"}
                </J2Button>
              </Link>
            </div>

            {clientMatters.length === 0 ? (
              <div className="rounded-[12px] border border-dashed border-line bg-raised p-[20px] text-center text-[13px] text-j2-muted">
                {isAr
                  ? "لا توجد قضايا مسجلة حاليًا لهذا الموكل."
                  : "No active matters recorded for this client yet."}
              </div>
            ) : (
              <div className="flex flex-col gap-[8px]">
                {clientMatters.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[12px]"
                  >
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[15px] font-bold text-ink">
                        {isAr ? m.titleAr : m.titleEn}
                      </span>
                      <span className="text-[12px] text-j2-muted">
                        <span dir="ltr" className="font-latin">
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
                        <J2Button type="button" j2Variant="firm">
                          {isAr ? "فتح القضية" : "Open matter"}
                        </J2Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Client Hearings & Documents */}
          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
            <div className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[18px]">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-ink">
                  {isAr ? "الجلسات المرتبطة" : "Hearings"}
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
                clientHearings.map((h) => (
                  <div
                    key={h.id}
                    className="flex flex-col gap-[2px] rounded-[10px] bg-raised px-[12px] py-[8px]"
                  >
                    <span className="text-[13px] font-bold text-ink">
                      {isAr ? h.titleAr : h.titleEn}
                    </span>
                    <span dir="ltr" className="font-latin w-fit text-[11px] text-j2-muted">
                      {h.dateTime} · {h.matterId}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[18px]">
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-ink">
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
                clientDocuments.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between gap-[8px] rounded-[10px] bg-raised px-[12px] py-[8px]"
                  >
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[13px] font-bold text-ink">
                        {isAr ? d.titleAr : d.titleEn}
                      </span>
                      <span dir="ltr" className="font-latin w-fit text-[11px] text-j2-muted">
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
                ))
              )}
            </div>
          </div>
        </div>

        {/* Side Column: Status Toggle & Assigned Lawyers */}
        <div className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[20px]">
            <h3 className="text-[17px] font-bold text-ink">
              {isAr ? "حالة الموكل عند المحامي" : "Client status"}
            </h3>
            <p className="text-[13px] leading-[19px] text-j2-muted">
              {isAr
                ? "بيانات الموكل وملفاته تُدار بالكامل داخل مكتب المحاماة ومن خلال المحامي المسؤول."
                : "Client records and files are managed strictly within the firm by assigned lawyers."}
            </p>
            <div className="flex items-center justify-between rounded-[12px] border border-line bg-surface px-[12px] py-[10px]">
              <span className="text-[13px] font-bold text-ink">
                {isActive
                  ? isAr
                    ? "الحالة: نشط"
                    : "Status: Active"
                  : isAr
                  ? "الحالة: غير نشط"
                  : "Status: Inactive"}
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
          </div>

          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex items-center gap-[6px]">
              <ScaleIcon className="size-4 text-identity-accent" />
              <h3 className="text-[17px] font-bold text-ink">
                {isAr ? "المحامون المسؤولون" : "Assigned attorneys"}
              </h3>
            </div>
            {assignedLawyers.length === 0 ? (
              <p className="text-[13px] text-j2-muted">
                {isAr
                  ? "لم يُسند محامٍ بعد لقضايا هذا الموكل."
                  : "No attorneys assigned yet."}
              </p>
            ) : (
              <div className="flex flex-col gap-[8px]">
                {assignedLawyers.map((lw) => (
                  <Link
                    key={lw.id}
                    href={`/firm/lawyers/${lw.id}`}
                    className="flex items-center justify-between rounded-[10px] border border-line/70 bg-raised px-[12px] py-[8px] transition-colors hover:bg-identity-tint/40"
                  >
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-ink">
                        {isAr ? lw.nameAr : lw.nameEn}
                      </span>
                      <span className="text-[11px] text-j2-muted">
                        {isAr ? lw.roleTitleAr : lw.roleTitleEn}
                      </span>
                    </div>
                    <J2Status tone="neutral">
                      {isAr ? lw.badgeAr : lw.badgeEn}
                    </J2Status>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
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
