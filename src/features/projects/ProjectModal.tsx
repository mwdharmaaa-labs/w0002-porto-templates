"use client";

import { useEffect } from "react";
import { Check, Code2, ExternalLink, X } from "lucide-react";
import type { Project } from "@/core/config/schema";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-eyebrow)]">
                {project.category}
              </span>
              <span className="font-mono-data text-xs text-[var(--text-muted)]">
                {project.year}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {project.role}
              </span>
            </div>
            <h3
              id="case-study-title"
              className="font-display mt-3 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-xl border border-[var(--border-hairline)] p-2 text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {project.metrics.length > 0 ? (
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-[var(--bg-alt)] p-4 text-center border border-[var(--border-hairline)]">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono-data text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-6 space-y-5 text-sm leading-7">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
              Problem
            </h4>
            <p className="mt-1.5 text-[var(--text-secondary)]">{project.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
              Architecture & Approach
            </h4>
            <p className="mt-1.5 text-[var(--text-secondary)]">{project.approach}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
              Key Highlights
            </h4>
            <ul className="mt-2 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[var(--text-secondary)]"
                >
                  <Check className="mt-1.5 h-3.5 w-3.5 shrink-0 text-[var(--text-eyebrow)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
              Outcome & Lessons
            </h4>
            <p className="mt-1.5 text-[var(--text-secondary)]">{project.outcome}</p>
            <p className="mt-2 text-[var(--text-muted)]">{project.lessons}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-[var(--bg-chip)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-primary-btn)] px-4 py-2 text-xs font-semibold text-[var(--text-primary-btn)] transition hover:bg-[var(--bg-primary-btn-hover)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open Live Project</span>
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Source Repository</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
