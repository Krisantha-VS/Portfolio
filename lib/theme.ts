"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "portfolio-theme";

function read(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

/** Current theme, kept in sync with the class on <html> (set before paint by the layout script). */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

export function setTheme(t: Theme) {
  const c = document.documentElement.classList;
  c.remove("light", "dark");
  c.add(t);
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {
    /* private mode: theme still applies for this page */
  }
}

export function toggleTheme() {
  setTheme(read() === "dark" ? "light" : "dark");
}
