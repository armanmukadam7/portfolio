"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  CASE_STUDIES,
  type CaseCategory,
  type CaseStudy,
} from "@/data/portfolio";
import { CaseCard } from "@/components/CaseCard";
import { SegmentedControl } from "@/components/SegmentedControl";
import { TAB_SLIDE_VARIANTS } from "@/lib/motion";

const loadCaseStudyDrawer = () =>
  import("@/components/CaseStudyDrawer").then((mod) => mod.CaseStudyDrawer);

const CaseStudyDrawer = dynamic(loadCaseStudyDrawer, { ssr: false });

const CASE_FILTERS = [
  "All",
  "Release & Ops",
  "Product Launch",
  "Process & Agile",
] as const;
type CaseFilter = (typeof CASE_FILTERS)[number];

let prefetchedDrawer = false;
function prefetchDrawer() {
  if (prefetchedDrawer) return;
  prefetchedDrawer = true;
  void loadCaseStudyDrawer();
}

export function CasesView() {
  const [filter, setFilter] = useState<CaseFilter>("All");
  const [direction, setDirection] = useState(1);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);

  const handleFilterChange = useCallback(
    (next: CaseFilter) => {
      setDirection(
        CASE_FILTERS.indexOf(next) >= CASE_FILTERS.indexOf(filter) ? 1 : -1
      );
      setFilter(next);
    },
    [filter]
  );

  useEffect(() => {
    let active = true;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const preload = () => {
      loadCaseStudyDrawer()
        .then(() => {
          prefetchedDrawer = true;
          if (active) setDrawerMounted(true);
        })
        .catch(() => {});
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(preload, { timeout: 2000 });
      return () => {
        active = false;
        win.cancelIdleCallback?.(id);
      };
    }

    const id = window.setTimeout(preload, 800);
    return () => {
      active = false;
      window.clearTimeout(id);
    };
  }, []);

  const filteredCases = useMemo(() => {
    if (filter === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === (filter as CaseCategory));
  }, [filter]);

  const handleSelectCase = useCallback((item: CaseStudy) => {
    setDrawerMounted(true);
    setSelectedCase(item);
  }, []);

  const handleCloseCase = useCallback(() => {
    setSelectedCase(null);
  }, []);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div
              className="mb-2 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
              style={{ color: "var(--accent-blue)" }}
            >
              Selected Delivery Work
            </div>
            <h1 className="t-section mb-2">Case Studies.</h1>
            <p className="t-subhead max-w-[580px]">
              Real cross-functional launches, release governance programs, and Agile transformations — tap any card for the full breakdown.
            </p>
          </div>

          <SegmentedControl
            options={CASE_FILTERS}
            value={filter}
            onChange={handleFilterChange}
            ariaLabel="Filter case studies"
          />
        </div>

        <div className="overflow-x-clip">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <m.div
              key={filter}
              custom={direction}
              variants={TAB_SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 gap-5.5 md:grid-cols-2"
            >
              {filteredCases.map((item) => (
                <CaseCard
                  key={item.id}
                  item={item}
                  onSelect={handleSelectCase}
                  onPrefetch={prefetchDrawer}
                />
              ))}
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {drawerMounted && (
        <CaseStudyDrawer item={selectedCase} onClose={handleCloseCase} />
      )}
    </section>
  );
}
