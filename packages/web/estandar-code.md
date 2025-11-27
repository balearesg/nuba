# Code Standards — Web Package

This document defines how we name things, structure code, and keep quality high.
All contributors (human and AI agents) must follow these rules.

## Naming

-   All folder and file names must be in English.
-   Folder and file names use kebab-case (hyphen-separated), e.g. `book-detail`,
    `user-profile`, `auth-card.tsx`.
-   React components use PascalCase (e.g. `BookCard.tsx`). Export a default
    component per file unless the component is very small or internal.
-   Variables and functions use camelCase (e.g. `fetchUserBooks`, `isExpired`).
-   TypeScript types and interfaces use PascalCase (e.g. `User`, `Book`,
    `ActivationCode`).

## Folder Structure & Code Splitting

-   Split code by feature and by section when a page grows. Prefer many small
    files over a single large one.
-   When a view has multiple visual sections, create a folder for each section
    under the page or component directory. The entry point of that section must
    be `index.tsx` (and `index.ts` if you expose only types or pure logic).
-   Example layout:

```text
app/(app)/dashboard/
  page.tsx
  add-book/
    index.tsx          # Section entry
    form.tsx           # Sub-part
    schema.ts          # Zod schema (typed)
  books-grid/
    index.tsx          # Section entry
    book-card.tsx
```

## TypeScript

-   Strict typing is mandatory (project is configured with `strict: true`).
-   Avoid `any`. Use discriminated unions, enums or string literal types where
    appropriate.
-   All exported functions and components must have explicit types for props and
    return values when not obvious.
-   Prefer pure functions in `lib/*` with clear input/output types.

## Linting & Quality

-   You must validate both TypeScript and ESLint locally.
-   Commands:
    -   Type check: `pnpm build` (Next.js does type-check during build).
    -   Lint (when configured): `pnpm lint`.
-   Fix any reported issues before merging; do not silence errors without
    justification.

## UI/UX and Components

-   Keep components small and composable. UI primitives live in
    `components/ui/*`; domain components live in `components/<domain>/*`.
-   Accessibility is non‑negotiable: keyboard focus, labels, alt text and roles
    must be correct.
-   Use Tailwind utilities and shared tokens. Do not duplicate styles across
    files—extract to a component.

## Libraries

-   You are free to propose libraries that solve a specific need (e.g.,
    `react-hook-form` + `zod` for forms; `clsx`/`tailwind-merge` for class
    composition). Justify trade‑offs briefly in PR descriptions or commit
    messages.

## Agent Responsibilities

-   Your role is a UX/UI and code quality expert. Always recommend clearer
    structure, better naming, and accessible patterns.
-   When a feature is large, propose a short breakdown first (sections,
    components, types).
-   Every change must use TypeScript types and pass the build. If the terminal
    shows typing issues, fix them immediately.
