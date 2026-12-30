"use client";

import { memo } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { IOS_EASE } from "@/lib/motion";

export interface IslandNotice {
  id: number;
  message: string;
  tone: "ok" | "warn";
  icon?: "check";
}

export const DynamicIsland = memo(function DynamicIsland({
  notice,
}: {
  notice: IslandNotice | null;
}) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-[max(88px,calc(env(safe-area-inset-bottom,0px)+80px))] z-[2000] flex justify-center px-4 sm:bottom-6"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {notice && (
          <m.div
            key={notice.id}
            initial={{ opacity: 0, y: 20, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.42, ease: IOS_EASE }}
            className="inline-flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border px-4.5 py-2.5 text-[14px] font-medium tracking-[-0.014em] backdrop-blur-xl"
            style={{
              backgroundColor: "var(--bg-island)",
              color: "var(--island-text)",
              borderColor: "var(--island-border)",
              boxShadow: "var(--island-shadow)",
            }}
          >
            {notice.icon === "check" ? (
              <CheckCircle2
                size={16}
                strokeWidth={2.3}
                className="shrink-0"
                style={{ color: "var(--accent-green)" }}
              />
            ) : (
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    notice.tone === "warn"
                      ? "var(--accent-orange)"
                      : "var(--accent-green-ios)",
                  boxShadow:
                    notice.tone === "warn"
                      ? "0 0 10px rgba(255,149,0,0.85)"
                      : "0 0 10px rgba(52,199,89,0.85)",
                }}
              />
            )}
            <span className="truncate">{notice.message}</span>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
});
