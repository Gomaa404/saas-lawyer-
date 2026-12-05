"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import {
  BillingCycle,
  COMPARISON_CATEGORIES,
  FeatureCellValue,
  getCyclePricing,
  PricingPlanKey,
} from "@/lib/pricing-plans";
import { J2Price } from "@/components/shared/Jam3takPrimitives";
import { Switch } from "@/components/ui/switch";
import {
  ArrowDownIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CreditCardIcon,
  HeadphonesIcon,
  InfoIcon,
  LayersIcon,
  MinusIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";

interface PricingShowcaseSectionProps {
  billingCycle?: BillingCycle;
  onBillingCycleChange?: (cycle: BillingCycle) => void;
  variant?: "landing" | "page";
  showStandaloneLink?: boolean;
}

export function PricingShowcaseSection({
  billingCycle: controlledCycle,
  onBillingCycleChange,
  variant = "landing",
  showStandaloneLink = true,
}: PricingShowcaseSectionProps) {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const { essential, professional } = state.publishedPrices;

  const [uncontrolledCycle, setUncontrolledCycle] =
    useState<BillingCycle>("monthly");
  const billingCycle = controlledCycle ?? uncontrolledCycle;
  const setBillingCycle = (next: BillingCycle) => {
    if (onBillingCycleChange) {
      onBillingCycleChange(next);
    } else {
      setUncontrolledCycle(next);
    }
  };

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [highlightedPlan, setHighlightedPlan] =
    useState<PricingPlanKey>("essential");
  const [collapsedCategories, setCollapsedCategories] = useState<
    Record<string, boolean>
  >({});
  const [expandedFeatureIds, setExpandedFeatureIds] = useState<
    Record<string, boolean>
  >({});

  const isAnnual = billingCycle === "annual";
  const essentialPricing = getCyclePricing(essential, billingCycle);
  const professionalPricing = getCyclePricing(professional, billingCycle);

  const planMeta: {
    key: PricingPlanKey;
    titleAr: string;
    titleEn: string;
    subtitleAr: string;
    subtitleEn: string;
    badgeAr?: string;
    badgeEn?: string;
    amount: number | null;
    originalMonthly?: number;
    annualTotal?: number;
    annualSavings?: number;
    ctaAr: string;
    ctaEn: string;
    href: string;
    isPaidStripe?: boolean;
    highlightsAr: string[];
    highlightsEn: string[];
    featured?: boolean;
    darkCard?: boolean;
  }[] = [
    {
      key: "free",
      titleAr: "المجانية",
      titleEn: "Free",
      subtitleAr: "مناسبة لتجربة المنصة والبداية الفردية بدون بطاقة",
      subtitleEn: "Ideal to explore Qadayana with zero commitment",
      badgeAr: "بدون بطاقة",
      badgeEn: "No card required",
      amount: 0,
      ctaAr: "ابدأ مجانًا",
      ctaEn: "Start free",
      href: "/setup/account",
      highlightsAr: [
        "قضية واحدة نشطة · مستخدم واحد",
        "جدول الجلسات والتقويم الهجري والميلادي",
        "حفظ حتى 10 مستندات و5 موكلين",
        "إمكانية الترقية في أي وقت",
      ],
      highlightsEn: [
        "1 active matter · 1 user seat",
        "Hearings schedule & Hijri/Gregorian sync",
        "Up to 10 documents & 5 clients",
        "Upgrade anytime as your firm grows",
      ],
    },
    {
      key: "essential",
      titleAr: "الأساسية",
      titleEn: "Essential",
      subtitleAr: "الباقة المفضلة للمكاتب الناشئة والصغيرة لإدارة العمل القانوني",
      subtitleEn: "Preferred choice for growing small & mid-sized law firms",
      badgeAr: "اشترك فيها الكثيرون",
      badgeEn: "Subscribed by many",
      amount: essentialPricing.effectiveMonthly,
      originalMonthly: isAnnual ? essentialPricing.monthlyPrice : undefined,
      annualTotal: isAnnual ? essentialPricing.annualTotal : undefined,
      annualSavings: isAnnual ? essentialPricing.annualSavings : undefined,
      ctaAr: "اشترك في الأساسية",
      ctaEn: "Subscribe to Essential",
      href: `/firm/billing/checkout?plan=essential&cycle=${billingCycle}`,
      isPaidStripe: true,
      featured: true,
      highlightsAr: [
        "حتى 50 قضية نشطة · 3 مقاعد",
        "أرشفة القضايا وسلة المهملات",
        "حتى 150 مستندًا و50 موكلًا",
        "حماية الأعضاء وصلاحيات تنزيل المستندات",
        "دعم فني عبر التذاكر خلال 24 ساعة",
      ],
      highlightsEn: [
        "Up to 50 matters · 3 team seats",
        "Case archive & trash restoration",
        "Up to 150 documents & 50 clients",
        "Member protection & download controls",
        "24h ticket customer support",
      ],
    },
    {
      key: "professional",
      titleAr: "الاحترافية",
      titleEn: "Professional",
      subtitleAr: "الخيار المتكامل لفرق المحاماة المتنامية والتقارير الكاملة",
      subtitleEn: "Complete suite for expanding law firms & full analytics",
      badgeAr: "للفرق المتنامية",
      badgeEn: "For growing teams",
      amount: professionalPricing.effectiveMonthly,
      originalMonthly: isAnnual ? professionalPricing.monthlyPrice : undefined,
      annualTotal: isAnnual ? professionalPricing.annualTotal : undefined,
      annualSavings: isAnnual ? professionalPricing.annualSavings : undefined,
      ctaAr: "اشترك في الاحترافية",
      ctaEn: "Subscribe to Professional",
      href: `/firm/billing/checkout?plan=professional&cycle=${billingCycle}`,
      isPaidStripe: true,
      highlightsAr: [
        "حتى 200 قضية نشطة · 12 مقعدًا",
        "صفحة المحامي المستقلة لكل محامٍ",
        "حتى 600 مستند و200 موكل",
        "تخصيص شعار ولون هوية المكتب",
        "إحصائيات متقدمة + استيراد Excel",
        "دعم فني ذو أولوية خلال ساعتين",
      ],
      highlightsEn: [
        "Up to 200 matters · 12 team seats",
        "Dedicated lawyer workspace portal",
        "Up to 600 documents & 200 clients",
        "Custom firm logo & accent branding",
        "Full analytics charts + Excel onboarding",
        "2h priority support SLA",
      ],
    },
    {
      key: "enterprise",
      titleAr: "المؤسسات والشركات",
      titleEn: "Enterprise",
      subtitleAr: "حلول مخصصة للمكاتب الكبرى والإدارات القانونية",
      subtitleEn: "Tailored scale, governance, and SLA for large firms",
      badgeAr: "تسعير مخصص",
      badgeEn: "Tailored quote",
      amount: null,
      ctaAr: "اطلب عرضًا مخصصًا",
      ctaEn: "Request custom quote",
      href: "/support#ticket-form",
      darkCard: true,
      highlightsAr: [
        "قضايا ومستندات وموكلون غير محدودين",
        "عدد مقاعد مخصص حسب هيكل المكتب",
        "صلاحيات مخصصة وتقارير تنفيذية",
        "جلسة تهيئة ونقل بيانات كاملة للفريق",
        "مدير حساب مخصص واتفاقية SLA",
      ],
      highlightsEn: [
        "Unlimited matters, files & clients",
        "Custom seats tailored to your firm",
        "Custom permissions & executive reports",
        "Dedicated team onboarding & migration",
        "Dedicated account manager & SLA",
      ],
    },
  ];

  const isRowDifferent = (values: Record<PricingPlanKey, FeatureCellValue>) => {
    const serialize = (val: FeatureCellValue) =>
      val.type === "text" ? `text:${val.en}` : val.type;
    const first = serialize(values.free);
    return (
      serialize(values.essential) !== first ||
      serialize(values.professional) !== first ||
      serialize(values.enterprise) !== first
    );
  };

  const visibleCategories = useMemo(() => {
    return COMPARISON_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => ({
        ...cat,
        rows: showDifferencesOnly
          ? cat.rows.filter((r) => isRowDifferent(r.values))
          : cat.rows,
      }))
      .filter((cat) => cat.rows.length > 0);
  }, [selectedCategory, showDifferencesOnly]);

  const allCollapsed =
    visibleCategories.length > 0 &&
    visibleCategories.every((c) => collapsedCategories[c.id]);

  const handleToggleAllCategories = () => {
    if (allCollapsed) {
      setCollapsedCategories({});
    } else {
      const next: Record<string, boolean> = {};
      visibleCategories.forEach((c) => {
        next[c.id] = true;
      });
      setCollapsedCategories(next);
    }
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToComparison = (planKey: PricingPlanKey) => {
    setHighlightedPlan(planKey);
    scrollToElement("plans-comparison");
  };

  const renderCellValue = (val: FeatureCellValue, featured?: boolean) => {
    if (val.type === "included") {
      return (
        <span
          className={cn(
            "inline-flex size-[26px] items-center justify-center rounded-full",
            featured ? "bg-firm text-on-firm" : "bg-firm-soft text-firm"
          )}
          aria-label={isAr ? "متوفر" : "Included"}
        >
          <CheckIcon className="size-3.5 stroke-[2.6]" />
        </span>
      );
    }
    if (val.type === "excluded") {
      return (
        <span
          className="inline-flex size-[26px] items-center justify-center rounded-full bg-raised text-j2-muted/60"
          aria-label={isAr ? "غير متوفر" : "Not included"}
        >
          <MinusIcon className="size-3.5" />
        </span>
      );
    }
    return (
      <span
        className={cn(
          "inline-block rounded-full px-[10px] py-[4px] text-[12px] font-bold leading-[1.4]",
          featured ? "bg-firm-soft text-firm" : "bg-raised text-ink"
        )}
      >
        {isAr ? val.ar : val.en}
      </span>
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[36px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
      {/* Top Section Header & Annual 20% Discount Callout Banner */}
      <div className="flex flex-col gap-[20px]">
        {variant === "landing" && (
          <div className="flex flex-wrap items-end justify-between gap-[16px]">
            <div className="flex flex-col gap-[8px]">
              <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-firm-soft px-[12px] py-[4px] text-[12px] font-bold text-firm">
                <SparklesIcon className="size-3.5" />
                <span>{isAr ? "الباقات والخطط" : "Qadayana Plans"}</span>
              </span>
              <h2 className="text-[32px] font-bold leading-[1.35] text-[#161b26] dark:text-ink max-sm:text-[24px]">
                {isAr
                  ? "باقات واضحة تناسب حجم مكتبك"
                  : "Transparent packages tailored for every firm"}
              </h2>
              <p className="text-[15px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "ابدأ مجانًا بدون بطاقة ائتمان، أو قارن كافة المزايا واشترك شهريًا أو سنويًا بعملة الريال السعودي."
                  : "Start free without a card, or compare every feature and subscribe monthly or annually in SAR."}
              </p>
            </div>

            {showStandaloneLink && (
              <Link
                href={`/pricing?cycle=${billingCycle}`}
                className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-[#dce6e4] bg-[#f4f8f7] px-[18px] text-[13px] font-bold text-firm transition-colors hover:bg-firm-soft dark:border-line dark:bg-surface"
              >
                {isAr
                  ? "فتح صفحة الأسعار الكاملة ←"
                  : "Open standalone pricing page →"}
              </Link>
            )}
          </div>
        )}

        {/* Prominent 20% Annual Discount Promo Strip + Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-[18px] rounded-[18px] border border-[#bfe6dc] bg-gradient-to-l from-[#eef5f3] via-[#e2f5f1] to-[#eef5f3] px-[24px] py-[18px] dark:border-line dark:bg-none dark:bg-surface">
          <div className="flex items-center gap-[12px]">
            <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[12px] bg-firm text-on-firm shadow-xs">
              <CalendarIcon className="size-5" />
            </span>
            <div className="flex flex-col gap-[2px]">
              <p className="text-[16px] font-bold leading-[1.45] text-[#0b2925] dark:text-ink">
                {isAr
                  ? "احصل على خصم سنوي 20% لما تشترك في الباقات السنوية"
                  : "Get a 20% annual discount when subscribing to yearly plans"}
              </p>
              <p className="text-[13px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "بدّل بين الباقات الشهرية والسنوية أدناه لمعاينة الأسعار وتوفير 20% مباشرة."
                  : "Switch between monthly and annual plans below to preview prices with 20% savings."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[10px]">
            <button
              type="button"
              data-testid="pricing-btn-monthly"
              onClick={() => {
                setBillingCycle("monthly");
                scrollToElement("plans-cards");
              }}
              className={cn(
                "inline-flex h-[40px] cursor-pointer items-center gap-[7px] rounded-[10px] px-[16px] text-[13px] font-bold transition-all",
                !isAnnual
                  ? "bg-firm text-on-firm shadow-xs"
                  : "border border-[#dce6e4] bg-white text-[#161b26] hover:border-firm hover:text-firm dark:border-line dark:bg-raised dark:text-ink"
              )}
            >
              <LayersIcon className="size-4" />
              <span>{isAr ? "عرض الباقات الشهرية" : "Monthly plans"}</span>
            </button>

            <button
              type="button"
              data-testid="pricing-btn-annual"
              onClick={() => {
                setBillingCycle("annual");
                scrollToElement("plans-cards");
              }}
              className={cn(
                "inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[10px] px-[16px] text-[13px] font-bold transition-all",
                isAnnual
                  ? "bg-[#0b2925] text-[#72dec8] shadow-xs ring-2 ring-firm/35"
                  : "border border-firm/35 bg-white text-firm hover:bg-firm-soft dark:border-line dark:bg-raised"
              )}
            >
              <span>{isAr ? "الباقات السنوية" : "Annual plans"}</span>
              <span
                className={cn(
                  "rounded-full px-[8px] py-[2px] text-[11px] font-bold",
                  isAnnual
                    ? "bg-[#72dec8] text-[#09231f]"
                    : "bg-firm text-on-firm"
                )}
              >
                {isAr ? "خصم 20%" : "20% OFF"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Plan Cards Grid (Riyal icon strictly inside the cards next to the price) */}
      <div
        id="plans-cards"
        className="grid scroll-mt-[100px] grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-4"
      >
        {planMeta.map((plan) => {
          const highlights = isAr ? plan.highlightsAr : plan.highlightsEn;
          const isHighlighted = highlightedPlan === plan.key;

          return (
            <div
              key={plan.key}
              data-testid={`plan-card-${plan.key}`}
              className={cn(
                "relative flex flex-col justify-between gap-[20px] rounded-[20px] p-[24px] transition-all duration-200 hover:-translate-y-1",
                plan.darkCard
                  ? "border border-[#19534b] bg-[#0b2925] text-white shadow-lg"
                  : plan.featured
                  ? "border-2 border-firm bg-white shadow-xl dark:bg-surface"
                  : "border border-[#dce6e4] bg-[#f4f8f7] shadow-xs dark:border-line dark:bg-surface",
                isHighlighted && !plan.darkCard && !plan.featured
                  ? "ring-2 ring-firm/35"
                  : ""
              )}
            >
              <div className="flex flex-col gap-[12px]">
                <div className="flex flex-wrap items-center justify-between gap-[8px]">
                  <h3
                    className={cn(
                      "text-[22px] font-bold leading-[1.35]",
                      plan.darkCard
                        ? "text-[#72dec8]"
                        : plan.featured
                        ? "text-firm"
                        : "text-[#161b26] dark:text-ink"
                    )}
                  >
                    {isAr ? plan.titleAr : plan.titleEn}
                  </h3>

                  {(plan.badgeAr || plan.badgeEn) && (
                    <span
                      className={cn(
                        "rounded-full px-[10px] py-[3px] text-[11px] font-bold",
                        plan.darkCard
                          ? "bg-white/10 text-[#72dec8]"
                          : plan.featured
                          ? "bg-firm text-on-firm shadow-2xs"
                          : "bg-firm-soft text-firm"
                      )}
                    >
                      {isAr ? plan.badgeAr : plan.badgeEn}
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    "min-h-[42px] text-[13px] leading-[1.6]",
                    plan.darkCard
                      ? "text-[#cbe5df]"
                      : "text-[#4b5e5a] dark:text-j2-muted"
                  )}
                >
                  {isAr ? plan.subtitleAr : plan.subtitleEn}
                </p>

                {/* Price Block INSIDE Card */}
                <div
                  className={cn(
                    "flex flex-col gap-[5px] border-y py-[14px]",
                    plan.darkCard
                      ? "border-white/12"
                      : "border-[#dce6e4] dark:border-line"
                  )}
                >
                  {plan.amount !== null ? (
                    <>
                      <div className="flex flex-wrap items-baseline gap-[8px]">
                        <span
                          className={cn(
                            "text-[36px] font-bold leading-[1.2]",
                            plan.darkCard
                              ? "text-white"
                              : plan.featured
                              ? "text-firm"
                              : "text-[#161b26] dark:text-ink"
                          )}
                        >
                          <J2Price
                            amount={plan.amount}
                            isAr={isAr}
                            iconClassName="size-[0.72em] text-firm"
                            suffix={
                              <span
                                className={cn(
                                  "text-[13px] font-medium",
                                  plan.darkCard
                                    ? "text-[#cbe5df]"
                                    : "text-[#4b5e5a] dark:text-j2-muted"
                                )}
                              >
                                {isAr ? "/ شهر" : "/ mo"}
                              </span>
                            }
                          />
                        </span>

                        {plan.originalMonthly !== undefined && (
                          <span className="font-latin text-[13px] text-j2-muted line-through">
                            {plan.originalMonthly}
                          </span>
                        )}
                      </div>

                      {plan.amount === 0 ? (
                        <span className="text-[11px] font-medium text-[#4b5e5a] dark:text-j2-muted">
                          {isAr
                            ? "مجانية دائمًا للبداية والتجربة"
                            : "Free forever to get started"}
                        </span>
                      ) : isAnnual && plan.annualTotal ? (
                        <div className="flex flex-wrap items-center gap-[6px] text-[11px] font-semibold text-firm">
                          <span>
                            {isAr ? "تُدفع سنويًا:" : "Billed annually:"}
                          </span>
                          <J2Price
                            amount={plan.annualTotal}
                            isAr={isAr}
                            iconClassName="size-[11px]"
                          />
                          <span className="rounded-full bg-firm-soft px-[6px] py-[1px] text-[10px]">
                            {isAr
                              ? `وفّر ${plan.annualSavings}`
                              : `Save ${plan.annualSavings}`}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[11px] font-medium text-[#4b5e5a] dark:text-j2-muted">
                          {isAr
                            ? "فوترة شهرية مرنة · خصم 20% عند الدفع السنوي"
                            : "Flexible monthly billing · 20% off annually"}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="text-[30px] font-bold leading-[1.3] text-white">
                        {isAr ? "حسب العرض" : "Custom quote"}
                      </p>
                      <span className="text-[11px] font-medium text-[#cbe5df]">
                        {isAr
                          ? "سعر مرن حسب عدد المقاعد والمتطلبات"
                          : "Flexible pricing based on seats & needs"}
                      </span>
                    </>
                  )}
                </div>

                {/* Primary CTA */}
                <Link
                  href={plan.href}
                  className={cn(
                    "flex h-[44px] w-full items-center justify-center gap-[6px] rounded-[10px] text-[13px] font-bold transition-all",
                    plan.darkCard
                      ? "bg-[#72dec8] text-[#09231f] hover:bg-[#8be7d4]"
                      : plan.featured
                      ? "bg-firm text-on-firm hover:opacity-90"
                      : "border border-[#dce6e4] bg-white text-[#161b26] hover:border-firm hover:bg-firm-soft hover:text-firm dark:border-line dark:bg-raised dark:text-ink"
                  )}
                >
                  {plan.isPaidStripe && (
                    <CreditCardIcon className="size-3.5 shrink-0" />
                  )}
                  <span>{isAr ? plan.ctaAr : plan.ctaEn}</span>
                </Link>

                {plan.isPaidStripe && (
                  <p className="text-center text-[11px] font-medium text-[#4b5e5a] dark:text-j2-muted">
                    {isAr
                      ? "دفع آمن عبر Stripe (وضع تجريبي)"
                      : "Secured via Stripe (Test Mode)"}
                  </p>
                )}

                {/* Top Plan Features List */}
                <div className="flex flex-col gap-[8px] pt-[2px]">
                  <p
                    className={cn(
                      "text-[12px] font-bold",
                      plan.darkCard
                        ? "text-[#72dec8]"
                        : "text-[#161b26] dark:text-ink"
                    )}
                  >
                    {isAr ? "أبرز مميزات الباقة:" : "Key highlights:"}
                  </p>
                  <ul className="flex flex-col gap-[8px]">
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className={cn(
                          "flex items-start gap-[8px] text-[12.5px] leading-[1.55]",
                          plan.darkCard
                            ? "text-[#e2f5f1]"
                            : "text-[#354642] dark:text-ink/90"
                        )}
                      >
                        <CheckIcon
                          className={cn(
                            "mt-[2px] size-3.5 shrink-0",
                            plan.darkCard ? "text-[#72dec8]" : "text-firm"
                          )}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Scroll directly to Comparison Table */}
              <button
                type="button"
                onClick={() => scrollToComparison(plan.key)}
                className={cn(
                  "inline-flex w-full cursor-pointer items-center justify-center gap-[6px] border-t pt-[12px] text-[12px] font-bold transition-colors",
                  plan.darkCard
                    ? "border-white/12 text-[#72dec8] hover:text-white"
                    : "border-[#dce6e4] text-firm hover:opacity-80 dark:border-line"
                )}
              >
                <span>
                  {isAr
                    ? `عرض كافة مميزات ${plan.titleAr}`
                    : `See all ${plan.titleEn} features`}
                </span>
                <ArrowDownIcon className="size-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Value Guarantees Strip */}
      <div className="grid grid-cols-1 gap-[12px] rounded-[16px] border border-[#dce6e4] bg-[#f4f8f7] px-[24px] py-[18px] sm:grid-cols-2 lg:grid-cols-4 dark:border-line dark:bg-surface">
        {[
          {
            icon: ZapIcon,
            ar: "تفعيل فوري لمكتبك خلال دقائق",
            en: "Launch your firm workspace in minutes",
          },
          {
            icon: ShieldCheckIcon,
            ar: "خصوصية وعزل كامل لملفات المكتب",
            en: "Isolated, confidential firm records",
          },
          {
            icon: SparklesIcon,
            ar: "دعم Stripe التجريبي للاشتراك الشهري والسنوي",
            en: "Stripe Test Mode ready for monthly & annual",
          },
          {
            icon: HeadphonesIcon,
            ar: "دعم فني وإرشاد تشغيل باللغة العربية",
            en: "Arabic onboarding & dedicated support",
          },
        ].map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.ar}
              className="flex items-center gap-[10px] text-[13px] font-semibold text-[#161b26] dark:text-ink"
            >
              <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] bg-white text-firm shadow-2xs dark:bg-raised">
                <IconComp className="size-4" />
              </span>
              <span>{isAr ? item.ar : item.en}</span>
            </div>
          );
        })}
      </div>

      {/* Salla-Style Detailed Feature Comparison Matrix */}
      <div
        id="plans-comparison"
        className="flex scroll-mt-[96px] flex-col gap-[20px] pt-[8px]"
      >
        <div className="flex flex-wrap items-end justify-between gap-[16px]">
          <div className="flex flex-col gap-[6px]">
            <span className="text-[12px] font-bold text-firm">
              {isAr ? "مقارنة شاملة للباقات" : "FULL PLAN COMPARISON"}
            </span>
            <h3 className="text-[28px] font-bold leading-[1.35] text-[#161b26] dark:text-ink max-sm:text-[22px]">
              {isAr
                ? "قارن بين جميع المميزات في كل باقة"
                : "Compare every feature across all plans"}
            </h3>
            <p className="text-[14px] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "اضغط على أي ميزة لعرض شرحها التفصيلي، أو صفِّ الجدول حسب الفئة أو الفروقات فقط."
                : "Click any feature to read its full description, or filter by category and differences."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <label className="flex cursor-pointer items-center gap-[8px] rounded-[10px] border border-[#dce6e4] bg-white px-[12px] py-[8px] text-[13px] font-bold text-[#161b26] dark:border-line dark:bg-surface dark:text-ink">
              <Switch
                checked={showDifferencesOnly}
                onCheckedChange={setShowDifferencesOnly}
                aria-label={
                  isAr ? "إظهار الفروقات فقط" : "Show differences only"
                }
              />
              <span>{isAr ? "إظهار الفروقات فقط" : "Differences only"}</span>
            </label>

            <button
              type="button"
              onClick={handleToggleAllCategories}
              className="cursor-pointer rounded-[10px] border border-[#dce6e4] bg-white px-[14px] py-[8px] text-[13px] font-bold text-firm transition-colors hover:bg-firm-soft dark:border-line dark:bg-surface"
            >
              {allCollapsed
                ? isAr
                  ? "توسيع كل الأقسام"
                  : "Expand all"
                : isAr
                ? "طي كل الأقسام"
                : "Collapse all"}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-[8px]">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "cursor-pointer rounded-full px-[14px] py-[7px] text-[13px] font-bold transition-colors",
              selectedCategory === "all"
                ? "bg-firm text-on-firm"
                : "border border-[#dce6e4] bg-white text-[#4b5e5a] hover:border-firm/40 hover:text-firm dark:border-line dark:bg-surface dark:text-j2-muted"
            )}
          >
            {isAr ? "جميع المميزات" : "All features"}
          </button>
          {COMPARISON_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "cursor-pointer rounded-full px-[14px] py-[7px] text-[13px] font-bold transition-colors",
                selectedCategory === cat.id
                  ? "bg-firm text-on-firm"
                  : "border border-[#dce6e4] bg-white text-[#4b5e5a] hover:border-firm/40 hover:text-firm dark:border-line dark:bg-surface dark:text-j2-muted"
              )}
            >
              {isAr ? cat.titleAr : cat.titleEn}
            </button>
          ))}
        </div>

        {/* Mobile / Tablet Plan Selector Tabs (< lg) */}
        <div className="flex flex-col gap-[16px] lg:hidden">
          <div className="grid grid-cols-2 gap-[8px] sm:grid-cols-4">
            {planMeta.map((p) => {
              const active = highlightedPlan === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setHighlightedPlan(p.key)}
                  className={cn(
                    "flex cursor-pointer flex-col items-center gap-[2px] rounded-[12px] border px-[10px] py-[10px] text-center transition-all",
                    active
                      ? "border-firm bg-firm text-on-firm shadow-xs"
                      : "border-[#dce6e4] bg-white text-[#161b26] dark:border-line dark:bg-surface dark:text-ink"
                  )}
                >
                  <span className="text-[13px] font-bold">
                    {isAr ? p.titleAr : p.titleEn}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-semibold",
                      active ? "text-white/90" : "text-firm"
                    )}
                  >
                    {p.amount !== null ? (
                      <J2Price
                        amount={p.amount}
                        isAr={isAr}
                        iconClassName="size-[11px]"
                      />
                    ) : isAr ? (
                      "حسب العرض"
                    ) : (
                      "Custom"
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-[14px]">
            {visibleCategories.map((cat) => {
              const isCollapsed = Boolean(collapsedCategories[cat.id]);
              return (
                <div
                  key={cat.id}
                  className="overflow-hidden rounded-[16px] border border-[#dce6e4] bg-white dark:border-line dark:bg-surface"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedCategories((prev) => ({
                        ...prev,
                        [cat.id]: !prev[cat.id],
                      }))
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-[12px] bg-[#eef5f3] px-[16px] py-[14px] text-start dark:bg-raised"
                  >
                    <div>
                      <p className="text-[15px] font-bold text-[#161b26] dark:text-ink">
                        {isAr ? cat.titleAr : cat.titleEn}
                      </p>
                      <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                        {isAr ? cat.subtitleAr : cat.subtitleEn}
                      </p>
                    </div>
                    <ChevronDownIcon
                      className={cn(
                        "size-4 shrink-0 text-firm transition-transform",
                        isCollapsed && "-rotate-90"
                      )}
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-[#e6eeec] dark:divide-line">
                      {cat.rows.map((row) => {
                        const expanded = Boolean(expandedFeatureIds[row.id]);
                        return (
                          <div key={row.id} className="px-[16px] py-[12px]">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedFeatureIds((prev) => ({
                                  ...prev,
                                  [row.id]: !prev[row.id],
                                }))
                              }
                              className="flex w-full cursor-pointer items-center justify-between gap-[12px] text-start"
                            >
                              <span className="inline-flex items-center gap-[6px] text-[13.5px] font-semibold text-[#161b26] dark:text-ink">
                                <span>{isAr ? row.labelAr : row.labelEn}</span>
                                <InfoIcon className="size-3.5 shrink-0 text-j2-muted" />
                              </span>
                              <div className="shrink-0">
                                {renderCellValue(
                                  row.values[highlightedPlan],
                                  highlightedPlan === "essential"
                                )}
                              </div>
                            </button>
                            {expanded && (
                              <p className="mt-[6px] text-[12px] leading-[1.6] text-[#4b5e5a] dark:text-j2-muted">
                                {isAr ? row.descAr : row.descEn}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop 5-Column Salla Comparison Matrix (lg+) */}
        <div className="hidden rounded-[20px] border border-[#dce6e4] bg-white shadow-sm dark:border-line dark:bg-surface lg:block">
          {/* Sticky Plan Header Strip */}
          <div className="sticky top-[84px] z-20 grid grid-cols-[1.5fr_repeat(4,1fr)] items-stretch rounded-t-[20px] border-b border-[#dce6e4] bg-white/95 backdrop-blur-xs dark:border-line dark:bg-surface/95">
            <div className="flex flex-col justify-center gap-[4px] p-[20px]">
              <span className="text-[16px] font-bold text-[#161b26] dark:text-ink">
                {isAr ? "المميزات والخدمات" : "Features & Capabilities"}
              </span>
              <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                {isAnnual
                  ? isAr
                    ? "أسعار الباقات السنوية (خصم 20%)"
                    : "Annual plan pricing (20% off)"
                  : isAr
                  ? "أسعار الباقات الشهرية"
                  : "Monthly plan pricing"}
              </span>
            </div>

            {planMeta.map((p) => {
              const isSelectedCol = highlightedPlan === p.key;
              return (
                <div
                  key={p.key}
                  onClick={() => setHighlightedPlan(p.key)}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-between gap-[10px] border-s border-[#e6eeec] p-[18px] text-center transition-colors dark:border-line",
                    p.featured
                      ? "bg-firm-soft/45 dark:bg-firm-soft/30"
                      : isSelectedCol
                      ? "bg-[#f4f8f7] dark:bg-raised"
                      : ""
                  )}
                >
                  <div className="flex flex-col items-center gap-[4px]">
                    <div className="flex flex-wrap items-center justify-center gap-[6px]">
                      <span
                        className={cn(
                          "text-[16px] font-bold",
                          p.featured
                            ? "text-firm"
                            : "text-[#161b26] dark:text-ink"
                        )}
                      >
                        {isAr ? p.titleAr : p.titleEn}
                      </span>
                      {p.featured && (
                        <span className="rounded-full bg-firm px-[7px] py-[1px] text-[10px] font-bold text-on-firm">
                          {isAr ? "اشترك فيها الكثيرون" : "Popular"}
                        </span>
                      )}
                    </div>
                    <div className="text-[18px] font-bold text-firm">
                      {p.amount !== null ? (
                        <J2Price
                          amount={p.amount}
                          isAr={isAr}
                          iconClassName="size-[0.78em]"
                          suffix={
                            <span className="text-[11px] font-normal text-j2-muted">
                              {isAr ? "/ شهر" : "/ mo"}
                            </span>
                          }
                        />
                      ) : (
                        <span className="text-[15px] font-bold text-[#161b26] dark:text-ink">
                          {isAr ? "حسب العرض" : "Custom quote"}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={p.href}
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "flex h-[34px] w-full items-center justify-center rounded-[8px] text-[12px] font-bold transition-all",
                      p.featured
                        ? "bg-firm text-on-firm hover:opacity-90"
                        : "border border-[#dce6e4] bg-white text-[#161b26] hover:border-firm hover:text-firm dark:border-line dark:bg-raised dark:text-ink"
                    )}
                  >
                    {isAr ? p.ctaAr : p.ctaEn}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Collapsible Feature Categories & Rows */}
          <div className="divide-y divide-[#e6eeec] dark:divide-line">
            {visibleCategories.map((cat) => {
              const isCollapsed = Boolean(collapsedCategories[cat.id]);
              return (
                <div key={cat.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedCategories((prev) => ({
                        ...prev,
                        [cat.id]: !prev[cat.id],
                      }))
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-[12px] bg-[#eef5f3]/80 px-[20px] py-[14px] text-start transition-colors hover:bg-[#e2f5f1] dark:bg-raised dark:hover:bg-j2-neutral"
                  >
                    <div className="flex items-center gap-[10px]">
                      <span className="text-[15px] font-bold text-[#161b26] dark:text-ink">
                        {isAr ? cat.titleAr : cat.titleEn}
                      </span>
                      <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                        — {isAr ? cat.subtitleAr : cat.subtitleEn}
                      </span>
                    </div>
                    <ChevronDownIcon
                      className={cn(
                        "size-4 shrink-0 text-firm transition-transform duration-200",
                        isCollapsed && "-rotate-90"
                      )}
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="divide-y divide-[#eef2f1] dark:divide-line">
                      {cat.rows.map((row) => {
                        const isExpanded = Boolean(expandedFeatureIds[row.id]);
                        return (
                          <div
                            key={row.id}
                            className="transition-colors hover:bg-[#f9fbfb] dark:hover:bg-raised/40"
                          >
                            <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] items-center">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedFeatureIds((prev) => ({
                                    ...prev,
                                    [row.id]: !prev[row.id],
                                  }))
                                }
                                className="flex cursor-pointer items-center justify-between gap-[10px] px-[20px] py-[14px] text-start"
                              >
                                <span className="text-[13.5px] font-semibold text-[#161b26] dark:text-ink">
                                  {isAr ? row.labelAr : row.labelEn}
                                </span>
                                <InfoIcon
                                  className={cn(
                                    "size-4 shrink-0 transition-colors",
                                    isExpanded
                                      ? "text-firm"
                                      : "text-j2-muted/70 hover:text-firm"
                                  )}
                                />
                              </button>

                              {planMeta.map((p) => (
                                <div
                                  key={p.key}
                                  className={cn(
                                    "flex h-full items-center justify-center border-s border-[#eef2f1] px-[12px] py-[14px] text-center dark:border-line",
                                    p.featured
                                      ? "bg-firm-soft/25 dark:bg-firm-soft/15"
                                      : highlightedPlan === p.key
                                      ? "bg-[#f4f8f7]/70 dark:bg-raised/40"
                                      : ""
                                  )}
                                >
                                  {renderCellValue(row.values[p.key], p.featured)}
                                </div>
                              ))}
                            </div>

                            {isExpanded && (
                              <div className="border-t border-dashed border-[#dce6e4] bg-[#f4f8f7] px-[20px] py-[10px] text-[12.5px] leading-[1.65] text-[#4b5e5a] dark:border-line dark:bg-raised dark:text-j2-muted">
                                {isAr ? row.descAr : row.descEn}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
