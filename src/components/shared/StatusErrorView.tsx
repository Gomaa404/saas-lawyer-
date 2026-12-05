"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store";
import { J2BrandMark, J2Button } from "@/components/shared/Jam3takPrimitives";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  FileSearchIcon,
  GlobeIcon,
  MoonIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SunIcon,
} from "lucide-react";

const emptySubscribe = () => () => {};

function CurrentPathLine({ isAr }: { isAr: boolean }) {
  const pathname = useSyncExternalStore(
    emptySubscribe,
    () => window.location.pathname,
    () => ""
  );
  if (!pathname) return null;

  return (
    <div className="mt-[6px] flex flex-wrap items-center justify-between gap-[6px] rounded-[10px] border border-line/70 bg-surface px-[10px] py-[6px]">
      <span className="text-[11px] font-bold text-j2-muted">
        {isAr ? "المسار المطلوب" : "Requested path"}
      </span>
      <code
        dir="ltr"
        className="font-latin max-w-[240px] truncate text-[12px] font-bold text-ink"
      >
        {pathname}
      </code>
    </div>
  );
}

export function StatusErrorView({
  variant,
  errorDigest,
  onRetry,
}: {
  variant: "not-found" | "error";
  errorDigest?: string;
  onRetry?: () => void;
}) {
  const { state, toggleLocale } = useAppStore();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isAr = state.locale === "ar";
  const isDark = mounted && resolvedTheme === "dark";

  const isNotFound = variant === "not-found";

  return (
    <main className="grid min-h-dvh grid-cols-1 bg-canvas lg:grid-cols-2">
      {/* Brand & Status Showcase Half (matches /sign-in split layout) */}
      <section className="flex flex-col justify-between gap-[32px] bg-admin-hero px-[56px] py-[44px] max-sm:px-[24px] max-sm:py-[32px]">
        <Link href="/sign-in" className="inline-flex w-fit items-center gap-[10px]">
          <J2BrandMark tone="admin" size="sm" />
          <span className="text-[20px] font-bold leading-[28px] text-on-hero">
            {isAr ? "قضايانا" : "Qadayana"}
          </span>
        </Link>

        <div className="flex flex-col gap-[16px]">
          <div className="inline-flex w-fit items-center gap-[10px] rounded-full border border-white/15 bg-white/8 px-[14px] py-[6px]">
            {isNotFound ? (
              <FileSearchIcon className="size-4 text-[#72dec8]" />
            ) : (
              <AlertTriangleIcon className="size-4 text-[#72dec8]" />
            )}
            <span
              dir="ltr"
              className="font-latin text-[12px] font-bold tracking-[0.08em] text-[#72dec8]"
            >
              {isNotFound ? "QADAYANA  /  ERROR 404" : "QADAYANA  /  SYSTEM ERROR"}
            </span>
          </div>

          <div
            dir="ltr"
            className="font-latin w-fit text-[72px] font-extrabold leading-none tracking-tight text-white/90 max-sm:text-[54px]"
          >
            {isNotFound ? "404" : "500"}
          </div>

          <h1 className="text-[44px] font-bold leading-[1.28] text-on-hero max-xl:text-[36px] max-sm:text-[30px]">
            {isNotFound
              ? isAr
                ? "الصفحة غير موجودة."
                : "Page not found."
              : isAr
              ? "حدث خطأ غير متوقع."
              : "Something went wrong."}
          </h1>

          <p className="max-w-[460px] text-[16px] leading-[1.65] text-hero-muted">
            {isNotFound
              ? isAr
                ? "الرابط الذي تحاول فتحه غير متاح حاليًا، أو تم نقل الصفحة إلى مسار آخر داخل المنصة."
                : "The page or resource you requested does not exist or has been moved to another route."
              : isAr
              ? "تعذّر إكمال عرض هذه الصفحة مؤقتًا بسبب عطل تقني. يمكنك إعادة المحاولة أو العودة لمساحتك بأمان."
              : "An unexpected runtime error occurred while rendering this view. You can retry or return safely."}
          </p>
        </div>

        {/* Status Guarantees */}
        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <div className="rounded-[14px] border border-white/12 bg-white/5 px-[16px] py-[14px]">
            <div className="mb-[6px] flex items-center gap-[8px] text-[13px] font-bold text-on-hero">
              <ShieldCheckIcon className="size-4 text-[#72dec8]" />
              <span>{isAr ? "بياناتك محفوظة" : "Data remains safe"}</span>
            </div>
            <p className="text-[12px] leading-[18px] text-hero-muted">
              {isAr
                ? "جميع ملفات القضايا، الجلسات، والموكلين في مكتبك محفوظة ولم تتأثر."
                : "All firm matters, hearings, and client files stay safely preserved."}
            </p>
          </div>

          <div className="rounded-[14px] border border-white/12 bg-white/5 px-[16px] py-[14px]">
            <div className="mb-[6px] flex items-center gap-[8px] text-[13px] font-bold text-on-hero">
              <ArrowRightIcon className="size-4 text-[#72dec8]" />
              <span>{isAr ? "مسار استرجاع سريع" : "Quick recovery"}</span>
            </div>
            <p className="text-[12px] leading-[18px] text-hero-muted">
              {isAr
                ? "انتقل مباشرة إلى صفحة تسجيل الدخول أو ارجع إلى لوحة المكتب."
                : "Jump straight back to sign-in or resume from the firm dashboard."}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Centered Action Card Half */}
      <section className="flex flex-col items-center justify-center bg-canvas px-[40px] py-[36px] max-sm:px-[16px] max-sm:py-[24px]">
        <div className="flex w-full max-w-[440px] flex-col gap-[16px] rounded-[20px] border border-line bg-surface p-[32px] shadow-sm max-sm:p-[20px]">
          <div className="flex items-start justify-between gap-[12px]">
            <div className="flex flex-col gap-[6px]">
              <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-admin-soft px-[10px] py-[3px] text-[11px] font-bold text-admin">
                {isNotFound
                  ? isAr
                    ? "رمز الحالة · 404"
                    : "STATUS · 404"
                  : isAr
                  ? "خطأ تشغيل · 500"
                  : "RUNTIME ERROR"}
              </span>
              <h2 className="text-[26px] font-bold leading-[1.3] text-ink">
                {isNotFound
                  ? isAr
                    ? "تعذّر العثور على الصفحة"
                    : "Could not find page"
                  : isAr
                  ? "تعذّر تحميل هذه الشاشة"
                  : "Unable to load this view"}
              </h2>
              <p className="text-[13px] leading-[20px] text-j2-muted">
                {isNotFound
                  ? isAr
                    ? "تأكد من صحة العنوان أو اختر الوجهة المناسبة للمتابعة."
                    : "Double-check the URL or choose where you want to continue."
                  : isAr
                  ? "أعد المحاولة لاستعادة العرض، أو سجّل الدخول من جديد."
                  : "Retry loading the page or return to the sign-in screen."}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-[4px]">
              <button
                type="button"
                aria-label={
                  isDark
                    ? isAr
                      ? "التبديل للمظهر الفاتح"
                      : "Switch to light theme"
                    : isAr
                    ? "التبديل للمظهر الداكن"
                    : "Switch to dark theme"
                }
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
              >
                {isDark ? (
                  <SunIcon className="size-[16px]" />
                ) : (
                  <MoonIcon className="size-[16px]" />
                )}
              </button>
              <button
                type="button"
                aria-label={
                  isAr
                    ? "Switch language to English"
                    : "تغيير اللغة إلى العربية"
                }
                onClick={toggleLocale}
                className="flex size-[32px] cursor-pointer items-center justify-center rounded-[9px] text-j2-muted transition-colors hover:bg-raised hover:text-ink"
              >
                <GlobeIcon className="size-[16px]" />
              </button>
            </div>
          </div>

          {/* Diagnostic Info Card */}
          <div className="flex flex-col gap-[4px] rounded-[14px] border border-line bg-raised px-[14px] py-[12px]">
            <p className="text-[12px] font-bold text-ink">
              {isNotFound
                ? isAr
                  ? "تفاصيل المسار المفقود"
                  : "Missing route details"
                : isAr
                ? "تفاصيل الاسترداد"
                : "Recovery details"}
            </p>
            <p className="text-[12px] leading-[18px] text-j2-muted">
              {isNotFound
                ? isAr
                  ? "قد تكون الصفحة محذوفة مثل الروابط القديمة أو بها خطأ إملائي في العنوان."
                  : "This path may belong to a removed route or contain a typo."
                : isAr
                ? "تم احتواء الخطأ داخل هذا المسار فقط دون التأثير على باقي المنصة."
                : "The failure was isolated safely to this view."}
            </p>
            {isNotFound ? (
              <CurrentPathLine isAr={isAr} />
            ) : (
              errorDigest && (
                <div className="mt-[6px] flex items-center justify-between rounded-[10px] border border-line/70 bg-surface px-[10px] py-[6px]">
                  <span className="text-[11px] font-bold text-j2-muted">
                    {isAr ? "مرجع الخطأ" : "Error digest"}
                  </span>
                  <code dir="ltr" className="font-latin text-[12px] font-bold text-ink">
                    {errorDigest}
                  </code>
                </div>
              )
            )}
          </div>

          {/* Primary Actions (2 columns matching /sign-in card actions) */}
          <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
            {isNotFound ? (
              <>
                <Link href="/sign-in" className="w-full">
                  <J2Button
                    type="button"
                    j2Variant="firm"
                    className="w-full justify-center"
                  >
                    {isAr ? "صفحة تسجيل الدخول" : "Go to sign-in"}
                  </J2Button>
                </Link>
                <Link href="/firm" className="w-full">
                  <J2Button
                    type="button"
                    j2Variant="admin"
                    className="w-full justify-center"
                  >
                    {isAr ? "لوحة المكتب" : "Firm workspace"}
                  </J2Button>
                </Link>
              </>
            ) : (
              <>
                <J2Button
                  type="button"
                  j2Variant="firm"
                  onClick={() => onRetry?.()}
                  className="w-full justify-center"
                >
                  <RotateCcwIcon className="size-4" />
                  <span>{isAr ? "إعادة المحاولة" : "Try again"}</span>
                </J2Button>
                <Link href="/sign-in" className="w-full">
                  <J2Button
                    type="button"
                    j2Variant="admin"
                    className="w-full justify-center"
                  >
                    {isAr ? "تسجيل الدخول" : "Sign in"}
                  </J2Button>
                </Link>
              </>
            )}
          </div>

          {/* Secondary Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-[8px] rounded-[12px] bg-raised px-[14px] py-[10px] text-[12px]">
            <button
              type="button"
              onClick={() => router.back()}
              className="cursor-pointer font-bold text-identity-accent hover:underline"
            >
              {isAr ? "الرجوع للصفحة السابقة" : "Go back"}
            </button>
            <div className="flex items-center gap-[10px]">
              <Link href="/firm" className="font-bold text-j2-muted hover:text-ink">
                {isAr ? "المكتب" : "Firm"}
              </Link>
              <span className="text-line">·</span>
              <Link href="/" className="font-bold text-j2-muted hover:text-ink">
                {isAr ? "الموقع الرئيسي" : "Main site"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
