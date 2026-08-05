"use client";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const currentlyDark = root.dataset.theme === "dark" || (!root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = !currentlyDark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
      <span className="theme-toggle__track" aria-hidden="true"><span className="theme-toggle__thumb" /></span>
      <span>Theme</span>
    </button>
  );
}
