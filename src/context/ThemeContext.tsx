"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type ThemeMode = "light" | "dark" | "system";
export type Theme = "light" | "dark";

export type ColorPreference =
  | "sea-green"
  | "steel-azure"
  | "strong-cyan"
  | "razzmatazz"
  | "vivid-orchid"
  | "black";

export interface ColorOption {
  id: ColorPreference;
  name: string;
  hex: string;
}

export const COLOR_OPTIONS: ColorOption[] = [
  { id: "sea-green", name: "Sea Green", hex: "#078e48" },
  { id: "steel-azure", name: "Steel Azure", hex: "#134e89" },
  { id: "strong-cyan", name: "Strong Cyan", hex: "#1ec5ca" },
  { id: "razzmatazz", name: "Razzmatazz", hex: "#e7106d" },
  { id: "vivid-orchid", name: "Vivid Orchid", hex: "#b80bb5" },
  { id: "black", name: "Classic Black", hex: "#000000" },
];

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  color: ColorPreference;
  setColor: (color: ColorPreference) => void;
  colors: ColorOption[];
}

interface ThemeProviderProps {
  children: ReactNode;
}

const defaultContextValue: ThemeContextType = {
  theme: "light",
  themeMode: "light",
  setTheme: () => {},
  color: "sea-green",
  setColor: () => {},
  colors: COLOR_OPTIONS,
};

const ThemeContext = createContext<ThemeContextType>(defaultContextValue);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  return context ?? defaultContextValue;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("light");
  const [resolvedTheme, setResolvedTheme] = useState<Theme>("light");
  const [color, setColor] = useState<ColorPreference>("sea-green");
  const [mounted, setMounted] = useState(false);

  // Helper to determine system theme
  const getSystemTheme = (): Theme => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  };

  // On mount, restore saved theme mode and color preference
  useEffect(() => {
    try {
      const storedMode =
        (localStorage.getItem("theme-mode") as ThemeMode) ||
        (localStorage.getItem("theme") as ThemeMode);

      const initialMode: ThemeMode =
        storedMode === "system" || storedMode === "dark" || storedMode === "light"
          ? storedMode
          : "system";

      setThemeModeState(initialMode);
      const resolved =
        initialMode === "system" ? getSystemTheme() : initialMode;
      setResolvedTheme(resolved);

      const storedColor = localStorage.getItem(
        "color-preference"
      ) as ColorPreference;
      if (
        storedColor &&
        COLOR_OPTIONS.some((option) => option.id === storedColor)
      ) {
        setColor(storedColor);
      }
    } catch {
      // Ignore localStorage errors
    }

    setMounted(true);
  }, []);

  // Listen to OS theme changes if themeMode === "system"
  useEffect(() => {
    if (!mounted || themeMode !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      setResolvedTheme(e.matches ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [themeMode, mounted]);

  // Set theme mode (light, dark, system)
  const setTheme = (mode: ThemeMode) => {
    setThemeModeState(mode);
    const resolved = mode === "system" ? getSystemTheme() : mode;
    setResolvedTheme(resolved);

    try {
      localStorage.setItem("theme-mode", mode);
      localStorage.setItem("theme", resolved);
    } catch {
      // Ignore
    }
  };

  // Update theme attributes on document root whenever resolvedTheme changes
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", resolvedTheme);
    root.setAttribute("class", resolvedTheme);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme, mounted]);

  // Update color preference attribute on document root
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("color-preference", color);
    } catch {
      // Ignore
    }
    const root = document.documentElement;
    root.setAttribute("data-color", color);
  }, [color, mounted]);

  return (
    <ThemeContext.Provider
      value={{
        theme: resolvedTheme,
        themeMode,
        setTheme,
        color,
        setColor,
        colors: COLOR_OPTIONS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
