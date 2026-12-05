"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { useAppStore } from "@/lib/store";
import { BillingCycle, PRICING_FAQS } from "@/lib/pricing-plans";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { PricingShowcaseSection } from "@/components/marketing/PricingShowcaseSection";
import { RightsObligationsSection } from "@/components/marketing/RightsObligationsSection";
import { ChevronDownIcon, SparklesIcon } from "lucide-react";

function PricingPageContent() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCycle: BillingCycle =
    searchParams.get("cycle") === "annual" ? "annual" : "monthly";
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(initialCycle);
  const [openFaqId, setOpenFaqId] = useState<string | null>(PRICING_FAQS[0].id);

  const handleCycleChange = (next: BillingCycle) => {
    setBillingCycle(next);
    router.replace(next === "annual" ? "/pricing?cycle=annual" : "/pricing", {
      scroll: false,
    });
  };

  return (
    <PublicSiteShell activeNav="pricing">
      {/* Legal Emerald Pricing Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#08221e] via-[#0c2f2a] to-[#0f3d37] pb-[56px] pt-[52px] text-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[16px] px-[80px] text-center max-xl:px-[32px] max-sm:px-[16px]">
          <span className="inline-flex items-center gap-[6px] rounded-full border border-[#72dec8]/30 bg-[#72dec8]/12 px-[14px] py-[5px] text-[12px] font-bold text-[#72dec8]">
            <SparklesIcon className="size-3.5" />
            <span>{isAr ? "الباقات والخطط" : "Plans & Packages"}</span>
          </span>

          <h1 className="max-w-[780px] text-[42px] font-bold leading-[1.3] text-[#f4faf8] max-xl:text-[34px] max-sm:text-[26px]">
            {isAr
              ? "اختر الباقة المناسبة لحجم مكتبك وطموحه"
              : "Choose the plan built for your firm’s scale"}
          </h1>

          <p className="max-w-[660px] text-[16px] leading-[1.75] text-[#cbe5df] max-sm:text-[14px]">
            {isAr
              ? "احصل على خصم سنوي 20% لما تشترك في الباقات السنوية، أو ابدأ مجانًا دون بطاقة ائتمان وقارن كل المميزات."
              : "Get a 20% annual discount when subscribing to yearly plans, or start free and compare every feature."}
          </p>
        </div>
      </section>

      {/* Identical Pricing Cards & Salla Comparison Section synced with Landing Page */}
      <section className="w-full bg-white py-[48px] dark:bg-canvas">
        <PricingShowcaseSection
          billingCycle={billingCycle}
          onBillingCycleChange={handleCycleChange}
          variant="page"
          showStandaloneLink={false}
        />
      </section>

      {/* Expandable Rights, Obligations & Deliverables (No heavy screenshots) */}
      <RightsObligationsSection id="pricing-rights-and-benefits" compact />

      {/* Pricing FAQs Accordion */}
      <section className="mx-auto flex w-full max-w-[1000px] flex-col gap-[20px] px-[32px] py-[44px] max-sm:px-[16px]">
        <div className="flex flex-col items-center gap-[6px] text-center">
          <span className="text-[12px] font-bold text-firm">
            {isAr ? "إجابات سريعة" : "PRICING FAQS"}
          </span>
          <h2 className="text-[28px] font-bold text-[#161b26] dark:text-ink max-sm:text-[22px]">
            {isAr
              ? "الأسئلة الشائعة حول الباقات والاشتراك"
              : "Frequently asked questions about plans"}
          </h2>
        </div>

        <div className="flex flex-col gap-[10px]">
          {PRICING_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-[16px] border border-[#dce6e4] bg-white dark:border-line dark:bg-surface"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-[12px] px-[22px] py-[16px] text-start"
                >
                  <span className="text-[15px] font-bold text-[#161b26] dark:text-ink">
                    {isAr ? faq.qAr : faq.qEn}
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "size-4 shrink-0 text-firm transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#eef2f1] px-[22px] py-[14px] text-[14px] leading-[1.7] text-[#4b5e5a] dark:border-line dark:text-j2-muted">
                    {isAr ? faq.aAr : faq.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Emerald CTA Strip */}
      <section className="mx-auto w-full max-w-[1440px] px-[80px] pb-[64px] pt-[12px] max-xl:px-[32px] max-sm:px-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-[24px] rounded-[24px] bg-gradient-to-br from-[#08221e] via-[#0c2f2a] to-[#0f3d37] px-[40px] py-[36px] text-white max-sm:px-[22px]">
          <div className="flex max-w-[640px] flex-col gap-[8px]">
            <h2 className="text-[28px] font-bold leading-[1.4] max-sm:text-[22px]">
              {isAr
                ? "هل ما زلت غير متأكد أي باقة تناسب مكتبك؟"
                : "Not sure which package fits your law firm?"}
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#cbe5df]">
              {isAr
                ? "ابدأ بالباقة المجانية الآن أو تواصل مع فريقنا ليساعدك في اختيار الخطة المناسبة لحجم قضاياك وفريقك."
                : "Start with our Free plan right now or talk to our team to tailor the best setup for your practice."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[12px]">
            <Link
              href="/setup/account"
              className="flex h-[44px] items-center justify-center rounded-[10px] bg-[#72dec8] px-[22px] text-[14px] font-bold text-[#09231f] transition-colors hover:bg-[#8be7d4]"
            >
              {isAr ? "ابدأ مع قضايانا مجانًا" : "Start free with Qadayana"}
            </Link>
            <Link
              href="/support#ticket-form"
              className="flex h-[44px] items-center justify-center rounded-[10px] border border-white/25 px-[20px] text-[14px] font-bold text-white transition-colors hover:border-[#72dec8] hover:text-[#72dec8]"
            >
              {isAr ? "تواصل مع خدمة العملاء" : "Contact customer care"}
            </Link>
          </div>
        </div>
      </section>
    </PublicSiteShell>
  );
}

export default function PublicPricingPage() {
  return (
    <Suspense fallback={null}>
      <PricingPageContent />
    </Suspense>
  );
}
