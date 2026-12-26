import Link from "next/link";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface HeroSectionProps {
  config: PortfolioConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const { profile } = config;

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 sm:pt-14">
      <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-hero)] p-7 sm:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-semibold text-[var(--text-eyebrow)] border border-[var(--border-hairline)]">
            <span className="h-2 w-2 rounded-full bg-[var(--bg-accent-solid)]" />
            {profile.availability.label}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5" />
            {profile.location} - {profile.timezone}
          </span>
        </div>

        <h1 className="font-display mt-6 max-w-3xl text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          {profile.role} crafting dependable systems and calm interfaces.
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {config.sections.projects ? (
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-primary-btn)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary-btn)] transition hover:bg-[var(--bg-primary-btn-hover)] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
          ) : null}

          <Link
            href="/cv"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            <FileText className="h-4 w-4 text-[var(--text-eyebrow)]" />
            <span>Open Resume / CV</span>
          </Link>

          {config.sections.contact ? (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Get in touch
            </a>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-6 max-w-xl">
          {profile.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={
                index === 1 ? "border-x border-[var(--border-hairline)] px-4" : ""
              }
            >
              <p className="font-mono-data text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
