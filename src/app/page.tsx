"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { J2Price, J2RiyalIcon } from "@/components/shared/Jam3takPrimitives";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import {
  HeroAnimatedPreview,
  HeroSlide,
} from "@/components/marketing/HeroAnimatedPreview";
import { ArrowDownIcon, CheckIcon, SparklesIcon } from "lucide-react";

type TrackKey = "management" | "lawyer" | "finance" | "team" | "support";

export default function LandingHomePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const { essential, professional } = state.publishedPrices;

  const [activeTrack, setActiveTrack] = useState<TrackKey>("management");
  const [heroSlideKey, setHeroSlideKey] = useState<HeroSlide["key"] | null>(null);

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
    support: "solution-admin",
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
    { key: "support", ar: "الدعم الفني", en: "Technical support" },
  ];

  const heroPills: { key: HeroSlide["key"]; ar: string; en: string }[] = [
    { key: "matters", ar: "القضايا", en: "Matters" },
    { key: "hearings", ar: "الجلسات", en: "Hearings" },
    { key: "documents", ar: "المستندات", en: "Documents" },
  ];

  return (
    <PublicSiteShell
      activeNav="home"
      onPricingClick={() => scrollToSection("plans")}
    >
      {/* Band 1: Full-Height Hero Section (min-h calc(100dvh - 84px)) */}
      <section
        data-node-id="55:98"
        data-testid="landing-hero-section"
        className="relative flex min-h-[calc(100dvh-84px)] w-full flex-col justify-center overflow-hidden bg-gradient-to-b from-[#141316] via-[#171519] to-[#1d191a]"
      >
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-[56px] px-[80px] py-[40px] lg:grid-cols-[1fr_572px] max-xl:px-[32px] max-sm:gap-[28px] max-sm:px-[16px] max-sm:py-[32px]">
          {/* Hero Editorial Copy */}
          <div
            data-node-id="55:124"
            className="j2-fade-up flex flex-col items-start gap-[22px]"
          >
            <div className="flex w-full max-w-[464px] flex-col items-start gap-[10px]">
              <div className="flex flex-wrap items-center gap-[8px]">
                {heroPills.map((pill) => (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setHeroSlideKey(pill.key)}
                    className={cn(
                      "min-w-[104px] cursor-pointer rounded-[20px] px-[12px] py-[6px] text-center text-[11px] font-bold leading-[1.6] transition-all",
                      heroSlideKey === pill.key
                        ? "bg-[#ff8a52] text-[#141316] shadow-sm"
                        : "bg-white text-[#b44318] hover:bg-[#fff0e6]"
                    )}
                  >
                    {isAr ? pill.ar : pill.en}
                  </button>
                ))}
              </div>

              <div className="w-full rounded-[30px] border-[1.5px] border-white/80 bg-[#ffd5be] px-[18px] py-[8px] text-center">
                <p className="text-[14px] font-bold leading-[1.6] text-[#141316]">
                  {isAr
                    ? "قضايانا · منصة إدارة مكاتب المحاماة"
                    : "Qadayana · Law Firm Management Platform"}
                </p>
              </div>
            </div>

            <h1 className="text-[46px] font-bold leading-[1.3] text-[#fff9f4] max-xl:text-[38px] max-sm:text-[30px]">
              {isAr ? (
                <>
                  أعمال مكتبك القانونية،
                  <br />
                  في منصة واحدة
                </>
              ) : (
                <>
                  Your firm’s legal work,
                  <br />
                  in one workspace
                </>
              )}
            </h1>

            <p className="max-w-[540px] text-[17px] font-normal leading-[1.7] text-[#c9bfba] max-sm:text-[15px]">
              {isAr
                ? "من القضايا والجلسات إلى فريق العمل والفواتير؛ نظّم يومك وتابع أعمال مكتبك مع منصة قضايانا السحابية."
                : "From matters and hearings to team operations and billing; organize your daily work with the Qadayana cloud platform."}
            </p>

            <div className="flex flex-wrap items-center gap-[14px]">
              <Link
                href="/setup/account"
                className="flex h-[46px] min-w-[196px] items-center justify-center rounded-[8px] bg-[#ff8a52] px-[22px] text-[14px] font-bold leading-[1.65] text-[#141316] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#ff9e70]"
              >
                {isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}
              </Link>
              <Link
                href="/firm"
                className="flex h-[46px] min-w-[196px] items-center justify-center rounded-[8px] border border-[#ff8a52] px-[22px] text-[14px] font-bold leading-[1.6] text-[#ff9e70] transition-colors hover:bg-[#ff8a52]/10"
              >
                {isAr ? "استكشف منصة المحامي" : "Explore lawyer workspace"}
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection("plans")}
                className="inline-flex h-[46px] cursor-pointer items-center gap-[6px] rounded-[8px] border border-white/15 bg-white/5 px-[16px] text-[13px] font-bold text-[#fff9f4] transition-colors hover:border-[#ff8a52]/50 hover:bg-white/10"
              >
                <span>{isAr ? "الأسعار" : "Pricing"}</span>
                <J2RiyalIcon className="size-[14px] text-[#ff9e70]" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] pt-[2px] text-[13px] text-[#fff9f4]/90">
              <span>
                {isAr
                  ? "منصة المحامي ولوحة الإدارة العليا، لأعمال مكتبك."
                  : "Lawyer workspace and central admin console, built for your firm."}
              </span>
            </div>
          </div>

          {/* Synchronized Dual Desktop + Mobile Interactive Preview Stage */}
          <HeroAnimatedPreview
            isAr={isAr}
            selectedKey={heroSlideKey}
            onSelectKey={setHeroSlideKey}
          />
        </div>

        {/* Bottom Fold Scroll Anchor */}
        <div className="flex justify-center pb-[18px]">
          <button
            type="button"
            onClick={() => scrollToSection("plans")}
            className="inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-white/15 bg-white/5 px-[14px] py-[5px] text-[12px] font-medium text-[#c9bfba] transition-colors hover:border-[#ff8a52]/50 hover:text-white"
          >
            <span>{isAr ? "تصفح الحلول والباقات" : "Explore solutions & plans"}</span>
            <ArrowDownIcon className="size-3.5 animate-bounce text-[#ff9e70]" />
          </button>
        </div>
      </section>

      {/* Band 2: Visible Pricing Packages Right on the Main Page (#plans) */}
      <section
        id="plans"
        className="w-full border-b border-[#e7e0d8] bg-white px-[80px] py-[64px] dark:border-line dark:bg-canvas max-xl:px-[32px] max-sm:px-[16px]"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[32px]">
          <div className="flex flex-wrap items-end justify-between gap-[16px]">
            <div className="flex flex-col gap-[6px]">
              <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#fff0e6] px-[12px] py-[4px] text-[12px] font-bold text-[#b44318] dark:bg-admin-soft">
                <SparklesIcon className="size-3.5" />
                {isAr ? "باقات قضايانا بالريال السعودي" : "Qadayana Saudi Riyal Plans"}
              </span>
              <h2 className="text-[30px] font-bold leading-[1.4] text-[#161b26] dark:text-ink max-sm:text-[24px]">
                {isAr
                  ? "باقات واضحة تناسب حجم مكتبك"
                  : "Transparent packages tailored for every firm"}
              </h2>
              <p className="inline-flex flex-wrap items-center gap-[5px] text-[15px] text-[#655d58] dark:text-j2-muted">
                <span>
                  {isAr
                    ? "ابدأ مجانًا بدون بطاقة ائتمان، أو انتقل للباقات المدفوعة بعملة الريال"
                    : "Start free without a card, or scale cleanly in Saudi Riyal"}
                </span>
                <J2RiyalIcon className="size-[14px] text-[#b44318]" />
              </p>
            </div>

            <Link
              href="/pricing"
              className="inline-flex h-[42px] items-center justify-center rounded-[8px] border border-[#e7e0d8] bg-[#fbf8f4] px-[18px] text-[13px] font-bold text-[#b44318] transition-colors hover:bg-[#fff0e6] dark:border-line dark:bg-surface"
            >
              {isAr ? "صفحة مقارنة الباقات ←" : "Full comparison table →"}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-4">
            {/* Free */}
            <div className="flex flex-col justify-between gap-[18px] rounded-[16px] border border-[#e7e0d8] bg-[#fbf8f4] p-[24px] transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-line dark:bg-surface">
              <div className="flex flex-col gap-[8px]">
                <h3 className="text-[20px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? "المجانية" : "Free"}
                </h3>
                <p className="text-[13px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "للتجربة والبداية السريعة" : "Quick start without card"}
                </p>
                <p className="mt-1 text-[34px] font-bold text-[#161b26] dark:text-ink">
                  <J2Price amount={0} isAr={isAr} iconClassName="size-[0.74em] text-[#b44318]" />
                </p>
                <span className="text-[12px] font-medium text-[#655d58] dark:text-j2-muted">
                  {isAr ? "قضية واحدة · مستخدم واحد" : "1 active matter · 1 user"}
                </span>
              </div>
              <Link
                href="/setup/account"
                className="flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#e7e0d8] bg-white text-[13px] font-bold text-[#161b26] transition-colors hover:border-[#ff8a52] hover:text-[#b44318] dark:border-line dark:bg-raised dark:text-ink"
              >
                {isAr ? "ابدأ مجانًا" : "Start free"}
              </Link>
            </div>

            {/* Essential */}
            <div className="flex flex-col justify-between gap-[18px] rounded-[16px] border border-[#e7e0d8] bg-[#fbf8f4] p-[24px] transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-line dark:bg-surface">
              <div className="flex flex-col gap-[8px]">
                <h3 className="text-[20px] font-bold text-[#161b26] dark:text-ink">
                  {isAr ? "الأساسية" : "Essential"}
                </h3>
                <p className="text-[13px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "للمكاتب الناشئة والصغيرة" : "For small legal teams"}
                </p>
                <p className="mt-1 text-[34px] font-bold text-[#b44318]">
                  <J2Price
                    amount={essential}
                    isAr={isAr}
                    iconClassName="size-[0.74em]"
                    suffix={
                      <span className="text-[13px] font-normal text-[#655d58] dark:text-j2-muted">
                        {isAr ? "/ شهر" : "/ mo"}
                      </span>
                    }
                  />
                </p>
                <ul className="flex flex-col gap-[6px] pt-1 text-[12px] text-[#161b26] dark:text-ink">
                  <li className="inline-flex items-center gap-[6px]">
                    <CheckIcon className="size-3.5 text-[#0e6b5e]" />
                    {isAr ? "3 مقاعد · 50 قضية" : "3 seats · 50 matters"}
                  </li>
                  <li className="inline-flex items-center gap-[6px]">
                    <CheckIcon className="size-3.5 text-[#0e6b5e]" />
                    {isAr ? "جدول الجلسات والمستندات" : "Hearings & document archive"}
                  </li>
                </ul>
              </div>
              <Link
                href="/setup/account"
                className="flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#e7e0d8] bg-white text-[13px] font-bold text-[#161b26] transition-colors hover:border-[#ff8a52] hover:text-[#b44318] dark:border-line dark:bg-raised dark:text-ink"
              >
                {isAr ? "اختر الأساسية" : "Choose Essential"}
              </Link>
            </div>

            {/* Professional (Highlighted) */}
            <div className="flex flex-col justify-between gap-[18px] rounded-[16px] border-2 border-[#ff8a52] bg-white p-[24px] shadow-lg transition-all duration-200 hover:-translate-y-1 dark:bg-surface">
              <div className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between gap-[8px]">
                  <h3 className="text-[20px] font-bold text-[#b44318]">
                    {isAr ? "الاحترافية" : "Professional"}
                  </h3>
                  <span className="rounded-full bg-[#ffdccb] px-[10px] py-[2px] text-[11px] font-bold text-[#b44318]">
                    {isAr ? "الأكثر اختيارًا" : "Popular"}
                  </span>
                </div>
                <p className="text-[13px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "لفرق المحاماة المتنامية" : "For growing law firms"}
                </p>
                <p className="mt-1 text-[34px] font-bold text-[#161b26] dark:text-ink">
                  <J2Price
                    amount={professional}
                    isAr={isAr}
                    iconClassName="size-[0.74em] text-[#b44318]"
                    suffix={
                      <span className="text-[13px] font-normal text-[#655d58] dark:text-j2-muted">
                        {isAr ? "/ شهر" : "/ mo"}
                      </span>
                    }
                  />
                </p>
                <ul className="flex flex-col gap-[6px] pt-1 text-[12px] text-[#161b26] dark:text-ink">
                  <li className="inline-flex items-center gap-[6px]">
                    <CheckIcon className="size-3.5 text-[#0e6b5e]" />
                    {isAr ? "12 مقعدًا · 200 قضية" : "12 seats · 200 matters"}
                  </li>
                  <li className="inline-flex items-center gap-[6px]">
                    <CheckIcon className="size-3.5 text-[#0e6b5e]" />
                    {isAr ? "صفحة المحامي والإحصائيات الكاملة" : "Lawyer portal & full analytics"}
                  </li>
                </ul>
              </div>
              <Link
                href="/setup/account"
                className="flex h-[42px] w-full items-center justify-center rounded-[8px] bg-[#ff8a52] text-[13px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اشترك في الاحترافية" : "Start Professional"}
              </Link>
            </div>

            {/* Enterprise */}
            <div className="flex flex-col justify-between gap-[18px] rounded-[16px] border border-[#e7e0d8] bg-[#141316] p-[24px] text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-[8px]">
                <h3 className="text-[20px] font-bold text-[#ff9e70]">
                  {isAr ? "المؤسسات والشركات" : "Enterprise"}
                </h3>
                <p className="text-[13px] text-[#c9bfba]">
                  {isAr ? "حلول مخصصة وصلاحيات متقدمة" : "Custom limits & SLA"}
                </p>
                <p className="mt-1 text-[28px] font-bold text-white">
                  {isAr ? "حسب العرض" : "Custom quote"}
                </p>
                <span className="text-[12px] text-[#c9bfba]">
                  {isAr
                    ? "مقاعد غير محدودة · دعم مخصص"
                    : "Unlimited seats · Priority onboarding"}
                </span>
              </div>
              <Link
                href="/support#ticket-form"
                className="flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#ff8a52] text-[13px] font-bold text-[#ff9e70] transition-colors hover:bg-[#ff8a52]/10"
              >
                {isAr ? "اطلب عرضًا مخصصًا" : "Request custom quote"}
              </Link>
            </div>
          </div>
        </div>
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
              className="flex cursor-pointer items-center justify-center rounded-[10px] border border-[#e7e0d8]/70 bg-white px-[12px] py-[16px] text-center text-[16px] font-bold leading-[1.65] text-[#655d58] transition-all hover:-translate-y-0.5 hover:border-[#ff8a52]/50 hover:bg-[#fff0e6] hover:text-[#b44318] dark:border-line dark:bg-surface dark:text-j2-muted"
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
                    ? "border-[#b44318] bg-[#b44318] text-white shadow-sm"
                    : "border-[#e7e0d8] bg-white text-[#b44318] hover:border-[#ff8a52] hover:bg-[#fff0e6]/50 dark:border-line dark:bg-surface"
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
        className="mx-auto w-full max-w-[1440px] px-[80px] pb-[24px] pt-[12px] max-xl:px-[32px] max-sm:px-[16px]"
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
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "إدارة القضايا" : "Matters management"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "قضايا مكتبك منظمة، بخطوات واضحة"
                  : "Organized firm matters with clear steps"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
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
                href="/firm/matters"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "إدارة القضايا" : "Matters management"}
                </span>
              </div>
              <div className="aspect-[500/177] w-full overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-[#f8f6f2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/matters.png"
                  alt={isAr ? "معاينة إدارة القضايا" : "Matters management preview"}
                  className="size-full object-contain"
                />
              </div>
              <div className="rounded-[10px] bg-[#fbf8f4] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "القضايا · الجلسات · المستندات" : "Matters · Hearings · Docs"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "أعمالك القانونية في مكان واحد" : "Your legal operations in one place"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Hearings */}
        <section
          id="solution-hearings"
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-[#f8f6f2] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "الجلسات والمواعيد" : "Hearings & dates"}
                </span>
              </div>
              <div className="flex h-[236px] w-full items-center justify-center overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/hearings.png"
                  alt={isAr ? "معاينة الجلسات والمواعيد" : "Hearings and dates preview"}
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "جلساتك ومواعيدك" : "Your hearings & schedule"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "متابعة يومية لأعمال المكتب" : "Daily visibility across firm schedules"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "الجلسات والمواعيد" : "Hearings & appointments"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "رتّب يومك، وتابع مواعيد مكتبك"
                  : "Organize your day and never miss a date"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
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
                href="/firm/hearings"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature 3: Documents */}
        <section
          id="solution-docs"
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "إدارة المستندات" : "Documents management"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "مستنداتك أقرب لأعمالك القانونية"
                  : "Your legal files closer to every case"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
                {isAr
                  ? "مساحة واضحة للوصول إلى المستندات ومتابعة الملفات ضمن أدوات منصة المحامي."
                  : "Dedicated library to manage briefs, contracts, and client-shared attachments."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "قسم مخصص للمستندات" : "Dedicated repository for legal documents"}</li>
                <li>• {isAr ? "تنظيم ملفات العمل القانونية" : "Structured categorization by matter"}</li>
                <li>• {isAr ? "الوصول من واجهة المكتب نفسها" : "Instant access right inside the workspace"}</li>
              </ul>
              <Link
                href="/firm/documents"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "إدارة المستندات" : "Documents management"}
                </span>
              </div>
              <div className="relative aspect-[500/167] w-full overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-[#f8f6f2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/docs-preview.png"
                  alt={isAr ? "معاينة إدارة المستندات" : "Documents preview"}
                  className="absolute left-[-7.08%] top-[-29.17%] h-[207.92%] w-[133.33%] max-w-none"
                />
              </div>
              <div className="rounded-[10px] bg-[#fbf8f4] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "القضايا / المستندات" : "Matters / Documents"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "ملفات المكتب ضمن مساحة العمل" : "Firm files neatly organized in workspace"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: Lawyers & Clients */}
        <section
          id="solution-lawyers"
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-[#f8f6f2] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "المحامون والموكلون" : "Lawyers & clients"}
                </span>
              </div>
              <div className="relative aspect-[500/141] w-full overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/lawyers-preview.png"
                  alt={isAr ? "معاينة المحامون والموكلون" : "Lawyers and clients preview"}
                  className="absolute left-[-6.94%] top-[-53.58%] h-[246.42%] w-[133.33%] max-w-none"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "المحامون · الموكلون" : "Lawyers · Clients"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "إدارة مكتبك تبدأ بفريق منظم" : "Managing your practice starts with an aligned team"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "المحامون والموكلون" : "Lawyers & clients"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "فريقك وموكلوك، في مكان واحد"
                  : "Your team and clients in one directory"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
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
                href="/firm/lawyers"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature 5: Billing & Accounts */}
        <section
          id="solution-billing"
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-white px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col items-start gap-[14px]">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "الفواتير والحسابات" : "Billing & accounts"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "صورة أوضح لحسابات مكتبك"
                  : "Clearer visibility across your firm’s finances"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
                {isAr
                  ? "اجمع متابعة الفواتير والحسابات والرصيد في أدوات مكتبك اليومية."
                  : "Bring invoices, subscription balances, and financial activity into your daily flow."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "قسم مخصص للفواتير" : "Dedicated billing and invoices hub"}</li>
                <li>• {isAr ? "عرض الرصيد من لوحة التحكم" : "Live plan balance directly inside workspace"}</li>
                <li>• {isAr ? "الوصول إلى الحسابات من منصة المحامي" : "Seamless navigation from firm controls"}</li>
              </ul>
              <Link
                href="/firm/billing"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "الفواتير والحسابات" : "Billing & accounts"}
                </span>
              </div>
              <div className="relative aspect-[500/144] w-full overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-[#f8f6f2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/billing-preview.png"
                  alt={isAr ? "معاينة الفواتير والحسابات" : "Billing and accounts preview"}
                  className="absolute left-[-116.08%] top-[-200.97%] h-[484.47%] w-[268.53%] max-w-none"
                />
              </div>
              <div className="rounded-[10px] bg-[#fbf8f4] px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "الفواتير · الحسابات · الرصيد" : "Invoices · Accounts · Balance"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "متابعة مالية ضمن منصة المكتب" : "Integrated billing inside your firm workspace"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 6: Platform Admin Console */}
        <section
          id="solution-admin"
          className="mx-auto w-full max-w-[1440px] px-[80px] py-[12px] max-xl:px-[32px] max-sm:px-[16px]"
        >
          <div className="grid grid-cols-1 items-center gap-[48px] rounded-[16px] border border-[#e7e0d8]/80 bg-[#f8f6f2] px-[36px] py-[40px] transition-shadow hover:shadow-md lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
            <div className="flex flex-col gap-[14px] lg:order-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#b44318]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[#655d58] dark:text-j2-muted">
                  {isAr ? "لوحة الإدارة العليا" : "Platform admin console"}
                </span>
              </div>
              <div className="aspect-[500/118] w-full overflow-hidden rounded-[10px] border border-[#e7e0d8] bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/figma-landing/admin-panel.png"
                  alt={isAr ? "معاينة لوحة الإدارة العليا" : "Platform console preview"}
                  className="size-full object-contain"
                />
              </div>
              <div className="rounded-[10px] bg-white px-[20px] py-[12px] dark:bg-raised">
                <p className="text-[14px] font-bold text-[#b44318]">
                  {isAr ? "المكاتب · الاشتراكات · الصلاحيات" : "Firms · Plans · Permissions"}
                </p>
                <p className="text-[12px] text-[#655d58] dark:text-j2-muted">
                  {isAr ? "لوحة مستقلة لإدارة المنصة" : "Independent operations console"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-[14px] lg:order-1">
              <span className="text-[12px] font-bold leading-[1.7] text-[#b44318]">
                {isAr ? "لوحة الإدارة العليا" : "Platform admin console"}
              </span>
              <h3 className="text-[27px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
                {isAr
                  ? "إدارة المكاتب باحتراف، من لوحة واحدة"
                  : "Manage firms professionally from one console"}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
                {isAr
                  ? "أدر مكاتب المحاماة المسجلة، وتابع بيانات التراخيص والاشتراكات من لوحة الإدارة."
                  : "Oversee registered law firms, plan tiers, and platform team governance."}
              </p>
              <ul className="flex flex-col gap-[10px] text-[14px] leading-[1.7] text-[#161b26] dark:text-ink">
                <li>• {isAr ? "متابعة المكاتب النشطة وتحت التجربة" : "Track active and trial law firms"}</li>
                <li>• {isAr ? "إدارة الباقات والاشتراكات والفواتير" : "Govern pricing plans and subscriptions"}</li>
                <li>• {isAr ? "إدارة طاقم العمل والأدوار والصلاحيات" : "Control platform staff permissions"}</li>
              </ul>
              <Link
                href="/admin"
                className="mt-1 flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
              >
                {isAr ? "اكتشف الحل" : "Explore solution"}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Band 7: Work Benefits 3-Column Strip */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[32px] px-[80px] py-[56px] max-xl:px-[32px] max-sm:px-[16px]">
        <h2 className="text-center text-[29px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[23px]">
          {isAr
            ? "أعمالك أكثر تنظيمًا، بإجراءات أسهل"
            : "Better organized operations with simpler workflows"}
        </h2>
        <div className="grid w-full grid-cols-1 gap-[32px] md:grid-cols-3 lg:gap-[40px]">
          {[
            {
              img: "/assets/figma-landing/lawyer-ui.png",
              aspect: "h-[99px]",
              titleAr: "واجهة المحامي",
              titleEn: "Lawyer interface",
              descAr: "متابعة القضايا والمواعيد وأداء المكتب",
              descEn: "Track cases, hearings, and performance metrics",
            },
            {
              img: "/assets/figma-landing/mode-choice.png",
              aspect: "h-[66px]",
              titleAr: "وضع يناسبك",
              titleEn: "Light & Dark ready",
              descAr: "واجهة فاتحة وأخرى داكنة للوحة الإدارة",
              descEn: "Clean light workspace and adaptive dark mode",
            },
            {
              img: "/assets/figma-landing/central-admin.png",
              aspect: "h-[70px]",
              titleAr: "إدارة مركزية",
              titleEn: "Central governance",
              descAr: "متابعة موحدة للمكاتب والاشتراكات",
              descEn: "Unified visibility over firms and pricing plans",
            },
          ].map((card) => (
            <div key={card.titleAr} className="flex flex-col items-center gap-[14px] text-center">
              <div className="flex h-[210px] w-full items-center justify-center rounded-[16px] border border-[#e7e0d8]/70 bg-[#fff0e6] px-[24px] transition-transform duration-200 hover:-translate-y-1 dark:border-line dark:bg-admin-soft">
                <div className={cn("w-full overflow-hidden rounded-[10px] bg-white", card.aspect)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.img}
                    alt={isAr ? card.titleAr : card.titleEn}
                    className="size-full object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[19px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
                {isAr ? card.titleAr : card.titleEn}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
                {isAr ? card.descAr : card.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Band 8: Peach Call-to-Action Strip */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] py-[20px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-[20px] rounded-[14px] border border-[#ffdccb] bg-[#fff0e6] px-[32px] py-[28px] dark:border-line dark:bg-admin-soft">
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[25px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "نظّم أعمال مكتبك مع قضايانا" : "Organize your firm with Qadayana"}
            </h2>
            <p className="text-[14px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
              {isAr
                ? "تعرّف على منصة المحامي ولوحة الإدارة، واختر ما يناسب احتياجات مكتبك."
                : "Explore the lawyer workspace and platform console, and pick the tier tailored for your firm."}
            </p>
          </div>
          <Link
            href="/setup/account"
            className="flex h-[44px] w-[208px] shrink-0 items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
          >
            {isAr ? "جرّب المنصة" : "Try the platform"}
          </Link>
        </div>
      </section>

      {/* Band 9: Platform Solutions & Daily Workflows Split */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[80px] pb-[56px] pt-[24px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 items-center gap-[48px] rounded-[18px] border border-[#e7e0d8]/80 bg-white px-[36px] py-[40px] lg:grid-cols-2 dark:border-line dark:bg-surface max-sm:gap-[24px] max-sm:px-[18px]">
          <div className="flex flex-col items-start gap-[18px]">
            <span className="text-[14px] font-bold text-[#b44318]">
              {isAr ? "منصة المحامي" : "Lawyer platform"}
            </span>
            <h3 className="text-[28px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[22px]">
              {isAr ? "مساحة عمل لمكتبك القانوني" : "A dedicated workspace for your law firm"}
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
              {isAr
                ? "قضاياك، جلساتك، مواعيدك وملفاتك القانونية، إلى جانب المحامين والموكلين والفواتير."
                : "Cases, hearings, appointments, and legal files alongside team and client billing."}
            </p>
            <Link
              href="/firm"
              className="flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
            >
              {isAr ? "استكشف منصة المحامي" : "Explore firm workspace"}
            </Link>
          </div>
          <div className="h-[168px] w-full overflow-hidden rounded-[12px] bg-[#f8f6f2] dark:bg-raised">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/figma-landing/lawyer-ui.png"
              alt={isAr ? "لوحة تحكم المحامي" : "Lawyer dashboard"}
              className="size-full object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2">
          <div className="flex flex-col items-start gap-[18px] rounded-[16px] border border-[#ffdccb] bg-[#fff0e6] px-[32px] py-[34px] dark:border-line dark:bg-admin-soft">
            <span className="text-[13px] font-bold text-[#b44318]">
              {isAr ? "الفريق والأدوار" : "Team & roles"}
            </span>
            <h3 className="text-[24px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "فريق منظم وصلاحيات واضحة" : "Structured team with explicit permissions"}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
              {isAr
                ? "أدوات لإدارة طاقم العمل والأدوار والصلاحيات من لوحة الإدارة العليا."
                : "Tools to govern staff roles and access across firm and platform boundaries."}
            </p>
            <Link
              href="/firm/permissions"
              className="text-[14px] font-bold text-[#b44318] hover:underline"
            >
              {isAr ? "اكتشف أدوات الإدارة ←" : "Explore management tools →"}
            </Link>
          </div>

          <div className="flex flex-col items-start gap-[18px] rounded-[16px] border border-[#e7e0d8]/80 bg-white px-[32px] py-[34px] dark:border-line dark:bg-surface">
            <span className="text-[13px] font-bold text-[#b44318]">
              {isAr ? "الدعم وخدمة العملاء" : "Support & customer care"}
            </span>
            <h3 className="text-[24px] font-bold leading-[1.7] text-[#161b26] dark:text-ink">
              {isAr ? "مساعدة متواصلة وفريق جاهز" : "Continuous assistance & dedicated care"}
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
              {isAr
                ? "استعرض دليل التشغيل الكامل أو افتح تذكرة دعم مباشر لمتابعة طلبات مكتبك."
                : "Browse the full user guide or submit a direct customer care ticket anytime."}
            </p>
            <Link
              href="/support"
              className="text-[14px] font-bold text-[#b44318] hover:underline"
            >
              {isAr ? "تواصل مع الدعم الفني ←" : "Open support center →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Band 10: Firms & Enterprises Dark Showcase Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] pb-[56px] pt-[8px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="grid grid-cols-1 items-center gap-[48px] rounded-[24px] bg-[#141316] px-[48px] py-[40px] lg:grid-cols-[1.25fr_1fr] max-sm:px-[24px]">
          <div className="flex flex-col items-start gap-[18px]">
            <span className="text-[15px] font-bold text-[#faad83]">
              {isAr ? "قضايانا للمكاتب والشركات" : "Qadayana for law firms & enterprises"}
            </span>
            <h2 className="text-[30px] font-bold leading-[1.7] text-white max-sm:text-[24px]">
              {isAr ? "إدارة تواكب أعمال مكتبك" : "Operations built to scale with your firm"}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#e8e3de]">
              {isAr
                ? "حلول مترابطة لمنصة المحامي ولوحة الإدارة العليا، بواجهة عربية واضحة."
                : "Cohesive workflows linking the lawyer workspace and platform admin operations."}
            </p>
            <Link
              href="/admin"
              className="flex h-[44px] w-[208px] items-center justify-center rounded-[8px] bg-[#ff8a52] text-[14px] font-bold text-[#141316] transition-colors hover:bg-[#ff9e70]"
            >
              {isAr ? "استكشف لوحة الإدارة" : "Explore admin console"}
            </Link>
          </div>

          <ul className="flex flex-col gap-[20px] text-[17px] font-bold leading-[1.7] text-[#fff0e7]">
            <li>{isAr ? "إدارة المكاتب والتراخيص" : "Law firm & license administration"}</li>
            <li>{isAr ? "فريق العمل والأدوار والصلاحيات" : "Staff teams, roles & permissions"}</li>
            <li>{isAr ? "متابعة الباقات والفواتير والاشتراكات" : "Plan tiers, billing & invoices"}</li>
            <li>{isAr ? "خدمة العملاء والدعم الفني" : "Client care and technical support"}</li>
          </ul>
        </div>
      </section>

      {/* Band 11: Discover More & 4 Dark Unit Cards */}
      <section
        id="about"
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[80px] pb-[72px] pt-[8px] max-xl:px-[32px] max-sm:px-[16px]"
      >
        <div className="flex flex-col gap-[8px]">
          <h2 className="text-[29px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[23px]">
            {isAr ? "تعرّف أكثر على منصة قضايانا" : "Discover more about Qadayana"}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
            {isAr
              ? "حلول عملية لإدارة المكتب والعمل القانوني اليومي"
              : "Practical solutions for legal firm administration and daily workflows"}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2">
          <div className="flex flex-col items-start gap-[16px]">
            <span className="text-[14px] font-bold text-[#b44318]">
              {isAr ? "لوحة الإحصائيات والإدارة" : "Analytics & Administration"}
            </span>
            <h3 className="text-[30px] font-bold leading-[1.7] text-[#161b26] dark:text-ink max-sm:text-[24px]">
              {isAr
                ? "رؤية شاملة، وإدارة أقرب لكل مكتب"
                : "Complete visibility, closer control for every firm"}
            </h3>
            <p className="text-[16px] leading-[1.7] text-[#655d58] dark:text-j2-muted">
              {isAr
                ? "تابع المكاتب المسجلة وحالة اشتراكاتها ومؤشرات الأداء والرسوم البيانية من لوحة واحدة."
                : "Track registered law firms, subscription statuses, KPI trends, and performance analytics from one dashboard."}
            </p>
            <div className="flex flex-wrap gap-[14px]">
              <Link
                href="/firm/analytics"
                className="text-[14px] font-bold text-[#b44318] hover:underline"
              >
                {isAr ? "استكشف لوحة الإحصائيات ←" : "Explore analytics →"}
              </Link>
              <Link
                href="/guide"
                className="text-[14px] font-bold text-[#161b26] hover:underline dark:text-ink"
              >
                {isAr ? "تصفح الدليل ←" : "Open user guide →"}
              </Link>
            </div>
          </div>

          <div className="aspect-[544/128] w-full overflow-hidden rounded-[12px] border border-[#e7e0d8]/70 bg-white dark:border-line dark:bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/figma-landing/admin-wide.png"
              alt={isAr ? "معاينة لوحة الإدارة" : "Admin dashboard preview"}
              className="size-full object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[22px] pt-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/firm/matters",
              titleAr: "القضايا والجلسات",
              titleEn: "Matters & Hearings",
              descAr: "أدوات لمتابعة العمل القانوني",
              descEn: "Tools to track legal casework",
            },
            {
              href: "/firm/analytics",
              titleAr: "الإحصائيات والتقارير",
              titleEn: "Analytics & Reports",
              descAr: "رسوم بيانية ونسب الأداء",
              descEn: "Visual KPI charts & workloads",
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
              <div className="flex h-[140px] w-full flex-col items-center justify-center gap-[14px] rounded-[14px] bg-[#141316] px-[24px] text-center transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                <span className="text-[13px] font-bold text-[#ff9e70]">
                  {isAr ? "قضايانا" : "Qadayana"}
                </span>
                <span className="text-[17px] font-bold text-white">
                  {isAr ? tile.titleAr : tile.titleEn}
                </span>
              </div>
              <span className="text-[15px] font-bold text-[#161b26] transition-colors group-hover:text-[#b44318] dark:text-ink">
                {isAr ? tile.titleAr : tile.titleEn}
              </span>
              <span className="text-[12px] text-[#655d58] dark:text-j2-muted">
                {isAr ? tile.descAr : tile.descEn}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PublicSiteShell>
  );
}
