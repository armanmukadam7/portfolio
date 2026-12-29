import type { Transition, Variants } from "motion/react";

/**
 * Exact Apple / iOS Motion Curve — single source of truth for JS & CSS
 */
export const IOS_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const IOS_TRANSITION_SLOW: Transition = {
  duration: 0.56,
  ease: IOS_EASE,
};

/**
 * Unified direction-aware tab transition (used in Hero, Case Studies & Playbook)
 */
export const TAB_SLIDE_VARIANTS: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 16 : -16,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.22, ease: IOS_EASE },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -12 : 12,
    transition: { duration: 0.13, ease: IOS_EASE },
  }),
};
