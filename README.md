# Methila M — Cybersecurity Portfolio

A single-page portfolio for Methila M, cybersecurity analyst. Built as an editorial security dossier: warm paper, cobalt ink, signal orange, and monitoring-console visuals.

## Stack

- Vite 8
- React 19
- Tailwind CSS v4 (available through the Vite plugin; the site itself uses a hand-written design system)
- Self-hosted variable fonts: Fraunces, Manrope, and Azeret Mono
- No animation library — CSS transitions, keyframes, and IntersectionObserver

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Structure

```
public/
  favicon.svg
  grain.svg
  resume.pdf
src/
  components/       page sections and visual panels
  data/portfolio.js résumé content and links
  hooks/            in-view and reduced-motion helpers
  styles/
    base.css        tokens, reset, header, footer, utilities
    sections.css    page sections and responsive rules
    visuals.css     seal, signal board, case-file panels
  App.jsx
  index.css
  main.jsx
```

## Updating content

- **Résumé copy and links** — edit `src/data/portfolio.js`.
- **Résumé download** — replace `public/resume.pdf`; keep the filename or update `profile.resume` / `profile.resumeName`.
- **Page title and metadata** — edit `index.html`.
- **Favicon** — replace `public/favicon.svg`.
- **Design tokens** — colours, fonts, spacing, and motion live at the top of `src/styles/base.css`.

The live contact panel intentionally lists email, LinkedIn, GitHub, and location only. The phone number remains in `src/data/portfolio.js` and in the downloadable résumé.

## Deployment

**Live site:** https://methila-2056.github.io/Security_Analyst_Portfolio/

Every push to `main` builds the site and deploys it through GitHub Actions. The workflow is in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). GitHub Pages is served from the
Actions artifact, so there is no `gh-pages` branch and no manual build upload.

The build output in `dist/` is static. The résumé is served from the base-aware path
`${import.meta.env.BASE_URL}resume.pdf`, which resolves to `/Security_Analyst_Portfolio/resume.pdf`
in production.

For a sub-path deployment, set the Vite `base` option in `vite.config.js` and update the résumé
path in `src/data/portfolio.js`.

## Notes

- Light and dark themes share the same design tokens; the choice is stored per browser and falls back to
  `prefers-color-scheme`.
- Theme switches animate smoothly via a temporary global transition window.
- Sections and the hero enter with scroll-driven transitions (`animation-timeline: view`) that replay in
  both scroll directions; motion respects `prefers-reduced-motion`.
- The mobile navigation traps focus with `inert`, supports Escape, and locks page scroll.
- All decorative telemetry in the hero and case-file panels is simulated and marked as such.
