"use client";

import React, { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}) {
  useEffect(() => {
    console.error("Qadayana global error boundary:", error);
  }, [error]);

  const digest =
    error && typeof error === "object" && "digest" in error && error.digest
      ? String(error.digest)
      : undefined;

  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-[#f4f8f7] text-[#161b26] font-sans antialiased">
        <main className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
          <section className="flex flex-col justify-between gap-8 bg-[#0b2925] px-14 py-11 text-[#f4faf8] max-sm:px-6 max-sm:py-8">
            <a href="/sign-in" className="inline-flex w-fit items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-[#72dec8] text-sm font-extrabold text-[#0b2925]">
                ق
              </span>
              <span className="text-xl font-bold">قضايانا</span>
            </a>

            <div className="flex flex-col gap-4">
              <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-bold text-[#72dec8]">
                QADAYANA / SYSTEM RECOVERY
              </span>
              <div dir="ltr" className="font-mono text-6xl font-extrabold text-white/90">
                500
              </div>
              <h1 className="text-4xl font-bold leading-tight max-sm:text-3xl">
                حدث عطل عام غير متوقع.
              </h1>
              <p className="max-w-md text-base leading-relaxed text-[#cbe5df]">
                واجه التطبيق مشكلة أثناء تهيئة العرض الرئيسي. يمكنك إعادة التحميل الآن أو العودة لصفحة تسجيل الدخول.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#cbe5df]">
              بيانات مكتبك والقضايا محفوظة ولن تتأثر بإعادة التشغيل.
            </div>
          </section>

          <section className="flex items-center justify-center px-10 py-9 max-sm:px-4">
            <div className="flex w-full max-w-[440px] flex-col gap-4 rounded-[20px] border border-[#dce6e4] bg-white p-8 shadow-sm max-sm:p-5">
              <span className="inline-flex w-fit rounded-full bg-[#e2f5f1] px-3 py-1 text-xs font-bold text-[#0e6b5e]">
                استرداد التطبيق
              </span>
              <h2 className="text-2xl font-bold text-[#161b26]">
                تعذّر تحميل الواجهة
              </h2>
              <p className="text-sm text-[#4b5e5a]">
                اضغط على إعادة المحاولة، أو انتقل مباشرة إلى صفحة تسجيل الدخول.
              </p>

              {digest && (
                <div className="flex items-center justify-between rounded-xl border border-[#dce6e4] bg-[#f4f8f7] px-3 py-2 text-xs">
                  <span className="font-bold text-[#4b5e5a]">مرجع الخطأ</span>
                  <code dir="ltr" className="font-mono font-bold text-[#161b26]">
                    {digest}
                  </code>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => (retry ? retry() : reset?.())}
                  className="cursor-pointer rounded-xl bg-[#0e6b5e] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                >
                  إعادة المحاولة
                </button>
                <a
                  href="/sign-in"
                  className="flex items-center justify-center rounded-xl border border-[#dce6e4] bg-white px-4 py-2.5 text-sm font-bold text-[#0e6b5e] transition hover:bg-[#e2f5f1]"
                >
                  تسجيل الدخول
                </a>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
