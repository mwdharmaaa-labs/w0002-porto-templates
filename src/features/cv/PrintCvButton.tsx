"use client";

import { Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-primary-btn)] px-4 py-2 text-xs font-semibold text-[var(--text-primary-btn)] transition hover:bg-[var(--bg-primary-btn-hover)] cursor-pointer"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print / Save PDF</span>
    </button>
  );
}
