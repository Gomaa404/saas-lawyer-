"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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

function LawyerProfileContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { state, hydrated, toggleLawyerActive, setActiveLawyerId, setRole } =
    useAppStore();
  const isAr = state.locale === "ar";

  const lawyer =
    state.lawyers.find((l) => l.id === params.id) ?? state.lawyers[0];

  const lawyerMatters = useMemo(() => {
    if (!lawyer) return [];
    return state.matters.filter(
      (m) =>
        !m.trashed &&
        (m.lawyerAr === lawyer.nameAr || m.lawyerEn === lawyer.nameEn)
    );
  }, [lawyer, state.matters]);

  const matterIds = useMemo(
    () => new Set(lawyerMatters.map((m) => m.id)),
    [lawyerMatters]
  );

  const lawyerClients = useMemo(() => {
    const byKey = new Map<
      string,
      {
        key: string;
        directoryId?: string;
        nameAr: string;
        nameEn: string;
        kindAr: string;
        kindEn: string;
        status: "active" | "inactive";
        matterCount: number;
        firstMatterId: string;
      }
    >();

    for (const m of lawyerMatters) {
      const directoryMatch = state.clients.find(
        (c) =>
          c.nameAr === m.clientAr ||
          c.nameEn === m.clientEn ||
          c.nameAr === m.clientEn
      );
      const key = directoryMatch?.id ?? m.clientAr;
      const existing = byKey.get(key);
      if (existing) {
        existing.matterCount += 1;
      } else {
        byKey.set(key, {
          key,
          directoryId: directoryMatch?.id,
          nameAr: directoryMatch?.nameAr ?? m.clientAr,
          nameEn: directoryMatch?.nameEn ?? m.clientEn,
          kindAr: directoryMatch?.kindAr ?? "موكل قضية",
          kindEn: directoryMatch?.kindEn ?? "Matter client",
          status: directoryMatch?.status === "inactive" ? "inactive" : "active",
          matterCount: 1,
          firstMatterId: m.id,
        });
      }
    }
    return Array.from(byKey.values());
  }, [lawyerMatters, state.clients]);

  const lawyerHearings = useMemo(
    () => state.hearings.filter((h) => matterIds.has(h.matterId)),
    [state.hearings, matterIds]
  );

  const lawyerDocuments = useMemo(
    () => state.documents.filter((d) => matterIds.has(d.matterId)),
    [state.documents, matterIds]
  );

  if (!hydrated || !lawyer) {
    return (
      <WorkspaceShell mode="firm" useFirmBrandTitle>
        <WorkspaceSkeleton variant="dashboard" rows={3} />
      </WorkspaceShell>
    );
  }

  const isActive = (lawyer.status ?? "active") === "active";
  const displayName = isAr ? lawyer.nameAr : lawyer.nameEn;
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      {/* Unified Attorney Cover + Avatar Header */}
      <section className="shrink-0 overflow-hidden rounded-[20px] border border-line bg-surface">
        <div className="h-[88px] w-full bg-gradient-to-l from-[#092b26] via-[#0f5147] to-[#092b26]" />

        <div className="relative z-10 px-[28px] pb-[22px] pt-[14px] max-sm:px-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-[16px]">
            <div className="flex flex-wrap items-center gap-[14px]">
              <div className="-mt-[48px] flex size-[74px] shrink-0 items-center justify-center rounded-full bg-identity-accent text-[22px] font-bold text-identity-on-accent ring-4 ring-surface shadow-md">
                {initials || <ScaleIcon className="size-7" />}
              </div>
              <div className="flex flex-col gap-[3px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <h1 className="text-[24px] font-bold text-ink">
                    {displayName}
                  </h1>
                  <J2Status
                    tone={
                      lawyer.isCurrentUser
                        ? "positive"
                        : isActive
                        ? "positive"
                        : "neutral"
                    }
                  >
                    {lawyer.isCurrentUser
                      ? isAr
                        ? "محمي · نشط"
                        : "Protected · Active"
                      : isActive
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
                    {lawyer.id}
                  </span>{" "}
                  · {isAr ? lawyer.roleTitleAr : lawyer.roleTitleEn} ·{" "}
                  {isAr ? state.firmProfile.nameAr : state.firmProfile.nameEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[8px]">
              <J2Button
                type="button"
                j2Variant="firm"
                onClick={() => {
                  setActiveLawyerId(lawyer.id);
                  setRole("lawyer");
                  router.push(`/lawyer?id=${lawyer.id}`);
                }}
              >
                {isAr ? "فتح مساحة المحامي المستقلة" : "Open lawyer workspace"}
              </J2Button>
              <Link href="/firm/lawyers">
                <J2Button type="button">
                  {isAr ? "رجوع للمحامين" : "Back to lawyers"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Horizontal Stat Strip */}
      <section className="grid shrink-0 grid-cols-1 divide-y divide-line overflow-hidden rounded-[18px] border border-line bg-surface sm:grid-cols-2 xl:grid-cols-4 xl:divide-x xl:divide-y-0 rtl:xl:divide-x-reverse">
        {[
          {
            label: isAr ? "القضايا المسندة" : "Assigned matters",
            value: String(lawyerMatters.length),
            sub: isAr ? "ضمن المكتب الحالي" : "In this firm",
            icon: BriefcaseIcon,
          },
          {
            label: isAr ? "موكلو المحامي" : "Assigned clients",
            value: String(lawyerClients.length),
            sub: isAr ? "مرتبطون بقضاياه" : "Linked via matters",
            icon: Building2Icon,
          },
          {
            label: isAr ? "الجلسات" : "Hearings",
            value: String(lawyerHearings.length),
            sub:
              (isAr ? lawyer.nextHearingAr : lawyer.nextHearingEn) ??
              (isAr ? "جدول الجلسات" : "Court calendar"),
            icon: CalendarClockIcon,
          },
          {
            label: isAr ? "المستندات" : "Documents",
            value: String(lawyerDocuments.length),
            sub: isAr ? "مرفقات القضايا" : "Matter files",
            icon: FileTextIcon,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-[10px] px-[20px] py-[16px]"
            >
              <div className="flex flex-col gap-[2px]">
                <span className="text-[12px] font-bold text-j2-muted">
                  {stat.label}
                </span>
                <span className="font-latin text-[28px] font-bold tabular-nums leading-[1.2] text-ink">
                  {stat.value}
                </span>
                <span className="text-[11px] text-j2-muted">{stat.sub}</span>
              </div>
              <span className="flex size-[38px] items-center justify-center rounded-[11px] bg-identity-tint text-identity-accent">
                <Icon className="size-4.5" />
              </span>
            </div>
          );
        })}
      </section>

      {/* Clean Split Content Surface (Hairline Dividers) */}
      <section className="grid shrink-0 grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-surface lg:grid-cols-[1.25fr_330px] lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
        <div className="flex flex-col gap-[24px] p-[24px] max-sm:p-[18px]">
          <div>
            <div className="mb-[10px] flex items-center justify-between gap-[8px]">
              <h2 className="text-[18px] font-bold text-ink">
                {isAr ? "قضايا المحامي" : "Assigned matters"}
              </h2>
              <Link
                href="/firm/matters"
                className="text-[12.5px] font-bold text-identity-accent hover:underline"
              >
                {isAr ? "عرض كل القضايا" : "View matters"}
              </Link>
            </div>

            {lawyerMatters.length === 0 ? (
              <p className="border-t border-line py-[16px] text-[13px] text-j2-muted">
                {isAr
                  ? "لا توجد قضايا مسندة لهذا المحامي حاليًا."
                  : "No matters currently assigned to this attorney."}
              </p>
            ) : (
              <div className="divide-y divide-line border-t border-line">
                {lawyerMatters.map((m) => (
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
                        · {isAr ? m.clientAr : m.clientEn} ·{" "}
                        {isAr ? m.courtAr : m.courtEn}
                      </span>
                    </div>
                    <Link href={`/firm/matters/${m.id}`}>
                      <J2Button type="button" j2Variant="firm" className="min-h-[34px] px-[12px] py-[6px] text-[12px]">
                        {isAr ? "افتح ملف القضية" : "Open matter"}
                      </J2Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-line pt-[20px]">
            <div className="mb-[10px] flex items-center justify-between gap-[8px]">
              <h2 className="text-[18px] font-bold text-ink">
                {isAr ? "الموكلون المرتبطون بالمحامي" : "Lawyer's clients"}
              </h2>
              <Link
                href="/firm/clients"
                className="text-[12.5px] font-bold text-identity-accent hover:underline"
              >
                {isAr ? "دليل الموكلين" : "All clients"}
              </Link>
            </div>

            {lawyerClients.length === 0 ? (
              <p className="border-t border-line py-[14px] text-[13px] text-j2-muted">
                {isAr
                  ? "لا يوجد موكلون مرتبطون بقضايا هذا المحامي حاليًا."
                  : "No clients linked to this lawyer's matters yet."}
              </p>
            ) : (
              <div className="divide-y divide-line border-t border-line">
                {lawyerClients.map((cl) => (
                  <Link
                    key={cl.key}
                    href={
                      cl.directoryId
                        ? `/firm/clients/${cl.directoryId}`
                        : `/firm/matters/${cl.firstMatterId}`
                    }
                    className="flex items-center justify-between py-[12px] transition-colors hover:text-identity-accent"
                  >
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold text-ink">
                        {isAr ? cl.nameAr : cl.nameEn}
                      </span>
                      <span className="text-[12px] text-j2-muted">
                        {isAr ? cl.kindAr : cl.kindEn} ·{" "}
                        {isAr
                          ? `${cl.matterCount} قضايا`
                          : `${cl.matterCount} matter(s)`}
                      </span>
                    </div>
                    <J2Status
                      tone={cl.status === "inactive" ? "neutral" : "positive"}
                    >
                      {cl.status === "inactive"
                        ? isAr
                          ? "غير نشط"
                          : "Inactive"
                        : isAr
                        ? "نشط"
                        : "Active"}
                    </J2Status>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Governance Column */}
        <aside className="flex flex-col gap-[16px] bg-raised/35 p-[24px]">
          <div className="flex items-center justify-between gap-[8px]">
            <h3 className="text-[16px] font-bold text-ink">
              {isAr ? "إدارة الفريق والصلاحية" : "Team governance"}
            </h3>
            <J2Status tone={isActive ? "positive" : "neutral"}>
              {lawyer.isCurrentUser
                ? isAr
                  ? "محمي"
                  : "Protected"
                : isActive
                ? isAr
                  ? "نشط"
                  : "Active"
                : isAr
                ? "غير نشط"
                : "Inactive"}
            </J2Status>
          </div>
          <p className="text-[13px] leading-[20px] text-j2-muted">
            {isAr
              ? "كل محامٍ يتابع قضاياه وموكليه وجلساته من مساحته الخاصة، ومسؤول المكتب يدير العضويات والصلاحيات."
              : "Each attorney works in their dedicated caseload view while firm admins govern access."}
          </p>

          <div className="flex items-center justify-between border-y border-line py-[14px]">
            <span className="text-[13.5px] font-bold text-ink">
              {isAr ? "حالة النشاط" : "Active state"}
            </span>
            <Switch
              checked={isActive}
              disabled={Boolean(lawyer.isCurrentUser)}
              onCheckedChange={() => {
                toggleLawyerActive(lawyer.id);
                toast.success(
                  isActive
                    ? isAr
                      ? `تم إيقاف نشاط ${lawyer.nameAr}`
                      : `Marked ${lawyer.nameEn} inactive`
                    : isAr
                    ? `تم تفعيل ${lawyer.nameAr}`
                    : `Activated ${lawyer.nameEn}`
                );
              }}
              aria-label={isAr ? "تبديل حالة المحامي" : "Toggle lawyer state"}
            />
          </div>

          <Link href="/firm/members">
            <J2Button type="button" className="w-full justify-center">
              {isAr ? "أعضاء المكتب" : "Firm members"}
            </J2Button>
          </Link>
        </aside>
      </section>
    </WorkspaceShell>
  );
}

export default function LawyerProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas p-[24px]">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </div>
      }
    >
      <LawyerProfileContent />
    </Suspense>
  );
}
