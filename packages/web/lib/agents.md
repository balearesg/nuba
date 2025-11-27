# Lib — Agents Guide

Types
- Define domain interfaces in lib/types.ts: User, Book, Chapter, ActivationCode, ExpirationType, UserBook.
- Avoid any; keep explicit and narrow types.

Auth
- lib/auth.ts exposes getSession/setSession/clearSession using cookies.
- The session is a lightweight mock; do not store secrets.

Data
- lib/data.ts provides mock users, books, and activation codes.
- computeExpiration supports: none, daysFromActivation, endOfYear.
- listUserBooks returns enriched user-book list for dashboard.

Theme
- lib/theme.ts holds brand tokens (teal and hover) that mirror Tailwind config.


