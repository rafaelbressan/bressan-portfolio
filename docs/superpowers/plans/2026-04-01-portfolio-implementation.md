# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Rafael Bressan's portfolio site for the Fly Media Head of Design showcase on 2026-04-02.

**Architecture:** Astro static site with content collections for project case studies. Plain CSS, no JS runtime. Deployed to Vercel. SEO via meta tags, OG, sitemap, semantic HTML.

**Tech Stack:** Astro 5+, @astrojs/sitemap, Vercel, plain CSS, Zod (via Astro)

---

## File Structure

```
bressan-portfolio/
├── src/
│   ├── content.config.ts         # Content collection definition
│   ├── layouts/
│   │   └── Base.astro            # HTML shell, meta, global CSS import
│   ├── pages/
│   │   ├── index.astro           # Home: logo + project grid
│   │   └── work/
│   │       └── [id].astro        # Dynamic project page
│   ├── content/
│   │   └── work/
│   │       ├── trampolin.md
│   │       ├── qr-capital.md
│   │       ├── stone-banking.md
│   │       └── investtools.md
│   └── styles/
│       └── global.css            # All styles
├── public/
│   ├── logo.svg                  # Bressan logo
│   ├── robots.txt
│   └── images/
│       └── work/                 # Project images (added later by Rafael)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

### Task 1: Scaffold Astro project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `public/robots.txt`
- Copy: `refs/logo.svg` → `public/logo.svg`

- [ ] **Step 1: Initialize Astro project**

```bash
cd /home/rafaelbressan/workspace/bressan-portfolio
npm create astro@latest . -- --template minimal --no-install --no-git --typescript strict
```

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install @astrojs/sitemap
```

- [ ] **Step 3: Configure Astro with sitemap and site URL**

Replace `astro.config.mjs` with:

```javascript
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bressan.design',
  integrations: [sitemap()],
});
```

Note: Replace `bressan.design` with Rafael's actual domain if different.

- [ ] **Step 4: Create robots.txt**

Create `public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://bressan.design/sitemap-index.xml
```

- [ ] **Step 5: Copy logo to public**

```bash
cp refs/logo.svg public/logo.svg
```

- [ ] **Step 6: Verify dev server starts**

```bash
npm run dev
```

Expected: Dev server starts on `http://localhost:4321` with the default Astro page.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json public/logo.svg public/robots.txt src/
git commit -m "feat: scaffold Astro project with sitemap integration"
```

---

### Task 2: Global CSS and Base layout

**Files:**
- Create: `src/styles/global.css`
- Create: `src/layouts/Base.astro`

- [ ] **Step 1: Create global.css**

Create `src/styles/global.css`:

```css
/* Reset */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Base */
html {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #000;
  background: #fff;
}

body {
  max-width: 960px;
  margin: 0 auto;
  padding: 48px;
}

a {
  color: inherit;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Typography */
.label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #888;
}

.body-text {
  font-size: 13px;
  line-height: 1.7;
  color: #333;
}

.meta {
  font-size: 12px;
  color: #888;
}

/* Header */
.site-header {
  margin-bottom: 80px;
}

.site-logo {
  width: 120px;
  height: auto;
  margin-bottom: 4px;
}

.site-role {
  font-size: 13px;
  color: #666;
}

/* Footer */
.site-footer {
  margin-top: 80px;
  font-size: 11px;
  color: #999;
}

/* Project Grid (Home) */
.project-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.project-card {
  display: block;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
}

.project-card:hover {
  opacity: 0.7;
  text-decoration: none;
}

.project-thumb {
  background: #f0f0f0;
  aspect-ratio: 16 / 10;
  margin-bottom: 10px;
  overflow: hidden;
}

.project-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-card h2 {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 2px;
}

.project-card .meta {
  font-size: 11px;
  color: #888;
}

/* Project Page */
.project-back {
  font-size: 11px;
  color: #888;
  display: inline-block;
  margin-bottom: 32px;
}

.project-title {
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.project-subtitle {
  font-size: 13px;
  color: #666;
  margin-bottom: 48px;
}

.project-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 40px;
}

.project-meta-section {
  margin-bottom: 32px;
}

.project-meta-section .label {
  margin-bottom: 8px;
}

