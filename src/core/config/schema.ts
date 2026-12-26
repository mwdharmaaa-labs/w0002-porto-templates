import { z } from "zod";

export const themeIdSchema = z.enum(["soft-sage", "monocrom", "default"]);
export type ThemeId = z.infer<typeof themeIdSchema>;

export const availabilityStatusSchema = z.enum([
  "available",
  "selective",
  "unavailable",
]);

export const socialLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
  icon: z.enum(["github", "linkedin", "x", "mail", "globe", "file"]),
});

export const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: z.enum(["Fullstack", "Backend", "Frontend", "DevOps", "Open Source"]),
  year: z.string().min(4),
  featured: z.boolean().default(false),
  tags: z.array(z.string().min(1)).min(1),
  role: z.string().min(1),
  problem: z.string().min(1),
  approach: z.string().min(1),
  outcome: z.string().min(1),
  lessons: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
  metrics: z.array(metricSchema).default([]),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
});

export const skillItemSchema = z.object({
  name: z.string().min(1),
  level: z.enum(["Production", "Proficient", "Exploring"]),
  context: z.string().min(1),
});

export const skillGroupSchema = z.object({
  category: z.string().min(1),
  description: z.string().min(1),
  items: z.array(skillItemSchema).min(1),
});

export const experienceSchema = z.object({
  role: z.string().min(1),
  organization: z.string().min(1),
  location: z.string().min(1),
  period: z.string().min(1),
  summary: z.string().min(1),
  impact: z.array(z.string().min(1)).min(1),
});

export const educationSchema = z.object({
  degree: z.string().min(1),
  institution: z.string().min(1),
  period: z.string().min(1),
  note: z.string().optional(),
});

export const serviceSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  deliverables: z.array(z.string().min(1)).min(1),
  scope: z.string().min(1),
});

export const achievementSchema = z.object({
  title: z.string().min(1),
  issuer: z.string().min(1),
  year: z.string().min(4),
  url: z.string().url().optional(),
});

export const testimonialSchema = z.object({
  quote: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  organization: z.string().min(1),
});

export const sectionTogglesSchema = z.object({
  about: z.boolean().default(true),
  projects: z.boolean().default(true),
  skills: z.boolean().default(true),
  experience: z.boolean().default(true),
  services: z.boolean().default(true),
  achievements: z.boolean().default(true),
  testimonials: z.boolean().default(true),
  contact: z.boolean().default(true),
});

export const portfolioConfigSchema = z.object({
  meta: z.object({
    siteTitle: z.string().min(1),
    siteDescription: z.string().min(1),
    defaultTheme: themeIdSchema.default("soft-sage"),
    copyrightName: z.string().min(1),
  }),
  sections: sectionTogglesSchema,
  profile: z.object({
    name: z.string().min(1),
    handle: z.string().min(1),
    role: z.string().min(1),
    tagline: z.string().min(1),
    bio: z.array(z.string().min(1)).min(1),
    location: z.string().min(1),
    timezone: z.string().min(1),
    email: z.string().email(),
    availability: z.object({
      status: availabilityStatusSchema,
      label: z.string().min(1),
    }),
    stats: z.array(metricSchema).min(1),
    principles: z.array(z.string().min(1)).min(1),
    socials: z.array(socialLinkSchema).min(1),
  }),
  projects: z.array(projectSchema).min(1),
  skills: z.array(skillGroupSchema).min(1),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  services: z.array(serviceSchema),
  achievements: z.array(achievementSchema),
  testimonials: z.array(testimonialSchema),
});

export type PortfolioConfig = z.infer<typeof portfolioConfigSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectCategory = Project["category"];
export type SkillGroup = z.infer<typeof skillGroupSchema>;
