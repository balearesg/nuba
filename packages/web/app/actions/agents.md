# Server Actions — Agents Guide

Principles
- Use only Server Actions for mutations (no API routes).
- Validate all inputs with zod. Return small discriminated payloads or redirect/revalidate.
- Keep actions colocated in app/actions/* by domain (auth.ts, books.ts).

Patterns
- Auth: loginAction, registerAction, logoutAction, recoverAction.
- Books: activateCodeAction (validates code, computes expiration, revalidates dashboard).

Usage
- Simple forms can submit directly: <form action={serverAction}>.
- On success, prefer redirect to the target page (e.g., /dashboard).
- On failure, return { ok: false, error } and display inline messages on the client leaf if needed.