.project-images {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.project-image-placeholder {
  background: #f0f0f0;
  aspect-ratio: 16 / 10;
}

.project-image-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Credits */
.project-credits {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid #e0e0e0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 24px;
}

.credit-item .label {
  margin-bottom: 4px;
}

.credit-item .body-text {
  font-size: 13px;
}

/* Project Body Content */
.project-body {
  margin-top: 48px;
  max-width: 520px;
}

.project-body p {
  font-size: 14px;
  line-height: 1.7;
  color: #333;
  margin-bottom: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  body {
    padding: 24px;
  }

  .project-grid {
    grid-template-columns: 1fr;
  }

  .project-layout {
    grid-template-columns: 1fr;
  }

  .project-credits {
    grid-template-columns: 1fr 1fr;
  }
}
```

- [ ] **Step 2: Create Base.astro layout**

Create `src/layouts/Base.astro`:

```astro
---
interface Props {
  title: string;
  description?: string;
}

const { title, description = 'Rafael Bressan — Product Designer & Venture Builder' } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalURL} />

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonicalURL} />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </head>
  <body>
    <header class="site-header">
      <nav>
        <a href="/" aria-label="Home">
          <svg class="site-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 672.88 97.8" fill="currentColor">
            <path d="M24.79,82.21c0-8.87,2.04-15.89,6.11-21.05,4.07-5.16,9.57-7.75,16.5-7.75s12.06,2.61,16.13,7.84c4.07,5.23,6.11,12.15,6.11,20.78,0,6.11-.96,11.35-2.84,15.77h27.22c1.12-4.9,1.68-10.22,1.68-15.96,0-13.98-3.59-25.52-10.75-34.63-7.17-9.11-17.01-13.67-29.53-13.67s-22.42,4.56-29.71,13.67V0H0v97.8h27.48c-1.78-4.34-2.68-9.53-2.68-15.59Z"/>
            <path d="M137.82,86.77c0-9.11,2.01-16.38,6.02-21.78,4.01-5.41,10.27-8.11,18.77-8.11,3.04,0,6.38.36,10.03,1.09v-23.88c-2.55-.36-4.44-.55-5.65-.55-14.1,0-24.24,6.5-30.44,19.5v-17.32h-24.61v62.07h25.88v-11.03Z"/>
            <path d="M201.63,89.32h67.45v-2.55c0-16.53-4.19-29.62-12.58-39.28-8.38-9.66-19.69-14.49-33.91-14.49s-25.03,4.74-33.91,14.22c-8.87,9.48-13.31,21.51-13.31,36.09,0,5.19.55,10.02,1.63,14.5h25.57c-.59-2.54-.91-5.37-.96-8.48ZM208.37,57.42c3.77-3.77,8.51-5.65,14.22-5.65,6.08,0,10.82,1.97,14.22,5.92,3.4,3.95,5.41,9.02,6.02,15.22h-41.2c.73-6.56,2.98-11.73,6.75-15.49Z"/>
            <path d="M364.06,89.69c-1.58-3.16-3.4-5.68-5.47-7.56-2.07-1.88-4.98-3.59-8.75-5.1-3.77-1.52-6.96-2.61-9.57-3.28-2.61-.67-6.11-1.43-10.48-2.28-.61-.12-1.58-.3-2.92-.55-7.53-1.58-12.76-3.04-15.68-4.38-2.92-1.34-4.38-3.71-4.38-7.11,0-2.92,1.28-5.2,3.83-6.84,2.55-1.64,6.14-2.46,10.76-2.46,5.47,0,9.63.97,12.49,2.92,2.86,1.95,4.65,5.29,5.38,10.03h24.06c-.36-10.33-4.31-17.93-11.85-22.79-7.54-4.86-17.2-7.29-28.98-7.29-13.12,0-23.27,2.49-30.44,7.47-7.17,4.98-10.76,12.09-10.76,21.33,0,2.43.21,4.68.64,6.74.42,2.07,1.21,3.92,2.37,5.56,1.15,1.64,2.22,3.07,3.19,4.28.97,1.22,2.46,2.34,4.47,3.37,2,1.03,3.61,1.88,4.83,2.55,1.22.67,3.13,1.37,5.74,2.1,2.61.73,4.5,1.24,5.65,1.55,1.15.3,3.19.76,6.11,1.37,2.92.61,4.8,1.03,5.65,1.28.37.12.85.24,1.46.36,7.53,1.7,12.7,3.28,15.49,4.74,1.06.55,1.91,1.25,2.57,2.1h26.82c-.28-2.99-1.03-5.7-2.24-8.12Z"/>
            <path d="M461.96,89.69c-1.58-3.16-3.4-5.68-5.47-7.56-2.07-1.88-4.98-3.59-8.75-5.1-3.77-1.52-6.96-2.61-9.57-3.28-2.61-.67-6.11-1.43-10.48-2.28-.61-.12-1.58-.3-2.92-.55-7.53-1.58-12.76-3.04-15.68-4.38-2.92-1.34-4.38-3.71-4.38-7.11,0-2.92,1.28-5.2,3.83-6.84,2.55-1.64,6.14-2.46,10.76-2.46,5.47,0,9.63.97,12.49,2.92,2.86,1.95,4.65,5.29,5.38,10.03h24.06c-.36-10.33-4.31-17.93-11.85-22.79-7.54-4.86-17.2-7.29-28.98-7.29-13.12,0-23.27,2.49-30.44,7.47-7.17,4.98-10.76,12.09-10.76,21.33,0,2.43.21,4.68.64,6.74.42,2.07,1.21,3.92,2.37,5.56,1.15,1.64,2.22,3.07,3.19,4.28.97,1.22,2.46,2.34,4.47,3.37,2,1.03,3.61,1.88,4.83,2.55s3.13,1.37,5.74,2.1c2.61.73,4.5,1.24,5.65,1.55,1.15.3,3.19.76,6.11,1.37,2.92.61,4.8,1.03,5.65,1.28.37.12.85.24,1.46.36,7.53,1.7,12.7,3.28,15.49,4.74,1.06.55,1.91,1.25,2.57,2.1h26.82c-.28-2.99-1.03-5.7-2.24-8.12Z"/>
            <path d="M505.71,93.51c2.31-1.82,7.29-3.34,14.95-4.56,9.11-1.46,15.19-3.1,18.23-4.92v10.57c0,1.11-.08,2.17-.2,3.2h25.18v-34.18c0-20.42-13.67-30.62-41.01-30.62s-42.11,10.57-43.57,31.72h24.24c.85-5.35,2.67-9.08,5.47-11.21,2.8-2.13,7.17-3.19,13.12-3.19,11.3,0,16.95,4.19,16.95,12.58,0,3.65-1.55,6.14-4.65,7.47-3.1,1.34-9.21,2.61-18.32,3.83-4.13.49-7.35.94-9.66,1.37-2.31.43-5.35,1.06-9.11,1.92-3.77.85-6.71,1.94-8.84,3.28-2.13,1.34-4.38,3.04-6.75,5.1-2.37,2.07-4.07,4.62-5.1,7.66-.45,1.33-.79,2.77-1.04,4.29h27.04c.67-1.66,1.69-3.09,3.08-4.29Z"/>
            <path d="M610.18,79.3c0-16.53,6.81-24.79,20.42-24.79,6.32,0,10.57,1.73,12.76,5.19,2.19,3.46,3.28,8.54,3.28,15.22v22.88h26.25v-30.9c0-10.82-2.92-19.14-8.75-24.97-5.83-5.83-13.79-8.75-23.88-8.75-13,0-23.39,5.23-31.17,15.68v-13.12h-24.61v62.07h25.7v-18.51Z"/>
          </svg>
        </a>
        <div class="site-role">Product Designer & Venture Builder</div>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      Rio de Janeiro — rafaelbressan@email.com
    </footer>
  </body>
