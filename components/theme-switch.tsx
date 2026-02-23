"use client";

import { useEffect, useState } from "react";

type ThemePalette = "a" | "b";

const STORAGE_KEY = "cf-demo-theme";

function applyTheme(theme: ThemePalette) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeSwitch() {
  const [theme, setTheme] = useState<ThemePalette>("a");

  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const nextTheme: ThemePalette = savedTheme === "b" ? "b" : "a";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  const onChangeTheme = (nextTheme: ThemePalette) => {
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <div className="theme-switch" role="group" aria-label="Select color palette">
      <button
        type="button"
        className={theme === "a" ? "is-active" : ""}
        onClick={() => onChangeTheme("a")}
      >
        Theme A
      </button>
      <button
        type="button"
        className={theme === "b" ? "is-active" : ""}
        onClick={() => onChangeTheme("b")}
      >
        Theme B
      </button>
    </div>
  );
}
