# Nuba Santillana — Agents Guide (Root)

This repository uses nested agents.md files instead of a single rules file.
These living documents guide AI and humans to keep architecture and code
consistent.

Scope of each document:

-   packages/web/agents.md — Web app standards (Next.js App Router, Tailwind,
    forms, types).
-   packages/web/app/agents.md — Routing layout, groups, server vs client
    components.
-   packages/web/app/actions/agents.md — Server Actions conventions.
-   packages/web/components/agents.md — Component layering and patterns.
-   packages/web/components/ui/agents.md — Design tokens, shadcn-like
    primitives.
-   packages/web/lib/agents.md — Types, mock data, auth/session helpers.

General principles:

-   Prefer Server Components; use "use client" at interactive leaves only.
-   Mutations via Server Actions (no API routes).
-   Tailwind for styling; respect brand Teal #00AEB6 (hover #00959C) and soft
    16px radii.
-   Strict TypeScript; explicit interfaces for domain entities.
-   Accessibility first (focus-visible, labels, proper semantics).
