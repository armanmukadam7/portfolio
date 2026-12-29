"use client";

import { memo, useCallback } from "react";
import {
  Briefcase,
  Compass,
  Home,
  Mail,
  Moon,
  Sun,
  UserCheck,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { AppLink, useContactAction, useInstantRouter } from "@/components/AppShell";
import { useTheme } from "@/components/ThemeProvider";

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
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
  onThemeToggled: (nextTheme: "light" | "dark") => void;
}

const MobileTabBar = memo(function MobileTabBar({
  activePath,
}: {
  activePath: string;
}) {
  const activeIndex = MOBILE_TABS.findIndex((t) =>
    isRouteActive(activePath, t.href)
  );
  const showIndicator = activeIndex >= 0;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom,0px))] sm:hidden">
      <nav
        aria-label="Mobile Navigation"
        className="liquid-glass-nav pointer-events-auto relative grid w-full max-w-[388px] grid-cols-5 rounded-full p-1.5"
      >
        {/* Sliding WhatsApp / iOS 26 Liquid Glass active lens */}
        <span
          aria-hidden="true"
          className="mobile-tab-indicator pointer-events-none absolute top-1.5 bottom-1.5 left-1.5"
          style={{
            width: "calc((100% - 12px) / 5)",
            transform: `translate3d(${Math.max(0, activeIndex) * 100}%, 0, 0)`,
            opacity: showIndicator ? 1 : 0,
          }}
        >
          <span
            key={activeIndex}
            className="liquid-glass-pill block h-full w-full rounded-full"
          />
        </span>

        {MOBILE_TABS.map(({ href, label, Icon }) => {
          const active = isRouteActive(activePath, href);
          const color = active
            ? "var(--accent-blue)"
            : "var(--label-secondary)";

          return (
            <AppLink
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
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

export const Navbar = memo(function Navbar({ onThemeToggled }: NavbarProps) {
  const { activeRoute } = useInstantRouter();
  const openContactAction = useContactAction();
  const { theme, toggleTheme } = useTheme();

  const handleToggle = useCallback(() => {
    const next = toggleTheme();
    onThemeToggled(next);
  }, [toggleTheme, onThemeToggled]);

  const handleLetsTalk = useCallback(() => {
    openContactAction("call");
  }, [openContactAction]);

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
                  className="text-[15px] font-medium tracking-[-0.012em] transition-colors duration-150 hover:opacity-100"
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
                aria-label={
                  theme === "dark"
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
                }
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
                {theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"}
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
