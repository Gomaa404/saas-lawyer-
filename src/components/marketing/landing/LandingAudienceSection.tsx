"use client";

import React from "react";
import { LandingReveal } from "./LandingReveal";
import {
  Building2Icon,
  ChartNoAxesCombinedIcon,
  ScaleIcon,
  SparklesIcon,
  UserRoundCheckIcon,
} from "lucide-react";

const AUDIENCES = [
  {
    id: "owners",
    icon: Building2Icon,
    tagAr: "لأصحاب المكاتب",
    tagEn: "For firm owners",
    titleAr: "رؤية كاملة دون أن تغرق في التفاصيل",
    titleEn: "A complete view without drowning in details",
    descAr:
      "اعرف حجم العمل، حالة القضايا، إشغال الفريق، وموعد تجديد اشتراكك من لوحة واحدة.",
    descEn:
      "See caseload, matter status, team capacity, and renewal dates from a single dashboard.",
    pointsAr: ["مؤشرات فورية", "تحكم بالصلاحيات", "قرارات مبنية على أرقام"],
    pointsEn: ["Live KPIs", "Role controls", "Numbers-led decisions"],
  },
  {
    id: "lawyers",
    icon: ScaleIcon,
    tagAr: "للمحامين",
    tagEn: "For lawyers",
    titleAr: "مساحة مركّزة لكل محامٍ",
    titleEn: "A focused space for every attorney",
    descAr:
      "قضاياك وجلساتك وموكلوك ومستنداتك في واجهة واحدة، بعيدًا عن ضوضاء المكتب.",
    descEn:
      "Your assigned matters, hearings, clients, and documents in one focused workspace.",
    pointsAr: ["قضاياي وجلساتي", "ملفات مرتبطة بالموكل", "تحديثات فورية"],
    pointsEn: ["My matters & hearings", "Client-linked files", "Live updates"],
  },
  {
    id: "operations",
    icon: ChartNoAxesCombinedIcon,
    tagAr: "للإدارة والعمليات",
    tagEn: "For operations",
    titleAr: "فوترة أوضح وصلاحيات محسوبة",
    titleEn: "Cleaner billing and calculated access",
    descAr:
      "تابع الفواتير والتحصيل والاشتراك، واضبط من يرى ماذا داخل مساحة المكتب.",
    descEn:
      "Track invoices, collections, and plans while controlling exactly who sees what.",
    pointsAr: ["فواتير وتحصيل", "حدود الباقة", "سجل نشاط"],
    pointsEn: ["Invoices & collections", "Plan quotas", "Activity history"],
  },
];

export function LandingAudienceSection({ isAr }: { isAr: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2b27] py-[88px] text-white max-sm:py-[60px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(114,222,200,0.16),transparent_34%),radial-gradient(circle_at_82%_78%,rgba(114,222,200,0.12),transparent_30%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(to_right,#72dec8_1px,transparent_1px),linear-gradient(to_bottom,#72dec8_1px,transparent_1px)] [background-size:56px_56px]"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[46px] px-[80px] max-xl:px-[32px] max-sm:px-[16px]">
        <LandingReveal className="flex flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[10px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full border border-white/15 bg-white/5 px-[12px] py-[5px] text-[11px] font-bold text-[#72dec8]">
              <SparklesIcon className="size-3" />
              {isAr ? "مصمّمة للعمل القانوني" : "Built for legal work"}
            </span>
            <h2 className="max-w-[850px] text-[clamp(34px,4.6vw,64px)] font-bold leading-[1.22] tracking-[-0.02em]">
              <span className="block font-medium text-[#cbe5df]">
                {isAr ? "مصمّمة للوضوح،" : "Built for clarity,"}
              </span>
              <span className="block text-[#72dec8]">
                {isAr ? "ومبنية للعمل اليومي." : "designed for action."}
              </span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#cbe5df]/80">
            {isAr
              ? "قضايانا ليست أداة إضافية، بل مساحة العمل التي يعتمد عليها المكتب كل يوم. لكل دور فيها واجهته وما يهمه فقط."
              : "Qadayana isn’t another tool. It’s the daily workspace your firm relies on, with a focused view for every role."}
          </p>
        </LandingReveal>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {AUDIENCES.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <LandingReveal
                key={audience.id}
                delay={index * 90}
                className="group flex flex-col justify-between gap-[24px] rounded-[22px] border border-white/12 bg-white/[0.055] p-[24px] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#72dec8]/35 hover:bg-white/[0.08]"
              >
                <div className="flex flex-col gap-[16px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-[46px] items-center justify-center rounded-[13px] bg-[#72dec8]/14 text-[#72dec8] transition-colors group-hover:bg-[#72dec8] group-hover:text-[#0b2b27]">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[11px] font-bold text-[#72dec8]">
                      {isAr ? audience.tagAr : audience.tagEn}
                    </span>
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="text-[21px] font-bold leading-[1.5] text-white">
                      {isAr ? audience.titleAr : audience.titleEn}
                    </h3>
                    <p className="text-[13px] leading-[1.8] text-[#cbe5df]/80">
                      {isAr ? audience.descAr : audience.descEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-[6px]">
                  {(isAr ? audience.pointsAr : audience.pointsEn).map((point) => (
                    <span
                      key={point}
                      className="inline-flex items-center gap-[5px] rounded-full border border-white/10 bg-white/[0.04] px-[9px] py-[4px] text-[10.5px] font-semibold text-[#d9efea]/85"
                    >
                      <UserRoundCheckIcon className="size-3 text-[#72dec8]" />
                      {point}
                    </span>
                  ))}
                </div>
              </LandingReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
