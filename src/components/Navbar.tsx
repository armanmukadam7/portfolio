"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Compass,
  Home,
  Mail,
  Moon,
  Sun,
  UserCheck,
} from "lucide-react";
import { useMotionValue, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { PROFILE } from "@/data/portfolio";
import {
  AppLink,
  useContactAction,
  useNavigate,
} from "@/components/AppShell";
import { useTheme } from "@/components/ThemeProvider";
import { BASE_PATH } from "@/lib/utils";

const PROFILE_AVATAR_SRC = `${BASE_PATH}/profile.jpg`;

const DESKTOP_LINKS = [
  { href: "/home", label: "Home" },
  { href: "/cases", label: "Case Studies" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;

const MOBILE_TABS = [
  { href: "/home", label: "Home", Icon: Home },
  { href: "/cases", label: "Cases", Icon: Briefcase },
  { href: "/playbook", label: "Playbook", Icon: Compass },
  { href: "/experience", label: "Career", Icon: UserCheck },
  { href: "/contact", label: "Contact", Icon: Mail },
] as const;

function isRouteActive(pathname: string, href: string) {
  if (href === "/home") return pathname === "/" || pathname === "/home";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface NavbarProps {
  activeRoute: string;
  onThemeToggled: (nextTheme: "light" | "dark") => void;
}

const TAB_COUNT = MOBILE_TABS.length;
const DRAG_THRESHOLD_PX = 6;
const PILL_SPRING = { stiffness: 430, damping: 30, mass: 0.78 } as const;
const LENS_SPRING = { stiffness: 520, damping: 32, mass: 0.6 } as const;

const MobileTabBar = memo(function MobileTabBar({
  activePath,
}: {
  activePath: string;
}) {
  const navigate = useNavigate();
  const activeIndex = MOBILE_TABS.findIndex((t) =>
    isRouteActive(activePath, t.href)
  );
  const showIndicator = activeIndex >= 0;

  const navRef = useRef<HTMLElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    rectLeft: number;
    slotWidth: number;
    active: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);

  const [dragging, setDragging] = useState(false);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const targetSlotPct = useMotionValue(Math.max(0, activeIndex) * 100);
  const springSlotPct = useSpring(targetSlotPct, PILL_SPRING);
  const pillX = useTransform(springSlotPct, (v) => `${v}%`);

  // Keep pill anchored to the active route whenever not actively scrubbing
  useEffect(() => {
    if (!dragging && activeIndex >= 0) {
      targetSlotPct.set(activeIndex * 100);
    }
  }, [activeIndex, dragging, targetSlotPct]);

  useEffect(() => {
    return () => {
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  const clearSuppressSoon = useCallback(() => {
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = window.setTimeout(() => {
      suppressClickRef.current = false;
      suppressTimerRef.current = null;
    }, 80);
  }, []);

  const getSlotFromClientX = useCallback(
    (clientX: number, rectLeft: number, slotWidth: number) => {
      const raw = (clientX - rectLeft - 6) / slotWidth - 0.5;
      const maxSlot = TAB_COUNT - 1;
      // Gentle rubber-band past either end like native iOS 26 liquid glass
      if (raw < 0) return raw * 0.16;
      if (raw > maxSlot) return maxSlot + (raw - maxSlot) * 0.16;
      return raw;
    },
    []
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || !navRef.current) return;
      const rect = navRef.current.getBoundingClientRect();
      const slotWidth = (rect.width - 12) / TAB_COUNT;
      if (slotWidth <= 0) return;

      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        rectLeft: rect.left,
        slotWidth,
        active: false,
      };
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const state = dragRef.current;
      if (!state || e.pointerId !== state.pointerId) return;

      if (!state.active) {
        if (Math.abs(e.clientX - state.startX) < DRAG_THRESHOLD_PX) return;
        state.active = true;
        suppressClickRef.current = true;
        navRef.current?.setPointerCapture(e.pointerId);
        setDragging(true);
      }

      const slot = getSlotFromClientX(
        e.clientX,
        state.rectLeft,
        state.slotWidth
      );
      targetSlotPct.set(slot * 100);

      const snapped = Math.max(0, Math.min(TAB_COUNT - 1, Math.round(slot)));
      setPreviewIndex((prev) => (prev === snapped ? prev : snapped));
    },
    [getSlotFromClientX, targetSlotPct]
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLElement>, commit: boolean) => {
      const state = dragRef.current;
      if (!state || e.pointerId !== state.pointerId) return;
      dragRef.current = null;

      if (!state.active) return;

      const slot = getSlotFromClientX(
        e.clientX,
        state.rectLeft,
        state.slotWidth
      );
      const snapped = Math.max(0, Math.min(TAB_COUNT - 1, Math.round(slot)));

      setDragging(false);
      setPreviewIndex(null);
      clearSuppressSoon();

      if (commit) {
        targetSlotPct.set(snapped * 100);
        const target = MOBILE_TABS[snapped];
        if (target) navigate(target.href);
      } else if (activeIndex >= 0) {
        targetSlotPct.set(activeIndex * 100);
      }
    },
    [activeIndex, clearSuppressSoon, getSlotFromClientX, navigate, targetSlotPct]
  );

  const handleClickCapture = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!suppressClickRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClickRef.current = false;
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
    }
  }, []);

  const highlightedIndex = dragging && previewIndex !== null ? previewIndex : activeIndex;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom,0px))] sm:hidden">
      <nav
        ref={navRef}
        aria-label="Mobile Navigation"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, true)}
        onPointerCancel={(e) => finishDrag(e, false)}
        onClickCapture={handleClickCapture}
        className="liquid-glass-nav pointer-events-auto relative grid w-full max-w-[388px] grid-cols-5 rounded-full p-1.5 select-none"
      >
        {/* Sliding WhatsApp / iOS 26 Liquid Glass active lens (tap spring + drag scrub) */}
        <m.span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 left-1.5 z-0"
          style={{
            width: "calc((100% - 12px) / 5)",
            x: pillX,
            opacity: showIndicator || dragging ? 1 : 0,
          }}
        >
          <m.span
            animate={{
              scaleX: dragging ? 1.15 : 1,
              scaleY: dragging ? 1.24 : 1,
            }}
            transition={LENS_SPRING}
            className="block h-full w-full"
          >
            <span
              key={dragging ? "drag" : activeIndex}
              data-dragging={dragging ? "true" : undefined}
              className="liquid-glass-pill block h-full w-full rounded-full"
            />
          </m.span>
        </m.span>

        {MOBILE_TABS.map(({ href, label, Icon }, idx) => {
          const active = idx === highlightedIndex;
          const color = active
            ? "var(--tab-active-fg)"
            : "var(--tab-inactive-fg)";

          return (
            <AppLink
              key={href}
              href={href}
              draggable={false}
              aria-current={idx === activeIndex ? "page" : undefined}
              className="relative z-10 flex flex-col items-center justify-center gap-0.5 rounded-full py-2 text-[11px] leading-none transition-colors duration-150 active:scale-95"
              style={{ color, fontWeight: active ? 600 : 500 }}
            >
              <Icon
                key={active ? "active" : "idle"}
                size={19}
                strokeWidth={active ? 2.35 : 1.9}
                className={active ? "tab-icon-pop" : undefined}
              />
              <span className="inline-grid place-items-center">
                <span
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 font-semibold"
                >
                  {label}
                </span>
                <span className="col-start-1 row-start-1">{label}</span>
              </span>
            </AppLink>
          );
        })}
      </nav>
    </div>
  );
});

