# App Router — Agents Guide

Layout

-   app/layout.tsx loads global styles, header, and footer (RSC).
-   Use containers and generous spacing consistent with the design.

Route Groups

-   (public) — public pages like the landing.
-   (auth) — authentication entry (login/register modal-like page).
-   (app) — authenticated user area: dashboard, book detail, profile.
-   (admin) — backoffice stubs.

Server vs Client

-   Pages and layouts are Server Components unless an interactive leaf is
    needed.
-   Client components must be isolated to inputs, tabs, dialogs, and similar.

Metadata

-   Provide concise titles/descriptions per page for better UX.

Protection

-   middleware.ts redirects unauthenticated users away from private routes and
    prevents visiting /auth while logged in.