</html>

<style is:global>
  @import '../styles/global.css';
</style>
```

- [ ] **Step 3: Update index.astro to use Base layout**

Replace `src/pages/index.astro` with:

```astro
---
import Base from '../layouts/Base.astro';
---

<Base title="Rafael Bressan — Product Designer & Venture Builder">
  <p class="body-text">Portfolio coming soon.</p>
</Base>
```

- [ ] **Step 4: Verify in browser**

```bash
npm run dev
```

Expected: Page at `http://localhost:4321` shows the logo, role text, "Portfolio coming soon.", and footer. Helvetica Neue typography, clean whitespace.

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css src/layouts/Base.astro src/pages/index.astro
git commit -m "feat: add global CSS and Base layout with SEO meta tags"
```

---

### Task 3: Content collection and project data

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/work/trampolin.md`
- Create: `src/content/work/qr-capital.md`
- Create: `src/content/work/stone-banking.md`
- Create: `src/content/work/investtools.md`

- [ ] **Step 1: Define the work collection**

Create `src/content.config.ts`:

```typescript
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    year: z.number(),
    role: z.string(),
    outcome: z.string(),
    order: z.number(),
    thumbnail: z.string().optional(),
    images: z.array(z.string()).optional(),
    credits: z
      .array(
        z.object({
          role: z.string(),
          name: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { work };
```

