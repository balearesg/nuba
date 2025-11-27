# Web App — Agents Guide

Architecture
- Next.js App Router in /app. Server Components by default.
- Route groups: (public), (auth), (app), (admin). Public landing lives in (public); protected areas use middleware.
- Do not create pages/api. Use Server Actions for all mutations.

Styling
- Tailwind CSS. Keep UI clean and airy; align with screenshots.
- Brand Teal: #00AEB6 (hover #00959C). Use soft whites and zinc grays.
- Rounded corners baseline 16px on cards, dialogs, and CTAs. shadow-card for soft elevation.
- Fonts via next/font: Poppins for headings, Inter for body.

Forms & Validation
- For simple flows use <form action={serverAction}>. For rich interactions, add "use client" and react-hook-form + zod.
- Validation runs on the server (zod) and optionally on client mirrors.

Data & Mutations
- Read with async/await in Server Components.
- Mutations exclusively with Server Actions in app/actions/*.
- Session is cookie-based (mock) and enforced by middleware.ts.

Types
- Strict TypeScript. Define interfaces for User, Book, Chapter, ActivationCode, Expiration types.
- Avoid any. Export types from lib/types.ts.

Accessibility
- Provide focus-visible styles, labels, meaningful button text.
- Maintain sufficient contrast for teal on white/gray backgrounds.

File Organization
- app/* — routing and pages.
- app/actions/* — server actions by domain.
- components/ui/* — unstyled-but-opinionated primitives (button, input, card, tabs).
- components/* — domain components (auth, books, site).
- lib/* — types, mock data, theme tokens, auth helpers.


