import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/core/config/schema";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  onTagClick: (tag: string) => void;
}

export function ProjectCard({ project, onSelect, onTagClick }: ProjectCardProps) {
  return (
    <article className="group flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-eyebrow)]">
            {project.category}
          </span>
          <span className="font-mono-data text-xs text-[var(--text-muted)]">
            {project.year}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left transition hover:text-[var(--text-eyebrow)] focus:outline-none cursor-pointer"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {project.metrics.length > 0 ? (
          <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[var(--border-hairline)] py-3 text-center">
            {project.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label}>
                <p className="font-mono-data text-sm font-semibold text-[var(--text-primary)]">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              className="rounded-lg bg-[var(--bg-chip)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--text-eyebrow)] cursor-pointer"
        >
          <span>Read case study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} source code`}
              className="rounded-lg border border-[var(--border-hairline)] p-1.5 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Code2 className="h-3.5 w-3.5" />
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="rounded-lg border border-[var(--border-hairline)] p-1.5 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
