import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contactPayloadSchema } from "../src/core/config/contact-schema.ts";
import {
  filterProjects,
  getProjectCategories,
  getProjectTags,
} from "../src/core/config/filters.ts";
import { portfolioConfigSchema, type Project } from "../src/core/config/schema.ts";

const sampleProjects: Project[] = [
  {
    slug: "alpha-api",
    title: "Alpha API",
    summary: "Low-latency billing engine in Go.",
    category: "Backend",
    year: "2026",
    featured: true,
    tags: ["Go", "PostgreSQL", "Docker"],
    role: "Backend Engineer",
    problem: "High checkout latency.",
    approach: "Rewrite hot path in Go.",
    outcome: "Cut p95 latency.",
    lessons: "Keep schema simple.",
    highlights: ["Idempotent writes"],
    metrics: [{ label: "P95", value: "35ms" }],
  },
  {
    slug: "beta-ui",
    title: "Beta Dashboard",
    summary: "Accessible analytics console in React.",
    category: "Frontend",
    year: "2025",
    featured: false,
    tags: ["React", "TypeScript", "Tailwind CSS"],
    role: "Frontend Engineer",
    problem: "Slow table filtering.",
    approach: "Client-side memoized views.",
    outcome: "Faster daily workflows.",
    lessons: "Prefer semantic HTML.",
    highlights: ["Keyboard shortcuts"],
    metrics: [],
  },
];

describe("project filters", () => {
  it("extracts unique categories starting with All", () => {
    assert.deepEqual(getProjectCategories(sampleProjects), [
      "All",
      "Backend",
      "Frontend",
    ]);
  });

  it("extracts sorted unique tags", () => {
    assert.deepEqual(getProjectTags(sampleProjects), [
      "Docker",
      "Go",
      "PostgreSQL",
      "React",
      "Tailwind CSS",
      "TypeScript",
    ]);
  });

  it("filters by category, search query, and tag", () => {
    assert.equal(filterProjects(sampleProjects, "Backend", "").length, 1);
    assert.equal(filterProjects(sampleProjects, "All", "billing").length, 1);
    assert.equal(
      filterProjects(sampleProjects, "All", "", "TypeScript")[0]?.slug,
      "beta-ui",
    );
    assert.equal(filterProjects(sampleProjects, "DevOps", "").length, 0);
  });
});

describe("contactPayloadSchema", () => {
  it("accepts a valid contact submission", () => {
    const result = contactPayloadSchema.safeParse({
      name: "Nadia",
      email: "nadia@example.com",
      topic: "Project Inquiry",
      message: "Looking to build a full-stack dashboard in Q1.",
    });
    assert.equal(result.success, true);
  });

  it("rejects invalid email and short message", () => {
    const badEmail = contactPayloadSchema.safeParse({
      name: "Nadia",
      email: "not-an-email",
      topic: "General",
      message: "This message is definitely long enough.",
    });
    assert.equal(badEmail.success, false);

    const shortMessage = contactPayloadSchema.safeParse({
      name: "Nadia",
      email: "nadia@example.com",
      topic: "General",
      message: "Too short",
    });
    assert.equal(shortMessage.success, false);
  });
});

describe("portfolioConfigSchema", () => {
  it("rejects unknown default theme values", () => {
    const parsed = portfolioConfigSchema.safeParse({
      meta: {
        siteTitle: "Test",
        siteDescription: "Desc",
        defaultTheme: "neon-slop",
        copyrightName: "Test",
      },
      sections: {},
      profile: {
        name: "Test",
        handle: "@test",
        role: "Engineer",
        tagline: "Build things",
        bio: ["Bio"],
        location: "Jakarta",
        timezone: "UTC+7",
        email: "test@example.com",
        availability: { status: "available", label: "Open" },
        stats: [{ label: "Years", value: "5" }],
        principles: ["Keep it simple"],
        socials: [{ label: "GitHub", href: "https://github.com/example", icon: "github" }],
      },
      projects: sampleProjects,
      skills: [
        {
          category: "Languages",
          description: "Core",
          items: [{ name: "TypeScript", level: "Production", context: "5 yrs" }],
        },
      ],
      experience: [],
      education: [],
      services: [],
      achievements: [],
      testimonials: [],
    });

    assert.equal(parsed.success, false);
  });
});
