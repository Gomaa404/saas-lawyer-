"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { MONTHS_AR, MONTHS_EN } from "@/lib/demo-data";
import { ADMIN_PAGE_TABS, AdminTabId } from "@/lib/admin-tabs";
import {
  J2BarChart,
  J2Button,
  J2KpiCard,
  J2PageHeader,
  J2Price,
  J2RefreshButton,
  J2RiyalIcon,
  J2Status,
} from "@/components/shared/Jam3takPrimitives";
import {
  J2AreaTrendChart,
  J2DonutChart,
  J2RatioBreakdownCard,
  J2StackedRatioCard,
} from "@/components/shared/Jam3takCharts";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Building2Icon,
  CheckCircle2Icon,
  ClockIcon,
  CreditCardIcon,
  ExternalLinkIcon,
  SearchIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
} from "lucide-react";
import { toast } from "sonner";

interface TicketItem {
  id: string;
  firmAr: string;
  firmEn: string;
  subjectAr: string;
  subjectEn: string;
  priority: "high" | "normal";
  status: "open" | "resolved";
  updatedAt: string;
}

const INITIAL_TICKETS: TicketItem[] = [
  {
    id: "TK-2044",
    firmAr: "مكتب الرشيد للمحاماة",
    firmEn: "Al-Rashid Law Firm",
    subjectAr: "تفعيل مقعد إضافي للمحامي المتدرب",
    subjectEn: "Activate additional seat for associate lawyer",
    priority: "high",
    status: "open",
    updatedAt: "10:15 AM",
  },
  {
    id: "TK-2041",
    firmAr: "مكتب المنارة القانوني",
    firmEn: "Al-Manara Legal",
    subjectAr: "استيراد ملفات القضايا من جدول Excel",
    subjectEn: "Import existing matters from Excel sheet",
    priority: "normal",
    status: "open",
    updatedAt: "Yesterday",
  },
  {
    id: "TK-2038",
    firmAr: "شركة سند القانونية",
    firmEn: "Sanad Legal Co.",
    subjectAr: "إصدار فاتورة ضريبية ربع سنوية",
    subjectEn: "Generate quarterly tax invoice",
    priority: "normal",
    status: "resolved",
    updatedAt: "22 Oct",
  },
];

