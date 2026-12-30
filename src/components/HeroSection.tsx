"use client";

import { memo, useCallback, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { PROFILE } from "@/data/portfolio";
import { AppLink, useContactAction } from "@/components/AppShell";
import { SegmentedControl } from "@/components/SegmentedControl";
import { IOS_EASE, IOS_TRANSITION_SLOW, TAB_SLIDE_VARIANTS } from "@/lib/motion";

const HERO_TABS = ["Executive Snapshot", "Delivery Radar", "Core Strengths"] as const;
type HeroTab = (typeof HERO_TABS)[number];

const RADAR_ROWS = [
  {
    stream: "Release Governance",
    status: "On Track",
    pct: 96,
    color: "#30d158",
    note: "Freeze checklists, UAT sign-offs & rollback plans",
  },
  {
    stream: "Stakeholder Clarity",
    status: "Weekly WSR",
    pct: 94,
    color: "#2997ff",
    note: "Executive RAG dashboards & risk escalation",
  },
  {
    stream: "Scope Discipline",
    status: "Zero Creep",
    pct: 92,
    color: "#8e8cf8",
    note: "Change-request scoring & capacity protection",
  },
] as const;

const CORE_STRENGTHS = [
  "Cross-functional delivery across Engineering, QA, Design & Business",
  "Hands-on technical fluency in APIs, UAT servers & CI/CD pipelines",
  "Executive-ready RAID logs, WSR decks & RAG status reporting",
  "Calm under pressure during high-stakes go-lives & vendor handoffs",
] as const;

export const HeroSection = memo(function HeroSection() {
  const openContactAction = useContactAction();
  const [{ tab: activeTab, direction }, setTabState] = useState<{
    tab: HeroTab;
    direction: number;
  }>({ tab: "Executive Snapshot", direction: 1 });

  const handleTabChange = useCallback((next: HeroTab) => {
    setTabState((prev) => ({
      tab: next,
      direction: HERO_TABS.indexOf(next) >= HERO_TABS.indexOf(prev.tab) ? 1 : -1,
    }));
  }, []);

  const handleCall = useCallback(() => {
    openContactAction("call");
  }, [openContactAction]);

  const handleEmail = useCallback(() => {
    openContactAction("email");
  }, [openContactAction]);

  return (
    <section className="relative overflow-hidden pt-11 pb-10 sm:pt-16 sm:pb-14">
      {/* Subtle Apple Keynote Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[440px] w-[780px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,113,227,0.15) 0%, rgba(88,86,214,0.09) 44%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6">
        <m.div
          initial={{ opacity: 1, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={IOS_TRANSITION_SLOW}
          className="mx-auto max-w-[840px] text-center"
        >
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium tracking-[-0.012em]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--card-border)",
              boxShadow: "var(--shadow-sm)",
              color: "var(--label-secondary)",
            }}
          >
            <span className="relative h-2 w-2 rounded-full bg-[#34c759]">
              <span className="animate-pulse-ring absolute -inset-1 rounded-full bg-[#34c759]/40" />
            </span>
            <span>
              {PROFILE.availability} • {PROFILE.location}
            </span>
          </div>

          <h1 className="t-hero mb-4">
            {PROFILE.role}.
            <br />
            <span className="hero-gradient-text">From roadmap to release.</span>
          </h1>

          <p className="t-subhead mx-auto mb-7 max-w-[650px]">
            {PROFILE.subhead}
          </p>

          <div className="mb-11 flex flex-wrap items-center justify-center gap-3">
            <AppLink
              href="/cases"
              className="tap-press inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[15.5px] font-medium leading-none tracking-[-0.016em] text-white shadow-[0_8px_24px_rgba(0,113,227,0.28)] hover:opacity-95"
              style={{ backgroundColor: "var(--accent-blue)" }}
            >
              View Case Studies
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </AppLink>

            <AppLink
              href="/contact"
              className="tap-press rounded-full px-6 py-3.5 text-[15.5px] font-medium leading-none tracking-[-0.016em]"
              style={{
                backgroundColor: "var(--bg-input)",
                color: "var(--label-primary)",
              }}
            >
              Schedule Intro
            </AppLink>

            <button
              type="button"
              onClick={handleCall}
              className="tap-press inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-3.5 text-[14.5px] font-medium leading-none"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--card-border)",
                color: "var(--label-secondary)",
              }}
            >
              <Phone size={14} />
              Call
            </button>

            <button
              type="button"
              onClick={handleEmail}
              className="tap-press inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-3.5 text-[14.5px] font-medium leading-none"
              style={{
                backgroundColor: "var(--bg-elevated)",
                border: "1px solid var(--card-border)",
                color: "var(--label-secondary)",
              }}
            >
              <Mail size={14} />
              Email
            </button>
          </div>
        </m.div>

        {/* Apple Keynote Interactive Command Stage */}
        <m.div
          initial={{ opacity: 1, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.56, delay: 0.04, ease: IOS_EASE }}
          className="mx-auto max-w-[960px] overflow-hidden rounded-[32px] border sm:rounded-[36px]"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--card-border)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <div className="surface-dark p-5 text-[#f5f5f7] sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#30d158]" />
                <span className="text-[13px] font-semibold tracking-[-0.01em] text-white/90">
                  Delivery Command Center — {PROFILE.name}
                </span>
              </div>

              <SegmentedControl
                options={HERO_TABS}
                value={activeTab}
                onChange={handleTabChange}
                variant="dark"
                ariaLabel="Switch executive overview view"
              />
            </div>

            <div className="min-h-[195px] overflow-hidden rounded-[20px] border border-white/12 bg-white/[0.045] p-5">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                {activeTab === "Executive Snapshot" && (
                  <m.div
                    key="tab-snapshot"
                    custom={direction}
                    variants={TAB_SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="grid gap-5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-7">
                      <div className="mb-1.5 text-[11.5px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
                        Operating Philosophy
                      </div>
                      <h2
                        className="mb-2.5 text-[22px] font-bold leading-snug tracking-[-0.025em] sm:text-[26px]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        Clarity beats chaos. Every release deserves a calm runway.
                      </h2>
                      <p className="text-[14.5px] leading-relaxed text-white/70">
                        With hands-on roots in technical deployment and UAT environments, I speak both executive priorities and engineering constraints — turning ambiguous goals into structured milestones and dependable launches.
                      </p>
                    </div>
                    <div className="flex flex-col justify-between gap-3 rounded-[16px] border border-white/10 bg-black/30 p-4 sm:col-span-5">
                      <div>
                        <div className="text-[11px] font-semibold tracking-[0.06em] text-white/55 uppercase">
                          Direct Reach
                        </div>
                        <div className="mt-1 text-[15px] font-semibold">
                          Call or Email Directly
                        </div>
                        <p className="mt-0.5 text-[12.5px] text-white/65">
                          Reach out for Project Manager, Technical PM, or Delivery Lead roles.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={handleCall}
                          className="tap-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#1d1d1f]"
                        >
                          <Phone size={14} />
                          Call
                        </button>
                        <button
                          type="button"
                          onClick={handleEmail}
                          className="tap-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold text-white"
                        >
                          <Mail size={14} />
                          Email
                        </button>
                      </div>
                    </div>
                  </m.div>
                )}

                {activeTab === "Delivery Radar" && (
                  <m.div
                    key="tab-radar"
                    custom={direction}
                    variants={TAB_SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="grid gap-3.5 sm:grid-cols-3"
                  >
                    {RADAR_ROWS.map((row) => (
                      <div
                        key={row.stream}
                        className="rounded-[16px] border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="mb-2 flex items-center justify-between text-[12px]">
                          <span className="font-semibold text-white/90">
                            {row.stream}
                          </span>
                          <span
                            className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                            style={{
                              backgroundColor: `${row.color}24`,
                              color: row.color,
                            }}
                          >
                            {row.status}
                          </span>
                        </div>
                        <div
                          className="mb-2 h-2 overflow-hidden rounded-full bg-white/10"
                          role="progressbar"
                          aria-label={row.stream}
                          aria-valuenow={row.pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <m.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: row.pct / 100 }}
                            transition={{ duration: 0.6, ease: IOS_EASE }}
                            className="h-full w-full origin-left rounded-full"
                            style={{ backgroundColor: row.color }}
                          />
                        </div>
                        <p className="text-[12.5px] leading-snug text-white/65">
                          {row.note}
                        </p>
                      </div>
                    ))}
                  </m.div>
                )}

                {activeTab === "Core Strengths" && (
                  <m.div
                    key="tab-strengths"
                    custom={direction}
                    variants={TAB_SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {CORE_STRENGTHS.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 rounded-[14px] border border-white/10 bg-white/[0.04] p-3.5 text-[14px] text-white/85"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-[#30d158]"
                        />
                        <span>{point}</span>
                      </div>
                    ))}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* 4-Column Apple Spec Metric Bar */}
          <div
            className="grid grid-cols-2 gap-[1px] border-t sm:grid-cols-4"
            style={{
              backgroundColor: "var(--separator)",
              borderColor: "var(--separator)",
            }}
          >
            {PROFILE.heroMetrics.map((mItem) => (
              <div
                key={mItem.label}
                className="px-5 py-4.5 text-left"
                style={{ backgroundColor: "var(--bg-elevated)" }}
              >
                <div
                  className="tabular-nums text-[23px] font-bold tracking-[-0.03em]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {mItem.value}
                </div>
                <div
                  className="mt-0.5 text-[12.5px]"
                  style={{ color: "var(--label-secondary)" }}
                >
                  {mItem.label}
                </div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
});
