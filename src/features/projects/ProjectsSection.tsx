"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import type { Project } from "@/core/config/schema";
import {
  filterProjects,
  getProjectCategories,
  type CategoryFilter,
} from "@/core/config/filters";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(
    () => filterProjects(projects, category, query, activeTag),
    [projects, category, query, activeTag],
  );

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [category, query, activeTag]);

  function scrollTrack(direction: -1 | 1) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 380, behavior: "smooth" });
  }

  function resetFilters() {
    setCategory("All");
    setQuery("");
    setActiveTag(null);
  }

  return (
    <section
      id="projects"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-alt)] py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-eyebrow)]">
              Selected Work
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Projects and case studies.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
              Filter by domain, search by keyword, or click any technology tag to explore related systems.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, role, or stack..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-strong)] focus:ring-2 focus:ring-[var(--ring-focus)]"
            />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {categories.map((item) => {
              const active = item === category;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-[var(--bg-primary-btn)] text-[var(--text-primary-btn)]"
                      : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {activeTag ? (
              <button
                type="button"
                onClick={() => setActiveTag(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-semibold text-[var(--text-eyebrow)] border border-[var(--border-hairline)] cursor-pointer"
              >
                <span>Tag: {activeTag}</span>
                <X className="h-3 w-3" />
              </button>
            ) : null}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll projects left"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll projects right"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div
            ref={trackRef}
            data-testid="projects-carousel"
            className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={setSelectedProject}
                onTagClick={(tag) => setActiveTag(tag)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              No projects match your current filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[var(--bg-primary-btn)] px-4 py-2 text-xs font-semibold text-[var(--text-primary-btn)] transition hover:bg-[var(--bg-primary-btn-hover)] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
