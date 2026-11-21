"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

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
  setTheme: (theme: Theme) => void;
  color: ColorPreference;
  setColor: (color: ColorPreference) => void;
  colors: ColorOption[];
}

interface ThemeProviderProps {
  children: ReactNode;
}

const defaultContextValue: ThemeContextType = {
  theme: "light",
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
  const [theme, setTheme] = useState<Theme>("light");
  const [color, setColor] = useState<ColorPreference>("sea-green");
  const [mounted, setMounted] = useState(false);

  // On mount, restore saved theme and color preference
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme;
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    } else {
      setTheme("light");
    }

    const storedColor = localStorage.getItem("color-preference") as ColorPreference;
    if (
      storedColor &&
      COLOR_OPTIONS.some((option) => option.id === storedColor)
    ) {
      setColor(storedColor);
    }

    setMounted(true);
  }, []);

  // Update theme attributes on document root
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("theme", theme);
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("class", theme);
    root.style.colorScheme = theme;
  }, [theme, mounted]);

  // Update color preference attribute on document root
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("color-preference", color);
    const root = document.documentElement;
    root.setAttribute("data-color", color);
  }, [color, mounted]);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, color, setColor, colors: COLOR_OPTIONS }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
