"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
  Building2Icon,
  CalendarClockIcon,
  FileTextIcon,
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

  return (
    <WorkspaceShell mode="firm" useFirmBrandTitle>
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <p className="text-[13px] font-bold text-j2-muted">
          {isAr ? "ملف المحامي" : "Attorney profile"}
        </p>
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

      <J2HeroBanner
        tone="firm"
        eyebrow={`LAWYERS / ${lawyer.id}`}
        title={isAr ? lawyer.nameAr : lawyer.nameEn}
        subtitle={
          isAr
            ? `${lawyer.roleTitleAr} · ${state.firmProfile.nameAr}`
            : `${lawyer.roleTitleEn} · ${state.firmProfile.nameEn}`
        }
        action={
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
        }
      />

      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        <J2KpiCard
          label={isAr ? "القضايا المسندة" : "Assigned matters"}
          value={String(lawyerMatters.length)}
          subtext={isAr ? "ضمن المكتب الحالي" : "In this firm"}
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "موكلو المحامي" : "Assigned clients"}
          value={String(lawyerClients.length)}
          subtext={isAr ? "مرتبطون بقضاياه" : "Linked via matters"}
          icon={<Building2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "الجلسات" : "Hearings"}
          value={String(lawyerHearings.length)}
          subtext={
            (isAr ? lawyer.nextHearingAr : lawyer.nextHearingEn) ??
            (isAr ? "جدول الجلسات" : "Court calendar")
          }
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "المستندات" : "Documents"}
          value={String(lawyerDocuments.length)}
          subtext={isAr ? "مرفقات القضايا" : "Matter files"}
          icon={<FileTextIcon className="size-[18px]" />}
        />
      </div>

      <div className="grid grid-cols-1 items-start gap-[12px] lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-[12px]">
          {/* Assigned Matters */}
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex items-center justify-between gap-[8px]">
              <h2 className="text-[20px] font-bold text-ink">
                {isAr ? "قضايا المحامي" : "Assigned matters"}
              </h2>
              <Link href="/firm/matters">
                <J2Button type="button">
                  {isAr ? "عرض القضايا" : "View matters"}
                </J2Button>
              </Link>
            </div>

            {lawyerMatters.length === 0 ? (
              <p className="rounded-[12px] bg-raised p-[16px] text-[13px] text-j2-muted">
                {isAr
                  ? "لا توجد قضايا مسندة لهذا المحامي حاليًا."
                  : "No matters currently assigned to this attorney."}
              </p>
            ) : (
              <div className="flex flex-col gap-[8px]">
                {lawyerMatters.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-[12px] rounded-[12px] bg-raised px-[14px] py-[12px]"
                  >
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[15px] font-bold text-ink">
                        {isAr ? m.titleAr : m.titleEn}
                      </span>
                      <span className="text-[12px] text-j2-muted">
                        <span dir="ltr" className="font-latin">
                          {m.id}
                        </span>{" "}
                        · {isAr ? m.clientAr : m.clientEn} ·{" "}
                        {isAr ? m.courtAr : m.courtEn}
                      </span>
                    </div>
                    <Link href={`/firm/matters/${m.id}`}>
                      <J2Button type="button" j2Variant="firm">
                        {isAr ? "افتح ملف القضية" : "Open matter"}
                      </J2Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Attorney's Clients */}
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex items-center justify-between gap-[8px]">
              <h2 className="text-[18px] font-bold text-ink">
                {isAr ? "الموكلون المرتبطون بالمحامي" : "Lawyer's clients"}
              </h2>
              <Link href="/firm/clients">
                <J2Button type="button">
                  {isAr ? "دليل الموكلين" : "All clients"}
                </J2Button>
              </Link>
            </div>

            {lawyerClients.length === 0 ? (
              <p className="rounded-[12px] bg-raised p-[14px] text-[13px] text-j2-muted">
                {isAr
                  ? "لا يوجد موكلون مرتبطون بقضايا هذا المحامي حاليًا."
                  : "No clients linked to this lawyer's matters yet."}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2">
                {lawyerClients.map((cl) => (
                  <Link
                    key={cl.key}
                    href={
                      cl.directoryId
                        ? `/firm/clients/${cl.directoryId}`
                        : `/firm/matters/${cl.firstMatterId}`
                    }
                    className="flex items-center justify-between rounded-[12px] border border-line/70 bg-raised px-[14px] py-[10px] transition-colors hover:bg-identity-tint/40"
                  >
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold text-ink">
                        {isAr ? cl.nameAr : cl.nameEn}
                      </span>
                      <span className="text-[12px] text-j2-muted">
                        {isAr ? cl.kindAr : cl.kindEn} ·{" "}
                        {isAr ? `${cl.matterCount} قضايا` : `${cl.matterCount} matter(s)`}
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

        {/* Right Side Card: Activity & Team Management */}
        <div className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-raised p-[20px]">
            <div className="flex items-center justify-between gap-[8px]">
              <h3 className="text-[18px] font-bold text-ink">
                {isAr ? "إدارة الفريق" : "Team management"}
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

            <div className="flex items-center justify-between rounded-[12px] border border-line bg-surface px-[12px] py-[10px]">
              <span className="text-[13px] font-bold text-ink">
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

            <div className="flex justify-end">
              <Link href="/firm/members">
                <J2Button type="button">
                  {isAr ? "أعضاء المكتب" : "Firm members"}
                </J2Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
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
