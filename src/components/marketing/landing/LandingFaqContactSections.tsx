"use client";

import React from "react";
import Link from "next/link";
import { LandingReveal } from "./LandingReveal";
import { PRICING_FAQS } from "@/lib/pricing-plans";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpLeftIcon,
  ClockIcon,
  HeadphonesIcon,
  MailIcon,
  MessageSquareIcon,
  PhoneIcon,
  PlusIcon,
  SparklesIcon,
} from "lucide-react";

const EXTRA_FAQS = [
  {
    id: "faq-data-location",
    qAr: "أين تُحفظ بيانات المكتب؟",
    qEn: "Where is our firm data stored?",
    aAr: "كل مكتب يعمل في مساحة مستقلة، ولا يمكن لأي مكتب آخر الوصول إلى قضاياه أو مستنداته. صلاحيات العرض والتعديل يحددها مالك المكتب.",
    aEn: "Every firm runs in an isolated workspace. No other firm can access its matters or documents, and the owner controls view and edit permissions.",
  },
  {
    id: "faq-support",
    qAr: "كيف أحصل على الدعم إذا واجهت مشكلة؟",
    qEn: "How do I get support if something goes wrong?",
    aAr: "افتح تذكرة من صفحة الدعم أو راسلنا على care@qadayana.sa. تذاكر الباقة الاحترافية تحصل على أولوية استجابة خلال ساعتين في أوقات العمل.",
    aEn: "Open a ticket from the support page or email care@qadayana.sa. Professional plan tickets receive a 2-hour priority response during business hours.",
  },
];

