# Grandeur Engineering Works — Precision Engineering & Industrial Packaging

Mobile-first B2B landing page for **Grandeur Engineering Works** (Coimbatore, Tamil Nadu), showcasing industrial packaging, plywood crates, EV auto export packing, precision CNC machining, custom fabrication, and an end-to-end interactive **RFQ (Request for Quotation)** workflow.

- **Live URL:** [https://www.grandeurengineeringworks.in](https://www.grandeurengineeringworks.in)
- **Canonical / Sitemap Origin:** `https://grandeurengineeringworks.in`

---

## Tech Stack & Architecture

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | **Astro 7** (`astro ^7.5.2`) | Hybrid static/server output (`output: 'static'` in `astro.config.mjs`) |
| Landing Page | `src/pages/index.astro` | Statically prerendered HTML with Astro `<Image />` WebP optimization |
| RFQ API Route | `src/pages/api/rfq.ts` | Server-side Vercel function (`export const prerender = false`) |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite ^4.3.5`) | Custom `@theme` tokens, dot-grid drafting backgrounds, neo-industrial shadows |
| Deployment Adapter | `@astrojs/vercel ^12.0.3` | Outputs static assets + serverless `/api/rfq` handler |
| Analytics | `@vercel/analytics ^2.0.1` | Loaded via `<Analytics />` in `src/layouts/Layout.astro` |
| Email Automation | **Resend SDK** (`resend ^6.51.2`) | Sends formatted HTML + plain-text RFQ notifications with file attachments |
| SEO & Discovery | `@astrojs/sitemap ^3.7.8` | Auto-generates `sitemap-index.xml` (excludes `/api/*`), paired with `public/robots.txt` and `LocalBusiness` JSON-LD |
| Runtime | **Node.js >= 22.23.4** | Uses `pnpm` lockfile (`pnpm-lock.yaml`); `npm` scripts work as well |

---

## Key Features

- **Warm Drafting Paper Neo-Industrial Design System:** Cohesive B2B identity pairing Warm Drafting Paper (`#F7F6F2`), Kraft Beige (`#E5DFD5`), Deep Navy (`#0B2545`), Steel Blue (`#1D6FA5`), and Charcoal borders (`2px solid #2B3440`, `4px 4px 0px #0B2545`). Typography uses **Space Grotesk** (headings), **Inter** (body), and **JetBrains Mono** (technical labels).
- **Static 4-Pillar Discipline Bar & Trust Metrics Strip:** Clean static industrial bar (`MACHINING`, `MANUFACTURING`, `FABRICATION`, `PACKING SOLUTIONS`) and a high-contrast dark-navy 4-stat authority band (`12-Step`, `6+`, `100%`, `Export`) positioned above the RFQ section.
- **EV Auto Safe Packing Showcase (`FIG. 02`):** Full-width brochure showcase highlighting safe domestic & export shipping, with a mobile-only horizontal swipe container (`Swipe to inspect all 5 steps →`) and a native `<dialog>` click-to-zoom lightbox whose high-resolution WebP image (`quality: 84`, `1440px–2688px`) is deferred until opened.
- **Interactive RFQ Workflow:**
  - Capability-to-RFQ dropdown prefill (`data-rfq-product`) and `?product=` query parameter support.
  - Dynamic WhatsApp fallback links that append the selected product/application to the greeting message.
  - `multipart/form-data` file upload supporting `.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.step`, `.stp`, `.iges`, `.igs`, `.dwg`, `.dxf`, and `.zip` up to **4 MB**, with `dragenter`/`dragover`/`dragleave`/`drop` highlight states.
  - Hidden `website` honeypot spam trap, client & server validation, HTML escaping against injection, `replyTo` set to the sender's email, and unique **`GEW-YYYYMMDD-XXXX`** quote reference IDs.
- **Accessibility & Motion Discipline:** Skip-to-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<figure>`, `<dialog>`, `<footer>`), per-field `aria-invalid` / `aria-describedby` inline error messages, `aria-live="polite"` status banner, `Escape`-key mobile drawer close with focus return, `16px` mobile inputs to prevent iOS Safari auto-zoom, `<noscript>` reveal fallback, and full `prefers-reduced-motion` support.

---

## Project Structure

```text
grandeur-engineering/
├── astro.config.mjs                # Site origin, @tailwindcss/vite, @astrojs/vercel, @astrojs/sitemap
├── package.json                    # Scripts and dependencies
├── pnpm-lock.yaml                  # Lockfile (pnpm)
├── tsconfig.json                   # Strict Astro TypeScript config
├── vercel.json                     # Security response headers
├── .env.example                    # Template for required server-side environment variables
├── public/
│   ├── google1e0ee9ae906bad5d.html # Google Search Console verification file
│   ├── logo.png                    # Brand logo used for favicon, apple-touch-icon, and og:image
│   └── robots.txt                  # Crawler directives and sitemap reference
└── src/
    ├── assets/                     # Optimized source imagery & isometric illustrations (16 active files)
    │   ├── bolts.png
    │   ├── capability-fabrication.jpg
    │   ├── capability-machining.jpg
    │   ├── capability-packaging.jpg
    │   ├── conveyor.png
    │   ├── crane-crate.png
    │   ├── delivery-van.png
    │   ├── ev-packing-showcase.png
    │   ├── factory.png
    │   ├── global-map.png
    │   ├── grandeur_logo.png
    │   ├── pallet-stack.png
    │   ├── pallet-wrap.png
    │   ├── qc-magnifier.png
    │   ├── robot-arm.png
    │   └── warehouse-scene2.png
    ├── components/
    │   ├── Navbar.astro            # Sticky header, circular logo, mobile drawer (Escape-key support)
    │   ├── Hero.astro              # Hero copy, dual CTAs, FIG. 01 warehouse card, 4-pillar bar
    │   ├── Capabilities.astro      # 3 pillar cards with pinned icons & RFQ prefill triggers
    │   ├── EvCratingCaseStudy.astro# FIG. 02 showcase & deferred <dialog> zoom lightbox
    │   ├── Portfolio.astro         # Packaging products & sticky specification checklist
    │   ├── ProcessAndQuality.astro # 5-stage operating model, 4 quality gates, dispatch highlight
    │   ├── Industries.astro        # 6-sector grid (2x3 mobile, 3x2 desktop) + Why Grandeur strip
    │   ├── TrustMetrics.astro      # 4-stat dark-navy authority band
    │   ├── RfqSection.astro        # Engineering desk card & validated multipart RFQ form
    │   └── Footer.astro            # Circular logo, navigation, and contact metadata
    ├── data/
    │   └── site.ts                 # Centralized site copy, contact info, and data arrays
    ├── layouts/
    │   └── Layout.astro            # SEO meta tags, OG/Twitter, LocalBusiness JSON-LD, Analytics
    ├── pages/
    │   ├── index.astro             # Statically prerendered landing page
    │   └── api/
    │       └── rfq.ts              # Serverless Resend RFQ endpoint (prerender = false)
    └── styles/
        └── global.css              # Tailwind v4 @theme tokens, utilities, and motion rules
```

---

## Environment Variables

Copy `.env.example` to `.env` for local development (never commit `.env`):

```env
# Resend API Key (get yours at https://resend.com/api-keys)
RESEND_API_KEY=re_your_api_key_here

# Destination email address for RFQ form submissions
CONTACT_TO_EMAIL=info@grandeurengineeringworks.co.in

# Optional verified sender address in Resend (defaults to onboarding@resend.dev if unset)
# RESEND_FROM_EMAIL="Grandeur RFQ <rfq@grandeurengineeringworks.in>"
```

| Variable | Scope | Default / Example | Description |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Server-only (no `PUBLIC_` prefix) | `re_...` | Secret API key from Resend used by `src/pages/api/rfq.ts`. |
| `RESEND_FROM_EMAIL` | Server-only (optional) | `Grandeur RFQ <rfq@grandeurengineeringworks.in>` | Verified sender address in Resend. Falls back to `Grandeur Engineering RFQ <onboarding@resend.dev>` if unset. |
| `CONTACT_TO_EMAIL` | Server-only (optional) | `info@grandeurengineeringworks.co.in` | Recipient inbox for incoming RFQ submissions. |

> **Local development fallback:** When `RESEND_API_KEY` is absent, `/api/rfq` still validates requests, honeypot filtering, and file attachments, and returns a structured HTTP `500` JSON response directing the user to WhatsApp (`+91 76048 19458`) or `info@grandeurengineeringworks.co.in`.

---

## Local Development & Build Commands

Run commands inside the project directory (`grandeur-engineering/`):

```bash
# Install dependencies (or use: pnpm install)
npm install

# Start the local Astro dev server
npm run dev

# Build for production (outputs static site + Vercel serverless function)
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment & DNS Checklist (Vercel + Cloudflare + Resend)

1. **Connect to Vercel:** Import the repository in Vercel. Astro + `@astrojs/vercel` are detected automatically; the root page is served statically and `/api/rfq` runs as a serverless function.
2. **Set Environment Variables in Vercel:** Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` under **Project Settings → Environment Variables** for Production (and Preview if desired), then redeploy.
3. **Verify Sending Domain in Resend:** Add `grandeurengineeringworks.in` in Resend and create the required SPF, DKIM, and optional DMARC DNS records in **Cloudflare**.
4. **Cloudflare Proxy Mode:** Keep Resend/email DNS records (and Vercel verification records if required) set to **DNS only (grey cloud)** so verification and email authentication resolve directly.
5. **Security Headers (`vercel.json`):** The repository applies these headers to all routes (`/(.*)`):
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## SEO & Post-Launch Verification

- **Sitemap:** Auto-generated at `/sitemap-index.xml` (and `/sitemap-0.xml`) with `/api/*` excluded via `@astrojs/sitemap`.
- **Robots:** `public/robots.txt` allows crawling (`Allow: /`), disallows `/api/`, and references `https://grandeurengineeringworks.in/sitemap-index.xml`.
- **Google Search Console:** Site verification file is present at `public/google1e0ee9ae906bad5d.html`. After deploying, submit `https://grandeurengineeringworks.in/sitemap-index.xml` in Search Console.
- **Structured Data:** `src/layouts/Layout.astro` embeds `LocalBusiness` JSON-LD with address, hours, phone, email, `areaServed`, and `hasOfferCatalog`. Validate the live URL with [Google Rich Results Test](https://search.google.com/test/rich-results).
- **Analytics:** Visit the deployed site after push and confirm page views appear under **Vercel → Analytics** within ~30 seconds.

---

## Contact

- **Phone:** [+91 76048 19458](tel:+917604819458)
- **Email:** [info@grandeurengineeringworks.co.in](mailto:info@grandeurengineeringworks.co.in)
- **Location:** Coimbatore, Tamil Nadu, India
- **Business Hours:** Mon – Sat, 8:00 AM – 6:00 PM
