import React, { Suspense } from "react";
import type { Metadata } from "next";
import { StatusErrorView } from "@/components/shared/StatusErrorView";

export const metadata: Metadata = {
  title: "404 — الصفحة غير موجودة | قضايانا",
  description: "تعذّر العثور على الصفحة المطلوبة في منصة قضايانا.",
};

export default function NotFoundPage() {
  return (
    <Suspense fallback={null}>
      <StatusErrorView variant="not-found" />
    </Suspense>
  );
}
