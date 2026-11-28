# Gallery Ma 間 — Architecture as Interval

A single-page showcase website for **Gallery Ma (間)**, an art-gallery interior
architecture project by **Saad Eddine Boutriaa** (3 DE AI G2 — 2026).

> MA / 間 explores the relationship between space, light and human perception.
> Built on the Japanese concept of *ma*, the project shapes an architecture
> where solids and voids dialogue to create spatial sequences — an artistic and
> cultural place where architecture becomes a true medium of expression and
> experience.

## What's inside

| Section | Content |
| --- | --- |
| Hero | Project title, 間 kanji, entrance render, key figures (290 m² RDC · 94 m² mezzanine) |
| 01 · Concept | The interval, solids & voids, the sequence — with the project photos |
| 02 · Materials | The 7 materials & surfaces (Cosentino, Marazzi, Brickstone, Zellige, Alfa Wood, BEHR, terrazzo) with colour chart and mood board |
| 03 · Programme | Functional programme tables — ground floor (9 spaces) and mezzanine (2 spaces) |
| 04 · References | Renzo Piano — La Menil Collection · Tadao Ando — Church of the Light |
| 05 · Drawings | Plans & sections at 1/50 with click-to-zoom lightbox |

All images were extracted from the original project boards
(`gallery ma projet final.pdf`, `kmela.pdf`).

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** + shadcn/ui components
- **Framer Motion** scroll reveals, **lucide-react** icons
- Google fonts: Cormorant Garamond (display), Noto Serif JP (間), Geist (body)

## Run locally

```bash
bun install       # or: npm install
bun run dev       # or: npm run dev  → http://localhost:3000
```

## Put the code on GitHub

```bash
git init
git add .
git commit -m "Gallery Ma 間 — website"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

Then update `GITHUB_URL` in `src/lib/gallery-data.ts` with your real
repository URL so the nav / hero / footer links point to it.

## Deploy

### Option A — GitHub Pages (included workflow)

The repo ships with `.github/workflows/deploy-pages.yml`, which builds a pure
static export (`STATIC_EXPORT=true` → `next build` with `output: "export"`)
and publishes it to GitHub Pages.

1. Push the project to GitHub (see above).
2. In your repository: **Settings → Pages → Build and deployment → Source =
   GitHub Actions**.
3. Push to `main` (or run the workflow manually). The site appears at
   `https://<your-user>.github.io/<your-repo>/`.

The workflow automatically sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` so all
assets resolve under the project sub-path. If you deploy to a **user site**
(`<user>.github.io`) or a **custom domain**, remove the
`NEXT_PUBLIC_BASE_PATH` line from the workflow.

### Option B — Vercel / any Node host

Import the repository on [vercel.com](https://vercel.com) — zero config, it
detects Next.js automatically. No base path needed.

## Project structure

```
src/
  app/
    layout.tsx          # fonts, metadata
    page.tsx            # assembles the single page
    globals.css         # design tokens (cream / ink / brick palette)
  components/
    site/
      nav.tsx           # fixed nav with GitHub link
      hero.tsx          # MA 間 hero + stats
      concept.tsx       # 01 the interval
      materials.tsx     # 02 materials & surfaces
      programme.tsx     # 03 functional programme tables
      references.tsx    # 04 Menil Collection + Church of the Light
      drawings.tsx      # 05 plans & sections lightbox
      footer.tsx        # dark footer
      reveal.tsx        # framer-motion helpers
  lib/
    gallery-data.ts     # ALL site content (edit texts here)
public/images/          # plans, sections, renders, material boards
```

---

© 2026 Saad Eddine Boutriaa — interior architecture project.
References: Renzo Piano (La Menil Collection), Tadao Ando (Church of the Light).
