# Porto Template

A reusable, config-driven full-stack software engineer portfolio template built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## What Is Included

- **Single source of truth**: edit `src/data/portfolio.ts` to replace profile details, projects, skills, experience, services, achievements, testimonials, and contact links.
- **Schema-validated config**: `src/core/config/schema.ts` validates the portfolio structure with Zod so broken fields fail fast.
- **Section toggles**: enable or disable any section via `sections` in `src/data/portfolio.ts`.
- **Soothing themes**:
  - `soft-sage` (default): warm editorial light (`#fbfbfa` canvas, soft sage accents, Fraunces display typography).
  - `monocrom`: soothing grayscale dark (`#050505` canvas, `#d4d4d4` headings, zero `#ffffff` glare).
  - `default`: crisp monochrome light.
- **Filterable projects and case studies**: search, category tabs, clickable tech tags, and a full case study modal (`Problem`, `Approach`, `Highlights`, `Outcome & Lessons`).
- **Honest tech and language matrix**: grouped by layer (`Languages`, `Frontend`, `Backend & APIs`, `Data & Infrastructure`) with usage context instead of arbitrary percentage bars.
- **Print-ready CV (`/cv`)**: generated from the same config with a dedicated print layout.
- **Validated contact endpoint (`/api/contact`)**: Zod-validated POST route with optional webhook forwarding via `CONTACT_WEBHOOK_URL`.

## Quick Start (Docker)

```bash
bash deploy.sh
```

Open `http://127.0.0.1:3000`.

## Running Tests (Docker)

```bash
bash runtest.sh
```

This runs TypeScript typechecking, Node built-in unit tests, and the full production build inside ephemeral Docker stages.

## Customizing Content

1. Open `src/data/portfolio.ts`.
2. Update `meta`, `sections`, `profile`, `projects`, `skills`, `experience`, `education`, `services`, `achievements`, and `testimonials`.
3. Optionally set `CONTACT_WEBHOOK_URL` in `.env` to forward contact form submissions to Slack, Discord, or a mail relay.
4. Rebuild with `bash redeploy.sh`.
