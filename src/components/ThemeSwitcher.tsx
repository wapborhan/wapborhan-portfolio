"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-300 ease-in-out active:scale-90"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {!mounted ? (
        <span className="inline-block w-[18px] h-[18px]" />
      ) : theme === "light" ? (
        <FaMoon size={18} />
      ) : (
        <FaSun size={18} />
      )}
    </button>
  );
};

export default ThemeSwitcher;
