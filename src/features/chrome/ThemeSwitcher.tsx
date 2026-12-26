"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";
import type { ThemeId } from "@/core/config/schema";
import { THEME_OPTIONS, THEME_STORAGE_KEY } from "@/core/theme/themes";

interface ThemeSwitcherProps {
  defaultTheme: ThemeId;
}

export function ThemeSwitcher({ defaultTheme }: ThemeSwitcherProps) {
  const [activeTheme, setActiveTheme] = useState<ThemeId>(defaultTheme);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") as ThemeId | null;
    if (current && THEME_OPTIONS.some((option) => option.id === current)) {
      setActiveTheme(current);
    }
  }, []);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function selectTheme(nextTheme: ThemeId) {
    setActiveTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors in restricted browsing modes.
    }
    setOpen(false);
  }

  const activeOption =
    THEME_OPTIONS.find((option) => option.id === activeTheme) ?? THEME_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch color theme"
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--ring-focus)] cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5 text-[var(--text-eyebrow)]" />
        <span className="hidden sm:inline">{activeOption.label}</span>
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label="Theme options"
          className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-lg shadow-black/5 z-50"
        >
          {THEME_OPTIONS.map((option) => {
            const isSelected = option.id === activeTheme;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => selectTheme(option.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition cursor-pointer ${
                  isSelected
                    ? "bg-[var(--bg-chip)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-alt)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-3 w-3 rounded-full border border-[var(--border-strong)]"
                    style={{ backgroundColor: option.swatch }}
                  />
                  <span>
                    <span className="block text-xs font-semibold">{option.label}</span>
                    <span className="block text-[11px] text-[var(--text-muted)]">
                      {option.description}
                    </span>
                  </span>
                </span>
                {isSelected ? (
                  <Check className="h-3.5 w-3.5 text-[var(--text-eyebrow)]" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
