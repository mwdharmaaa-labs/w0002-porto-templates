import type { SkillGroup } from "@/core/config/schema";

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
          Tech & Languages
        </p>
        <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Tools grouped by layer.
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
          No arbitrary percentage bars. Each item lists real usage context across production systems, internal tooling, and ongoing exploration.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
          >
            <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
              {group.category}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {group.description}
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-chip)] px-3 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {item.context}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      item.level === "Production"
                        ? "bg-[var(--bg-pill)] text-[var(--text-eyebrow)]"
                        : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