export const Navbar = memo(function Navbar({
  activeRoute,
  onThemeToggled,
}: NavbarProps) {
  const openContactAction = useContactAction();
  const { theme, toggleTheme } = useTheme();

  const handleToggle = useCallback(() => {
    const next = toggleTheme();
    onThemeToggled(next);
  }, [toggleTheme, onThemeToggled]);

  const handleLetsTalk = useCallback(() => {
    openContactAction("call");
  }, [openContactAction]);

  const themeToggleLabel =
    theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";

  return (
    <>
      <header
        className="ios-glass sticky top-0 z-50 h-[56px] border-b"
        style={{ borderColor: "var(--separator)" }}
      >
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
          <AppLink
            href="/home"
            className="inline-flex items-center gap-2.5 text-[17.5px] font-bold tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <img
              src={PROFILE_AVATAR_SRC}
              alt={PROFILE.name}
              width={32}
              height={32}
              decoding="async"
              fetchPriority="high"
              className="h-[32px] w-[32px] shrink-0 rounded-full border object-cover"
              style={{
                borderColor: "var(--separator-strong)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.14)",
              }}
            />
            <span>{PROFILE.name}</span>
          </AppLink>

          <nav className="hidden items-center gap-7 sm:flex" aria-label="Primary">
            {DESKTOP_LINKS.map((link) => {
              const active = isRouteActive(activeRoute, link.href);
              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className="text-[15px] font-medium tracking-[-0.012em] transition-colors duration-150"
                  style={{
                    color: active
                      ? "var(--label-primary)"
                      : "var(--label-secondary)",
                  }}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="relative">
              <button
                type="button"
                onClick={handleToggle}
                aria-label={themeToggleLabel}
                aria-pressed={theme === "dark"}
                className="peer tap-press grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full"
                style={{ backgroundColor: "var(--bg-input)" }}
              >
                {theme === "dark" ? (
                  <Sun size={16} strokeWidth={2} />
                ) : (
                  <Moon size={16} strokeWidth={2} />
                )}
              </button>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 hidden -translate-x-1/2 origin-top translate-y-1.5 scale-95 whitespace-nowrap rounded-full border px-3 py-1.5 text-[12px] font-medium opacity-0 backdrop-blur-xl will-change-[transform,opacity] transition-[opacity,transform] duration-200 ease-out peer-hover:translate-y-0 peer-hover:scale-100 peer-hover:opacity-100 peer-focus-visible:translate-y-0 peer-focus-visible:scale-100 peer-focus-visible:opacity-100 sm:block"
                style={{
                  backgroundColor: "var(--bg-island)",
                  color: "var(--island-text)",
                  borderColor: "var(--island-border)",
                  boxShadow: "var(--island-shadow)",
                }}
              >
                {themeToggleLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLetsTalk}
              className="tap-press cursor-pointer rounded-full px-4.5 py-2.5 text-[14.5px] font-medium leading-none tracking-[-0.014em] text-white"
              style={{ backgroundColor: "var(--accent-blue)" }}
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </header>

      <MobileTabBar activePath={activeRoute} />
    </>
  );
});
