"use client";

import { memo, useCallback, useEffect } from "react";
import { Copy, Mail, Phone } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { PROFILE } from "@/data/portfolio";
import { IOS_EASE } from "@/lib/motion";

const TEL_HREF = `tel:${PROFILE.phone.replace(/[^\d+]/g, "")}`;
const MAIL_HREF = `mailto:${PROFILE.email}`;

export type ContactActionKind = "call" | "email";

interface ContactActionModalProps {
  kind: ContactActionKind | null;
  onClose: () => void;
  onNotify: (message: string, tone?: "ok" | "warn") => void;
}

export const ContactActionModal = memo(function ContactActionModal({
  kind,
  onClose,
  onNotify,
}: ContactActionModalProps) {
  useEffect(() => {
    if (!kind) return;
    // Lock background scroll without layout shift: compensate for the hidden
    // vertical scrollbar width on body padding (avoids conflicting with vaul's
    // own scroll-lock compensation in CaseStudyDrawer).
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      const currentPaddingRight =
        parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [kind, onClose]);

  const isCall = kind === "call";
  const value = isCall ? PROFILE.phone : PROFILE.email;

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`Copied ${value}`);
    } catch {
      onNotify(value);
    }
    onClose();
  }, [value, onNotify, onClose]);

  return (
    <AnimatePresence>
      {kind && (
        <div
          className="fixed inset-0 z-[1500] flex items-end justify-center p-3 pb-[max(12px,env(safe-area-inset-bottom,0px))] sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={isCall ? `Call ${PROFILE.name}` : `Email ${PROFILE.name}`}
        >
          {/* Backdrop */}
          <m.button
            type="button"
            aria-label="Close popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: IOS_EASE }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-black/48"
          />

          {/* iOS Action Sheet / Alert */}
          <m.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: IOS_EASE }}
            className="relative z-10 w-full max-w-[380px] space-y-2.5"
          >
            <div
              className="overflow-hidden rounded-[22px] border"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--card-border)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <div className="flex flex-col items-center px-5 pt-5 pb-4 text-center">
                <div
                  className="mb-3 grid h-12 w-12 place-items-center rounded-full"
                  style={{
                    backgroundColor: isCall
                      ? "var(--accent-green-soft)"
                      : "var(--accent-blue-soft)",
                    color: isCall
                      ? "var(--accent-green)"
                      : "var(--accent-blue)",
                  }}
                >
                  {isCall ? (
                    <Phone size={21} strokeWidth={2.1} />
                  ) : (
                    <Mail size={21} strokeWidth={2.1} />
                  )}
                </div>
                <div
                  className="text-[17px] font-semibold tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {isCall ? `Call ${PROFILE.name}` : `Email ${PROFILE.name}`}
                </div>
                <div
                  className="mt-1 break-all tabular-nums text-[14.5px]"
                  style={{ color: "var(--label-secondary)" }}
                >
                  {value}
                </div>
              </div>

              <a
                href={isCall ? TEL_HREF : MAIL_HREF}
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 border-t px-4 py-3.5 text-[16px] font-semibold transition-colors active:opacity-70"
                style={{
                  borderColor: "var(--separator)",
                  color: isCall ? "var(--accent-green)" : "var(--accent-blue)",
                }}
              >
                {isCall ? <Phone size={16} /> : <Mail size={16} />}
                <span>{isCall ? "Call Now" : "Open Mail App"}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full cursor-pointer items-center justify-center gap-2 border-t px-4 py-3.5 text-[16px] font-medium transition-colors active:opacity-70"
                style={{
                  borderColor: "var(--separator)",
                  color: "var(--label-primary)",
                }}
              >
                <Copy size={16} />
                <span>{isCall ? "Copy Number" : "Copy Email"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="tap-press w-full cursor-pointer rounded-[18px] border px-4 py-3.5 text-[16px] font-semibold"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--card-border)",
                color: "var(--label-primary)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              Cancel
            </button>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
});