- [ ] **Step 2: Create trampolin.md**

Create `src/content/work/trampolin.md`:

```markdown
---
title: "Trampolin"
subtitle: "BaaS platform, acquired by Stone"
year: 2021
role: "Co-founder & Head of Design"
outcome: "Acquired by Stone (NASDAQ: STNE)"
order: 1
credits:
  - role: "Design"
    name: "Rafael Bressan"
  - role: "Engineering"
    name: "Lucas Pérez"
---

Case study content to be written.
```

- [ ] **Step 3: Create qr-capital.md**

Create `src/content/work/qr-capital.md`:

```markdown
---
title: "QR Capital"
subtitle: "Crypto & ETF platform"
year: 2020
role: "Product Designer"
outcome: "Launched Brazil's first crypto ETF platform"
order: 2
credits:
  - role: "Product Design"
    name: "Rafael Bressan"
---

Case study content to be written.
```

- [ ] **Step 4: Create stone-banking.md**

Create `src/content/work/stone-banking.md`:

```markdown
---
title: "Stone Banking"
subtitle: "Open Finance & Account Services"
year: 2023
role: "Specialist Product Designer"
outcome: "Scaled Open Finance and account services for Stone's banking vertical"
order: 3
credits:
  - role: "Product Design"
    name: "Rafael Bressan"
---

Case study content to be written.
```

- [ ] **Step 5: Create investtools.md**

Create `src/content/work/investtools.md`:

```markdown
---
title: "InvestTools"
subtitle: "Backoffice for fund managers"
year: 2019
role: "Co-owner & Product Designer"
outcome: "Operating platform serving investment fund managers in Brazil"
order: 4
credits:
  - role: "Design & Strategy"
    name: "Rafael Bressan"
---

Case study content to be written.
```

- [ ] **Step 6: Verify collection loads**

```bash
npm run dev
```

Expected: Dev server starts without content collection errors.

- [ ] **Step 7: Commit**

```bash
git add src/content.config.ts src/content/work/
git commit -m "feat: add work content collection with four project entries"
```

---

### Task 4: Home page with project grid

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Build the home page**

Replace `src/pages/index.astro` with:

```astro
---
import Base from '../layouts/Base.astro';
import { getCollection } from 'astro:content';

const projects = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
---

<Base title="Rafael Bressan — Product Designer & Venture Builder">
  <section class="project-grid">
    {projects.map((project) => (
      <a href={`/work/${project.id}`} class="project-card">
        <div class="project-thumb">
          {project.data.thumbnail && (
            <img src={project.data.thumbnail} alt={project.data.title} loading="lazy" />
          )}
        </div>
        <h2>{project.data.title}</h2>
        <span class="meta">{project.data.subtitle} — {project.data.year}</span>
      </a>
    ))}
  </section>
</Base>
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```

Expected: Home page shows a 2-column grid with 4 project cards. Each card has a gray placeholder box (no thumbnails yet), project name, and subtitle with year. Cards are clickable (links to `/work/[id]`, which will 404 until Task 5).

- [ ] **Step 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: add home page with project grid"
```

---

### Task 5: Project page with two-column layout and credits

**Files:**
- Create: `src/pages/work/[id].astro`

- [ ] **Step 1: Create the dynamic project page**

Create `src/pages/work/[id].astro`:

```astro
---
import Base from '../../layouts/Base.astro';
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const projects = await getCollection('work');
  return projects.map((project) => ({
    params: { id: project.id },
    props: { project },
  }));
}

const { project } = Astro.props;
const { Content } = await render(project);
const { title, subtitle, role, outcome, year, images, credits } = project.data;
---

