"use client";

import React, { useState } from "react";
import { useAppStore } from "@/lib/store";
import { BillingCycle } from "@/lib/pricing-plans";
import { PublicSiteShell } from "@/components/shells/PublicSiteShell";
import { LandingHero } from "@/components/marketing/landing/LandingHero";
import { LandingScreensMarquee } from "@/components/marketing/landing/LandingScreensMarquee";
import { LandingFeatureTabs } from "@/components/marketing/landing/LandingFeatureTabs";
import { LandingAlternatingSections } from "@/components/marketing/landing/LandingAlternatingSections";
import { LandingAudienceSection } from "@/components/marketing/landing/LandingAudienceSection";
import {
  LandingTestimonialSection,
  LandingWorkflowSection,
} from "@/components/marketing/landing/LandingWorkflowSection";
import { LandingPricingSection } from "@/components/marketing/landing/LandingPricingSection";
import { LandingLanguagesThemes } from "@/components/marketing/landing/LandingLanguagesThemes";
import {
  LandingContactSection,
  LandingFaqSection,
} from "@/components/marketing/landing/LandingFaqContactSections";
import { LandingClosingBand } from "@/components/marketing/landing/LandingClosingBand";

export default function LandingHomePage() {
  const { state } = useAppStore();
  const isAr = state.locale === "ar";
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <PublicSiteShell activeNav="home">
      <LandingHero isAr={isAr} />
      <LandingScreensMarquee isAr={isAr} />
      <LandingFeatureTabs isAr={isAr} />
      <LandingAlternatingSections isAr={isAr} />
      <LandingAudienceSection isAr={isAr} />
      <LandingWorkflowSection isAr={isAr} />
      <LandingTestimonialSection isAr={isAr} />
      <LandingPricingSection
        isAr={isAr}
        billingCycle={billingCycle}
        onCycleChange={setBillingCycle}
      />
      <LandingFaqSection isAr={isAr} />
      <LandingLanguagesThemes isAr={isAr} />
      <LandingContactSection isAr={isAr} />
      <LandingClosingBand isAr={isAr} />
    </PublicSiteShell>
  );
}
