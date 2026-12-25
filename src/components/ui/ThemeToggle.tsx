"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "@/lib/boot";

/** The theme lives on <html data-theme>, so CSS picks the icon and no React state is needed. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className="grid h-11 w-11 place-items-center rounded-lg text-ink-2 transition-colors hover:text-accent"
    >
      <Sun size={19} className="[[data-theme=light]_&]:hidden" aria-hidden="true" />
      <Moon size={19} className="hidden [[data-theme=light]_&]:block" aria-hidden="true" />
    </button>
  );
}
