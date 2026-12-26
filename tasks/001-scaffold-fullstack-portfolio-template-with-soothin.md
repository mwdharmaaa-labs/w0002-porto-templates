---
id: "001"
title: "Scaffold fullstack portfolio template with soothing themes"
type: "feature"
status: "in-progress"
created_at: "2026-12-27"
updated_at: "2026-12-27"
---

# [Feature] Scaffold fullstack portfolio template with soothing themes

## Description
Build a reusable, config-driven full-stack engineer portfolio template in Next.js App Router, React 19, TypeScript, and Tailwind CSS v4. Defaults to the soothing Warm Editorial Light (`soft-sage`) theme with built-in switcher to Soothing Grayscale Dark (`monocrom`, zero `#ffffff` glare) and Crisp Monochrome Light (`default`).

## Acceptance Criteria
- [ ] Single source-of-truth config (`src/data/portfolio.ts`) with Zod schema validation (`src/core/config/schema.ts`)
- [ ] Multi-theme token engine (`soft-sage` default, `monocrom` dark, `default` light) persisted via localStorage
- [ ] Sections: Hero + availability, About, Filterable Projects + Case Study modal, Grouped Tech & Languages (no fake percentage bars), Experience & Education timeline, Services/Capabilities, Achievements/Certifications, Testimonials, Contact with validated API route (`/api/contact`)
- [ ] Dedicated print-friendly `/cv` route generated from the same config
- [ ] Docker trifecta (`Dockerfile`, `docker-compose.yml`, `deploy.sh`, `redeploy.sh`, `runtest.sh`) with dynamic 50% free-capacity cap and ephemeral teardown
- [ ] Automated tests green (schema validation, filtering helpers, contact payload validation) and production build passing inside Docker
- [ ] README updated with customization and deployment guide
- [ ] Docker containers, images, volumes, and build cache removed and verified (Docker cleanup gate)

## Context / Notes
- Target files: `src/core/`, `src/data/`, `src/features/`, `src/app/`, `tests/`, Docker and `.sh` bundles
- Dependencies: `next@16.5.3`, `react@19.3.1`, `tailwindcss@4.3.5`, `lucide-react@1.96.0`, `zod@4.6.7`, `typescript@5.9.3`
