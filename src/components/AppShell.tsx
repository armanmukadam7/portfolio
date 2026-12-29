"use client";

import React, {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { DynamicIsland, type IslandNotice } from "@/components/DynamicIsland";
import {
  ContactActionModal,
  type ContactActionKind,
} from "@/components/ContactActionModal";
import { Navbar } from "@/components/Navbar";
import { OverviewView } from "@/components/OverviewView";
import { CasesView } from "@/components/CasesView";
import { PlaybookView } from "@/components/PlaybookView";
import { ExperienceView } from "@/components/ExperienceView";
import { ToolkitView } from "@/components/ToolkitView";
import { ContactView } from "@/components/ContactView";

export type AppRoute =
  | "/"
  | "/cases"
  | "/playbook"
  | "/experience"
  | "/toolkit"
  | "/contact";

const ROUTE_TITLES: Record<AppRoute, string> = {
  "/": "Arman Mukadam | Project Manager Portfolio",
  "/cases": "Case Studies | Arman Mukadam",
  "/playbook": "Delivery Playbook | Arman Mukadam",
  "/experience": "Experience | Arman Mukadam",
  "/toolkit": "PM Toolkit & Fluency | Arman Mukadam",
  "/contact": "Contact | Arman Mukadam",
};

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

function stripBasePath(path: string | null | undefined): string {
  if (!path) return "/";
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path.slice(BASE_PATH.length) || "/";
  }
  return path;
}

function withBasePath(route: AppRoute): string {
  if (route === "/") return BASE_PATH ? `${BASE_PATH}/` : "/";
  return `${BASE_PATH}${route}/`;
}

export function normalizeAppRoute(path: string | null | undefined): AppRoute | null {
  const unprefixed = stripBasePath(path);
  const clean =
    unprefixed.length > 1 && unprefixed.endsWith("/")
      ? unprefixed.slice(0, -1)
      : unprefixed;
  switch (clean) {
    case "/":
    case "/cases":
    case "/playbook":
    case "/experience":
    case "/toolkit":
    case "/contact":
      return clean;
    default:
      return null;
  }
}

type NotifyFn = (message: string, tone?: "ok" | "warn") => void;

const ToastContext = createContext<NotifyFn>(() => { });

export function useToast() {
  return useContext(ToastContext);
}

type ContactActionFn = (kind: ContactActionKind) => void;

const ContactActionContext = createContext<ContactActionFn>(() => { });

export function useContactAction() {
  return useContext(ContactActionContext);
}

interface InstantRouterValue {
  activeRoute: string;
  navigate: (href: string) => void;
}

const InstantRouterContext = createContext<InstantRouterValue>({
  activeRoute: "/",
  navigate: () => { },
});

export function useInstantRouter() {
  return useContext(InstantRouterContext);
}

export const AppLink = memo(function AppLink({
  href,
  onClick,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useInstantRouter();

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        rest.target === "_blank"
      ) {
        return;
      }
      if (normalizeAppRoute(href)) {
        e.preventDefault();
        navigate(href);
      }
    },
    [href, navigate, onClick, rest.target]
  );

  const knownHref = normalizeAppRoute(href);
  const resolvedHref = knownHref ? withBasePath(knownHref) : href;

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
});

const CURRENT_YEAR = new Date().getFullYear();

const SiteFooter = memo(function SiteFooter() {
  return (
    <footer
      className="mt-6 border-t py-9 text-[13px]"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--separator)",
        color: "var(--label-secondary)",
      }}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-center gap-1.5 px-4 text-center sm:px-6">
        <div>
          {PROFILE.location}
        </div>
        <div className="tabular-nums">
          © {CURRENT_YEAR} All rights reserved.
        </div>
      </div>
    </footer>
  );
});

function renderRouteView(route: AppRoute) {
  switch (route) {
    case "/":
      return <OverviewView />;
    case "/cases":
      return <CasesView />;
    case "/playbook":
      return <PlaybookView />;
    case "/experience":
      return <ExperienceView />;
    case "/toolkit":
      return <ToolkitView />;
    case "/contact":
      return <ContactView />;
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const rawPathname = usePathname() || "/";
  const pathname = stripBasePath(rawPathname);
  const [activeRoute, setActiveRoute] = useState<string>(pathname);
  // Keep visited views mounted (hidden when inactive) so switching back is <1ms and preserves filter/scroll state
  const [mountedRoutes, setMountedRoutes] = useState<AppRoute[]>(() => {
    const initial = normalizeAppRoute(pathname);
    return initial ? [initial] : [];
  });
  const [notice, setNotice] = useState<IslandNotice | null>(null);
  const [contactAction, setContactAction] = useState<ContactActionKind | null>(
    null
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRouteRef = useRef<string>(pathname);

  useEffect(() => {
    activeRouteRef.current = activeRoute;
  }, [activeRoute]);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const next = stripBasePath(window.location.pathname || "/");
      const known = normalizeAppRoute(next);
      activeRouteRef.current = next;
      setActiveRoute(next);
      if (known) {
        setMountedRoutes((prev) =>
          prev.includes(known) ? prev : [...prev, known]
        );
        document.title = ROUTE_TITLES[known];
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const navigate = useCallback((href: string) => {
    const known = normalizeAppRoute(href);
    if (!known) {
      window.location.assign(href);
      return;
    }

    if (activeRouteRef.current === known) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    activeRouteRef.current = known;
    setMountedRoutes((prev) =>
      prev.includes(known) ? prev : [...prev, known]
    );
    setActiveRoute(known);

    const targetUrl = withBasePath(known);
    if (window.location.pathname !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }
    document.title = ROUTE_TITLES[known];
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const notify = useCallback<NotifyFn>((message, tone = "ok") => {
    setNotice({ id: Date.now(), message, tone });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setNotice(null), 2800);
  }, []);

  const openContactAction = useCallback<ContactActionFn>((kind) => {
    setContactAction(kind);
  }, []);

  const closeContactAction = useCallback(() => {
    setContactAction(null);
  }, []);

  const handleThemeToggled = useCallback(
    (next: "light" | "dark") => {
      notify(
        next === "dark"
          ? "Dark Appearance Enabled"
          : "Light Appearance Enabled"
      );
    },
    [notify]
  );

  const routerValue = useMemo<InstantRouterValue>(
    () => ({ activeRoute, navigate }),
    [activeRoute, navigate]
  );

  const activeKnownRoute = normalizeAppRoute(activeRoute);

  return (
    <ToastContext.Provider value={notify}>
      <ContactActionContext.Provider value={openContactAction}>
        <InstantRouterContext.Provider value={routerValue}>
          <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
              <div className="flex min-h-screen flex-col pb-24 sm:pb-0">
                <a href="#main-content" className="skip-link">
                  Skip to content
                </a>
                <DynamicIsland notice={notice} />
                <Navbar onThemeToggled={handleThemeToggled} />
                <main id="main-content" className="flex-1" tabIndex={-1}>
                  {activeKnownRoute ? (
                    mountedRoutes.map((route) => {
                      const isActive = route === activeKnownRoute;
                      return (
                        <div
                          key={route}
                          hidden={!isActive}
                          className={isActive ? "page-transition" : undefined}
                        >
                          {renderRouteView(route)}
                        </div>
                      );
                    })
                  ) : (
                    children
                  )}
                </main>
                <SiteFooter />
                <ContactActionModal
                  kind={contactAction}
                  onClose={closeContactAction}
                  onNotify={notify}
                />
              </div>
            </LazyMotion>
          </MotionConfig>
        </InstantRouterContext.Provider>
      </ContactActionContext.Provider>
    </ToastContext.Provider>
  );
}
