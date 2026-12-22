# VELINKIT — Company Website

The central website for **VELINKIT**, an independent software company. It showcases the
products VELINKIT develops, owns and operates, and redirects visitors to each product's own
deployment.

> "Technology That Moves You Forward."

---

## Stack

| Layer      | Choice                                          |
| ---------- | ----------------------------------------------- |
| Framework  | Next.js 16 (App Router, React 19, TypeScript)   |
| Styling    | Tailwind CSS v4                                 |
| Motion     | Framer Motion + CSS transitions                 |
| Icons      | Lucide React                                    |
| Fonts      | `next/font` — Archivo, Instrument Serif, IBM Plex Mono |
| Data       | Static configuration modules (no database required) |
| Database   | PostgreSQL + Drizzle (optional — `/api/health`) |

The site is statically rendered and data-driven. It needs **no paid APIs, no auth, no payment
processing and no backend server**, so it fits comfortably inside Vercel's free Hobby tier.

---

## Project structure

```
src/
  components/
    Navbar.tsx            Sticky nav + mobile drawer
    Footer.tsx            Global footer
    ui.tsx                Button, Reveal, Section, SectionHeading, StatusBadge
    Logo.tsx              Original VELINKIT mark + wordmark
    PageHeader.tsx        Shared interior-page header
    ProductCard.tsx       Product card (routes to real URL when configured)
    ProductBrowser.tsx    Search + category + status filters
    ProductPreview.tsx    Hand-built SVG product previews (never fake screenshots)
    EcosystemDiagram.tsx  Hero "circuit of products" diagram
    ContactForm.tsx       Honest mailto-based contact form
  lib/
    site.ts               Brand, navigation, contact, social config  ← EDIT ME
    products.ts           Product configuration (single source of truth) ← EDIT ME
    updates.ts            Changelog entries                             ← EDIT ME
  app/
    page.tsx              Homepage
    products/page.tsx     Product index
    products/[slug]/page.tsx  Product detail template
    about/  updates/  contact/  privacy/  terms/
    not-found.tsx         Custom 404
    sitemap.ts  robots.ts  icon.svg
```

---

## Configuration — what to change before launching

### 1. Product URLs (`src/lib/products.ts`) — **required**

Each product has a `url` field:

```ts
url: "REPLACE_WITH_RESUME_APP_URL",
```

Replace the placeholder with the real deployment URL, e.g.
`url: "https://resume-builder.vercel.app"`.

Until it is set, the site **detects the placeholder** and never renders a dead link: the card
routes to the product detail page, and the *Open Application* button is disabled with a
visible configuration notice.

Adding a product = appending one object to the `products` array. Cards, filters, the sitemap,
the footer, the mobile menu and the detail pages all update automatically. The layout scales to
20–50 products without component changes.

### 2. Contact + social (`src/lib/site.ts`) — **required for a live site**

```ts
supportEmail:  "REPLACE_WITH_SUPPORT_EMAIL",
generalEmail:  "REPLACE_WITH_GENERAL_EMAIL",
businessEmail: "REPLACE_WITH_BUSINESS_EMAIL",
socials: [ { url: "REPLACE_WITH_INSTAGRAM_URL" }, ... ]
```

Placeholders are rendered as clearly-labelled disabled states (`cfg`) rather than broken links.

### 3. Canonical URL

Set the environment variable for correct canonical / Open Graph / sitemap URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
```

It defaults to `https://velinkit.example` (a reserved placeholder domain) — **set this before
launching**. A custom domain is not required.

---

## Contact form — honest behaviour

There is **no backend form provider** configured, so the form does **not** silently pretend to
send anything:

- With `supportEmail` configured → submitting opens the visitor's own mail application with the
  message pre-filled, and says plainly that nothing was sent from the page.
- Without it → a visible notice explains that no mail backend is configured and exactly which
  file to edit.

Never replace this with a fake success message.

---

## Updates / changelog

`src/lib/updates.ts` ships with `updates: []`. The page renders a designed empty state until a
real entry is added — no announcements are ever fabricated.

```ts
{
  id: "qr-code-studio-launch",
  type: "product-launch",   // product-launch | feature | improvement | fix | company
  title: "VELINKIT QR Code Studio is live",
  summary: "…",
  date: "2026-03-04",
  productId: "qr-code-studio",
}
```

---

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build
```

Apply the optional database schema (used by `/api/health` only):

```bash
npx drizzle-kit push
```

---

## Deploying to Vercel (free Hobby tier)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Next.js** (auto-detected). No custom build settings needed.
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL, e.g. `https://velinkit.vercel.app`
   - `DATABASE_URL` = optional; only needed if you want the Drizzle-backed `/api/health` check.
5. **Deploy.**

Routing is handled by the Next.js App Router, so no `vercel.json` rewrite rules are required
and the site works on the default `*.vercel.app` domain.

---

## SEO

- Unique `title` / `description` + canonical on every page (via `metadata` and `generateMetadata`)
- Open Graph and Twitter cards with a dedicated `public/images/og.jpg`
- `sitemap.xml`, `robots.txt`, `app/icon.svg` favicon
- Semantic landmarks, single `h1` per page, descriptive `alt` text
- Static rendering for fast first paint and minimal layout shift

## Accessibility

- Keyboard-reachable navigation with a skip link and visible focus rings
- `aria-current` active indicators, `aria-pressed` filter chips, labelled form controls
- AA-or-better contrast on the warm paper palette
- `prefers-reduced-motion` respected across all animation (hero diagram pulses included)

---

© 2026 VELINKIT. All rights reserved.
