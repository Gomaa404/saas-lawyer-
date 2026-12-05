"use client";

import React from "react";
import { ThemeProvider } from "next-themes";
import { DirectionProvider as BaseDirectionProvider } from "@base-ui/react/direction-provider";
import { DirectionProvider as RadixDirectionProvider } from "@radix-ui/react-direction";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AppStoreProvider, useAppStore } from "@/lib/store";

function DirectionBridge({ children }: { children: React.ReactNode }) {
  const { state } = useAppStore();
  const dir = state.locale === "ar" ? "rtl" : "ltr";

  return (
    <BaseDirectionProvider direction={dir}>
      <RadixDirectionProvider dir={dir}>
        <TooltipProvider delay={150}>
          {children}
          <Toaster
            dir={dir}
            position={dir === "rtl" ? "bottom-left" : "bottom-right"}
          />
        </TooltipProvider>
      </RadixDirectionProvider>
    </BaseDirectionProvider>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AppStoreProvider>
        <DirectionBridge>{children}</DirectionBridge>
      </AppStoreProvider>
    </ThemeProvider>
  );
}
