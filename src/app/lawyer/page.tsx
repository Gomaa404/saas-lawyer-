"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import {
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2RefreshButton,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  FileTextIcon,
  ScaleIcon,
} from "lucide-react";
import { toast } from "sonner";

type LawyerTab = "overview" | "matters" | "clients" | "hearings" | "documents";

function LawyerWorkspaceContent() {
  const { state, hydrated, setActiveLawyerId } = useAppStore();
  const isAr = state.locale === "ar";
  const router = useRouter();
  const searchParams = useSearchParams();
  const [refreshing, setRefreshing] = useState(false);

  const rawTab = searchParams.get("tab") ?? "overview";
  const activeTab: LawyerTab =
    rawTab === "matters" ||
    rawTab === "clients" ||
    rawTab === "hearings" ||
    rawTab === "documents"
      ? rawTab
      : "overview";

  const requestedLawyerId = searchParams.get("id");

  const lawyer = useMemo(() => {
    if (requestedLawyerId) {
      const matched = state.lawyers.find((l) => l.id === requestedLawyerId);
      if (matched) return matched;
    }
    return (
      state.lawyers.find((l) => l.id === state.activeLawyerId) ??
      state.lawyers[0]
    );
  }, [requestedLawyerId, state.lawyers, state.activeLawyerId]);

  useEffect(() => {
    if (
      requestedLawyerId &&
      requestedLawyerId !== state.activeLawyerId &&
      state.lawyers.some((l) => l.id === requestedLawyerId)
    ) {
      setActiveLawyerId(requestedLawyerId);
    }
  }, [requestedLawyerId, state.activeLawyerId, state.lawyers, setActiveLawyerId]);

  const myMatters = useMemo(() => {
    if (!lawyer) return [];
    return state.matters.filter(
      (m) =>
        !m.trashed &&
        (m.lawyerAr === lawyer.nameAr || m.lawyerEn === lawyer.nameEn)
    );
  }, [state.matters, lawyer]);

  const myMatterIds = useMemo(
    () => new Set(myMatters.map((m) => m.id)),
    [myMatters]
  );

  const myHearings = useMemo(
    () => state.hearings.filter((h) => myMatterIds.has(h.matterId)),
    [state.hearings, myMatterIds]
  );

  const myDocs = useMemo(
    () => state.documents.filter((d) => myMatterIds.has(d.matterId)),
    [state.documents, myMatterIds]
  );

  const myClients = useMemo(() => {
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

    for (const m of myMatters) {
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
  }, [myMatters, state.clients]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(
        isAr ? "تم تحديث صفحة المحامي" : "Lawyer workspace refreshed"
      );
    }, 300);
  };

  if (!hydrated || refreshing) {
    return (
      <WorkspaceShell mode="lawyer" activeNavId={`lawyer-${activeTab}`}>
        <WorkspaceSkeleton variant="dashboard" rows={3} />
      </WorkspaceShell>
    );
  }

  const tabs: { key: LawyerTab; labelAr: string; labelEn: string }[] = [
    { key: "overview", labelAr: "الكل", labelEn: "All" },
    { key: "matters", labelAr: "قضاياي", labelEn: "My matters" },
    { key: "clients", labelAr: "موكليّ", labelEn: "My clients" },
    { key: "hearings", labelAr: "جلساتي", labelEn: "My hearings" },
    { key: "documents", labelAr: "مستنداتي", labelEn: "My documents" },
  ];

  const buildTabHref = (tabKey: LawyerTab, lawyerId?: string) => {
    const params = new URLSearchParams();
    if (tabKey !== "overview") params.set("tab", tabKey);
    if (lawyerId) params.set("id", lawyerId);
    const qs = params.toString();
    return qs ? `/lawyer?${qs}` : "/lawyer";
  };

  return (
    <WorkspaceShell mode="lawyer" activeNavId={`lawyer-${activeTab}`}>
      <J2PageHeader
        title={isAr ? "صفحة المحامي" : "Lawyer workspace"}
        subtitle={
          lawyer
            ? isAr
              ? `${lawyer.nameAr} · ${lawyer.roleTitleAr} في ${state.firmProfile.nameAr}`
              : `${lawyer.nameEn} · ${lawyer.roleTitleEn} at ${state.firmProfile.nameEn}`
            : undefined
        }
        action={
          <div className="flex flex-wrap items-center gap-[8px]">
            {lawyer && (
              <Select
                value={lawyer.id}
                onValueChange={(nextId) => {
                  if (!nextId) return;
                  setActiveLawyerId(nextId);
                  router.replace(buildTabHref(activeTab, nextId));
                  const picked = state.lawyers.find((l) => l.id === nextId);
                  if (picked) {
                    toast.success(
                      isAr
                        ? `تم عرض مساحة المحامي ${picked.nameAr}`
                        : `Switched to ${picked.nameEn}'s workspace`
                    );
                  }
                }}
              >
                <SelectTrigger
                  aria-label={isAr ? "اختر المحامي" : "Select lawyer"}
                  className="h-[36px] min-w-[210px] rounded-[10px] border border-line bg-surface px-[12px] text-[13px] font-bold text-ink"
                >
                  <SelectValue>
                    {isAr ? lawyer.nameAr : lawyer.nameEn}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="rounded-[12px] border border-line bg-surface">
                  {state.lawyers.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {isAr
                        ? `${item.nameAr} — ${item.roleTitleAr}`
                        : `${item.nameEn} — ${item.roleTitleEn}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <J2RefreshButton
              isAr={isAr}
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        <J2KpiCard
          label={isAr ? "قضاياي النشطة" : "Assigned matters"}
          value={String(myMatters.length)}
          icon={<BriefcaseIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "جلساتي القادمة" : "Upcoming hearings"}
          value={String(myHearings.length)}
          icon={<CalendarClockIcon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "موكليّ" : "Assigned clients"}
          value={String(myClients.length)}
          icon={<Building2Icon className="size-[18px]" />}
        />
        <J2KpiCard
          label={isAr ? "مستنداتي" : "Case documents"}
          value={String(myDocs.length)}
          icon={<FileTextIcon className="size-[18px]" />}
        />
      </div>

      {/* Interactive Tab Filter Strip */}
      <div className="flex flex-wrap items-center gap-[8px]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() =>
                router.push(buildTabHref(tab.key, lawyer?.id))
              }
              className={cn(
                "cursor-pointer rounded-[10px] border px-[14px] py-[7px] text-[13px] font-bold transition-colors",
                isActive
                  ? "border-identity-accent bg-identity-accent text-identity-on-accent"
                  : "border-line bg-surface text-j2-muted hover:bg-raised hover:text-ink"
              )}
            >
              {isAr ? tab.labelAr : tab.labelEn}
            </button>
          );
        })}
      </div>

      {/* Matters */}
      {(activeTab === "overview" || activeTab === "matters") && (
        <section className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
          <div className="flex items-center justify-between gap-[8px]">
            <h2 className="flex items-center gap-[8px] text-[18px] font-bold text-ink">
              <ScaleIcon className="size-4 text-identity-accent" />
              <span>{isAr ? "القضايا المسندة" : "Assigned matters"}</span>
            </h2>
            <Link href="/firm/matters" prefetch={false}>
              <J2Button type="button">
                {isAr ? "إدارة كل القضايا" : "All firm matters"}
              </J2Button>
            </Link>
          </div>
          {myMatters.length === 0 ? (
            <p className="rounded-[12px] bg-raised p-[16px] text-[13px] text-j2-muted">
              {isAr
                ? "لا توجد قضايا مسندة لهذا المحامي حاليًا."
                : "No matters are currently assigned to this lawyer."}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
              {myMatters.map((m) => (
                <Link
                  key={m.id}
                  href={`/firm/matters/${m.id}`}
                  prefetch={false}
                  className="flex items-center justify-between gap-[10px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[12px] transition-colors hover:border-identity-accent/40"
                >
                  <div className="flex min-w-0 flex-col gap-[2px]">
                    <span className="truncate text-[14px] font-bold text-ink">
                      {isAr ? m.titleAr : m.titleEn}
                    </span>
                    <span className="truncate text-[12px] text-j2-muted">
                      {isAr ? m.clientAr : m.clientEn} ·{" "}
                      {isAr ? m.courtAr : m.courtEn}
                    </span>
                  </div>
                  <J2Status
                    tone={m.status === "closed" ? "neutral" : "positive"}
                    className="shrink-0 font-latin"
                  >
                    {m.id}
                  </J2Status>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Hearings */}
      {(activeTab === "overview" || activeTab === "hearings") && (
        <section className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
          <h2 className="text-[18px] font-bold text-ink">
            {isAr ? "جلساتي ومواعيدي" : "My hearings & schedule"}
          </h2>
          {myHearings.length === 0 ? (
            <p className="rounded-[12px] bg-raised p-[16px] text-[13px] text-j2-muted">
              {isAr
                ? "لا توجد جلسات مجدولة لقضايا هذا المحامي حاليًا."
                : "No scheduled hearings for this lawyer."}
            </p>
          ) : (
            <div className="flex flex-col gap-[8px]">
              {myHearings.map((h) => (
                <div
                  key={h.id}
                  className="flex flex-wrap items-center justify-between gap-[10px] rounded-[12px] bg-raised px-[14px] py-[10px]"
                >
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[14px] font-bold text-ink">
                      {isAr ? h.titleAr : h.titleEn}
                    </span>
                    <span className="text-[12px] text-j2-muted">
                      {isAr ? h.courtAr : h.courtEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <span className="font-latin text-[12px] font-bold text-ink">
                      {h.dateTime}
                    </span>
                    <J2Status
                      tone={h.status === "confirmed" ? "positive" : "attention"}
                    >
                      {h.status === "confirmed"
                        ? isAr
                          ? "مؤكدة"
                          : "Confirmed"
                        : isAr
                        ? "بانتظار التأكيد"
                        : "Pending"}
                    </J2Status>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Clients */}
      {(activeTab === "overview" || activeTab === "clients") && (
        <section className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
          <div className="flex items-center justify-between gap-[8px]">
            <h2 className="text-[18px] font-bold text-ink">
              {isAr ? "موكليّ" : "My clients"}
            </h2>
            <Link href="/firm/clients" prefetch={false}>
              <J2Button type="button">
                {isAr ? "دليل الموكلين" : "Clients directory"}
              </J2Button>
            </Link>
          </div>
          {myClients.length === 0 ? (
            <p className="rounded-[12px] bg-raised p-[16px] text-[13px] text-j2-muted">
              {isAr
                ? "لا يوجد موكلون مسندون لهذا المحامي حاليًا."
                : "No clients assigned to this lawyer yet."}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-[10px] md:grid-cols-3">
              {myClients.map((cl) => (
                <Link
                  key={cl.key}
                  href={
                    cl.directoryId
                      ? `/firm/clients/${cl.directoryId}`
                      : `/firm/matters/${cl.firstMatterId}`
                  }
                  prefetch={false}
                  className="flex flex-col gap-[4px] rounded-[12px] border border-line/70 bg-raised px-[14px] py-[12px] transition-colors hover:border-identity-accent/40"
                >
                  <div className="flex items-center justify-between gap-[6px]">
                    <span className="truncate text-[14px] font-bold text-ink">
                      {isAr ? cl.nameAr : cl.nameEn}
                    </span>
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
                  </div>
                  <span className="text-[12px] text-j2-muted">
                    {isAr ? cl.kindAr : cl.kindEn} ·{" "}
                    {isAr
                      ? `${cl.matterCount} قضايا لدى المحامي`
                      : `${cl.matterCount} matter(s)`}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Documents */}
      {(activeTab === "overview" || activeTab === "documents") && (
        <section className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
          <h2 className="text-[18px] font-bold text-ink">
            {isAr ? "مستنداتي" : "My documents"}
          </h2>
          {myDocs.length === 0 ? (
            <p className="rounded-[12px] bg-raised p-[16px] text-[13px] text-j2-muted">
              {isAr
                ? "لا توجد مستندات مرفوعة على قضايا هذا المحامي حاليًا."
                : "No documents attached to this lawyer's matters."}
            </p>
          ) : (
            <div className="flex flex-col gap-[8px]">
              {myDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-[10px] rounded-[12px] bg-raised px-[14px] py-[10px]"
                >
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[14px] font-bold text-ink">
                      {isAr ? doc.titleAr : doc.titleEn}
                    </span>
                    <span className="font-latin text-[12px] text-j2-muted">
                      {doc.meta}
                    </span>
                  </div>
                  <J2Status
                    tone={doc.status === "shared" ? "positive" : "attention"}
                  >
                    {doc.status === "shared"
                      ? isAr
                        ? "معتمد"
                        : "Approved"
                      : isAr
                      ? "قيد المراجعة"
                      : "In review"}
                  </J2Status>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </WorkspaceShell>
  );
}

export default function LawyerWorkspacePage() {
  return (
    <Suspense
      fallback={
        <WorkspaceShell mode="lawyer">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </WorkspaceShell>
      }
    >
      <LawyerWorkspaceContent />
    </Suspense>
  );
}
