# Omar Portfolio Rebuild Plan

## Direction

Rebuild the old portfolio as a responsive one-page Next.js site that keeps the recognizable Omar.dev identity, blue accent color, and portrait-led hero, but makes the layout feel more centered, mature, and easier to scan.

## Phase 1: Static Portfolio

- Build with Next.js App Router, TypeScript, Tailwind CSS, and simple local content data.
- Use a mobile-first layout with a centered desktop hero, stacked mobile sections, and no fixed desktop-only spacing.
- Sections: hero, about, skills, selected work, contact, footer.
- Keep project content in `src/data/site.ts` so it is easy to replace with CMS data later.

## Phase 2: Railway Deployment

- Use Railway with Next.js standalone output.
- Deploy from GitHub or Railway CLI.
- Keep environment variables ready for future CMS URLs and API keys.

## Phase 3: Umbraco Headless

- Add Umbraco Content Delivery API integration.
- Replace local data with CMS-backed content models.
- Start with editable project cards, about text, skills, contact info, and media assets.

## Design Improvements

- Make the hero vertically centered on desktop and readable on mobile.
- Replace oversized white gaps with purposeful sections.
- Use stronger project cards with title, category, summary, and later live links.
- Keep the palette mostly dark neutral, white, and electric blue, with restrained supporting colors from project imagery.
- Use real portrait and project images once the assets are available.
