# Portfolio Site Design Spec

**Date:** 2026-04-01
**Goal:** Personal portfolio for Rafael Bressan, targeting Fly Media Head of Design showcase (2026-04-02)
**Stack:** Astro + Vercel
**Narrative:** Product design depth + venture builder track record

---

## Pages

### Home (Index)

- **Header:** Custom SVG logo (Helvetica Neue letterforms with bottom portions cropped) in the top-left. The SVG reads "bressan" with the distinctive cut effect. Below or beside it, role text ("Product Designer & Venture Builder") in small tracked type.
- **Project Grid:** 2-column grid of project cards. Each card has:
  - Thumbnail placeholder (gray `#f0f0f0` box, replaced with real images later)
  - Project name (14px, medium weight)
  - One-liner + year (11px, `#888`)
- Cards link to individual project pages.
- Hover: subtle opacity shift on the card.
- **Footer:** Location + contact (11px, `#999`).
- **Max width:** 960px, centered.

### Project Page (Dynamic: `/work/[slug]`)

- **Back link:** "← Back" in top-left, links to home.
- **Title block:** Project name (28px, medium), subtitle with role + type + year (13px, `#666`).
- **Two-column layout (desktop):**
  - **Left column (200px):** Stacked labeled sections. Each section has an uppercase tracked label (11px, `#888`) and body text (13px, `#333`, line-height 1.7). Sections:
    - Context: what the project was and why it existed
    - Role: what Rafael did specifically
    - Outcome: results, acquisition, metrics
    - Year
  - **Right column (fluid):** Stacked image placeholders. Gray boxes that will be replaced with project screenshots/mockups.
- **Credits section:** Below the two-column layout, a credits block listing team members by role. Styled like Bocai's project pages: role label (uppercase, tracked, 11px, `#888`) with names underneath (13px, `#333`). Data comes from a `credits` array in frontmatter, each entry having `role` and `name` fields.
- **Responsive:** On mobile (below ~768px), columns stack vertically: title, text sections, images, then credits.

### Projects (Content)

Four projects, each as a Markdown content file in Astro:

1. **Trampolin** — BaaS platform, co-founded with Lucas Perez, acquired by Stone (STNE). Led product design from zero.
2. **QR Capital** — Crypto and ETF platform. Product design for regulated financial products.
3. **Stone Banking** — Open Finance and Account Services squads. Enterprise-scale product design.
4. **InvestTools** — Backoffice platform for investment fund managers. Co-owner and designer.

Content will be written by Rafael after initial build. Structure uses Astro content collections with frontmatter for metadata (title, subtitle, year, role, slug) and Markdown body for narrative sections.

---

## Visual System

### Typography

- **Font:** Helvetica Neue, fallback: Arial, sans-serif
- **Project title:** 28px, font-weight 500, letter-spacing -0.02em
- **Name/header:** 13px, uppercase, letter-spacing 0.05em
- **Labels:** 11px, uppercase, letter-spacing 0.08em, color #888
- **Body:** 13px, regular, line-height 1.7, color #333
- **Meta:** 12px, color #888

### Colors

Pure monochrome, no accent color:
- Black: `#000` (name, titles)
- Dark gray: `#333` (body text)
- Mid gray: `#888` (labels, meta)
- Light gray: `#e0e0e0` (borders, dividers)
- Near-white: `#f0f0f0` (image placeholders, backgrounds)
- White: `#fff` (page background)

### Spacing

- Page padding: 48px (desktop), 24px (mobile)
- Section gap: 40px
- Grid gap: 32px (home), 40px (project page columns)
- Max content width: 960px

### Interactions

- Links: underline on hover
- Project cards: subtle opacity shift on hover
- No page transitions, no animations

---

## Technical Architecture

### Stack

- **Astro** — static site generator, content collections for projects
- **Vercel** — deployment, already configured
- **CSS** — plain CSS (no Tailwind, no preprocessor). Minimal enough to not need tooling.
- **No JavaScript** — pure static HTML/CSS output. Astro handles templating at build time.

### File Structure

```
bressan-portfolio/
├── src/
│   ├── layouts/
│   │   └── Base.astro          # HTML shell, meta tags, global CSS
│   ├── pages/
│   │   ├── index.astro         # Home with project grid
│   │   └── work/
│   │       └── [slug].astro    # Dynamic project page
│   ├── content/
│   │   └── work/
│   │       ├── trampolin.md
│   │       ├── qr-capital.md
│   │       ├── stone-banking.md
│   │       └── investtools.md
│   └── styles/
│       └── global.css          # All styles in one file
├── public/
│   └── images/
│       └── work/               # Project images (added later)
├── astro.config.mjs
└── package.json
```

### Content Collection Schema

Each project `.md` file frontmatter:

```yaml
title: "Trampolin"
subtitle: "BaaS platform, acquired by Stone"
year: 2021
role: "Co-founder & Head of Design"
outcome: "Acquired by Stone (NASDAQ: STNE)"
slug: "trampolin"
thumbnail: "/images/work/trampolin/thumb.jpg"  # optional, placeholder if missing
images:                                          # optional, gallery on project page
  - "/images/work/trampolin/01.jpg"
  - "/images/work/trampolin/02.jpg"
credits:                                         # optional, team credits
  - role: "Creative Direction"
    name: "Rafael Bressan"
  - role: "Engineering"
    name: "Lucas Pérez"
```

Body content is free-form Markdown rendered below the two-column metadata section. The left column reads directly from frontmatter fields: `subtitle` for Context, `role` for Role, `outcome` for Outcome, `year` for Year.

### Responsive Breakpoints

- Desktop: > 768px (two-column grid on home, two-column split on project)
- Mobile: <= 768px (single column, stacked layout)

### SEO

- **Meta tags:** Title, description, and Open Graph tags on every page. Home page: "Rafael Bressan — Product Designer & Venture Builder". Project pages: "[Project Name] — Rafael Bressan".
- **Open Graph images:** Auto-generated or static OG image per page for link previews.
- **Semantic HTML:** Proper heading hierarchy (h1 for page title, h2 for sections). `<main>`, `<article>`, `<nav>`, `<footer>` landmarks.
- **Sitemap:** Auto-generated via Astro's `@astrojs/sitemap` integration.
- **robots.txt:** Allow all crawling.
- **Canonical URLs:** Set on every page.
- **Performance:** Static HTML with no JS bundle = fast Core Web Vitals by default. Lazy-load project images when added.

### Logo

- Custom SVG (`logo.svg`) in `public/` directory. Helvetica Neue letterforms spelling "bressan" with bottom portions cropped for a distinctive cut effect.
- Used in header on all pages. Inline SVG for crisp rendering and color control.
- Links to home page.

---

## Scope for Tonight

**In scope:**
- Astro project scaffolding
- Base layout with Helvetica, global CSS
- Home page with project grid (placeholder thumbnails)
- Project page template with two-column layout
- Four project content files with frontmatter (body text placeholder for Rafael to fill)
- Vercel deployment config
- Responsive mobile layout
- SEO: meta tags, OG tags, sitemap, robots.txt, semantic HTML, canonical URLs
- Logo SVG integration in header

**Out of scope:**
- Real project images (Rafael adds later)
- Written case study narratives (Rafael writes later)
- About page
- Analytics
- Dark mode
- Contact form
