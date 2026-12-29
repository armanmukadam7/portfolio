"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, ShieldCheck, X } from "lucide-react";
import { Drawer } from "vaul";
import type { CaseStudy } from "@/data/portfolio";
import { useInstantRouter } from "@/components/AppShell";
import { CaseVisual } from "@/components/CaseVisual";

interface CaseStudyDrawerProps {
  item: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ item, onClose }: CaseStudyDrawerProps) {
  const { navigate } = useInstantRouter();
  const discussTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (discussTimerRef.current) clearTimeout(discussTimerRef.current);
    };
  }, []);

  return (
    <Drawer.Root
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      shouldScaleBackground
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/52" />
        <Drawer.Content
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92vh] w-full max-w-[680px] flex-col overflow-hidden rounded-t-[28px] border outline-none sm:bottom-6 sm:max-h-[86vh] sm:rounded-[34px]"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--card-border)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {/* iOS Grabber */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <div
              className="h-[5px] w-10 rounded-full"
              style={{ backgroundColor: "var(--separator-strong)" }}
            />
          </div>

          <div
            className="flex shrink-0 items-center justify-between gap-3 border-b px-5 py-4 sm:px-6"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--separator)",
            }}
          >
            <div className="min-w-0">
              <Drawer.Title
                className="text-[19px] font-semibold leading-tight tracking-[-0.022em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item?.title ?? "Case Study"}
              </Drawer.Title>
              <Drawer.Description
                className="mt-0.5 text-[13px]"
                style={{ color: "var(--label-secondary)" }}
              >
                {item
                  ? `${item.role} • ${item.duration} • ${item.teamSize}`
                  : ""}
              </Drawer.Description>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="tap-press grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full"
              style={{
                backgroundColor: "var(--bg-input)",
                color: "var(--label-secondary)",
              }}
            >
              <X size={16} strokeWidth={2.3} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
            {item && (
              <div className="space-y-6">
                <div className="overflow-hidden rounded-[20px]">
                  <CaseVisual item={item} />
                </div>

                {/* Outcomes Metric Strip */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {item.outcomes.map((o) => (
                    <div
                      key={o.label}
                      className="rounded-[16px] border p-3.5"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--separator)",
                      }}
                    >
                      <div
                        className="tabular-nums text-[20px] font-bold tracking-[-0.03em]"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--accent-blue)",
                        }}
                      >
                        {o.metric}
                      </div>
                      <div
                        className="mt-0.5 text-[12px] leading-snug"
                        style={{ color: "var(--label-secondary)" }}
                      >
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Challenge */}
                <div>
                  <div
                    className="mb-1.5 text-[12px] font-semibold tracking-[0.045em] uppercase"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    The Challenge
                  </div>
                  <p className="text-[15.5px] leading-[1.55]">{item.challenge}</p>
                </div>

                {/* Execution Steps */}
                <div>
                  <div
                    className="mb-2.5 text-[12px] font-semibold tracking-[0.045em] uppercase"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Execution &amp; Leadership
                  </div>
                  <div
                    className="overflow-hidden rounded-[16px] border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--separator)",
                    }}
                  >
                    {item.execution.map((step, idx) => (
                      <div
                        key={step}
                        className={`flex items-start gap-2.5 px-4 py-3 text-[14.5px] leading-[1.48] ${
                          idx > 0 ? "border-t" : ""
                        }`}
                        style={{ borderColor: "var(--separator)" }}
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--accent-green)" }}
                        />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risks Mitigated */}
                <div>
                  <div
                    className="mb-2.5 text-[12px] font-semibold tracking-[0.045em] uppercase"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Key Risks Mitigated
                  </div>
                  <div className="space-y-2.5">
                    {item.risksMitigated.map((r) => (
                      <div
                        key={r.risk}
                        className="rounded-[16px] border p-4"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          borderColor: "var(--separator)",
                        }}
                      >
                        <div className="mb-1 flex items-center gap-2 text-[14px] font-semibold">
                          <ShieldCheck
                            size={16}
                            style={{ color: "var(--accent-orange)" }}
                          />
                          <span>{r.risk}</span>
                        </div>
                        <p
                          className="text-[13.5px] leading-[1.46]"
                          style={{ color: "var(--label-secondary)" }}
                        >
                          {r.mitigation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools */}
                <div>
                  <div
                    className="mb-2 text-[12px] font-semibold tracking-[0.045em] uppercase"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Tools &amp; Frameworks Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-[8px] px-3 py-1.5 text-[13px] font-medium"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--label-primary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="flex shrink-0 items-center justify-between gap-3 border-t px-5 py-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))] sm:px-6"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--separator)",
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="tap-press cursor-pointer rounded-full px-5 py-2.5 text-[14.5px] font-medium"
              style={{ backgroundColor: "var(--bg-input)" }}
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                if (discussTimerRef.current) clearTimeout(discussTimerRef.current);
                discussTimerRef.current = setTimeout(() => {
                  navigate("/contact");
                }, 160);
              }}
              className="tap-press cursor-pointer rounded-full px-6 py-2.5 text-[14.5px] font-medium text-white"
              style={{ backgroundColor: "var(--accent-blue)" }}
            >
              Discuss a Similar Project
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
