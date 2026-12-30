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
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { DynamicIsland, type IslandNotice } from "@/components/DynamicIsland";
import { BASE_PATH, scheduleIdle } from "@/lib/utils";
import {
  ContactActionModal,
  type ContactActionKind,
} from "@/components/ContactActionModal";
import { Navbar } from "@/components/Navbar";
import { OverviewView } from "@/components/OverviewView";

const loadCasesView = () =>
  import("@/components/CasesView").then((mod) => mod.CasesView);
const loadPlaybookView = () =>
  import("@/components/PlaybookView").then((mod) => mod.PlaybookView);
const loadExperienceView = () =>
  import("@/components/ExperienceView").then((mod) => mod.ExperienceView);
const loadToolkitView = () =>
  import("@/components/ToolkitView").then((mod) => mod.ToolkitView);
const loadContactView = () =>
  import("@/components/ContactView").then((mod) => mod.ContactView);

const CasesView = dynamic(loadCasesView);
const PlaybookView = dynamic(loadPlaybookView);
const ExperienceView = dynamic(loadExperienceView);
const ToolkitView = dynamic(loadToolkitView);
const ContactView = dynamic(loadContactView);

let routesPrefetched = false;
function prefetchRouteChunks() {
  if (routesPrefetched) return;
  routesPrefetched = true;
  void loadCasesView();
  void loadPlaybookView();
  void loadExperienceView();
  void loadToolkitView();
  void loadContactView();
}

type AppRoute =
  | "/home"
  | "/cases"
  | "/playbook"
  | "/experience"
  | "/toolkit"
  | "/contact";

const ROUTE_TITLES: Record<AppRoute, string> = {
  "/home": "Home | Arman Mukadam",
  "/cases": "Case Studies | Arman Mukadam",
  "/playbook": "Delivery Playbook | Arman Mukadam",
  "/experience": "Experience | Arman Mukadam",
  "/toolkit": "PM Toolkit & Fluency | Arman Mukadam",
  "/contact": "Contact | Arman Mukadam",
};

function stripBasePath(path: string | null | undefined): string {
  if (!path) return "/";
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path.slice(BASE_PATH.length) || "/";
  }
  return path;
}

function withBasePath(route: AppRoute): string {
  return `${BASE_PATH}${route}`;
}

function normalizeAppRoute(path: string | null | undefined): AppRoute | null {
  const unprefixed = stripBasePath(path);
  const clean =
    unprefixed.length > 1 && unprefixed.endsWith("/")
      ? unprefixed.slice(0, -1)
      : unprefixed;
  switch (clean) {
    case "/":
    case "/home":
      return "/home";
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

type NotifyFn = (
  message: string,
  tone?: "ok" | "warn",
  icon?: IslandNotice["icon"]
) => void;

const ToastContext = createContext<NotifyFn>(() => { });

export function useToast() {
  return useContext(ToastContext);
}

type ContactActionFn = (kind: ContactActionKind) => void;

const ContactActionContext = createContext<ContactActionFn>(() => { });

export function useContactAction() {
  return useContext(ContactActionContext);
}

const NavigateContext = createContext<(href: string) => void>(() => {});

export function useNavigate() {
  return useContext(NavigateContext);
}

export const AppLink = memo(function AppLink({
  href,
  onClick,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const navigate = useNavigate();

  const knownHref = normalizeAppRoute(href);
  const resolvedHref = knownHref ? withBasePath(knownHref) : href;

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
      if (knownHref) {
        e.preventDefault();
        navigate(knownHref);
      }
    },
    [knownHref, navigate, onClick, rest.target]
  );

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

const RouteView = memo(function RouteView({ route }: { route: AppRoute }) {
  switch (route) {
    case "/home":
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
});

const RoutePane = memo(function RoutePane({
  route,
  isActive,
}: {
  route: AppRoute;
  isActive: boolean;
}) {
  return (
    <div
      hidden={!isActive}
      className={isActive ? "page-transition" : undefined}
    >
      <RouteView route={route} />
    </div>
  );
});

const MainContent = memo(function MainContent({
  activeKnownRoute,
  mountedRoutes,
  fallback,
}: {
  activeKnownRoute: AppRoute | null;
  mountedRoutes: AppRoute[];
  fallback: React.ReactNode;
}) {
  return (
    <main id="main-content" className="flex-1" tabIndex={-1}>
      {activeKnownRoute
        ? mountedRoutes.map((route) => (
            <RoutePane
              key={route}
              route={route}
              isActive={route === activeKnownRoute}
            />
          ))
        : fallback}
    </main>
  );
});

export function AppShell({ children }: { children: React.ReactNode }) {
  const rawPathname = usePathname() || "/";
  const pathname = stripBasePath(rawPathname);
  const initialRoute = normalizeAppRoute(pathname) ?? pathname;
  const [activeRoute, setActiveRoute] = useState<string>(initialRoute);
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
  const noticeIdRef = useRef(0);
  const activeRouteRef = useRef<string>(initialRoute);

  // Pre-warm lazy route chunks after first paint so mobile tab taps are instant (<1ms)
  useEffect(() => scheduleIdle(prefetchRouteChunks, 1200, 250), []);

  // Normalize bare root URL ("/" or "/portfolio/") to "/home" cleanly without a reload
  useEffect(() => {
    const current = stripBasePath(window.location.pathname || "/");
    if (current === "/" || current === "") {
      const targetUrl = withBasePath("/home");
      window.history.replaceState(null, "", targetUrl);
      document.title = ROUTE_TITLES["/home"];
      activeRouteRef.current = "/home";
      setActiveRoute("/home");
    }
  }, []);

  // Sync with browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const raw = stripBasePath(window.location.pathname || "/");
      const known = normalizeAppRoute(raw);
      const next = known ?? raw;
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

  const notify = useCallback<NotifyFn>((message, tone = "ok", icon) => {
    noticeIdRef.current += 1;
    setNotice({ id: noticeIdRef.current, message, tone, icon });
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

  const activeKnownRoute = useMemo(
    () => normalizeAppRoute(activeRoute),
    [activeRoute]
  );

  return (
    <ToastContext.Provider value={notify}>
      <ContactActionContext.Provider value={openContactAction}>
        <NavigateContext.Provider value={navigate}>
          <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
              <div className="flex min-h-screen flex-col pb-24 sm:pb-0">
                <a href="#main-content" className="skip-link">
                  Skip to content
                </a>
                <DynamicIsland notice={notice} />
                <Navbar
                  activeRoute={activeRoute}
                  onThemeToggled={handleThemeToggled}
                />
                <MainContent
                  activeKnownRoute={activeKnownRoute}
                  mountedRoutes={mountedRoutes}
                  fallback={children}
                />
                <SiteFooter />
                <ContactActionModal
                  kind={contactAction}
                  onClose={closeContactAction}
                  onNotify={notify}
                />
              </div>
            </LazyMotion>
          </MotionConfig>
        </NavigateContext.Provider>
      </ContactActionContext.Provider>
    </ToastContext.Provider>
  );
}
