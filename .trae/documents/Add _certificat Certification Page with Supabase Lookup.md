## Routing
- Install `react-router-dom` and add a router wrapper.
- Add a new route: `/certificat` (reads query param `id`), while keeping `/` as the current landing page.
- Ensure deep-links work in production (add a Vercel SPA rewrite so `/certificat` loads `index.html`).

## Supabase Client + Types
- Add missing modules required by your existing service:
  - Create `src/lib/supabase.ts` exporting a Supabase client using `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
  - Create `src/lib/types.ts` with a resilient `Certification` type (supports unknown fields).
- Move env vars from `src/.env` to a root `.env` (Vite only loads env from the project root), without changing the values.
- Keep using your existing service `src/services/certificationService.tsx` unchanged.

## New Page UI (Design System)
- Create a `Certificat` page component (glassmorphic panel, consistent typography, subtle background).
- Add an input to enter the certificate number/ID.
- Behavior:
  - If `?id=` exists on load, auto-fetch.
  - When user submits, update the URL to `/certificat?id=...` and fetch via `certificationService.getCertificationById()`.
  - Show loading state, not-found state, and an error-safe fallback.
- Display:
  - Render the returned certification object in a clean card layout (key/value grid), hiding empty fields.

## i18n
- Add FR/EN translations for all new text on the certifications page.
- Add a navbar link to the certification page (optional) and/or keep navbar consistent.

## Verification
- Run `npm run build`.
- Smoke-test:
  - `/certificat?id=123` fetch flow.
  - Language switching still works with `?lang=en` / `?lang=fr` on both `/` and `/certificat`.