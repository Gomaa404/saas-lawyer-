"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";

export default function AdminLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="flex h-[59px] w-full items-center justify-between border-b border-line bg-surface px-[24px]">
        <Skeleton className="h-[30px] w-[140px] rounded-[10px] bg-j2-neutral" />
        <div className="flex items-center gap-[10px]">
          <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
          <Skeleton className="size-[34px] rounded-[10px] bg-j2-neutral" />
          <Skeleton className="h-[34px] w-[130px] rounded-[12px] bg-j2-neutral" />
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-[228px] shrink-0 flex-col gap-[8px] border-e border-line bg-surface p-[12px] md:flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-[40px] w-full rounded-[12px] bg-j2-neutral"
            />
          ))}
        </aside>
        <main className="flex-1 px-[28px] py-[18px]">
          <WorkspaceSkeleton variant="dashboard" rows={4} />
        </main>
      </div>
    </div>
  );
}
