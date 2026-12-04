# NCRP Legacy Website

A cinematic, dark, responsive React + Vite website for the NCRP Legacy & Open Source Project.

## Stack
- React 18 + Vite 6
- JavaScript (ES modules)
- Lucide React
- Custom CSS
- Server-side prerendering for every route

## Routes
- `/` — Home
- `/about` — Legacy
- `/projects` — Project overview
- `/projects/gamemode` — Pawn gamemode
- `/projects/ucp` — User Control Panel
- `/projects/launcher` — Android launcher
- `/docs` — Documentation index with search and filters
- `/docs/:project` — Project documentation
- `/releases` — Release readiness
- `/license` — Usage and attribution policy

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run check
npm run preview
```

`npm run build` runs `vite build` and then `scripts/prerender.mjs`, which generates static HTML for all known routes. Deploy the `dist/` directory to Cloudflare Pages, Netlify, Vercel static hosting, or any static web host. Configure fallback routing only as a safety net; each listed route already has a prerendered `index.html`.

## Domain

Configure `ncrp.rjryt.com` as a custom domain on the selected static host and add the DNS record requested by that host.

## Before public launch

- Confirm repository URLs and replace any pending repository link.
- Review all original repositories and Git history for credentials.
- The supplied gamemode README includes Discord bot tokens and RCON examples in server configuration snippets. Rotate any exposed credentials and scrub them from public history.
- The supplied Android README says a release keystore and signing passwords are committed. Remove and rotate/reissue signing credentials before publication.
- Verify third-party native libraries, SA-MP client components, plugins, icons, fonts and assets can legally be redistributed.
- Reconcile the original README licenses (gamemode: all rights reserved; UCP: ISC; launcher: MIT) with the intended attribution and branding policy. The website deliberately does not invent a license grant.
- The supplied READMEs document gamemode branches `main` and `live` at V6.4 and V7 at V7.01.03. Confirm the exact public branch/tag strategy before launch.

## Content and imagery

The site uses remote Unsplash image URLs as visual placeholders. Replace them with original NCRP screenshots or artwork that you have rights to publish for the strongest and most authentic result. The website does not use GTA/SA-MP logos or imply endorsement by Rockstar Games or the SA-MP team.
