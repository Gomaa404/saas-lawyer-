"use client";

import React, { useEffect } from "react";
import { StatusErrorView } from "@/components/shared/StatusErrorView";

export default function AppErrorBoundary({
  error,
  retry,
  reset,
}: {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}) {
  useEffect(() => {
    console.error("Qadayana route error boundary:", error);
  }, [error]);

  const digest =
    error && typeof error === "object" && "digest" in error && error.digest
      ? String(error.digest)
      : undefined;

  return (
    <StatusErrorView
      variant="error"
      errorDigest={digest}
      onRetry={() => (retry ? retry() : reset?.())}
    />
  );
}
