"use client";

import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const WHATSAPP_URL =
  "https://wa.me/966500000000?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%85%D9%86%D8%B5%D8%A9%20%D9%82%D8%B6%D8%A7%D9%8A%D8%A7%D9%86%D8%A7";

export function FloatingSideActions({ isAr }: { isAr: boolean }) {
  return (
    <div
      data-testid="floating-side-actions"
      className="fixed bottom-6 end-5 z-40 flex flex-col items-center max-sm:bottom-5 max-sm:end-4"
    >
      {/* Floating WhatsApp Button */}
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="floating-whatsapp-button"
              aria-label={
                isAr ? "تواصل معنا عبر واتساب" : "Chat with us on WhatsApp"
              }
              className="group relative flex size-[48px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.5)] ring-2 ring-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-[0_14px_28px_-5px_rgba(37,211,102,0.65)] dark:ring-[#0b2925]"
            />
          }
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-[24px]"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.85 16.05C17.61 16.73 16.45 17.34 15.88 17.42C15.36 17.5 14.7 17.53 13.98 17.3C13.54 17.16 12.97 16.97 12.24 16.65C9.17 15.33 7.17 12.23 7.01 12.02C6.86 11.81 5.76 10.36 5.76 8.85C5.76 7.34 6.55 6.6 6.83 6.29C7.11 5.99 7.44 5.91 7.64 5.91C7.84 5.91 8.05 5.91 8.23 5.92C8.42 5.93 8.68 5.85 8.93 6.46C9.19 7.09 9.81 8.61 9.89 8.77C9.97 8.93 10.02 9.11 9.91 9.32C9.81 9.53 9.76 9.66 9.6 9.85C9.45 10.03 9.27 10.26 9.13 10.4C8.97 10.56 8.81 10.73 8.99 11.04C9.17 11.35 9.81 12.39 10.75 13.23C11.96 14.31 12.97 14.64 13.28 14.8C13.59 14.95 13.77 14.93 13.95 14.72C14.13 14.51 14.72 13.82 14.93 13.51C15.14 13.2 15.35 13.25 15.63 13.36C15.92 13.46 17.45 14.22 17.76 14.37C18.07 14.53 18.28 14.6 18.35 14.73C18.43 14.86 18.43 15.47 17.85 16.05Z" />
          </svg>
        </TooltipTrigger>
        <TooltipContent side={isAr ? "right" : "left"}>
          {isAr ? "تواصل معنا عبر واتساب" : "Chat on WhatsApp"}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
