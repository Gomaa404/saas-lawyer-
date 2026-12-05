"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { AdminTabId, isValidAdminTab } from "@/lib/admin-tabs";
import { WorkspaceShell } from "@/components/shells/WorkspaceShell";
import { WorkspaceSkeleton } from "@/components/shared/JusticeLoader";
import { AdminConsoleWorkspace } from "@/components/admin/AdminConsoleWorkspace";

function PlatformAdminPageContent() {
  const { hydrated } = useAppStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawTab = searchParams.get("tab");
  const activeTab: AdminTabId = isValidAdminTab(rawTab) ? rawTab : "overview";

  const handleTabChange = (nextTab: AdminTabId) => {
    const target =
      nextTab === "overview" ? "/admin" : `/admin?tab=${nextTab}`;
    router.replace(target, { scroll: false });
  };

  if (!hydrated) {
    return (
      <WorkspaceShell mode="admin" activeNavId={`admin-${activeTab}`}>
        <WorkspaceSkeleton variant="dashboard" rows={3} />
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell mode="admin" activeNavId={`admin-${activeTab}`}>
      <AdminConsoleWorkspace
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </WorkspaceShell>
  );
}

export default function PlatformOverviewPage() {
  return (
    <Suspense
      fallback={
        <WorkspaceShell mode="admin">
          <WorkspaceSkeleton variant="dashboard" rows={3} />
        </WorkspaceShell>
      }
    >
      <PlatformAdminPageContent />
    </Suspense>
  );
}