<Base title={`${title} — Rafael Bressan`} description={subtitle}>
  <a href="/" class="project-back">← Back</a>

  <h1 class="project-title">{title}</h1>
  <p class="project-subtitle">{subtitle} · {role} · {year}</p>

  <div class="project-layout">
    <div class="project-meta">
      <div class="project-meta-section">
        <div class="label">Context</div>
        <div class="body-text">{subtitle}</div>
      </div>
      <div class="project-meta-section">
        <div class="label">Role</div>
        <div class="body-text">{role}</div>
      </div>
      <div class="project-meta-section">
        <div class="label">Outcome</div>
        <div class="body-text">{outcome}</div>
      </div>
      <div class="project-meta-section">
        <div class="label">Year</div>
        <div class="body-text">{year}</div>
      </div>
    </div>

    <div class="project-images">
      {images && images.length > 0 ? (
        images.map((src) => (
          <div class="project-image-placeholder">
            <img src={src} alt={`${title} project image`} loading="lazy" />
          </div>
        ))
      ) : (
        <>
          <div class="project-image-placeholder" />
          <div class="project-image-placeholder" />
          <div class="project-image-placeholder" />
        </>
      )}
    </div>
  </div>

  <article class="project-body">
    <Content />
  </article>

  {credits && credits.length > 0 && (
    <section class="project-credits">
      {credits.map((credit) => (
        <div class="credit-item">
          <div class="label">{credit.role}</div>
          <div class="body-text">{credit.name}</div>
        </div>
      ))}
    </section>
  )}
</Base>
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```

Expected: Click any project on the home page. Project page shows:
- Back link at top
- Title, subtitle line
- Two-column layout: metadata labels on left, gray placeholder images on right
- Credits section at the bottom with role/name pairs
- "Case study content to be written." text in the body section

- [ ] **Step 3: Test all four project pages**

Visit each URL manually:
- `http://localhost:4321/work/trampolin`
- `http://localhost:4321/work/qr-capital`
- `http://localhost:4321/work/stone-banking`
- `http://localhost:4321/work/investtools`

Expected: All four render without errors, each showing its own frontmatter data.

- [ ] **Step 4: Commit**

```bash
git add src/pages/work/
git commit -m "feat: add project page with two-column layout and credits"
```

---

### Task 6: Responsive layout and mobile testing

**Files:**
- Modify: `src/styles/global.css` (already has media query, verify it works)

- [ ] **Step 1: Test responsive behavior in browser**

Open dev tools, toggle device toolbar. Check at 375px width (mobile):
- Home: grid collapses to single column
- Project page: two-column layout stacks vertically
- Credits: 2-column grid on mobile
- Padding reduces to 24px

- [ ] **Step 2: Fix any responsive issues found**

If the layout breaks, adjust the media query in `src/styles/global.css`. The existing `@media (max-width: 768px)` block should handle it. If not, adjust breakpoints or add fixes.

- [ ] **Step 3: Commit (only if changes were needed)**

```bash
git add src/styles/global.css
git commit -m "fix: responsive layout adjustments"
```

---

### Task 7: Build verification and deploy

**Files:**
- Modify: `astro.config.mjs` (if site URL needs updating)

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: Build succeeds. Output in `dist/` includes:
- `index.html`
- `work/trampolin/index.html`
- `work/qr-capital/index.html`
- `work/stone-banking/index.html`
- `work/investtools/index.html`
- `sitemap-index.xml`
- `sitemap-0.xml`
- `robots.txt`
- `logo.svg`

- [ ] **Step 2: Preview the build**

```bash
npm run preview
```

Expected: Site works at `http://localhost:4321`. All pages load, links work, images placeholders render.

- [ ] **Step 3: Verify SEO output**

Check `dist/index.html` for:
- `<title>` tag
- `<meta name="description">` tag
- `<meta property="og:title">` tag
- `<link rel="canonical">` tag

Check `dist/sitemap-0.xml` lists all pages.

- [ ] **Step 4: Deploy to Vercel**

```bash
vercel --prod
```

If not linked yet:

```bash
vercel link
vercel --prod
```

- [ ] **Step 5: Commit any final adjustments**

```bash
git add -A
git commit -m "chore: build verification and deploy config"
```

---

## Summary

| Task | What it produces | Est. |
|------|-----------------|------|
| 1 | Astro scaffold, sitemap, robots.txt, logo | 5 min |
| 2 | Global CSS, Base layout, SEO meta | 5 min |
| 3 | Content collection schema, 4 project files | 5 min |
| 4 | Home page with project grid | 3 min |
| 5 | Project page with two-column layout + credits | 5 min |
| 6 | Responsive verification | 3 min |
| 7 | Build, verify SEO, deploy to Vercel | 5 min |
