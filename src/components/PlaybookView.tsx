"use client";

import { useCallback, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { PLAYBOOK_PHASES } from "@/data/portfolio";
import { AppLink } from "@/components/AppShell";
import { SegmentedControl } from "@/components/SegmentedControl";
import { TAB_SLIDE_VARIANTS } from "@/lib/motion";

const PHASE_IDS = ["Discover", "Plan", "Execute", "Ship"] as const;
type PhaseId = (typeof PHASE_IDS)[number];

export function PlaybookView() {
  const [{ phaseId, direction }, setPhaseState] = useState<{
    phaseId: PhaseId;
    direction: number;
  }>({ phaseId: "Discover", direction: 1 });

  const handlePhaseChange = useCallback((next: PhaseId) => {
    setPhaseState((prev) => ({
      phaseId: next,
      direction:
        PHASE_IDS.indexOf(next) >= PHASE_IDS.indexOf(prev.phaseId) ? 1 : -1,
    }));
  }, []);

  const activePhase = useMemo(
    () => PLAYBOOK_PHASES.find((p) => p.id === phaseId) ?? PLAYBOOK_PHASES[0],
    [phaseId]
  );

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div
              className="mb-2 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
              style={{ color: "var(--accent-blue)" }}
            >
              Delivery Playbook
            </div>
            <h1 className="t-section mb-2">How I run projects.</h1>
            <p className="t-subhead max-w-[580px]">
              A repeatable four-stage operating cadence from kickoff alignment through go-live governance.
            </p>
          </div>
          <SegmentedControl
            options={PHASE_IDS}
            value={phaseId}
            onChange={handlePhaseChange}
            ariaLabel="Project management lifecycle phase"
          />
        </div>

        <div className="grid grid-cols-12 gap-4.5">
          <div
            className="col-span-12 overflow-hidden rounded-[26px] border p-6 sm:p-8 lg:col-span-8"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--card-border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <m.div
                key={activePhase.id}
                custom={direction}
                variants={TAB_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[12px] font-semibold"
                    style={{
                      backgroundColor: "var(--accent-blue-soft)",
                      color: "var(--accent-blue)",
                    }}
                  >
                    Phase • {activePhase.id}
                  </span>
                  <span
                    className="text-[13px] font-medium"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Typical Window: {activePhase.cadence}
                  </span>
                </div>

                <h2 className="t-title mb-2">{activePhase.title}</h2>
                <p
                  className="mb-6 text-[15.5px] leading-[1.52]"
                  style={{ color: "var(--label-secondary)" }}
                >
                  {activePhase.summary}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div
                    className="rounded-[18px] border p-4.5"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--separator)",
                    }}
                  >
                    <div
                      className="mb-2.5 text-[11.5px] font-semibold tracking-[0.05em] uppercase"
                      style={{ color: "var(--label-secondary)" }}
                    >
                      Key Artifacts
                    </div>
                    <ul className="space-y-2 text-[14px]">
                      {activePhase.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0"
                            style={{ color: "var(--accent-green)" }}
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="rounded-[18px] border p-4.5"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--separator)",
                    }}
                  >
                    <div
                      className="mb-2.5 text-[11.5px] font-semibold tracking-[0.05em] uppercase"
                      style={{ color: "var(--label-secondary)" }}
                    >
                      Exit Criteria
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {activePhase.kpis.map((kpi) => (
                        <div
                          key={kpi}
                          className="rounded-[12px] border px-3.5 py-2.5 text-[14px] font-semibold"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--card-border)",
                          }}
                        >
                          {kpi}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          <div
            className="surface-dark col-span-12 flex flex-col justify-between rounded-[26px] border border-white/10 p-6 text-[#f5f5f7] sm:p-7 lg:col-span-4"
            style={{ boxShadow: "var(--shadow-sm)" }}
          >
            <div>
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-[13px] bg-[#ff9f0a]/16 text-[#ff9f0a]">
                <ShieldAlert size={21} strokeWidth={2} />
              </div>
              <h2 className="t-title mb-2">No-Surprise Governance.</h2>
              <p className="text-[14.5px] leading-[1.52] text-[#a1a1a6]">
                Great project management isn&apos;t chasing people for updates — it&apos;s surfacing risks two sprints before they become emergencies and giving leadership crisp options.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-[13px] font-semibold text-[#2997ff]">
              <Sparkles size={14} />
              <span>Technical fluency + Business calm</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <AppLink
            href="/cases"
            className="tap-press inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-medium text-white"
            style={{ backgroundColor: "var(--accent-blue)" }}
          >
            See It in Action
            <ArrowRight size={15} />
          </AppLink>
          <AppLink
            href="/experience"
            className="tap-press inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-medium"
            style={{
              backgroundColor: "var(--bg-input)",
              color: "var(--label-primary)",
            }}
          >
            View Experience
          </AppLink>
        </div>
      </div>
    </section>
  );
}
