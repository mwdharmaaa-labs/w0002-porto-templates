import { Check } from "lucide-react";
import type { PortfolioConfig } from "@/core/config/schema";

interface ServicesSectionProps {
  services: PortfolioConfig["services"];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
          Capabilities
        </p>
        <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          How I can help.
        </h2>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <span className="font-mono-data rounded-full bg-[var(--bg-chip)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  {service.scope}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                {service.description}
              </p>
            </div>

            <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--text-eyebrow)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
