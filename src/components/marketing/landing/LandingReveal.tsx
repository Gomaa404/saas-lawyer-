"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "cn";

interface LandingRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "start" | "end";
}

/**
 * Lightweight scroll-reveal wrapper for the public landing page.
 * Uses IntersectionObserver (no animation dependency) and respects
 * the global prefers-reduced-motion safeguard in globals.css.
 */
export function LandingReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: LandingRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.dataset.visible = "true";
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      data-direction={direction}
      className={cn("j2-landing-reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
