"use client";

import React, { useState } from "react";
import { cn } from "cn";
import { J2Status } from "@/components/shared/Jam3takPrimitives";

export interface DonutSegment {
  id: string;
  label: string;
  value: number;
  color: string;
}

export function J2DonutChart({
  title,
  subtitle,
  centerLabel,
  centerValue,
  segments,
}: {
  title: string;
  subtitle?: string;
  centerLabel: string;
  centerValue: string;
  segments: DonutSegment[];
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const total = Math.max(
    segments.reduce((acc, s) => acc + s.value, 0),
    1
  );

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  const computed = segments.reduce<
    Array<DonutSegment & { pct: number; dash: number; offset: number }>
  >((acc, seg) => {
    const prevDashSum = acc.reduce((sum, item) => sum + item.dash, 0);
    const pct = Math.round((seg.value / total) * 100);
    const dash = (seg.value / total) * circumference;
    acc.push({
      ...seg,
      pct,
      dash,
      offset: -prevDashSum,
    });
    return acc;
  }, []);

  const activeSeg = computed.find((s) => s.id === hoveredId) ?? null;

  return (
    <div className="flex flex-col justify-between gap-[14px] rounded-[16px] border border-line bg-surface px-[18px] py-[16px]">
      <div>
        <p className="text-[17px] font-bold leading-[24px] text-ink">{title}</p>
        {subtitle && (
          <p className="text-[12px] leading-[17px] text-j2-muted">{subtitle}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-[16px]">
        {/* Donut SVG */}
        <div className="relative mx-auto flex size-[144px] shrink-0 items-center justify-center sm:mx-0">
          <svg
            viewBox="0 0 132 132"
            width="144"
            height="144"
            className="-rotate-90"
            role="img"
            aria-label={title}
          >
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke="var(--j2-neutral)"
              strokeWidth="16"
            />
            {computed.map((seg) => (
              <circle
                key={seg.id}
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={hoveredId === seg.id ? "19" : "16"}
                strokeDasharray={`${seg.dash} ${circumference}`}
                strokeDashoffset={seg.offset}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-latin text-[24px] font-bold leading-[28px] text-ink">
              {activeSeg ? `${activeSeg.pct}%` : centerValue}
            </span>
            <span className="max-w-[76px] truncate text-[11px] font-bold text-j2-muted">
              {activeSeg ? activeSeg.label : centerLabel}
            </span>
          </div>
        </div>

        {/* Legend with Counts & Percentages */}
        <div className="flex min-w-[160px] flex-1 flex-col gap-[8px]">
          {computed.map((seg) => (
            <div
              key={seg.id}
              onMouseEnter={() => setHoveredId(seg.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={cn(
                "flex cursor-default items-center justify-between gap-[8px] rounded-[10px] px-[10px] py-[6px] transition-colors",
                hoveredId === seg.id ? "bg-raised" : "bg-raised/45"
              )}
            >
              <div className="flex items-center gap-[8px]">
                <span
                  className="size-[10px] shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-[13px] font-semibold text-ink">
                  {seg.label}
                </span>
              </div>
              <div className="font-latin flex items-center gap-[8px] text-[12px] font-bold">
                <span className="text-j2-muted">{seg.value}</span>
                <span className="min-w-[38px] rounded-[6px] bg-surface px-[6px] py-[2px] text-center text-ink">
                  {seg.pct}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface TrendPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export function J2AreaTrendChart({
  title,
  subtitle,
  badgeText,
  primaryLabel,
  secondaryLabel,
  points,
  tone = "firm",
}: {
  title: string;
  subtitle?: string;
  badgeText?: string;
  primaryLabel: string;
  secondaryLabel?: string;
  points: TrendPoint[];
  tone?: "firm" | "admin";
}) {
  const [activeIdx, setActiveIdx] = useState<number>(points.length - 1);
  const w = 440;
  const h = 148;
  const padX = 20;
  const padTop = 18;
  const padBottom = 18;
  const plotW = w - padX * 2;
  const plotH = h - padTop - padBottom;

  const allVals = points.flatMap((p) =>
    p.secondaryValue !== undefined ? [p.value, p.secondaryValue] : [p.value]
  );
  const maxVal = Math.max(...allVals, 10);

  const toXY = (val: number, idx: number) => {
    const x =
      points.length <= 1
        ? padX + plotW / 2
        : padX + (idx / (points.length - 1)) * plotW;
    const y = padTop + plotH - (val / maxVal) * plotH;
    return { x, y };
  };

  const primaryCoords = points.map((p, idx) => toXY(p.value, idx));
  const primaryLine = primaryCoords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const primaryArea = `${primaryLine} L ${
    primaryCoords[primaryCoords.length - 1].x
  } ${padTop + plotH} L ${primaryCoords[0].x} ${padTop + plotH} Z`;

  const hasSecondary = points.some((p) => p.secondaryValue !== undefined);
  const secondaryCoords = hasSecondary
    ? points.map((p, idx) => toXY(p.secondaryValue ?? 0, idx))
    : [];
  const secondaryLine = hasSecondary
    ? secondaryCoords
        .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x} ${c.y}`)
        .join(" ")
    : "";

  const accentStroke =
    tone === "admin" ? "var(--j2-admin)" : "var(--j2-identity-accent)";
  const accentFill =
    tone === "admin" ? "var(--j2-admin-soft)" : "var(--j2-identity-tint)";
  const activePoint = points[activeIdx] ?? points[points.length - 1];

  return (
    <div className="flex flex-col justify-between gap-[10px] rounded-[16px] border border-line bg-surface px-[18px] py-[16px]">
      <div className="flex flex-wrap items-start justify-between gap-[8px]">
        <div>
          <p className="text-[17px] font-bold leading-[24px] text-ink">
            {title}
          </p>
          {subtitle && (
            <p className="text-[12px] leading-[17px] text-j2-muted">
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex items-center gap-[8px]">
          {badgeText && (
            <J2Status tone="positive" className="font-latin text-[11px]">
              {badgeText}
            </J2Status>
          )}
          <div className="rounded-[8px] bg-raised px-[10px] py-[4px] text-[12px] font-bold text-ink">
            <span>{activePoint?.label}: </span>
            <span className="font-latin text-identity-accent">
              {activePoint?.value}
            </span>
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-[155px] w-full"
          role="img"
          aria-label={title}
        >
          {/* Horizontal gridlines */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padTop + plotH * (1 - frac);
            return (
              <line
                key={frac}
                x1={padX}
                y1={y}
                x2={w - padX}
                y2={y}
                stroke="var(--j2-line)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

          {/* Primary Area */}
          <path d={primaryArea} fill={accentFill} fillOpacity="0.65" />

          {/* Secondary Line (if provided) */}
          {hasSecondary && (
            <path
              d={secondaryLine}
              fill="none"
              stroke="var(--j2-muted)"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          )}

          {/* Primary Line */}
          <path
            d={primaryLine}
            fill="none"
            stroke={accentStroke}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Data Dots */}
          {primaryCoords.map((coord, idx) => (
            <g
              key={idx}
              className="cursor-pointer"
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <circle
                cx={coord.x}
                cy={coord.y}
                r={activeIdx === idx ? 6 : 4}
                fill="var(--j2-surface)"
                stroke={accentStroke}
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Month Labels + Series Legend */}
      <div className="flex flex-wrap items-center justify-between gap-[10px] border-t border-line pt-[8px]">
        <div className="flex flex-wrap items-center gap-[12px] text-[12px] font-semibold">
          <span className="flex items-center gap-[6px] text-ink">
            <span
              className="size-[8px] rounded-full"
              style={{ backgroundColor: accentStroke }}
            />
            {primaryLabel}
          </span>
          {secondaryLabel && (
            <span className="flex items-center gap-[6px] text-j2-muted">
              <span className="h-[2px] w-[12px] bg-j2-muted" />
              {secondaryLabel}
            </span>
          )}
        </div>
        <div className="flex items-center gap-[10px] text-[11px] font-medium text-j2-muted">
          {points.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "cursor-pointer rounded-[6px] px-[5px] py-[2px]",
                activeIdx === idx
                  ? "bg-raised font-bold text-ink"
                  : "hover:text-ink"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface RatioRow {
  label: string;
  count: number;
  pct: number;
  color?: string;
}

export function J2RatioBreakdownCard({
  title,
  subtitle,
  rows,
  tone = "firm",
}: {
  title: string;
  subtitle?: string;
  rows: RatioRow[];
  tone?: "firm" | "admin";
}) {
  const defaultBar =
    tone === "admin" ? "bg-admin" : "bg-identity-accent";

  return (
    <div className="flex flex-col justify-between gap-[12px] rounded-[16px] border border-line bg-surface px-[18px] py-[16px]">
      <div>
        <p className="text-[17px] font-bold leading-[24px] text-ink">{title}</p>
        {subtitle && (
          <p className="text-[12px] leading-[17px] text-j2-muted">{subtitle}</p>
        )}
      </div>

      <div className="flex flex-col gap-[10px]">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-[4px]">
            <div className="flex items-center justify-between gap-[8px] text-[13px]">
              <span className="font-semibold text-ink">{r.label}</span>
              <span className="font-latin text-[12px] font-bold text-j2-muted">
                {r.count} · <strong className="text-ink">{r.pct}%</strong>
              </span>
            </div>
            <div className="h-[8px] w-full overflow-hidden rounded-full bg-raised">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  !r.color && defaultBar
                )}
                style={{
                  width: `${Math.max(4, r.pct)}%`,
                  backgroundColor: r.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function J2StackedRatioCard({
  title,
  subtitle,
  segments,
}: {
  title: string;
  subtitle?: string;
  segments: DonutSegment[];
}) {
  const total = Math.max(
    segments.reduce((sum, s) => sum + s.value, 0),
    1
  );

  return (
    <div className="flex flex-col gap-[12px] rounded-[16px] border border-line bg-surface px-[18px] py-[16px]">
      <div>
        <p className="text-[17px] font-bold leading-[24px] text-ink">{title}</p>
        {subtitle && (
          <p className="text-[12px] leading-[17px] text-j2-muted">{subtitle}</p>
        )}
      </div>

      {/* Segmented Ratio Track */}
      <div className="flex h-[14px] w-full overflow-hidden rounded-full bg-raised">
        {segments.map((seg) => {
          const pct = Math.round((seg.value / total) * 100);
          return (
            <div
              key={seg.id}
              title={`${seg.label}: ${pct}%`}
              style={{
                width: `${pct}%`,
                backgroundColor: seg.color,
              }}
              className="h-full transition-all duration-300 first:rounded-s-full last:rounded-e-full"
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-3">
        {segments.map((seg) => {
          const pct = Math.round((seg.value / total) * 100);
          return (
            <div
              key={seg.id}
              className="flex items-center justify-between rounded-[10px] bg-raised px-[12px] py-[8px]"
            >
              <div className="flex items-center gap-[7px]">
                <span
                  className="size-[9px] shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-[12px] font-semibold text-ink">
                  {seg.label}
                </span>
              </div>
              <span className="font-latin text-[13px] font-bold text-ink">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
