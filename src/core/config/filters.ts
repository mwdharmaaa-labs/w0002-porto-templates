import type { Project, ProjectCategory } from "./schema.ts";

export type CategoryFilter = "All" | ProjectCategory;

export function getProjectCategories(projects: Project[]): CategoryFilter[] {
  const unique = new Set<ProjectCategory>();
  for (const project of projects) {
    unique.add(project.category);
  }
  return ["All", ...Array.from(unique)];
}

export function getProjectTags(projects: Project[]): string[] {
  const unique = new Set<string>();
  for (const project of projects) {
    for (const tag of project.tags) {
      unique.add(tag);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function filterProjects(
  projects: Project[],
  category: CategoryFilter,
  query: string,
  tag: string | null = null,
): Project[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === "All" || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    const matchesTag = !tag || project.tags.includes(tag);
    if (!matchesTag) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.summary,
      project.category,
      project.role,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
