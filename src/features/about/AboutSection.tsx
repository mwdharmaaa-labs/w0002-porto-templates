import { CheckCircle2 } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface AboutSectionProps {
  config: PortfolioConfig;
}

export function AboutSection({ config }: AboutSectionProps) {
  const { profile } = config;

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            About
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            End-to-end engineering with low noise.
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--text-secondary)]">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Working Principles
            </h3>
            <ul className="mt-4 space-y-3">
              {profile.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--text-eyebrow)]" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
