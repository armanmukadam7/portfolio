"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface SegmentedControlProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  variant?: "default" | "dark";
  ariaLabel: string;
}

function SegmentedControlInner<T extends string>({
  options,
  value,
  onChange,
  variant = "default",
  ariaLabel,
}: SegmentedControlProps<T>) {
  const isDark = variant === "dark";
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const measure = useCallback(() => {
    const idx = Math.max(0, options.indexOf(value));
    const btn = tabRefs.current[idx];
    if (!btn) return;
    const left = btn.offsetLeft;
    const width = btn.offsetWidth;
    setPill((prev) =>
      prev && prev.left === left && prev.width === width
        ? prev
        : { left, width }
    );
  }, [options, value]);

  useIsomorphicLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  const handleSelect = (opt: T, idx: number) => {
    onChange(opt);
    const btn = tabRefs.current[idx];
    if (btn && trackRef.current) {
      const track = trackRef.current;
      if (track.scrollWidth > track.clientWidth) {
        const targetLeft =
          btn.offsetLeft - (track.clientWidth - btn.offsetWidth) / 2;
        track.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = options.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    handleSelect(options[nextIdx], nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      className="no-scrollbar relative flex w-full max-w-full min-w-0 items-center overflow-x-auto rounded-[15px] p-[4px] select-none sm:inline-grid sm:w-auto sm:auto-cols-fr sm:grid-flow-col sm:overflow-visible"
      style={{
        backgroundColor: isDark ? "rgba(255, 255, 255, 0.14)" : "var(--bg-input)",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* Pure GPU-composited sliding pill matching actual active button width */}
      {pill && (
        <span
          aria-hidden="true"
          className="segmented-pill pointer-events-none absolute top-[4px] bottom-[4px] left-0 rounded-[12px]"
          style={{
            width: `${pill.width}px`,
            transform: `translate3d(${pill.left}px, 0, 0)`,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            boxShadow: "var(--shadow-pill)",
          }}
        />
      )}

      {options.map((opt, idx) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => handleSelect(opt, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="relative z-10 inline-grid flex-1 shrink-0 cursor-pointer place-items-center whitespace-nowrap rounded-[12px] px-3.5 py-[7px] text-center text-[13px] tracking-[-0.012em] transition-colors duration-200 sm:px-4 sm:text-[13.5px]"
            style={{
              fontWeight: active ? 600 : 500,
              color: active
                ? "#1d1d1f"
                : isDark
                ? "rgba(255, 255, 255, 0.85)"
                : "var(--label-secondary)",
              backgroundColor:
                !pill && active ? "rgba(255, 255, 255, 0.95)" : "transparent",
              boxShadow: !pill && active ? "var(--shadow-pill)" : "none",
            }}
          >
            {/* Reserves semibold width so the tab bar never shifts or widens on selection */}
            <span
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 font-semibold"
            >
              {opt}
            </span>
            <span className="col-start-1 row-start-1">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

export const SegmentedControl = memo(
  SegmentedControlInner
) as typeof SegmentedControlInner;
