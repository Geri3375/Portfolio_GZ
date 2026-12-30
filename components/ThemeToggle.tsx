"use client";

import { useState, useSyncExternalStore } from "react";

const darkPreference = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(darkPreference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDarkMode() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : window.matchMedia(darkPreference).matches;
}

export function ThemeToggle() {
  const initialDark = useSyncExternalStore(subscribe, getDarkMode, () => false);
  const [override, setOverride] = useState<boolean>();
  const dark = override ?? initialDark;

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    setOverride(!dark);
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme" aria-pressed={dark}>
      <span className="theme-toggle__viewport" aria-hidden="true">
        <span className="theme-toggle__track">
          <span className="theme-toggle__moon" />
          <span className="theme-toggle__sun" />
          <span className="theme-toggle__clouds" />
        </span>
      </span>
      <span>Theme</span>
    </button>
  );
}
