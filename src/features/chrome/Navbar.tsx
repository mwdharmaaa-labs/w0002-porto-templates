import Link from "next/link";
import { FileText } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface NavbarProps {
  config: PortfolioConfig;
}

export function Navbar({ config }: NavbarProps) {
  const links = [
    { href: "#about", label: "About", visible: config.sections.about },
    { href: "#projects", label: "Projects", visible: config.sections.projects },
    { href: "#skills", label: "Stack", visible: config.sections.skills },
    { href: "#experience", label: "Experience", visible: config.sections.experience },
    { href: "#contact", label: "Contact", visible: config.sections.contact },
  ].filter((item) => item.visible);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-primary-btn)] text-xs font-semibold text-[var(--text-primary-btn)]">
            {config.profile.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </span>
          <span>{config.profile.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/cv"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--text-eyebrow)]" />
            <span>CV</span>
          </Link>
          <ThemeSwitcher defaultTheme={config.meta.defaultTheme} />
        </div>
      </div>
    </header>
  );
}
