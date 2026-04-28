# Tradie Template — Electrician Demo

A production-grade electrician website built on Next.js 14 with the Voltage skin (electric yellow, sharp edges). Designed to rank locally via suburb SEO pages, look seriously modern, and let non-developer clients update their own content via a password-protected admin dashboard.

---

## Stack

- **Next.js 14** (App Router) — static site generation for all pages
- **Framer Motion 11** — EC-Core motion system (lineReveal, cardReveal, stagger etc.)
- **Sparks canvas** — adapted from EC-Core CityRain, reads `--color-primary` at runtime
- **23 CSS variables** — skin system, all in `config/skin.config.js`
- **content.config.js** — single source for all maintainable content
- **Admin dashboard** — commits to GitHub → triggers Vercel auto-redeploy

---

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## Deploy to Vercel (5 minutes)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Add environment variables (see below)
4. Click **Deploy**

### Required Environment Variables

Set these in Vercel → Project Settings → Environment Variables:

| Variable | Description |
|---|---|
| `ADMIN_PIN` | Password for the `/admin` dashboard |
| `GITHUB_TOKEN` | GitHub PAT with `repo` scope (for content saves) |
| `GITHUB_OWNER` | Your GitHub username or org |
| `GITHUB_REPO` | Repository name (e.g. `tradie-template`) |
| `GITHUB_BRANCH` | Branch to commit to (default: `main`) |

**Creating a GitHub PAT:**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **Generate new token**
3. Select scope: `repo` (full control of private repositories)
4. Copy the token → paste into `GITHUB_TOKEN`

---

## How the Admin Dashboard Works

1. Client visits `yourdomain.com/admin`
2. Enters their PIN (set in `ADMIN_PIN` env var)
3. Edits: phone, email, hours, services, testimonials, FAQ, trust badges, special offer
4. Clicks **Save & Deploy**
5. The API commits the updated `config/content.config.js` to GitHub
6. Vercel detects the commit → auto-redeploys the site (~60 seconds)

The client never needs to touch GitHub, Vercel, or any code.

---

## Customising for a New Client

### Change the trade/skin

Edit `config/skin.config.js` to swap colours, fonts, and canvas style. All 23 variables flow through to every component — nothing is hardcoded.

Available canvas styles: `sparks` | `rain` | `dust` | `pollen` | `none`

### Change the business

Edit `config/site.config.js` — business name, trade, location, domain, schema type.

### Update all content

Edit `config/content.config.js` — or use the `/admin` dashboard once deployed.

### Change suburb coverage

Edit `data/suburbs/index.json` (the list) and add/remove individual `data/suburbs/[slug].json` files. Each suburb file needs: `slug`, `name`, `headline`, `intro`, `metaTitle`, `metaDescription`.

### Replace photos

Drop new `.webp` files into `public/images/` with these names:
- `hero.webp` — hero photo (electrician + van)
- `work-outdoor.webp` — outdoor work
- `work-lighting.webp` — lighting/interior work
- `work-switchboard.webp` — switchboard/detail work

### Update Formspree endpoint

1. Create an account at [formspree.io](https://formspree.io)
2. Create a new form → copy the endpoint URL
3. Paste it into `content.config.js` → `formEndpoint`

---

## File Structure

```
tradie-template/
├── app/
│   ├── layout.js              Root layout — CSS vars, schema, nav
│   ├── page.js                Homepage
│   ├── about/page.js          About page
│   ├── contact/page.js        Contact page
│   ├── [suburb]/page.js       Suburb SEO pages (20 pre-rendered)
│   └── admin/page.js          Admin dashboard (PIN protected)
├── app/api/admin/
│   ├── check-pin/route.js     PIN verification
│   ├── load/route.js          Load current content
│   └── save/route.js          GitHub commit → Vercel redeploy
├── components/                All page sections
├── config/
│   ├── skin.config.js         23 CSS variables
│   ├── site.config.js         Business identity + SEO
│   ├── content.config.js      All maintainable content
│   └── addons.config.js       Feature flags
├── data/suburbs/              20 Gold Coast suburb JSON files
├── lib/motion.js              EC-Core animation variants
└── public/images/             4 electrician photos
```

---

## Suburb SEO Pattern

Each `data/suburbs/[slug].json` file generates:
- A unique URL: `/[slug]`
- A unique `<title>` and `<meta description>`
- A `LocalBusiness` JSON-LD schema with `areaServed`
- A canonical URL
- Unique intro paragraph (not duplicated content)

This is the EZ-Pass pattern applied to Next.js static generation.

---

## Motion System

All animations come from `lib/motion.js` (EC-Core verbatim). Key exports:
- `lineReveal(delay)` — editorial headline clip reveal
- `cardReveal(i)` — staggered card entrance
- `stagger(delay)` / `staggerItem` — list staggering
- `numberPop(delay)` — spring bounce for stats
- `drawLine` — horizontal rule scales in from left
- `fadeUp` / `fadeIn` — general reveals

---

## AGENTS.md

See `AGENTS.md` for AI coding agent instructions.
