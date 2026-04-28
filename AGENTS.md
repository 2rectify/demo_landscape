# AGENTS.md — Tradie Template

Instructions for AI coding agents (Claude Code, Cursor, Copilot etc.) working on this codebase.

## Architecture

Next.js 14 App Router, no Pages directory. All routes live in `app/`. Server components by default; client components marked `'use client'`.

## The 23 CSS variables

**Never hardcode colour, font, radius, motion, or spacing values in component CSS.**
All of these must reference a CSS variable from `config/skin.config.js` → `app/layout.js` → `:root`.

The 23 variables are:
- Colour: `--color-primary`, `--color-secondary`, `--color-background`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`, `--color-cta`
- Typography: `--font-display`, `--font-heading`, `--font-body`, `--font-accent`, `--font-size-hero`, `--font-weight-display`, `--letter-spacing`, `--line-height`
- Shape: `--radius`, `--radius-button`, `--shadow`
- Motion: `--motion-speed`, `--motion-easing`
- Spacing: `--space-section`

## Content

All user-facing text, pricing, services, testimonials, FAQ, hours and contact info lives in `config/content.config.js`. **Do not hardcode this information in components.**

## Motion

Use variants from `lib/motion.js`. Do not create new Framer Motion inline variants — add reusable ones to motion.js instead.

## Suburb data

Adding a suburb:
1. Add `{ slug, name }` to `data/suburbs/index.json`
2. Create `data/suburbs/[slug].json` with: `slug`, `name`, `headline`, `intro`, `nearbySuburbs[]`, `metaTitle`, `metaDescription`
3. That's it — the page auto-generates.

## Feature flags

Add/remove sections via `config/addons.config.js`. Do not conditionally import components anywhere else.

## Admin API

The `/api/admin/save` route requires `ADMIN_PIN`, `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO` env vars. It reads the current file SHA from GitHub, then commits the updated `config/content.config.js`. See README.md for full setup.

## CSS modules

Every component has its own `.module.css`. Shared utility classes live in `styles/Shared.module.css`. Do not add global classes to `globals.css` — that file is for reset and variable definitions only.

## Image handling

All images use Next.js `<Image>` with `fill` + `sizes` props. Hero and work photos are in `public/images/`. Never use `<img>` tags.
