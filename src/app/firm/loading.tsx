"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";

function StaticShellSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="flex h-[59px] w-full items-center justify-between border-b border-line bg-surface px-[24px]">
        <Skeleton className="h-[30px] w-[120px] rounded-[10px] bg-j2-neutral" />
        <div className="flex items-center gap-[10px]">
          <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
          <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
          <Skeleton className="h-[34px] w-[130px] rounded-[12px] bg-j2-neutral" />
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-[228px] shrink-0 flex-col gap-[8px] border-e border-line bg-surface p-[12px] md:flex">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-[40px] w-full rounded-[12px] bg-j2-neutral"
            />
          ))}
        </aside>
        <main className="flex-1 px-[28px] py-[18px]">
          <WorkspaceSkeleton variant="dashboard" rows={rows} />
        </main>
      </div>
    </div>
  );
}

export default function FirmLoading() {
  return <StaticShellSkeleton rows={5} />;
}