export function LandingFaqSection({ isAr }: { isAr: boolean }) {
  const faqs = [...PRICING_FAQS, ...EXTRA_FAQS];

  return (
    <section
      id="faq"
      className="relative w-full scroll-mt-[92px] bg-white py-[86px] dark:bg-surface max-sm:py-[56px]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-[44px] px-[80px] lg:grid-cols-[0.8fr_1.2fr] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal direction="start" className="flex flex-col gap-[16px] lg:sticky lg:top-[120px]">
          <span className="inline-flex w-fit items-center gap-[6px] rounded-full border border-[#0e6b5e]/15 bg-[#f4f8f7] px-[12px] py-[5px] text-[11px] font-bold text-[#0e6b5e] dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
            <MessageSquareIcon className="size-3" />
            {isAr ? "أسئلة متكررة" : "Frequently asked"}
          </span>
          <h2 className="text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.3] tracking-[-0.015em] text-[#0b2b27] dark:text-ink max-sm:text-[27px]">
            {isAr ? "كل ما تحتاج معرفته" : "Everything you need to know"}{" "}
            <span className="text-[#0e6b5e] dark:text-[#72dec8]">
              {isAr ? "قبل البدء." : "before you start."}
            </span>
          </h2>
          <p className="max-w-[340px] text-[14px] leading-[1.85] text-[#4b5e5a] dark:text-j2-muted">
            {isAr
              ? "لم تجد إجابتك؟ فريق الدعم يستقبل تذاكرك ويجيبك خلال ساعات العمل."
              : "Didn’t find your answer? Our support team receives your tickets and replies during business hours."}
          </p>
          <Link
            href="/support"
            className="inline-flex w-fit items-center gap-[6px] text-[13px] font-bold text-[#0e6b5e] hover:underline dark:text-[#72dec8]"
          >
            <span>{isAr ? "تواصل مع الدعم الفني" : "Contact technical support"}</span>
            {isAr ? (
              <ArrowLeftIcon className="size-4" />
            ) : (
              <ArrowRightIcon className="size-4" />
            )}
          </Link>
        </LandingReveal>

        <div className="flex flex-col gap-[10px]">
          {faqs.map((faq, index) => (
            <LandingReveal key={faq.id} delay={index * 40}>
              <details className="group rounded-[16px] border border-[#dce6e4] bg-[#f7fbfa] px-[20px] py-[16px] transition-colors open:border-[#0e6b5e]/30 open:bg-white dark:border-line dark:bg-raised/60 dark:open:border-[#72dec8]/30 dark:open:bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[14px] [&::-webkit-details-marker]:hidden">
                  <span className="text-[14.5px] font-bold leading-[1.6] text-[#0b2b27] dark:text-ink">
                    {isAr ? faq.qAr : faq.qEn}
                  </span>
                  <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-[#0e6b5e]/15 bg-white text-[#0e6b5e] transition-transform group-open:rotate-45 dark:border-[#72dec8]/25 dark:bg-[#133934] dark:text-[#72dec8]">
                    <PlusIcon className="size-3.5" />
                  </span>
                </summary>
                <p className="mt-[10px] max-w-[640px] text-[13px] leading-[1.9] text-[#4b5e5a] dark:text-j2-muted">
                  {isAr ? faq.aAr : faq.aEn}
                </p>
              </details>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingContactSection({ isAr }: { isAr: boolean }) {
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-[92px] overflow-hidden bg-[#f4f8f7] py-[86px] dark:bg-canvas max-sm:py-[56px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="relative overflow-hidden rounded-[34px] bg-[#0b2b27] px-[40px] py-[44px] text-white shadow-[0_40px_90px_-50px_rgba(11,43,39,0.65)] max-sm:rounded-[24px] max-sm:px-[22px] max-sm:py-[28px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-[120px] -top-[120px] size-[340px] rounded-full border-[54px] border-[#72dec8]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[140px] start-[34%] size-[280px] rounded-full bg-[#72dec8]/[0.06] blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-[34px] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col items-start gap-[16px]">
              <span className="inline-flex items-center gap-[6px] rounded-full border border-white/12 bg-white/5 px-[12px] py-[5px] text-[11px] font-bold text-[#72dec8]">
                <SparklesIcon className="size-3" />
                {isAr ? "جاهز للبدء؟" : "Ready to start?"}
              </span>
              <h2 className="max-w-[560px] text-[clamp(30px,4.2vw,52px)] font-bold leading-[1.28] tracking-[-0.02em]">
                {isAr ? (
                  <>
                    انقل مكتبك إلى مساحة
                    <span className="text-[#72dec8]"> أوضح وأهدأ.</span>
                  </>
                ) : (
                  <>
                    Move your firm into a
                    <span className="text-[#72dec8]"> calmer workspace.</span>
                  </>
                )}
              </h2>
              <p className="max-w-[500px] text-[14px] leading-[1.85] text-[#cbe5df]/80">
                {isAr
                  ? "ابدأ مجانًا اليوم، أو تحدث مع فريق قضايانا إذا كان مكتبك يحتاج نقل بيانات أو باقة مخصصة. نحن هنا لنساعدك خطوة بخطوة."
                  : "Start free today, or talk to the Qadayana team if your firm needs data migration or a custom plan. We’ll help step by step."}
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/setup/account"
                  className="group inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] bg-[#72dec8] px-[20px] text-[13px] font-bold text-[#0b2b27] transition-all hover:-translate-y-0.5 hover:bg-[#8be7d4]"
                >
                  <span>{isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}</span>
                  <Arrow className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] border border-white/18 px-[18px] text-[13px] font-bold text-white transition-colors hover:border-[#72dec8]/45 hover:bg-white/5"
                >
                  <HeadphonesIcon className="size-4" />
                  <span>{isAr ? "فتح تذكرة دعم" : "Open a support ticket"}</span>
                </Link>
              </div>
            </div>

            <div className="rounded-[22px] border border-white/12 bg-white/[0.055] p-[22px] backdrop-blur">
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[12px] font-bold text-[#cbe5df]">
                  {isAr ? "تواصل مباشر مع قضايانا" : "Reach Qadayana directly"}
                </span>
                <span className="inline-flex items-center gap-[5px] rounded-full bg-[#72dec8]/12 px-[8px] py-[3px] text-[9px] font-bold text-[#72dec8]">
                  <ClockIcon className="size-2.5" />
                  {isAr ? "الأحد – الخميس" : "Sun – Thu"}
                </span>
              </div>

              <div className="mt-[14px] flex flex-col divide-y divide-white/10">
                <a
                  href="mailto:care@qadayana.sa"
                  className="group flex items-center gap-[12px] py-[13px]"
                >
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#72dec8]/10 text-[#72dec8] transition-colors group-hover:bg-[#72dec8] group-hover:text-[#0b2b27]">
                    <MailIcon className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[10px] font-semibold text-[#cbe5df]/65">
                      {isAr ? "البريد الرسمي" : "Official email"}
                    </span>
                    <span dir="ltr" className="font-latin text-[13px] font-bold text-white">
                      care@qadayana.sa
                    </span>
                  </span>
                  <ArrowUpLeftIcon className="size-4 text-[#72dec8]/60 transition-colors group-hover:text-[#72dec8]" />
                </a>

                <a
                  href="tel:+966920012345"
                  className="group flex items-center gap-[12px] py-[13px]"
                >
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#72dec8]/10 text-[#72dec8] transition-colors group-hover:bg-[#72dec8] group-hover:text-[#0b2b27]">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[10px] font-semibold text-[#cbe5df]/65">
                      {isAr ? "الرقم الموحد" : "Unified number"}
                    </span>
                    <span dir="ltr" className="font-latin text-[13px] font-bold text-white">
                      920 012 345
                    </span>
                  </span>
                  <ArrowUpLeftIcon className="size-4 text-[#72dec8]/60 transition-colors group-hover:text-[#72dec8]" />
                </a>

                <div className="flex items-center gap-[12px] py-[13px]">
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#72dec8]/10 text-[#72dec8]">
                    <ClockIcon className="size-4" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[10px] font-semibold text-[#cbe5df]/65">
                      {isAr ? "أوقات الدعم" : "Support hours"}
                    </span>
                    <span className="text-[12px] font-bold text-white">
                      {isAr
                        ? "9:00 ص – 6:00 م · تذاكر على مدار الساعة"
                        : "9:00 AM – 6:00 PM · Tickets 24/7"}
                    </span>
                  </span>
                </div>
              </div>

              <Link
                href="/support"
                className="mt-[12px] inline-flex h-[40px] w-full items-center justify-center gap-[6px] rounded-[9px] bg-white/[0.07] text-[12px] font-bold text-[#72dec8] transition-colors hover:bg-[#72dec8] hover:text-[#0b2b27]"
              >
                {isAr ? "صفحة الدعم الفني" : "Technical support page"}
                <ArrowUpLeftIcon className="size-3.5" />
              </Link>
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}
