"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme = "light" } = useTheme();

  return (
    <Sonner
      theme={resolvedTheme as ToasterProps["theme"]}
      className="toaster group font-sans"
      icons={{
        success: (
          <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-success-soft text-success">
            <CircleCheckIcon className="size-4" />
          </span>
        ),
        info: (
          <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-identity-tint text-identity-accent">
            <InfoIcon className="size-4" />
          </span>
        ),
        warning: (
          <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-admin-soft text-admin">
            <TriangleAlertIcon className="size-4" />
          </span>
        ),
        error: (
          <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-critical-soft text-critical">
            <OctagonXIcon className="size-4" />
          </span>
        ),
        loading: (
          <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[8px] bg-raised text-identity-accent">
            <Loader2Icon className="size-4 animate-spin" />
          </span>
        ),
      }}
      style={
        {
          "--normal-bg": "var(--j2-surface)",
          "--normal-text": "var(--j2-ink)",
          "--normal-border": "var(--j2-line)",
          "--border-radius": "16px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "cn-toast !font-sans !rounded-[16px] !border !border-line !bg-surface !text-ink !shadow-[0_10px_30px_rgba(16,24,40,0.12)] !px-[14px] !py-[12px] !gap-[10px]",
          success: "!border-s-4 !border-s-success",
          error: "!border-s-4 !border-s-critical",
          info: "!border-s-4 !border-s-identity-accent",
          warning: "!border-s-4 !border-s-admin",
          title: "!text-[13px] !font-bold !text-ink",
          description: "!text-[12px] !text-j2-muted",
          actionButton:
            "!rounded-[8px] !bg-identity-tint !text-identity-accent !font-bold !px-[10px] !py-[4px] !text-[12px] hover:!opacity-90",
          cancelButton:
            "!rounded-[8px] !bg-raised !text-j2-muted !font-bold !px-[10px] !py-[4px] !text-[12px]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
