import { ArrowUpRight, Award, Quote } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface RecognitionSectionProps {
  config: PortfolioConfig;
}

export function RecognitionSection({ config }: RecognitionSectionProps) {
  const showAchievements =
    config.sections.achievements && config.achievements.length > 0;
  const showTestimonials =
    config.sections.testimonials && config.testimonials.length > 0;

  if (!showAchievements && !showTestimonials) return null;

  return (
    <section className="border-t border-[var(--border-hairline)] bg-[var(--bg-alt)] py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-12">
        {showAchievements ? (
          <div className={showTestimonials ? "lg:col-span-5" : "lg:col-span-12"}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
              Recognition
            </p>
            <h2 className="font-display mt-3 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Talks and certifications.
            </h2>

            <ul className="mt-6 space-y-3">
              {config.achievements.map((item) => (
                <li
                  key={`${item.title}-${item.year}`}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-eyebrow)]" />
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {item.issuer}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="font-mono-data text-xs text-[var(--text-muted)]">
                      {item.year}
                    </span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verify ${item.title}`}
                        className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {showTestimonials ? (
          <div className={showAchievements ? "lg:col-span-7" : "lg:col-span-12"}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
              Feedback
            </p>
            <h2 className="font-display mt-3 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
              From colleagues and leads.
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {config.testimonials.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
                >
                  <div>
                    <Quote className="h-4 w-4 text-[var(--text-eyebrow)]" />
                    <blockquote className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-[var(--border-hairline)] pt-3">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {item.role}, {item.organization}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
