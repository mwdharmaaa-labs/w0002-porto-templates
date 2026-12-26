import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { PrintCvButton } from "@/features/cv/PrintCvButton";

export default function CvPage() {
  const { profile, experience, education, skills, projects, achievements } =
    portfolioConfig;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] py-10 px-5 sm:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintCvButton />
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 sm:p-12 print:border-0 print:p-0 print:rounded-none">
        <header className="border-b border-[var(--border-hairline)] pb-6">
          <h1 className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-[var(--text-eyebrow)]">
            {profile.role}
          </p>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {profile.location} - {profile.email} - {profile.handle}
          </p>
          <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
            {profile.tagline}
          </p>
        </header>

        <section className="mt-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            Experience
          </h2>
          <div className="mt-4 space-y-5">
            {experience.map((item) => (
              <div key={`${item.organization}-${item.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.role}, {item.organization}
                  </h3>
                  <span className="font-mono-data text-xs text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {item.location}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--text-secondary)]">
                  {item.impact.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-3">
            {projects.filter((project) => project.featured).map((project) => (
              <div key={project.slug}>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {project.title}{" "}
                  <span className="font-mono-data text-xs font-normal text-[var(--text-muted)]">
                    ({project.year})
                  </span>
                </p>
                <p className="mt-0.5 text-xs leading-5 text-[var(--text-secondary)]">
                  {project.summary} {project.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
            Technical Stack
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {group.category}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-[var(--text-secondary)]">
                  {group.items.map((item) => item.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
              Education
            </h2>
            <div className="mt-2 space-y-2">
              {education.map((edu) => (
                <div key={edu.institution}>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {edu.institution} ({edu.period})
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
              Certifications & Talks
            </h2>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
              {achievements.map((item) => (
                <li key={item.title}>
                  {item.title} ({item.year})
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
}
