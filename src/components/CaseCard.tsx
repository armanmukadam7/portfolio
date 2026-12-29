"use client";

import { memo, useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { CaseVisual } from "@/components/CaseVisual";

interface CaseCardProps {
  item: CaseStudy;
  onSelect: (item: CaseStudy) => void;
  onPrefetch?: () => void;
}

export const CaseCard = memo(function CaseCard({
  item,
  onSelect,
  onPrefetch,
}: CaseCardProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(item);
      }
    },
    [item, onSelect]
  );

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open case study: ${item.title}`}
      onClick={() => onSelect(item)}
      onKeyDown={handleKeyDown}
      onPointerEnter={onPrefetch}
      onFocus={onPrefetch}
      className="card-interactive group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border text-left"
      style={{
        backgroundColor: "var(--bg-elevated)",
        borderColor: "var(--card-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0c1424]">
        <CaseVisual item={item} />

        {/* Opaque-enough dark pills avoid 12 simultaneous live backdrop-blur layers during scroll */}
        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/18 bg-black/62 px-3 py-1 text-[11.5px] font-semibold text-white">
            {item.category}
          </span>
          <span className="rounded-full border border-white/18 bg-black/62 px-3 py-1 tabular-nums text-[11.5px] font-semibold text-white">
            {item.duration}
          </span>
        </div>

        <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
          <div className="rounded-[14px] border border-white/18 bg-black/68 px-3 py-1.5 text-white">
            <div
              className="tabular-nums text-[17px] font-bold leading-tight tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item.headlineMetric}
            </div>
            <div className="text-[11px] text-white/78">{item.headlineLabel}</div>
          </div>

          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/92 text-[#1d1d1f] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] group-hover:scale-108">
            <ArrowUpRight size={17} strokeWidth={2.2} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div
          className="mb-1 text-[12px] font-semibold tracking-[0.02em]"
          style={{ color: "var(--accent-blue)" }}
        >
          {item.role} • {item.teamSize}
        </div>
        <h3
          className="mb-1.5 text-[20px] font-semibold leading-[1.2] tracking-[-0.024em]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.title}
        </h3>
        <p
          className="mb-4 text-[14.5px] leading-[1.48]"
          style={{ color: "var(--label-secondary)" }}
        >
          {item.summary}
        </p>

        <div
          className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4"
          style={{ borderColor: "var(--separator)" }}
        >
          <div className="flex flex-wrap gap-1.5">
            {item.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="rounded-[8px] px-2.5 py-1 text-[12px] font-medium"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  color: "var(--label-secondary)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <span
            className="tap-press text-[13.5px] font-semibold"
            style={{ color: "var(--accent-blue)" }}
          >
            Read Case →
          </span>
        </div>
      </div>
    </article>
  );
});
