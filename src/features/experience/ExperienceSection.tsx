import { GraduationCap } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface ExperienceSectionProps {
  config: PortfolioConfig;
}

export function ExperienceSection({ config }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-alt)] py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            Timeline
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Experience and education.
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {config.experience.map((item) => (
              <article
                key={`${item.organization}-${item.period}`}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <span className="font-mono-data text-xs text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[var(--text-eyebrow)]">
                  {item.organization} - {item.location}
                </p>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[var(--border-hairline)] pt-4">
                  {item.impact.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--bg-accent-solid)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <GraduationCap className="h-4 w-4 text-[var(--text-eyebrow)]" />
                <span>Education</span>
              </div>
              <div className="mt-4 space-y-4">
                {config.education.map((edu) => (
                  <div key={edu.institution}>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-eyebrow)]">
                      {edu.institution}
                    </p>
                    <p className="font-mono-data mt-1 text-xs text-[var(--text-muted)]">
                      {edu.period}
                    </p>
                    {edu.note ? (
                      <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">
                        {edu.note}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
