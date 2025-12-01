# Nuba Web — Revision Log

This file is a running log for agents to record feature work and changes. Add entries at the top with date/time (UTC or local indicated), brief description, and impacted files/routes.

Format:
- [YYYY-MM-DD HH:mm TZ] Short title — details and paths

Entries:
- [2025-11-27 00:00 UTC-3] Integrate public assets (logos, covers, transitions) into UI
  - Header now uses `/brand/logo-santillana-nuba.png`
  - Footer logo `/brand/logo-santilla.png`
  - Landing hero shows a transitions slideshow from `/ilustrations/transitions/*`
  - Mock books use local covers `/covers/portada-*.png`
  - Files: `components/site/header.tsx`, `components/site/footer.tsx`, `components/site/transitions-hero.tsx`, `app/(public)/page.tsx`, `lib/data.ts`
- [2025-11-27 00:00 UTC-3] Update Landing to full-width hero and info cards
  - New `components/site/hero-banner.tsx` (typed) with crossfade, play badge
  - Landing uses full-width hero (not circular), adds two highlight cards per design
  - Files: `components/site/hero-banner.tsx`, `app/(public)/page.tsx`
- [2025-11-27 00:20 UTC-3] Polish landing and header per design feedback
  - Header logo increased size; header CTA is pill with brand background
  - Removed green circular play button from hero
  - Added bottom gradient to hero to blend with page background
  - CTA under hero now includes a login icon
  - Info card backgrounds set to #eaf5f5 and #f0f4eb to match design
  - Files: `components/site/header.tsx`, `components/site/hero-banner.tsx`, `app/(public)/page.tsx`
- [2025-11-27 00:32 UTC-3] Blend hero with background and add favicons
  - Hero uses object-contain and top/bottom gradients to avoid visible cut
  - Metadata icons added (favicon, apple-touch) from `/brand/icons/*`
  - Files: `components/site/hero-banner.tsx`, `app/layout.tsx`
- [2025-11-27 00:40 UTC-3] Heading style aligned to Figma
  - Added Montserrat as heading font (`--font-heading`)
  - H1 uses #363150, bold, tighter leading and specific sizes
  - Files: `app/layout.tsx`, `app/(public)/page.tsx`
- [2025-11-27 00:48 UTC-3] Desktop split hero layout
  - Landing top section is now a two-column layout on md+ (text left, transitions image right)
  - Maintains transitions and blends with background; mobile stacks as antes
  - Files: `app/(public)/page.tsx`
- [2025-11-27 00:55 UTC-3] Auth modal visual parity and close-on-backdrop
  - Modal with centered Santillana Nuba logo, pill tabs, rounded fields with icons
  - Register: email, password, confirm, name, surname; Login: email, password
  - Clicking backdrop navigates to dashboard if session exists, otherwise to landing
  - Files: `components/auth/auth-card.tsx`, `app/(auth)/auth/page.tsx`
- [2025-11-27 01:00 UTC-3] Auth tabs styling per design
  - Track background changed to #dee0da
  - Active tab: white pill, no border, subtle shadow; inactive: transparent gray
  - Files: `components/auth/auth-card.tsx`
- [2025-11-27 01:05 UTC-3] Fix Next ENOENT scan error
  - Added placeholder directory `src/pages/.gitkeep` to satisfy Next's dev scanner on Windows
  - Files: `src/pages/.gitkeep`
- [2025-11-27 01:12 UTC-3] Add coding standards file
  - Created `estandar-code.md` describing naming, folder structure, TypeScript, linting, and agent responsibilities
  - Files: `estandar-code.md`
- [2025-11-27 01:20 UTC-3] Dashboard demo data and detail polish
  - Dashboard shows a demo grid of books when user has none; breadcrumb and add-code card styled per design
  - Book detail tabs and chapter list kept consistent with design
  - Files: `app/(app)/dashboard/page.tsx`, `app/(app)/libro/[id]/page.tsx`
- [2025-11-27 01:28 UTC-3] Reduce tab roundness on book detail
  - Tabs use `rounded-lg` instead of full pill to match design
  - Files: `app/(app)/libro/[id]/page.tsx`
- [2025-11-27 01:35 UTC-3] Custom 404 page with Nuba branding
  - Added `app/not-found.tsx` with centered card, Nuba logo and CTAs to Home and Dashboard
  - Files: `app/not-found.tsx`
- [2025-11-27 01:40 UTC-3] Add root .gitignore
  - Ignore node_modules, builds, env files, logs, caches, Firebase logs, db files, IDE folders and Next.js artifacts
  - Files: `/.gitignore`


