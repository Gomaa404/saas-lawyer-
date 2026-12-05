"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { LandingReveal } from "./LandingReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  CircleCheckIcon,
  ShieldCheckIcon,
} from "lucide-react";

const TRUST_ITEMS = [
  {
    ar: "بدون بطاقة ائتمان للبدء",
    en: "No credit card to start",
    icon: CircleCheckIcon,
  },
  {
    ar: "عزل كامل لبيانات المكتب",
    en: "Isolated firm data",
    icon: ShieldCheckIcon,
  },
  {
    ar: "دعم عربي خلال ساعتين",
    en: "Arabic support in 2h",
    icon: CheckCircle2Icon,
  },
];

export function LandingHero({ isAr }: { isAr: boolean }) {
  const Arrow = isAr ? ArrowLeftIcon : ArrowRightIcon;
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      if (reduceMotion.matches) {
        node.style.setProperty("--hero-progress", "1");
        return;
      }
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // 0 while the frame is still below the fold, 1 once it is well in view.
      const start = viewport * 0.72;
      const range = Math.max(viewport * 0.62, 240);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / range));
      node.style.setProperty("--hero-progress", progress.toFixed(3));
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduceMotion.addEventListener("change", requestUpdate);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduceMotion.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <section
      data-testid="landing-hero-section"
      className="relative isolate overflow-hidden bg-[#edf6f3] pt-[84px] dark:bg-[#0d1f1c]"
    >
      {/* Soft editorial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(114,222,200,0.4),transparent_38%),radial-gradient(circle_at_12%_24%,rgba(14,107,94,0.12),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(14,107,94,0.12),transparent_30%),linear-gradient(180deg,#edf6f3_0%,#f5faf8_72%,#fbfdfc_100%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(114,222,200,0.14),transparent_38%),linear-gradient(180deg,#0d1f1c_0%,#10161f_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-[12%] top-[6%] -z-10 size-[520px] rounded-full border border-[#0e6b5e]/10 dark:border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-[10%] top-[32%] -z-10 size-[440px] rounded-full border border-[#0e6b5e]/10 dark:border-white/5"
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center px-[80px] pt-[36px] text-center max-xl:px-[32px] max-sm:px-[16px] max-sm:pt-[26px]">
        <LandingReveal className="flex max-w-[940px] flex-col items-center gap-[14px]">
          <div className="inline-flex items-center gap-[10px] rounded-full border border-[#0e6b5e]/15 bg-white/70 px-[14px] py-[6px] text-[12px] font-bold text-[#0e6b5e] shadow-2xs backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-[#72dec8]">
            <span className="relative flex size-2">
              <span className="j2-landing-pulse-ring absolute inset-0 rounded-full bg-[#0e6b5e]/40 dark:bg-[#72dec8]/40" />
              <span className="relative size-2 rounded-full bg-[#0e6b5e] dark:bg-[#72dec8]" />
            </span>
            <span>
              {isAr
                ? "قضايانا · نظام إدارة مكاتب المحاماة"
                : "Qadayana · Law Firm Workspace"}
            </span>
          </div>

          <h1 className="text-[clamp(34px,min(4.8vw,6.6vh),66px)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0b2b27] dark:text-ink max-sm:text-[32px]">
            <span className="block font-medium text-[#31524c] dark:text-j2-muted">
              {isAr ? "أعمال مكتبك القانونية،" : "Your firm’s legal work,"}
            </span>
            <span className="mt-1.5 block text-[#0e6b5e] dark:text-[#72dec8]">
              {isAr ? "بكل وضوح وإتقان." : "with total clarity."}
            </span>
          </h1>

          <p className="max-w-[620px] text-[15px] font-normal leading-[1.8] text-[#4b5e5a] dark:text-j2-muted max-sm:text-[14px]">
            {isAr
              ? "منصة عربية واحدة تجمع القضايا، الجلسات، المستندات، الفريق، والفوترة — ليدير مكتبك يومه برؤية أوضح وقرارات أسرع."
              : "One Arabic-first workspace for matters, hearings, documents, your team, and billing — so your firm moves with clarity."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[10px]">
            <Link
              href="/setup/account"
              data-testid="hero-cta-start"
              className="group inline-flex h-[48px] items-center justify-center gap-[9px] rounded-[10px] bg-[#0b2b27] px-[24px] text-[14px] font-bold text-white shadow-[0_12px_26px_-16px_rgba(11,43,39,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0e6b5e] dark:bg-[#72dec8] dark:text-[#0b2b27] dark:hover:bg-[#8be7d4]"
            >
              <span className="size-1.5 rounded-[1px] bg-[#72dec8] dark:bg-[#0b2b27]" />
              <span>{isAr ? "ابدأ مع قضايانا" : "Start with Qadayana"}</span>
              <Arrow className="size-4 transition-transform duration-200 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
            </Link>

            <a
              href="#tour"
              className="inline-flex h-[48px] items-center justify-center gap-[9px] rounded-[10px] border border-[#0b2b27]/20 bg-white/55 px-[20px] text-[14px] font-bold text-[#0b2b27] backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0e6b5e]/40 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-ink dark:hover:bg-white/10"
            >
              <span className="size-1.5 rounded-[1px] bg-[#0e6b5e] dark:bg-[#72dec8]" />
              <span>{isAr ? "شاهد جولة المنصة" : "Take the product tour"}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-[16px] gap-y-[6px] text-[11.5px] font-semibold text-[#4b5e5a] dark:text-j2-muted max-sm:hidden">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.en} className="inline-flex items-center gap-[6px]">
                  <Icon className="size-4 text-[#0e6b5e] dark:text-[#72dec8]" />
                  <span>{isAr ? item.ar : item.en}</span>
                </span>
              );
            })}
          </div>
        </LandingReveal>
      </div>

      {/* Dashboard preview, deliberately cut by the fold */}
      <div className="relative mx-auto mt-[26px] w-full max-w-[1240px] px-[80px] max-xl:px-[32px] max-sm:mt-[20px] max-sm:px-[16px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[16%] top-[8%] -z-10 h-[70%] rounded-[50%] bg-[radial-gradient(circle,rgba(14,107,94,0.22)_0%,rgba(14,107,94,0.05)_52%,transparent_74%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(114,222,200,0.14)_0%,transparent_70%)]"
        />
        <LandingReveal direction="up" delay={120}>
          <div
            ref={frameRef}
            className="relative mx-auto w-full max-w-[1080px]"
            style={{
              transform:
                "perspective(1500px) rotateX(calc((1 - var(--hero-progress, 0)) * 7deg)) scale(calc(0.955 + var(--hero-progress, 0) * 0.045)) translateY(calc((1 - var(--hero-progress, 0)) * 14px))",
              transformOrigin: "top center",
            }}
          >
            <div className="rounded-[24px] border border-[#0b2b27]/10 bg-white/95 p-[8px] shadow-[0_42px_90px_-40px_rgba(11,43,39,0.55)] backdrop-blur dark:border-white/10 dark:bg-[#1b232e] max-sm:rounded-[18px] max-sm:p-[5px]">
              <div className="flex items-center justify-between gap-3 rounded-t-[17px] border-b border-[#e2e6ee] bg-[#f4f8f7] px-[14px] py-[9px] dark:border-line dark:bg-raised max-sm:px-[10px] max-sm:py-[7px]">
                <div className="flex items-center gap-[5px]">
                  <span className="size-[7px] rounded-full bg-[#f0a6a6]" />
                  <span className="size-[7px] rounded-full bg-[#f0d695]" />
                  <span className="size-[7px] rounded-full bg-[#9bd8be]" />
                </div>
                <span className="font-latin hidden text-[10px] font-bold tracking-[0.08em] text-[#7a8a86] sm:block">
                  app.qadayana.sa
                </span>
                <span className="inline-flex items-center gap-[5px] rounded-full bg-[#e2f5f1] px-[8px] py-[2px] text-[9px] font-bold text-[#0e6b5e] dark:bg-[#133934] dark:text-[#72dec8]">
                  <span className="size-[5px] rounded-full bg-[#0e6b5e] dark:bg-[#72dec8]" />
                  {isAr ? "مباشر" : "Live"}
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-b-[17px] bg-[#eef4f2] max-sm:aspect-[4/5]">
                <picture>
                  <source
                    media="(max-width: 640px)"
                    srcSet="/assets/site-screens/firm-dashboard-mobile.webp"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/site-screens/firm-dashboard.png"
                    width={1920}
                    height={1200}
                    alt={
                      isAr
                        ? "لوحة تحكم مكتب المحاماة في قضايانا"
                        : "Qadayana law firm dashboard preview"
                    }
                    fetchPriority="high"
                    className="size-full object-cover object-top"
                  />
                </picture>
              </div>
            </div>
          </div>
        </LandingReveal>
      </div>
    </section>
  );
}
