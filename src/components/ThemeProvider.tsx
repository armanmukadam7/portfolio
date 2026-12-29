"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => Theme;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => "light",
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const themeRef = useRef<Theme>("light");

  const syncThemeColorMeta = useCallback((next: Theme) => {
    const color = next === "dark" ? "#000000" : "#fbfbfd";
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    metas.forEach((meta) => meta.setAttribute("content", color));
  }, []);

  useEffect(() => {
    const current: Theme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    themeRef.current = current;
    syncThemeColorMeta(current);
    if (current !== "light") {
      setTheme(current);
    }
  }, [syncThemeColorMeta]);

  const toggleTheme = useCallback((): Theme => {
    const next: Theme = themeRef.current === "dark" ? "light" : "dark";
    themeRef.current = next;
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("pm_theme", next);
    } catch {
      // Ignore storage errors (private browsing / restricted storage)
    }
    syncThemeColorMeta(next);
    return next;
  }, [syncThemeColorMeta]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, toggleTheme }),
    [theme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
