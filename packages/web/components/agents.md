# Components — Agents Guide

Layering
- components/ui/*: small reusable primitives (button, input, card, tabs). Minimal props. No domain logic.
- components/* domain folders: auth, books, site. Compose ui primitives and handle minimal presentation logic.

Client Boundaries
- Only mark as client components that require events/state (forms, tabs).
- Keep domain logic in server or lib; keep client leaf thin.

Design
- Respect brand teal #00AEB6, hover #00959C, rounded 16px, and airy spacing.
- Buttons: solid teal as primary; outline gray as secondary; rounded-full for key CTAs.
- Cards: white background, soft shadow-card, rounded-2xl.

Accessibility
- Ensure keyboard focus and visible focus rings.
- Provide alt text on images and labels for form fields.


