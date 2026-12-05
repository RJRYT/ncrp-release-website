# NCRP Legacy Website

**Preserving the New City Roleplay SA-MP ecosystem — an era ends, the code lives on.**

A high-performance, statically prerendered React + Vite website documenting the NCRP Legacy & Open Source Project: the official SA-MP gamemode, MERN-based User Control Panel, and dedicated Android launcher.

[![Build & Deploy](https://img.shields.io/github/actions/workflow/status/RJRYT/ncrp-legacy-website/deploy.yml?branch=main&label=CI%2FCD)](https://github.com/RJRYT/ncrp-legacy-website/actions)
[![License](https://img.shields.io/badge/license-All%20Rights%20Reserved-red.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](tsconfig.json)
[![Accessibility](https://img.shields.io/badge/a11y-WCAG%20Aware-green.svg)](README.md#accessibility)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [SEO & Accessibility](#seo--accessibility)
- [Security](#security)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Pre-Launch Checklist](#pre-launch-checklist)
- [Contributing](#contributing)
- [License & Attribution](#license--attribution)
- [Roadmap](#roadmap)

---

## Overview

The NCRP Legacy Website is a static, cinematic showcase for the New City Roleplay (NCRP) SA-MP roleplay community. The original game server is offline, but the software ecosystem behind it — a custom Pawn gamemode, a full-stack MERN User Control Panel, and a dedicated Android launcher — is being preserved for developers to explore, learn from, and build upon.

### Design Goals

| Goal | Implementation |
|------|---------------|
| **Performance** | All 12 routes prerendered to static HTML at build time; no client-side routing overhead |
| **Accessibility** | Skip-to-content links, ARIA attributes, `aria-expanded`, `aria-hidden` decorative icons, `prefers-reduced-motion` support |
| **SEO** | Per-route meta tags, Open Graph, Twitter Cards, JSON-LD structured data, sitemap.xml, robots.txt |
| **Security** | Content Security Policy, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `rel="noopener noreferrer"` on external links |
| **Maintainability** | TypeScript strict mode, modular component architecture, ESLint, Prettier, Vitest |
| **Reliability** | Error boundaries, hydration-safe client/server rendering, prerender route verification |

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | React | 18.3.x | UI rendering |
| **Build Tool** | Vite | 6.0.x | Bundling, dev server, SSR |
| **Language** | TypeScript | 5.8.x | Type safety, strict mode |
| **Icons** | Lucide React | 0.468.x | Iconography |
| **Styling** | Custom CSS | — | Dark theme, responsive, accessible |
| **Testing** | Vitest + jsdom | 3.x/25.x | Unit and component tests |
| **Linting** | ESLint | 8.x | Code quality, React + a11y rules |
| **Formatting** | Prettier | 3.x | Consistent code style |
| **Deployment** | GitHub Actions + Pages | — | CI/CD to static hosting |

---

## Project Structure

```
ncrp-legacy-website/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD
├── public/
│   ├── CNAME                   # Custom domain: ncrp.rjryt.com
│   ├── .nojekyll               # Disable Jekyll processing
│   ├── favicon.ico             # Windows shortcut icon
│   ├── favicon-96x96.png       # 96×96 PNG favicon
│   ├── favicon.svg             # SVG favicon
│   ├── apple-touch-icon.png    # iOS touch icon (180×180)
│   ├── hero-bg.avif            # Hero section background
│   ├── quote-bg.avif           # Quote section background
│   ├── robots.txt              # Crawler directives
│   ├── sitemap.xml             # SEO sitemap with priorities
│   └── site.webmanifest        # PWA manifest
├── src/
│   ├── components/             # Shared UI components
│   │   ├── ErrorBoundary.tsx   # React error boundary
│   │   ├── Eyebrow.tsx         # Section eyebrow label
│   │   ├── Footer.tsx          # Site footer
│   │   ├── Heading.tsx         # Section heading with kicker
│   │   ├── Link.tsx            # External-aware anchor component
│   │   ├── PageHero.tsx        # Page hero banner
│   │   └── ProjectCard.tsx     # Project overview card
│   ├── pages/                  # Route-level page components
│   │   ├── About.tsx
│   │   ├── Docs.tsx
│   │   ├── DocDetail.tsx
│   │   ├── Home.tsx
│   │   ├── License.tsx
│   │   ├── NotFound.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── Releases.tsx
│   │   └── ...
│   ├── hooks/
│   │   └── usePath.ts          # Path state hook
│   ├── utils/
│   ├── App.tsx                 # Root app with route matching
│   ├── entry-server.tsx        # SSR entry point
│   ├── main.tsx                # Client entry point (hydrate/createRoot)
│   ├── data.ts                 # Typed site content (projects, history, nav)
│   ├── style.css               # Custom dark-theme CSS
│   ├── types.ts                # TypeScript interfaces
│   └── test/                   # Test setup
├── scripts/
│   ├── prerender.mjs           # Prerenders all routes to static HTML
│   └── check-routes.mjs        # Verifies prerendered routes exist
├── index.html                  # Entry HTML with template placeholder
├── tsconfig.json               # TypeScript configuration
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint flat config
├── vitest.config.js            # Vitest configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

---

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Hero, ecosystem overview, quote, release section |
| `/about` | About | Legacy story, timeline, attribution |
| `/projects` | Projects | All three NCRP projects overview |
| `/projects/gamemode` | Project Detail | SA-MP Pawn gamemode details |
| `/projects/ucp` | Project Detail | MERN User Control Panel details |
| `/projects/launcher` | Project Detail | Android launcher details |
| `/docs` | Documentation | Searchable docs index with project filters |
| `/docs/gamemode` | Doc Detail | Gamemode technical reference |
| `/docs/ucp` | Doc Detail | UCP technical reference |
| `/docs/launcher` | Doc Detail | Android launcher reference |
| `/releases` | Releases | Release readiness and audit status |
| `/license` | License | Usage and attribution policy |

---

## SEO & Accessibility

### Search Engine Optimization

- **Prerendered static HTML** for all 12 routes — bots receive fully rendered content
- **Per-route meta tags**: unique `<title>`, `<meta name="description">`, canonical URL
- **Open Graph**: `og:title`, `og:description`, `og:type`, `og:url`, `og:image` per route
- **Twitter Cards**: `summary_large_image` with per-route title, description, image
- **JSON-LD Structured Data**: `WebSite` schema (homepage), `Article` schema (inner pages)
- **Sitemap**: `public/sitemap.xml` with `lastmod`, `changefreq`, `priority`
- **Robots**: `public/robots.txt` with crawl directives and sitemap reference

### Accessibility (a11y)

- Skip-to-content link (`#main-content`) with focus styles
- `aria-expanded` on menu toggle, `aria-hidden` on decorative icons
- `role="tablist"` / `role="tab"` / `aria-selected` on documentation filter tabs
- `rel="noopener noreferrer"` on all external links
- `prefers-reduced-motion` media query respected
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<aside>`)

---

## Security

| Measure | Implementation |
|---------|---------------|
| **Content Security Policy** | `default-src 'self'` with scoped font/script/style allowances; `frame-ancestors 'none'` |
| **Clickjacking Protection** | `X-Frame-Options: DENY` |
| **Referrer Policy** | `strict-origin-when-cross-origin` |
| **Permissions Policy** | `camera=(), microphone=(), geolocation=()` |
| **MIME Sniffing** | `X-Content-Type-Options: nosniff` |
| **Tabnabbing Prevention** | `rel="noreferrer noopener"` on all `target="_blank"` links |
| **Credential Scrubbing** | Documented process to rotate secrets and scrub Git history before public release |

> **Important**: Before making source repositories public, review all Git history for exposed credentials (Discord tokens, RCON passwords, signing keys, database credentials). See [Pre-Launch Checklist](#pre-launch-checklist).

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
# Clone the repository
git clone https://github.com/RJRYT/ncrp-legacy-website.git
cd ncrp-legacy-website

# Install dependencies
npm install
```

### Development

```bash
# Start the Vite dev server
npm run dev

# Open http://localhost:5173
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
# Check for lint issues
npm run lint

# Auto-fix fixable issues
npm run lint:fix
```

### Formatting

```bash
npm run format
```

### Testing

```bash
npm run test
```

---

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start development server |
| `build` | `vite build && node scripts/prerender.mjs` | Build for production and prerender all routes |
| `preview` | `vite preview` | Preview production build locally |
| `check` | `node scripts/check-routes.mjs` | Verify all prerendered routes exist |
| `typecheck` | `tsc --noEmit` | TypeScript type checking |
| `lint` | `eslint src --ext .js,.jsx,.ts,.tsx` | ESLint code quality check |
| `lint:fix` | `eslint src --ext .js,.jsx,.ts,.tsx --fix` | Auto-fix lint issues |
| `format` | `prettier --write src` | Format code with Prettier |
| `test` | `vitest run` | Run test suite |

---

## Deployment

### GitHub Pages (Recommended)

The site is configured for automatic deployment via GitHub Actions:

1. Push to the `main` branch
2. GitHub Actions builds the project (`npm run build`)
3. The `dist/` folder is deployed to GitHub Pages
4. Site is live at `https://ncrp.rjryt.com/`

#### Repository Settings

Go to **Settings > Pages** in your GitHub repository:

- **Build and deployment > Source**: GitHub Actions
- **Custom domain**: `ncrp.rjryt.com`
- **Enforce HTTPS**: Enabled

### Manual Deployment

```bash
npm run build
# Deploy the contents of dist/ to your static host
```

Supported hosts: Cloudflare Pages, Netlify, Vercel, GitHub Pages, or any static web host.

Each route has a prerendered `index.html`, so no fallback routing is required (though a SPA fallback is recommended as a safety net).

---

## Pre-Launch Checklist

Before making source repositories public:

- [ ] Confirm repository URLs and replace any pending repository links
- [ ] Review all original repositories and Git history for credentials
- [ ] Rotate exposed Discord bot tokens, RCON passwords, and API keys
- [ ] Remove Android release keystore and signing passwords from Git history
- [ ] Scrub secrets from Git history using `git filter-repo` or BFG Repo-Cleaner
- [ ] Verify third-party redistribution rights for native libraries, SA-MP components, plugins, icons, fonts, and assets
- [ ] Reconcile conflicting licenses:
  - Gamemode: All rights reserved (no redistribution/modification without permission)
  - UCP: ISC
  - Android Launcher: MIT
- [ ] Obtain legal review before publishing final terms
- [ ] Replace Unsplash placeholder images with original NCRP artwork/screenshots
- [ ] Confirm the public branch/tag strategy (V6.x `main`/`live`, V7 at V7.01.03)

> The website deliberately does not invent a license grant. Treat source as not yet licensed for public reuse until an approved license file is published in each repository.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Run `npm run typecheck`, `npm run lint`, and `npm run test`
5. Commit with a descriptive message
6. Push to your fork and open a pull request

### Commit Convention

Use conventional commit prefixes:

- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation changes
- `style:` — Formatting, missing semicolons, etc.
- `refactor:` — Code refactoring
- `test:` — Adding tests
- `chore:` — Build processes, auxiliary tools

---

## License & Attribution

The website code and documentation are provided for preservation purposes. The underlying NCRP projects (gamemode, UCP, Android launcher) have separate, conflicting license positions that must be reconciled by the respective rights holders before public source release.

- **Website code**: See `LICENSE` file
- **Gamemode**: All rights reserved — no redistribution or modification without permission
- **UCP**: ISC license
- **Android Launcher**: MIT license

The website does not use GTA/SA-MP logos and does not imply endorsement by Rockstar Games or the SA-MP team.

Original developer credits, third-party licenses, and branding permissions must be reviewed and preserved as part of the public release.

---

## Roadmap

| Phase | Goal | Status |
|-------|------|--------|
| **Preservation** | Document ecosystem from supplied READMEs | Complete |
| **Type Safety** | Full TypeScript conversion with strict mode | Complete |
| **Accessibility** | WCAG-aware markup and ARIA attributes | Complete |
| **SEO** | Structured data, OG, Twitter Cards, sitemap | Complete |
| **Security** | CSP, headers, credential scrubbing guidance | Complete |
| **CI/CD** | GitHub Actions → GitHub Pages | Complete |
| **Testing** | Expand Vitest coverage | In Progress |
| **i18n** | Multi-language support | Planned |
| **Analytics** | Privacy-friendly usage metrics | Planned |

---

## Support

For questions about the NCRP Legacy Project, visit the [GitHub repository](https://github.com/RJRYT) or open an issue in this repository.

---

*Built for a community. Shared with the next generation. An era ends. The code lives on.*