export function AdminConsoleWorkspace({
  activeTab,
  onTabChange,
}: {
  activeTab: AdminTabId;
  onTabChange: (tab: AdminTabId) => void;
}) {
  const {
    state,
    selectAdminFirm,
    setDraftPrice,
    togglePlatformPermission,
  } = useAppStore();
  const router = useRouter();
  const isAr = state.locale === "ar";

  const [refreshing, setRefreshing] = useState(false);
  const [firmSearch, setFirmSearch] = useState("");
  const [firmFilter, setFirmFilter] = useState<"all" | "active" | "trial">("all");
  const [tickets, setTickets] = useState<TicketItem[]>(INITIAL_TICKETS);
  const [trialDays, setTrialDays] = useState("14");
  const [requireMfa, setRequireMfa] = useState(true);
  const [autoNotifyRenewal, setAutoNotifyRenewal] = useState(true);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success(
        isAr ? "تم تحديث مؤشرات المنصة" : "Platform console metrics refreshed"
      );
    }, 320);
  };

  const months = isAr ? MONTHS_AR : MONTHS_EN;
  const chartData = [2, 3, 2, 5, 4, 8].map((v, i) => ({
    label: months[i],
    value: v,
    active: i === 5,
  }));

  const mrrTrendPoints = [
    { label: months[0], value: 12, secondaryValue: 9 },
    { label: months[1], value: 15, secondaryValue: 11 },
    { label: months[2], value: 18, secondaryValue: 14 },
    { label: months[3], value: 20, secondaryValue: 16 },
    { label: months[4], value: 22, secondaryValue: 18 },
    { label: months[5], value: 24, secondaryValue: 20 },
  ];

  const planLabels = {
    essential: isAr ? "الأساسية" : "Essential",
    professional: isAr ? "الاحترافية" : "Professional",
    free: isAr ? "مجانية" : "Free",
  };

  const activeTabSpec =
    ADMIN_PAGE_TABS.find((t) => t.id === activeTab) ?? ADMIN_PAGE_TABS[0];

  const filteredFirms = useMemo(() => {
    const q = firmSearch.trim().toLowerCase();
    return state.adminFirms.filter((firm) => {
      if (firmFilter !== "all" && firm.status !== firmFilter) return false;
      if (!q) return true;
      return (
        firm.nameAr.toLowerCase().includes(q) ||
        firm.nameEn.toLowerCase().includes(q) ||
        firm.id.toLowerCase().includes(q)
      );
    });
  }, [state.adminFirms, firmSearch, firmFilter]);

  const { essential, professional } = state.publishedPrices;

  const estimatedMrr =
    state.adminFirms.reduce((sum, f) => {
      if (f.planKey === "professional") return sum + professional;
      if (f.planKey === "essential") return sum + essential;
      return sum;
    }, 0) + 4850;

  return (
    <div className="flex flex-col gap-[14px]">
      <J2PageHeader
        title={isAr ? "لوحة إدارة المنصة" : "Platform Administration"}
        subtitle={
          isAr
            ? `${activeTabSpec.labelAr} · ${activeTabSpec.descriptionAr}`
            : `${activeTabSpec.labelEn} · ${activeTabSpec.descriptionEn}`
        }
        action={
          <div className="flex flex-wrap items-center gap-[8px]">
            {activeTabSpec.dedicatedHref && (
              <Link href={activeTabSpec.dedicatedHref}>
                <J2Button type="button" className="gap-1.5">
                  <ExternalLinkIcon className="size-3.5" />
                  <span>
                    {isAr ? "فتح في صفحة مستقلة" : "Open full page"}
                  </span>
                </J2Button>
              </Link>
            )}
            <J2RefreshButton
              isAr={isAr}
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          </div>
        }
      />

      {/* Sidebar-Driven Admin Section Panels (No top horizontal tabs bar) */}
      <Tabs
        value={activeTab}
        onValueChange={(val) => onTabChange(val as AdminTabId)}
        className="flex flex-col gap-[14px]"
      >
        {/* TAB 1: Overview */}
        <TabsContent value="overview" className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
            <J2KpiCard
              tone="admin"
              label={isAr ? "مكاتب مسجلة" : "Law firms"}
              value="24"
              badgeText="+18%"
              badgeTone="positive"
              icon={<Building2Icon className="size-[18px]" />}
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "اشتراكات نشطة" : "Active subscriptions"}
              value="18"
              badgeText="75%"
              badgeTone="positive"
              icon={<CheckCircle2Icon className="size-[18px]" />}
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "قيد التجربة" : "In trial"}
              value="6"
              badgeText="25%"
              badgeTone="attention"
              icon={<ClockIcon className="size-[18px]" />}
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "معدل الترقية" : "Trial conversion"}
              value="68%"
              badgeText="+9%"
              badgeTone="positive"
              icon={<TrendingUpIcon className="size-[18px]" />}
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-2">
            <J2DonutChart
              title={
                isAr
                  ? "توزيع الاشتراكات حسب الباقة (%)"
                  : "Plans mix share (%)"
              }
              subtitle={
                isAr
                  ? "نسبة كل باقة من 24 مكتبًا مسجلًا"
                  : "Share across 24 registered firms"
              }
              centerValue="24"
              centerLabel={isAr ? "مكتب محاماة" : "Law firms"}
              segments={[
                {
                  id: "pro",
                  label: isAr ? "الاحترافية" : "Professional",
                  value: 11,
                  color: "var(--j2-admin)",
                },
                {
                  id: "essential",
                  label: isAr ? "الأساسية" : "Essential",
                  value: 7,
                  color: "#14b8a6",
                },
                {
                  id: "trial",
                  label: isAr ? "تجربة / مجاني" : "Trial / Free",
                  value: 6,
                  color: "#64748b",
                },
              ]}
            />

            <J2AreaTrendChart
              title={
                isAr
                  ? "نمو المكاتب والاشتراكات"
                  : "Firm & subscription growth"
              }
              subtitle={
                isAr
                  ? "إجمالي المسجلين مقابل الاشتراكات المدفوعة"
                  : "Total firms vs paid subscriptions"
              }
              badgeText="+24%"
              primaryLabel={isAr ? "إجمالي المكاتب" : "Registered firms"}
              secondaryLabel={isAr ? "مدفوعة" : "Paid"}
              points={mrrTrendPoints}
              tone="admin"
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[12px] lg:grid-cols-[1fr_1fr_284px]">
            <J2BarChart
              title={isAr ? "مكاتب جديدة حسب الشهر" : "New firms by month"}
              subtitle={
                isAr
                  ? "آخر 6 أشهر · أعداد السجلات"
                  : "Last 6 months · record count"
              }
              data={chartData}
              tone="admin"
            />

            <J2RatioBreakdownCard
              title={
                isAr ? "استخدام المقاعد لكل باقة" : "Seat utilization by tier"
              }
              subtitle={
                isAr
                  ? "متوسط نسبة الإشغال من الحد الأقصى"
                  : "Average seat capacity consumed"
              }
              tone="admin"
              rows={[
                {
                  label: isAr
                    ? "الاحترافية (11 مكتب)"
                    : "Professional (11 firms)",
                  count: 11,
                  pct: 84,
                },
                {
                  label: isAr ? "الأساسية (7 مكاتب)" : "Essential (7 firms)",
                  count: 7,
                  pct: 72,
                },
                {
                  label: isAr ? "المجانية (6 مكاتب)" : "Free trial (6 firms)",
                  count: 6,
                  pct: 45,
                },
              ]}
            />

            <div className="flex flex-col items-start justify-between gap-[10px] rounded-[16px] border border-line bg-raised px-[18px] py-[14px]">
              <div className="flex flex-col gap-[6px]">
                <p className="text-[12px] font-bold text-admin">
                  {isAr ? "عمليات المنصة" : "OPERATIONS"}
                </p>
                <p className="text-[19px] font-bold text-ink">
                  {isAr ? "التسعير العام" : "Public pricing"}
                </p>
                <p className="text-[13px] leading-[18px] text-j2-muted">
                  {isAr
                    ? "عدّل السعر وراجع التغيير قبل نشره على الموقع العام."
                    : "Edit and review price changes before publishing."}
                </p>
              </div>
              <J2Button
                type="button"
                j2Variant="admin"
                onClick={() => onTabChange("plans")}
              >
                {isAr ? "إدارة الباقات" : "Manage plans"}
              </J2Button>
            </div>
          </div>

          <div className="flex flex-col gap-[7px] rounded-[16px] border border-line bg-surface px-[18px] py-[12px]">
            <div className="flex items-center justify-between">
              <h2 className="text-[19px] font-bold text-ink">
                {isAr ? "آخر المكاتب المسجلة" : "Recent firms"}
              </h2>
              <J2Status tone="neutral">
                {isAr
                  ? `${state.adminFirms.length} سجلات معروضة`
                  : `${state.adminFirms.length} records shown`}
              </J2Status>
            </div>

            <div className="flex flex-col gap-[4px]">
              {state.adminFirms.map((firm, idx) => (
                <div
                  key={firm.id}
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-[12px] rounded-[8px] px-[12px] py-[8px]",
                    idx % 2 === 0 ? "bg-raised" : "bg-surface"
                  )}
                >
                  <div className="flex min-w-[180px] flex-1 flex-col gap-[2px]">
                    <span className="text-[14px] font-bold text-ink">
                      {isAr ? firm.nameAr : firm.nameEn}
                    </span>
                    <span
                      dir="ltr"
                      className="font-latin w-fit text-[11px] text-j2-muted"
                    >
                      {firm.id}
                    </span>
                  </div>
                  <div className="min-w-[120px] flex-1 text-[13px] text-j2-muted">
                    {planLabels[firm.planKey]}
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <J2Status
                      tone={firm.status === "active" ? "positive" : "attention"}
                    >
                      {firm.status === "active"
                        ? isAr
                          ? "نشط"
                          : "Active"
                        : isAr
                        ? "قيد التجربة"
                        : "In trial"}
                    </J2Status>
                    <Link href={`/admin/firms/${firm.id}`}>
                      <J2Button
                        type="button"
                        aria-label={
                          isAr ? `عرض ${firm.nameAr}` : `View ${firm.nameEn}`
                        }
                        className="min-h-[34px] px-[10px] py-[6px]"
                      >
                        {isAr ? (
                          <ArrowLeftIcon className="size-4" />
                        ) : (
                          <ArrowRightIcon className="size-4" />
                        )}
                      </J2Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: Law Firms Directory */}
        <TabsContent value="firms" className="flex flex-col gap-[12px]">
          <div className="flex flex-wrap items-center justify-between gap-[10px] rounded-[16px] border border-line bg-surface p-[16px]">
            <div className="relative min-w-[240px] flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-j2-muted" />
              <Input
                value={firmSearch}
                onChange={(e) => setFirmSearch(e.target.value)}
                placeholder={
                  isAr
                    ? "ابحث باسم المكتب أو المعرف (FIR-0104)..."
                    : "Search by firm name or ID..."
                }
                className="h-[40px] rounded-[11px] bg-raised ps-9"
              />
            </div>
            <div className="flex flex-wrap items-center gap-[6px]">
              {(
                [
                  { key: "all", ar: "الكل", en: "All" },
                  { key: "active", ar: "النشطة", en: "Active" },
                  { key: "trial", ar: "قيد التجربة", en: "In trial" },
                ] as const
              ).map((opt) => (
                <J2Button
                  key={opt.key}
                  type="button"
                  j2Variant={firmFilter === opt.key ? "admin" : "outline"}
                  onClick={() => setFirmFilter(opt.key)}
                  className="min-h-[36px] px-[12px] py-[6px] text-[12px]"
                >
                  {isAr ? opt.ar : opt.en}
                </J2Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[18px]">
            {filteredFirms.map((firm) => {
              const pct = Math.round(
                (firm.seatsUsed / Math.max(firm.seatsTotal, 1)) * 100
              );
              return (
                <div
                  key={firm.id}
                  className="flex flex-wrap items-center justify-between gap-[14px] rounded-[12px] border border-line/70 bg-raised p-[14px]"
                >
                  <div className="flex min-w-[210px] flex-1 flex-col gap-[3px]">
                    <span className="text-[15px] font-bold text-ink">
                      {isAr ? firm.nameAr : firm.nameEn}
                    </span>
                    <span className="font-latin text-[12px] text-j2-muted">
                      {firm.id} · {planLabels[firm.planKey]}
                    </span>
                  </div>

                  <div className="flex min-w-[160px] flex-1 flex-col gap-[4px]">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-j2-muted">
                        {isAr ? "المقاعد" : "Seats"}
                      </span>
                      <span className="font-latin font-bold text-ink">
                        {firm.seatsUsed} / {firm.seatsTotal}
                      </span>
                    </div>
                    <div className="h-[6px] w-full overflow-hidden rounded-full bg-surface">
                      <div
                        className="h-full rounded-full bg-admin"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-[8px]">
                    <J2Status
                      tone={firm.status === "active" ? "positive" : "attention"}
                    >
                      {firm.status === "active"
                        ? isAr
                          ? "نشط"
                          : "Active"
                        : isAr
                        ? "قيد التجربة"
                        : "In trial"}
                    </J2Status>
                    <Link
                      href={`/admin/firms/${firm.id}/clients`}
                      onClick={() => selectAdminFirm(firm.id)}
                    >
                      <J2Button
                        type="button"
                        className="min-h-[34px] px-[12px] py-[6px] text-[12px]"
                      >
                        {isAr ? "إدارة الوصول" : "Manage access"}
                      </J2Button>
                    </Link>
                    <Link href={`/admin/firms/${firm.id}`}>
                      <J2Button
                        type="button"
                        j2Variant="admin"
                        className="min-h-[34px] px-[12px] py-[6px] text-[12px]"
                      >
                        {isAr ? "تفاصيل المكتب" : "Details"}
                      </J2Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* TAB 3: Plans & Pricing */}
        <TabsContent value="plans" className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
            <J2KpiCard
              tone="admin"
              label={isAr ? "الباقة الأساسية" : "Essential"}
              value={
                <J2Price
                  amount={essential}
                  isAr={isAr}
                  iconClassName="size-[0.72em]"
                />
              }
              badgeText={isAr ? "منشورة" : "Live"}
              badgeTone="positive"
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "الباقة الاحترافية" : "Professional"}
              value={
                <J2Price
                  amount={professional}
                  isAr={isAr}
                  iconClassName="size-[0.72em]"
                />
              }
              badgeText={isAr ? "الأكثر طلبًا" : "Top tier"}
              badgeTone="positive"
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "المؤسسات" : "Enterprise"}
              value={isAr ? "مخصص" : "Custom"}
              badgeText={isAr ? "حسب العرض" : "Quote"}
              badgeTone="attention"
            />
          </div>

          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[19px] font-bold text-ink">
                {isAr ? "تعديل ونشر الأسعار" : "Edit & publish plan prices"}
              </h2>
              <Link href="/pricing">
                <J2Button type="button">
                  {isAr ? "معاينة الأسعار العامة" : "View public pricing"}
                </J2Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
              <div className="flex items-center justify-between rounded-[12px] border border-line bg-raised p-[14px]">
                <div>
                  <p className="text-[15px] font-bold text-ink">
                    {isAr ? "الأساسية" : "Essential"}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[13px] text-j2-muted">
                    <J2Price amount={essential} isAr={isAr} />
                    <span>{isAr ? "/ شهر" : "/ month"}</span>
                  </p>
                </div>
                <Link
                  href="/admin/plans/edit"
                  onClick={() => setDraftPrice("essential", essential)}
                >
                  <J2Button type="button">
                    {isAr ? "تعديل السعر" : "Edit price"}
                  </J2Button>
                </Link>
              </div>
              <div className="flex items-center justify-between rounded-[12px] border border-line bg-raised p-[14px]">
                <div>
                  <p className="text-[15px] font-bold text-ink">
                    {isAr ? "الاحترافية" : "Professional"}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[13px] text-j2-muted">
                    <J2Price amount={professional} isAr={isAr} />
                    <span>{isAr ? "/ شهر" : "/ month"}</span>
                  </p>
                </div>
                <Link
                  href="/admin/plans/edit"
                  onClick={() => setDraftPrice("professional", professional)}
                >
                  <J2Button type="button" j2Variant="admin">
                    {isAr ? "تعديل السعر" : "Edit price"}
                  </J2Button>
                </Link>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 4: Subscriptions & Custom Quotes */}
        <TabsContent value="subscriptions" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[19px] font-bold text-ink">
                  {isAr
                    ? "الاشتراكات النشطة وطلبات الترقية"
                    : "Active subscriptions & custom quote requests"}
                </h2>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "مراجعة مواعيد التجديد وحالات الباقات للمكاتب المشتركة."
                    : "Monitor renewal dates, seat caps, and quote statuses."}
                </p>
              </div>
              <J2Status tone="positive">
                {isAr
                  ? `${state.adminFirms.length} اشتراكات متابعة`
                  : `${state.adminFirms.length} tracked`}
              </J2Status>
            </div>

            <div className="flex flex-col gap-[8px]">
              {state.adminFirms.map((firm) => (
                <div
                  key={firm.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-raised px-[14px] py-[12px]"
                >
                  <div className="min-w-[180px] flex-1">
                    <p className="text-[14px] font-bold text-ink">
                      {isAr ? firm.nameAr : firm.nameEn}
                    </p>
                    <p className="text-[12px] text-j2-muted">
                      {planLabels[firm.planKey]} · {firm.seatsUsed}/
                      {firm.seatsTotal} {isAr ? "مقعد" : "seats"}
                    </p>
                  </div>
                  <div className="text-[13px] font-semibold text-ink">
                    {isAr
                      ? `التجديد خلال ${firm.daysUntilRenewal} يومًا`
                      : `Renews in ${firm.daysUntilRenewal}d`}
                  </div>
                  <J2Status
                    tone={firm.status === "active" ? "positive" : "attention"}
                  >
                    {firm.status === "active"
                      ? isAr
                        ? "مدفوع ونشط"
                        : "Active paid"
                      : isAr
                      ? "فترة تجربة"
                      : "Trial"}
                  </J2Status>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* TAB 5: Billing & Revenue */}
        <TabsContent value="billing" className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
            <J2KpiCard
              tone="admin"
              label={
                <span className="inline-flex items-center gap-1">
                  <span>{isAr ? "الإيراد الشهري المتوقع" : "Estimated MRR"}</span>
                  <J2RiyalIcon />
                </span>
              }
              value={
                <J2Price
                  amount={estimatedMrr}
                  isAr={isAr}
                  iconClassName="size-[0.72em]"
                />
              }
              badgeText="+16%"
              icon={<CreditCardIcon className="size-[18px]" />}
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "فواتير محصّلة" : "Collected invoices"}
              value="42"
              badgeText="96%"
            />
            <J2KpiCard
              tone="admin"
              label={isAr ? "فواتير قيد الانتظار" : "Pending invoices"}
              value="2"
              badgeText={isAr ? "متابعة" : "Follow-up"}
              badgeTone="attention"
            />
          </div>

          <div className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-surface p-[20px]">
            <h2 className="text-[19px] font-bold text-ink">
              {isAr ? "أحدث الفواتير الصادرة" : "Recent issued invoices"}
            </h2>
            {[
              {
                inv: "INV-2026-091",
                firmAr: "مكتب الرشيد للمحاماة",
                firmEn: "Al-Rashid Law Firm",
                amount: professional,
                paid: true,
              },
              {
                inv: "INV-2026-090",
                firmAr: "شركة سند القانونية",
                firmEn: "Sanad Legal Co.",
                amount: professional,
                paid: true,
              },
              {
                inv: "INV-2026-089",
                firmAr: "مكتب المنارة القانوني",
                firmEn: "Al-Manara Legal",
                amount: essential,
                paid: false,
              },
            ].map((row) => (
              <div
                key={row.inv}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-raised px-[14px] py-[10px]"
              >
                <div>
                  <p className="font-latin text-[13px] font-bold text-ink">
                    {row.inv}
                  </p>
                  <p className="text-[12px] text-j2-muted">
                    {isAr ? row.firmAr : row.firmEn}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-bold text-ink">
                    <J2Price amount={row.amount} isAr={isAr} />
                  </span>
                  <J2Status tone={row.paid ? "positive" : "attention"}>
                    {row.paid
                      ? isAr
                        ? "مدفوعة"
                        : "Paid"
                      : isAr
                      ? "بانتظار السداد"
                      : "Pending"}
                  </J2Status>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* TAB 6: Permissions */}
        <TabsContent value="permissions" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-surface p-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[20px] font-bold text-ink">
                  {isAr ? "صلاحيات فريق المنصة" : "Platform team permissions"}
                </h2>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "تعديل صلاحيات العرض دون كشف بيانات قضايا المكاتب."
                    : "Adjust staff access without exposing firm matter files."}
                </p>
              </div>
              <Link href="/admin/permissions">
                <J2Button type="button" j2Variant="admin">
                  {isAr ? "فتح صفحة الصلاحيات" : "Open permissions page"}
                </J2Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-line bg-raised p-[16px]">
              <div className="flex items-start gap-3">
                <span className="flex size-[38px] items-center justify-center rounded-[10px] bg-admin-soft text-admin">
                  <ShieldCheckIcon className="size-5" />
                </span>
                <div>
                  <p className="text-[15px] font-bold text-ink">
                    {isAr
                      ? "السماح لمسؤول الدعم بعرض تقارير الاشتراكات"
                      : "Allow support agents to view subscription reports"}
                  </p>
                  <p className="text-[12px] text-j2-muted">
                    {isAr
                      ? "قراءة المؤشرات الإجمالية فقط بدون تعديل الأسعار."
                      : "Read-only aggregate metrics without price publishing rights."}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <J2Status
                  tone={
                    state.platformPermissions.supportViewReports
                      ? "positive"
                      : "neutral"
                  }
                >
                  {state.platformPermissions.supportViewReports
                    ? isAr
                      ? "مسموح"
                      : "Allowed"
                    : isAr
                    ? "موقوف"
                    : "Disabled"}
                </J2Status>
                <J2Button
                  type="button"
                  onClick={() => {
                    togglePlatformPermission();
                    toast.success(
                      isAr
                        ? "تم تحديث صلاحية المنصة"
                        : "Platform permission updated"
                    );
                  }}
                >
                  {isAr ? "تبديل" : "Toggle"}
                </J2Button>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 7: Platform Members */}
        <TabsContent value="members" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface p-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[20px] font-bold text-ink">
                  {isAr ? "أعضاء فريق الإدارة" : "Platform administration team"}
                </h2>
                <p className="text-[13px] text-j2-muted">
                  {isAr
                    ? "إدارة عضويات فريق المنصة وقواعد حماية حسابات المسؤولين."
                    : "Manage internal administrators and deletion guard rules."}
                </p>
              </div>
              <Link href="/admin/members">
                <J2Button type="button" j2Variant="admin">
                  {isAr ? "إدارة الأعضاء والحماية" : "Manage protected members"}
                </J2Button>
              </Link>
            </div>

            <div className="flex flex-col divide-y divide-line">
              {state.platformMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-[12px]"
                >
                  <div>
                    <p className="text-[15px] font-bold text-ink">
                      {isAr ? member.nameAr : member.nameEn}
                    </p>
                    <p className="text-[12px] text-j2-muted">
                      {isAr ? member.roleAr : member.roleEn}
                    </p>
                  </div>
                  <J2Status
                    tone={
                      member.protectionReason === "eligible"
                        ? "positive"
                        : "neutral"
                    }
                  >
                    {member.protectionReason === "eligible"
                      ? isAr
                        ? "عضو نشط"
                        : "Active member"
                      : isAr
                      ? "حساب محمي"
                      : "Protected"}
                  </J2Status>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* TAB 8: Analytics */}
        <TabsContent value="analytics" className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-2">
            <J2AreaTrendChart
              title={
                isAr ? "نمو المكاتب الشهري" : "Monthly platform growth"
              }
              subtitle={
                isAr ? "مكاتب جديدة مقابل مدفوعة" : "Signups vs paid conversions"
              }
              badgeText="+28%"
              primaryLabel={isAr ? "التسجيلات" : "Signups"}
              secondaryLabel={isAr ? "ترقيات مدفوعة" : "Paid upgrades"}
              points={mrrTrendPoints}
              tone="admin"
            />
            <J2StackedRatioCard
              title={isAr ? "توزيع حالة المكاتب (%)" : "Firm status ratio (%)"}
              subtitle={
                isAr ? "النشطة مقابل التجريبية" : "Active vs trial vs custom"
              }
              segments={[
                {
                  id: "active",
                  label: isAr ? "نشط" : "Active",
                  value: 18,
                  color: "var(--j2-admin)",
                },
                {
                  id: "trial",
                  label: isAr ? "قيد التجربة" : "Trial",
                  value: 4,
                  color: "#14b8a6",
                },
                {
                  id: "custom",
                  label: isAr ? "مؤسسات" : "Enterprise",
                  value: 2,
                  color: "#64748b",
                },
              ]}
            />
          </div>
        </TabsContent>

        {/* TAB 9: Support Queue */}
        <TabsContent value="tickets" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[19px] font-bold text-ink">
                {isAr
                  ? "تذاكر الدعم الفني الواردة"
                  : "Incoming firm support tickets"}
              </h2>
              <J2Status tone="attention">
                {isAr
                  ? `${tickets.filter((t) => t.status === "open").length} مفتوحة`
                  : `${tickets.filter((t) => t.status === "open").length} open`}
              </J2Status>
            </div>

            <div className="flex flex-col gap-[8px]">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-raised px-[14px] py-[12px]"
                >
                  <div className="min-w-[200px] flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-latin text-[12px] font-bold text-admin">
                        {t.id}
                      </span>
                      <span className="text-[14px] font-bold text-ink">
                        {isAr ? t.subjectAr : t.subjectEn}
                      </span>
                    </div>
                    <p className="text-[12px] text-j2-muted">
                      {isAr ? t.firmAr : t.firmEn} · {t.updatedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <J2Status
                      tone={t.status === "resolved" ? "positive" : "attention"}
                    >
                      {t.status === "resolved"
                        ? isAr
                          ? "تم الحل"
                          : "Resolved"
                        : isAr
                        ? "قيد المتابعة"
                        : "Open"}
                    </J2Status>
                    <J2Button
                      type="button"
                      onClick={() => {
                        setTickets((prev) =>
                          prev.map((item) =>
                            item.id === t.id
                              ? {
                                  ...item,
                                  status:
                                    item.status === "open"
                                      ? "resolved"
                                      : "open",
                                }
                              : item
                          )
                        );
                        toast.success(
                          isAr
                            ? `تم تحديث حالة التذكرة ${t.id}`
                            : `Updated ticket ${t.id}`
                        );
                      }}
                      className="min-h-[34px] px-[12px] py-[6px] text-[12px]"
                    >
                      {t.status === "open"
                        ? isAr
                          ? "إغلاق التذكرة"
                          : "Mark resolved"
                        : isAr
                        ? "إعادة فتح"
                        : "Reopen"}
                    </J2Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* TAB 10: Audit Log */}
        <TabsContent value="audit" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[10px] rounded-[16px] border border-line bg-surface p-[20px]">
            <h2 className="text-[19px] font-bold text-ink">
              {isAr
                ? "سجل النشاط والرقابة الإدارية"
                : "Platform Governance & Audit Log"}
            </h2>
            {[
              {
                id: "AUD-884",
                actionAr: "تحديث سياسة تنزيل المستندات لمكتب الرشيد (FIR-0104)",
                actionEn: "Updated shared document download policy for FIR-0104",
                actor: "admin@qadayana.sa",
                time: "Today · 11:20 AM",
              },
              {
                id: "AUD-883",
                actionAr: "نشر تسعيرة الباقة الاحترافية (329 ر.س / شهر)",
                actionEn: "Published Professional tier pricing (329 SAR/mo)",
                actor: "admin@qadayana.sa",
                time: "Yesterday · 04:45 PM",
              },
              {
                id: "AUD-882",
                actionAr: "مراجعة حدود العزل لمكتب المنارة القانوني (FIR-0103)",
                actionEn: "Reviewed tenant isolation boundaries for FIR-0103",
                actor: "security@qadayana.sa",
                time: "22 Oct · 09:10 AM",
              },
            ].map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-raised px-[14px] py-[10px]"
              >
                <div>
                  <p className="text-[14px] font-bold text-ink">
                    {isAr ? log.actionAr : log.actionEn}
                  </p>
                  <p className="font-latin text-[12px] text-j2-muted">
                    {log.id} · {log.actor}
                  </p>
                </div>
                <span className="font-latin text-[12px] font-semibold text-j2-muted">
                  {log.time}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* TAB 11: Platform Settings */}
        <TabsContent value="settings" className="flex flex-col gap-[12px]">
          <div className="flex flex-col gap-[16px] rounded-[16px] border border-line bg-surface p-[22px]">
            <h2 className="text-[20px] font-bold text-ink">
              {isAr ? "الإعدادات العامة للمنصة" : "General Platform Settings"}
            </h2>

            <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-[12px] border border-line bg-raised p-[14px]">
                <label
                  htmlFor="trial-days"
                  className="text-[13px] font-bold text-ink"
                >
                  {isAr
                    ? "مدة الفترة التجريبية الافتراضية (أيام)"
                    : "Default trial window (days)"}
                </label>
                <Input
                  id="trial-days"
                  type="number"
                  dir="ltr"
                  value={trialDays}
                  onChange={(e) => setTrialDays(e.target.value)}
                  className="max-w-[160px] bg-surface"
                />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-raised p-[14px]">
                <div>
                  <p className="text-[14px] font-bold text-ink">
                    {isAr
                      ? "إلزام التحقق الثنائي لمشرفي المنصة"
                      : "Require 2FA for platform admins"}
                  </p>
                  <p className="text-[12px] text-j2-muted">
                    {isAr
                      ? "حماية إضافية للوصول إلى إدارة المكاتب والأسعار."
                      : "Extra safeguard before modifying pricing or tenant rules."}
                  </p>
                </div>
                <Switch checked={requireMfa} onCheckedChange={setRequireMfa} />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-raised p-[14px] md:col-span-2">
                <div>
                  <p className="text-[14px] font-bold text-ink">
                    {isAr
                      ? "إرسال تنبيهات تجديد الباقات تلقائيًا"
                      : "Automated subscription renewal alerts"}
                  </p>
                  <p className="text-[12px] text-j2-muted">
                    {isAr
                      ? "إشعار مالكي المكاتب قبل 7 أيام من انتهاء التجربة أو الدورة الشهرية."
                      : "Notify firm owners 7 days before trial or monthly cycle end."}
                  </p>
                </div>
                <Switch
                  checked={autoNotifyRenewal}
                  onCheckedChange={setAutoNotifyRenewal}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <J2Button
                type="button"
                j2Variant="admin"
                onClick={() => {
                  toast.success(
                    isAr
                      ? "تم حفظ إعدادات المنصة بنجاح"
                      : "Platform settings saved"
                  );
                }}
              >
                {isAr ? "حفظ الإعدادات" : "Save settings"}
              </J2Button>
              <J2Button
                type="button"
                onClick={() => router.push("/admin/profile")}
              >
                {isAr ? "الملف الشخصي للمشرف" : "Admin profile"}
              </J2Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
