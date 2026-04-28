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

The suburb pages exist **purely for Google SEO**. Real visitors land on them from search — they are not navigated to from within the site. Do not add links to suburb pages from the homepage or nav. The homepage just says "We cover the whole Gold Coast" — that's enough for human visitors.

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

---

## Change History

A record of decisions made and things the owner explicitly does not want. Read this before suggesting or making changes.

---

### No pricing displayed anywhere

**What:** All `priceFrom` values in `config/content.config.js` are set to `null`. No prices appear on the homepage services section or the suburb page services list.

**Why:** The owner doesn't want to show prices. It's a lead generation site — the goal is to get people to call or fill in the form, not self-qualify on price.

**Rule:** Do not add prices back. Do not surface `priceFrom` in any component even if a future content update populates the field.

---

### No suburb list on the homepage

**What:** The `SuburbGrid` component is not rendered on the homepage. It still exists in `components/` but is not imported in `app/page.js`.

**Why:** The suburb pages exist for Google SEO only — so that people searching "electrician Robina" etc. find the site. Listing all suburbs on the homepage is redundant for human visitors and clutters the page. The homepage just says "We cover the whole Gold Coast" and that's sufficient.

**Rule:** Do not add suburb navigation, suburb grids, or suburb links back to the homepage. Do not link to suburb pages from the main nav either.

---

### Suburb page layout: contact form comes before SEO content

**What:** On `app/[suburb]/page.js` the order is: hero → services list → contact form → *then* the "About this area" intro block.

**Why:** When someone lands on a suburb page from Google, we want them to call or fill in the form — not read generic area copy. The "About this area" section exists purely to give Google unique content per suburb. Once a visitor lands, we want the hooks (phone, form) front and centre. The SEO copy sits below the fold where Google can still index it but it's not the first thing a real visitor sees.

**Rule:** Keep the "About this area" / intro section at the bottom of suburb pages, after the contact form. Do not move it back up.

---

### Hero subheading text contrast

**What:** `--color-text-muted` in `styles/globals.css` was changed from `#808080` to `#c0c0c0`.

**Why:** The original grey was too dark to read against the near-black (`#0A0A0A`) background, particularly on the hero subheading ("Fast, licensed electrical — across the Gold Coast...").

**Rule:** Keep muted text at `#c0c0c0` or lighter. Do not drop it back below `#999` or it becomes unreadable on the dark background.

---

### Hero top padding reduced on mobile

**What:** `.hero` in `components/Hero.module.css` now has `padding: 24px 0 40px` on mobile, with the original `60px 0 80px` only applying at `min-width: 768px`.

**Why:** The original padding pushed the "Gold Coast · Licensed & Insured" eyebrow too far down the screen on mobile, wasting viewport space above the headline.

---

### Section divider lines: no horizontal padding

**What:** The `Divider` component in `app/page.js` had `padding: '0 24px'` removed. It now uses `padding: '0'`.

**Why:** On mobile the horizontal padding was making the divider lines appear with a large gap on either side, looking like a short dash rather than a full-width separator.

---

### Contact email

**What:** `email` in `config/content.config.js` is set to `stirpie@outlook.com`.

**Why:** Owner's actual email for this demo. Update per client on deployment.

---

### Admin save message: clarified to set correct expectations

**What:** The success message after saving in the admin dashboard was changed from `"Saved! Your site will update within 60 seconds."` to `"Committed to GitHub. Your site is rebuilding now — changes will be live in about 60 seconds. Don't refresh this page yet."`

**Why:** The old message implied the site was already updated. In reality, Vercel still needs to detect the GitHub commit and finish a full build (~60 seconds). Clients were opening their site immediately, seeing old content, and thinking the save had failed. The new message sets the right expectation upfront.

---

### Admin PIN: brute-force lockout added

**What:** `app/api/admin/check-pin/route.js` now tracks failed attempts in memory. After 5 wrong PINs it locks the endpoint for 15 minutes. Remaining attempts and lockout time are shown in the error message.

**Why:** The check-pin route previously had no rate limiting. A 4-digit PIN has only 10,000 combinations — a simple script could crack it in seconds with no limit on attempts. The lockout makes brute-force attacks impractical without adding complexity for legitimate users (who will never hit 5 wrong attempts accidentally).

**Note:** The counter resets on server restart. This is acceptable for Vercel — it's not a banking app. If stronger security is needed later, move to Redis-backed rate limiting.

---

### Admin save: content validation before GitHub commit

**What:** `app/api/admin/save/route.js` now validates that the incoming content object exists, is a plain object (not null or an array), and contains all required keys (`phone`, `phoneDisplay`, `email`, `hours`, `services`, `testimonials`, `faq`, `badges`) before committing anything to GitHub.

**Why:** A null or malformed payload would previously be committed as a broken `content.config.js`, causing Vercel's build to fail and taking the live site down with no automatic rollback. The validation returns a clear 400 error instead, so the admin UI can surface it and the site stays up.
