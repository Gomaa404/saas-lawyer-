"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { BillingCycle } from "@/lib/pricing-plans";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { HeroAnimatedPreview } from "@/components/marketing/HeroAnimatedPreview";
import { WorkspaceShowcaseBand } from "@/components/marketing/WorkspaceShowcaseBand";
import { PricingShowcaseSection } from "@/components/marketing/PricingShowcaseSection";
import { RightsObligationsSection } from "@/components/marketing/RightsObligationsSection";
import { ChevronDownIcon } from "lucide-react";

type TrackKey = "management" | "lawyer" | "finance" | "team" | "support";

export default function LandingHomePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";

  const [activeTrack, setActiveTrack] = useState<TrackKey>("management");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const trackTargets: Record<TrackKey, string> = {
    management: "solution-cases",
    lawyer: "solution-hearings",
    finance: "solution-billing",
    team: "solution-lawyers",
    support: "solution-governance",
  };

  const connectedModules = [
    { id: "solution-cases", ar: "القضايا", en: "Matters" },
    { id: "solution-hearings", ar: "الجلسات", en: "Hearings" },
    { id: "solution-hearings", ar: "المواعيد", en: "Appointments" },
    { id: "solution-docs", ar: "المستندات", en: "Documents" },
    { id: "solution-lawyers", ar: "المحامون", en: "Lawyers" },
    { id: "solution-lawyers", ar: "الموكلون", en: "Clients" },
    { id: "solution-billing", ar: "الفواتير", en: "Billing" },
  ];

  const journeyTracks: { key: TrackKey; ar: string; en: string }[] = [
    { key: "management", ar: "إدارة المكتب", en: "Firm management" },
    { key: "lawyer", ar: "منصة المحامي", en: "Lawyer workspace" },
    { key: "finance", ar: "الإدارة المالية", en: "Financial ops" },
    { key: "team", ar: "فريق العمل", en: "Legal team" },
    { key: "support", ar: "الصلاحيات والهوية", en: "Roles & branding" },
  ];

  return (
    <PublicSiteShell activeNav="home">
      {/* Band 1: Full-Height Legal Emerald Hero Section */}
      <section
        data-node-id="55:98"
        data-testid="landing-hero-section"
        className="relative flex min-h-dvh w-full flex-col justify-center overflow-hidden bg-gradient-to-b from-[#08221e] via-[#0c2f2a] to-[#0f3d37] pt-[84px]"
      >
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-[56px] px-[80px] py-[40px] lg:grid-cols-[1fr_572px] max-xl:px-[32px] max-sm:gap-[28px] max-sm:px-[16px] max-sm:py-[32px]">
          {/* Calm Editorial Hero Copy */}
          <div
            data-node-id="55:124"
            className="j2-fade-up flex flex-col items-start gap-[24px]"
          >
            <div className="inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-px w-[28px] bg-[#72dec8]/65"
              />
              <p className="text-[13px] font-medium leading-[1.6] text-[#8cdbc9]">
                {isAr
                  ? "قضايانا — نظام إدارة المكاتب القانونية"
                  : "Qadayana — Law Firm Workspace"}
              </p>
            </div>

            <h1 className="text-[44px] font-bold leading-[1.35] tracking-tight text-[#f4faf8] max-xl:text-[36px] max-sm:text-[28px]">
              {isAr ? (
                <>
                  أعمال مكتبك القانونية،
                  <br />
                  <span className="font-medium text-[#b5e8dd]">
                    بوضوحٍ وتنظيم متكامل
                  </span>
                </>
              ) : (
                <>
                  Your firm’s legal work,
                  <br />
                  <span className="font-medium text-[#b5e8dd]">
                    organized with clarity
                  </span>
                </>
              )}
            </h1>

            <p className="max-w-[460px] text-[16px] font-normal leading-[1.85] text-[#cbe5df]/85 max-sm:text-[14.5px]">
              {isAr
                ? "أدِر القضايا والجلسات والمستندات وفريق المحامين من مساحة عربية هادئة تمنح مكتبك رؤية واضحة دون تعقيد."
                : "Manage matters, court hearings, documents, and your legal team from one calm workspace designed for clarity."}
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[4px]">
              <Link
                href="/setup/account"
                data-testid="hero-cta-start"
                className="inline-flex h-[46px] min-w-[176px] items-center justify-center rounded-[10px] bg-[#72dec8] px-[24px] text-[14px] font-bold leading-[1.65] text-[#09231f] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8be7d4]"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
              <button
                type="button"
                data-testid="hero-goto-plans"
                onClick={() => {
                  setBillingCycle("monthly");
                  scrollToSection("plans");
                }}
                className="inline-flex h-[46px] cursor-pointer items-center justify-center rounded-[10px] border border-white/25 bg-white/8 px-[20px] text-[14px] font-bold text-[#f4faf8] transition-colors hover:border-[#72dec8]/60 hover:bg-white/14"
              >
                {isAr ? "الباقات" : "Plans"}
              </button>
              <button
                type="button"
                data-testid="hero-goto-annual-plans"
                onClick={() => {
                  setBillingCycle("annual");
                  scrollToSection("plans");
                }}
                className="inline-flex h-[46px] cursor-pointer items-center gap-[8px] rounded-[10px] border border-[#72dec8]/55 bg-[#72dec8]/12 px-[18px] text-[13px] font-bold text-[#72dec8] transition-colors hover:bg-[#72dec8]/20"
              >
                <span>{isAr ? "الباقات السنوية" : "Annual plans"}</span>
                <span className="rounded-full bg-[#72dec8] px-[8px] py-[2px] text-[11px] font-bold text-[#09231f]">
                  {isAr ? "خصم 20%" : "20% OFF"}
                </span>
              </button>
            </div>
          </div>

          {/* Synchronized Dual Desktop + Mobile Interactive Preview Stage */}
          <HeroAnimatedPreview isAr={isAr} />
        </div>

        {/* Calm Architectural Bottom Fold Scroll Cue */}
        <div className="flex items-center justify-center px-[24px] pb-[24px]">
          <div className="flex w-full max-w-[360px] items-center justify-center gap-[14px]">
            <span aria-hidden="true" className="h-px flex-1 bg-white/12" />
            <button
              type="button"
              onClick={() => scrollToSection("plans")}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-[7px] text-[12px] font-medium text-[#cbe5df]/80 transition-colors hover:text-[#72dec8]"
            >
              <span>
                {isAr ? "تصفح الحلول والباقات" : "Explore solutions & plans"}
              </span>
              <ChevronDownIcon className="j2-scroll-glide size-3.5 text-[#72dec8]/90" />
            </button>
            <span aria-hidden="true" className="h-px flex-1 bg-white/12" />
          </div>
        </div>
      </section>

      {/* Band 2: Full Pricing Cards, Annual Discount & Feature Comparison on Main Landing Page (#plans) */}
      <section
        id="plans"
        className="w-full scroll-mt-[92px] border-b border-[#dce6e4] bg-white py-[64px] dark:border-line dark:bg-canvas"
      >
        <PricingShowcaseSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          variant="landing"
          showStandaloneLink
        />
      </section>

      {/* Band 3: Connected Platform Strip */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[28px] px-[80px] py-[56px] max-xl:px-[32px] max-sm:px-[16px]">
        <h2 className="text-center text-[24px] font-bold leading-[1.65] text-[#161b26] dark:text-ink">
          {isAr
            ? "كل ما يحتاجه مكتبك، مترابط"
            : "Everything your firm needs, connected"}
        </h2>
        <div className="grid w-full grid-cols-2 gap-[14px] sm:grid-cols-4 lg:grid-cols-7 lg:gap-[20px]">
          {connectedModules.map((mod) => (
            <button
              key={mod.ar}
              type="button"
              onClick={() => scrollToSection(mod.id)}
              className="flex cursor-pointer items-center justify-center rounded-[10px] border border-[#dce6e4] bg-white px-[12px] py-[16px] text-center text-[16px] font-bold leading-[1.65] text-[#4b5e5a] transition-all hover:-translate-y-0.5 hover:border-firm/40 hover:bg-firm-soft hover:text-firm dark:border-line dark:bg-surface dark:text-j2-muted"
            >
              {isAr ? mod.ar : mod.en}
            </button>
          ))}
        </div>
      </section>

      {/* Band 4: Firm Journey Interactive Tabs */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[24px] px-[80px] pb-[36px] pt-[12px] max-xl:px-[32px] max-sm:px-[16px]">
        <h2 className="text-center text-[26px] font-bold leading-[1.65] text-[#161b26] dark:text-ink">
          {isAr
            ? "انطلق بأعمال مكتبك مهما كان احتياجك"
            : "Power your firm workflows at any scale"}
        </h2>
        <div className="grid w-full grid-cols-2 gap-[14px] sm:grid-cols-3 lg:grid-cols-5 lg:gap-[24px]">
          {journeyTracks.map((tr) => {
            const selected = activeTrack === tr.key;
            return (
              <button
                key={tr.key}
                type="button"
                onClick={() => {
                  setActiveTrack(tr.key);
                  scrollToSection(trackTargets[tr.key]);
                }}
                className={cn(
                  "cursor-pointer rounded-[10px] border px-[12px] py-[15px] text-center text-[13px] font-bold leading-[1.65] transition-all",
                  selected
                    ? "border-firm bg-firm text-on-firm shadow-sm"
                    : "border-[#dce6e4] bg-white text-firm hover:border-firm/50 hover:bg-firm-soft/50 dark:border-line dark:bg-surface"
                )}
              >
                {isAr ? tr.ar : tr.en}
              </button>
            );
          })}
        </div>
      </section>

      {/* Band 5: Features Section Heading */}
      <section
        id="solutions"
        className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] pb-[24px] pt-[12px] max-xl:px-[32px] max-sm:px-[16px]"
      >
        <h2 className="text-center text-[30px] font-bold leading-[1.65] text-[#161b26] dark:text-ink max-sm:text-[24px]">
          {isAr
            ? "حلول قضايانا تدعمك في كل خطوة من أعمالك القانونية"
            : "Qadayana solutions support every step of your legal practice"}
        </h2>
      </section>

      {/* Band 6: 6 Alternating Feature Showcases */}
      <div className="flex flex-col gap-[20px]">
        {/* Feature 1: Matters */}
        <section
          id="solution-cases"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "إدارة القضايا" : "Matters management"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "قضايا مكتبك منظمة، بخطوات واضحة"
                  : "Organized firm matters with clear steps"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "تابع ملفات القضايا وتحديثاتها من لوحة تحكم واحدة، وخلّك على اطلاع بأعمال المكتب."
                  : "Track case files and updates from one workspace and keep everyone aligned."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>
                  •{" "}
                  {isAr
                    ? "متابعة شاملة لإجمالي القضايا وحالتها"
                    : "Comprehensive tracking of all matters and status"}
                </li>
                <li>
                  •{" "}
                  {isAr
                    ? "متابعة آخر تحديثات القضايا"
                    : "Monitor recent case updates"}
                </li>
                <li>
                  •{" "}
                  {isAr
                    ? "الوصول إلى الجلسات والمستندات المرتبطة"
                    : "Access linked hearings and case files"}
                </li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "إدارة القضايا" : "Matters management"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-[#f4f8f7] dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/firm-matters.png"
                  alt={isAr ? "معاينة إدارة القضايا" : "Matters management preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-[#f4f8f7] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "القضايا · الجلسات · المستندات" : "Matters · Hearings · Docs"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "أعمالك القانونية في مكان واحد" : "Your legal operations in one place"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Hearings */}
        <section
          id="solution-hearings"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-[#eef5f3] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "الجلسات والمواعيد" : "Hearings & dates"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-white dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/firm-hearings.png"
                  alt={isAr ? "معاينة الجلسات والمواعيد" : "Hearings and dates preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "جلساتك ومواعيدك" : "Your hearings & schedule"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "متابعة يومية لأعمال المكتب" : "Daily visibility across firm schedules"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "الجلسات والمواعيد" : "Hearings & appointments"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "رتّب يومك، وتابع مواعيد مكتبك"
                  : "Organize your day and never miss a date"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "اجمع الجلسات والمواعيد القادمة في مساحة عمل تساعدك على متابعة جدول المكتب."
                  : "Unify upcoming court hearings and firm deadlines in one structured calendar."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "متابعة الجلسات القادمة" : "Follow upcoming court hearings"}</li>
                <li>• {isAr ? "عرض مواعيد اليوم" : "View daily appointment agendas"}</li>
                <li>
                  •{" "}
                  {isAr
                    ? "الوصول إلى المواعيد من القائمة الرئيسية"
                    : "Quick navigation from the main sidebar"}
                </li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature 3: Documents */}
        <section
          id="solution-docs"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "إدارة المستندات" : "Documents management"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "مستنداتك أقرب لأعمالك القانونية"
                  : "Your legal files closer to every case"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "مساحة واضحة للوصول إلى المستندات ومتابعة الملفات ضمن أدوات المكتب."
                  : "Dedicated library to manage briefs, contracts, and client-shared attachments."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "قسم مخصص للمستندات" : "Dedicated repository for legal documents"}</li>
                <li>• {isAr ? "تنظيم ملفات العمل القانونية" : "Structured categorization by matter"}</li>
                <li>• {isAr ? "الوصول من واجهة المكتب نفسها" : "Instant access right inside the workspace"}</li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "إدارة المستندات" : "Documents management"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-[#f4f8f7] dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/firm-documents.png"
                  alt={isAr ? "معاينة إدارة المستندات" : "Documents preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-[#f4f8f7] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "القضايا / المستندات" : "Matters / Documents"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "ملفات المكتب ضمن مساحة العمل" : "Firm files neatly organized in workspace"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: Lawyers & Clients */}
        <section
          id="solution-lawyers"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-[#eef5f3] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "المحامون والموكلون" : "Lawyers & clients"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-white dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/firm-lawyers.png"
                  alt={isAr ? "معاينة المحامون والموكلون" : "Lawyers and clients preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "المحامون · الموكلون" : "Lawyers · Clients"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "إدارة مكتبك تبدأ بفريق منظم" : "Managing your practice starts with an aligned team"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "المحامون والموكلون" : "Lawyers & clients"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "فريقك وموكلوك، في مكان واحد"
                  : "Your team and clients in one directory"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "تابع بيانات المحامين والموكلين ضمن منصة مكتبك، مع أدوات واضحة لإدارة فريق العمل."
                  : "Track attorney assignments and client directories with clear role controls."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "أقسام مخصصة للمحامين والموكلين" : "Dedicated directories for lawyers and clients"}</li>
                <li>• {isAr ? "متابعة سعة الباقة المخصصة للمكتب" : "Monitor plan seat capacity in real time"}</li>
                <li>• {isAr ? "إدارة فريق العمل والأدوار" : "Manage staff responsibilities and permissions"}</li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature 5: Billing & Accounts */}
        <section
          id="solution-billing"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "الفواتير والحسابات" : "Billing & accounts"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "صورة أوضح لحسابات مكتبك"
                  : "Clearer visibility across your firm’s finances"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "اجمع متابعة الفواتير والحسابات والرصيد في أدوات مكتبك اليومية."
                  : "Bring invoices, subscription balances, and financial activity into your daily flow."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "قسم مخصص للفواتير" : "Dedicated billing and invoices hub"}</li>
                <li>• {isAr ? "عرض الرصيد من لوحة التحكم" : "Live plan balance directly inside workspace"}</li>
                <li>• {isAr ? "متابعة الباقة والحدود المتبقية" : "Track plan quotas and renewals seamlessly"}</li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "الفواتير والحسابات" : "Billing & accounts"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-[#f4f8f7] dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/firm-billing.png"
                  alt={isAr ? "معاينة الفواتير والحسابات" : "Billing and accounts preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-[#f4f8f7] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "الفواتير · الحسابات · الرصيد" : "Invoices · Accounts · Balance"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "متابعة مالية ضمن منصة المكتب" : "Integrated billing inside your firm workspace"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 6: Dedicated Lawyer Workspace & Firm Governance */}
        <section
          id="solution-governance"
          className="mx-auto w-full max-w-[1440px] scroll-mt-[92px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#dce6e4] bg-[#eef5f3] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-firm">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "بوابة المحامي والصلاحيات" : "Lawyer portal & roles"}
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-white dark:border-line dark:bg-raised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/site-screens/lawyer-workspace.png"
                  alt={isAr ? "معاينة بوابة المحامي والصلاحيات" : "Lawyer portal and permissions preview"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-firm">
                  {isAr ? "بوابة المحامي · الصلاحيات · الهوية" : "Lawyer Portal · Roles · Branding"}
                </p>
                <p className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? "مساحة مركّزة للمحامي وتحكم كامل لصاحب المكتب" : "Focused attorney space with owner role governance"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-firm">
                {isAr ? "بوابة المحامي والصلاحيات" : "Lawyer portal & governance"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "مساحة مستقلة للمحامي، وصلاحيات دقيقة لفريقك"
                  : "Dedicated lawyer space with clear team permissions"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
                {isAr
                  ? "امنح كل محامٍ واجهة مخصصة لقضاياه وجلساته، مع إدارة الصلاحيات وحماية العضويات وتخصيص هوية مكتبك."
                  : "Give every attorney a focused view of assigned matters and hearings while governing staff permissions and firm branding."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "صفحة محامٍ منفصلة لقضاياه وجلساته وموكليه" : "Isolated attorney view for assigned cases & hearings"}</li>
                <li>• {isAr ? "ضبط صلاحيات الموظفين وتنزيل المستندات للموكلين" : "Fine-grained staff and shared document permissions"}</li>
                <li>• {isAr ? "تخصيص شعار مكتبك وهويته اللونية بسهولة" : "Custom firm logo and color identity inside workspace"}</li>
              </ul>
              <Link
                href="/setup/account"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Band 7: Interactive Rights, Obligations & Deliverables (No heavy screenshots) */}
      <RightsObligationsSection id="rights-and-benefits" />

      {/* Band 8: Emerald Call-to-Action Strip */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] py-[20px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-[20px] rounded-[14px] border border-[#bfe6dc] bg-firm-soft px-[32px] py-[28px] dark:border-line dark:bg-firm-soft">
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[25px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "نظّم أعمال مكتبك مع قضايانا" : "Organize your firm with Qadayana"}
            </h2>
            <p className="text-[14px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "سجّل مكتبك أو ادخل بحسابك واختر الباقة التي تناسب احتياجات فريقك."
                : "Register your firm or sign in, and pick the tier tailored for your team."}
            </p>
          </div>
          <Link
            href="/setup/account"
            className="flex h-[44px] w-[208px] shrink-0 items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
          >
            {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
          </Link>
        </div>
      </section>

      {/* Band 9: Platform Solutions & Daily Workflows Split */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[80px] pb-[56px] pt-[24px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 items-center gap-[48px] rounded-[18px] border border-[#dce6e4] bg-white px-[36px] py-[40px] lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
          <div className="flex flex-col items-start gap-[18px]">
            <span className="text-[14px] font-bold text-firm">
              {isAr ? "مساحة المكتب القانونية" : "Law firm workspace"}
            </span>
            <h3 className="text-[28px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
              {isAr ? "مساحة عمل متكاملة لمكتبك القانوني" : "A dedicated workspace for your law firm"}
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "قضاياك، جلساتك، مواعيدك وملفاتك القانونية، إلى جانب المحامين والموكلين والفواتير."
                : "Cases, hearings, appointments, and legal files alongside team and client billing."}
            </p>
            <Link
              href="/setup/account"
              className="flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-firm text-[14px] font-bold text-on-firm transition-opacity hover:opacity-90"
            >
              {isAr ? "سجّل مكتبك الآن" : "Register your firm"}
            </Link>
          </div>
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-[#f4f8f7] dark:border-line dark:bg-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/site-screens/firm-dashboard.png"
              alt={isAr ? "لوحة تحكم المكتب" : "Firm dashboard"}
              className="size-full object-cover object-top"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2">
          <div className="flex flex-col items-start gap-[18px] rounded-[16px] border border-[#bfe6dc] bg-firm-soft px-[32px] py-[34px] dark:border-line dark:bg-firm-soft">
            <span className="text-[13px] font-bold text-firm">
              {isAr ? "الفريق والأدوار" : "Team & roles"}
            </span>
            <h3 className="text-[24px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "فريق منظم وصلاحيات واضحة" : "Structured team with explicit permissions"}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "أدوات لإدارة طاقم العمل والأدوار والصلاحيات وفصل كل مكتب في مساحته المستقلة."
                : "Tools to govern staff roles and access across isolated firm boundaries."}
            </p>
            <Link
              href="/guide"
              className="text-[14px] font-bold text-firm hover:underline"
            >
              {isAr ? "تعرّف على نظام الصلاحيات ←" : "Explore role guide →"}
            </Link>
          </div>

          <div className="flex flex-col items-start gap-[18px] rounded-[16px] border border-[#dce6e4] bg-white px-[32px] py-[34px] dark:border-line dark:bg-surface">
            <span className="text-[13px] font-bold text-firm">
              {isAr ? "الدعم وخدمة العملاء" : "Support & customer care"}
            </span>
            <h3 className="text-[24px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "مساعدة متواصلة وفريق جاهز" : "Continuous assistance & dedicated care"}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "استعرض دليل التشغيل الكامل أو افتح تذكرة دعم مباشر لمتابعة طلبات مكتبك."
                : "Browse the full user guide or submit a direct customer care ticket anytime."}
            </p>
            <Link
              href="/support"
              className="text-[14px] font-bold text-firm hover:underline"
            >
              {isAr ? "تواصل مع الدعم الفني ←" : "Open support center →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Band 10: Firms & Enterprises Dark Emerald Showcase Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] pb-[56px] pt-[8px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 items-center gap-[48px] rounded-[24px] bg-gradient-to-br from-[#08221e] via-[#0c2f2a] to-[#0f3d37] px-[48px] py-[40px] lg:grid-cols-[1.25fr_1fr] max-sm:px-[24px]">
          <div className="flex flex-col items-start gap-[18px]">
            <span className="text-[15px] font-bold text-[#72dec8]">
              {isAr ? "قضايانا للمكاتب والشركات" : "Qadayana for law firms & enterprises"}
            </span>
            <h2 className="text-[30px] font-bold leading-[1.7] text-white max-sm:text-[24px]">
              {isAr ? "إدارة تواكب أعمال مكتبك" : "Operations built to scale with your firm"}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#cbe5df]">
              {isAr
                ? "حلول مترابطة لمساحة المكتب وبوابة المحامي، بواجهة عربية واضحة."
                : "Cohesive workflows linking the firm workspace and lawyer portal."}
            </p>
            <Link
              href="/sign-in"
              className="flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#72dec8] text-[14px] font-bold text-[#0b2925] transition-colors hover:bg-[#8be7d4]"
            >
              {isAr ? "تسجيل الدخول للمكتب" : "Sign in to workspace"}
            </Link>
          </div>

          <ul className="flex flex-col gap-[20px] text-[17px] font-bold leading-[1.7] text-[#e2f5f1]">
            <li>{isAr ? "إدارة القضايا والجلسات والمستندات" : "Matters, hearings & legal archive"}</li>
            <li>{isAr ? "فريق العمل والأدوار والصلاحيات" : "Staff teams, roles & permissions"}</li>
            <li>{isAr ? "متابعة الباقة والفواتير والاشتراكات" : "Plan tiers, billing & invoices"}</li>
            <li>{isAr ? "خدمة العملاء والدعم الفني" : "Client care and technical support"}</li>
          </ul>
        </div>
      </section>

      {/* Band 11: Discover More & 4 Emerald Dark Unit Cards */}
      <section
        id="about"
        className="mx-auto flex w-full max-w-[1440px] scroll-mt-[92px] flex-col gap-[24px] px-[80px] pb-[72px] pt-[8px] max-xl:px-[32px] max-sm:px-[16px]"
      >
        <div className="flex flex-col gap-[8px]">
          <h2 className="text-[29px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[23px]">
            {isAr ? "تعرّف أكثر على منصة قضايانا" : "Discover more about Qadayana"}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
            {isAr
              ? "حلول عملية لإدارة المكتب والعمل القانوني اليومي"
              : "Practical solutions for legal firm administration and daily workflows"}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2">
          <div className="flex flex-col items-start gap-[16px]">
            <span className="text-[14px] font-bold text-firm">
              {isAr ? "لوحة الإحصائيات والتقارير" : "Analytics & Reporting"}
            </span>
            <h3 className="text-[30px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[24px]">
              {isAr
                ? "رؤية شاملة لأداء مكتبك القانوني"
                : "Complete visibility over your law firm"}
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#4b5e5a] dark:text-j2-muted">
              {isAr
                ? "تابع مؤشرات القضايا، الجلسات، الاشتراكات، والرسوم البيانية التفاعلية من لوحة واحدة."
                : "Track matters, hearings, subscription statuses, KPI trends, and performance analytics from one dashboard."}
            </p>
            <div className="flex flex-wrap gap-[14px]">
              <Link
                href="/setup/account"
                className="text-[14px] font-bold text-firm hover:underline"
              >
                {isAr ? "ابدأ بتسجيل مكتبك ←" : "Start your firm →"}
              </Link>
              <Link
                href="/guide"
                className="text-[14px] font-bold text-[#161b26] hover:underline dark:text-ink"
              >
                {isAr ? "تصفح الدليل ←" : "Open user guide →"}
              </Link>
            </div>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[#dce6e4] bg-white dark:border-line dark:bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/site-screens/firm-analytics.png"
              alt={isAr ? "معاينة لوحة الإحصائيات والتقارير" : "Analytics and reports dashboard preview"}
              className="size-full object-cover object-top"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[22px] pt-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/#solution-cases",
              titleAr: "القضايا والجلسات",
              titleEn: "Matters & Hearings",
              descAr: "أدوات لمتابعة العمل القانوني",
              descEn: "Tools to track legal casework",
            },
            {
              href: "/pricing",
              titleAr: "الباقات والأسعار",
              titleEn: "Plans & Pricing",
              descAr: "باقات واضحة بالريال السعودي",
              descEn: "Transparent SAR pricing tiers",
            },
            {
              href: "/guide",
              titleAr: "دليل التشغيل",
              titleEn: "System Guide",
              descAr: "شرح خطوات ومسارات المنصة",
              descEn: "Interactive feature walkthroughs",
            },
            {
              href: "/support",
              titleAr: "خدمة العملاء",
              titleEn: "Customer Care",
              descAr: "دعم فني وتذاكر سريعة",
              descEn: "Fast support and onboarding care",
            },
          ].map((tile) => (
            <Link key={tile.href} href={tile.href} className="group flex flex-col gap-[12px]">
              <div className="flex h-[140px] w-full flex-col items-center justify-center gap-[14px] rounded-[14px] bg-gradient-to-br from-[#0b2925] to-[#0f3d37] px-[24px] text-center transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                <span className="text-[13px] font-bold text-[#72dec8]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[17px] font-bold text-white">
                  {isAr ? tile.titleAr : tile.titleEn}
                </span>
              </div>
              <span className="text-[15px] font-bold text-[#161b26] transition-colors group-hover:text-firm dark:text-ink">
                {isAr ? tile.titleAr : tile.titleEn}
              </span>
              <span className="text-[12px] text-[#4b5e5a] dark:text-j2-muted">
                {isAr ? tile.descAr : tile.descEn}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <WorkspaceShowcaseBand isAr={isAr} />
    </PublicSiteShell>
  );
}
