## What “ready for Vercel” means here
- Vercel must serve `dist/` as a static SPA.
- Direct visits to `/certificat` or `/linktree` must load the app (not 404).
- Asset URLs must resolve correctly on nested routes.

## Key issues to address
- Right now `vite.config.ts` sets `base: './'`, which makes assets load as relative paths. On a nested route like `/certificat`, the browser will request `/certificat/assets/...` (404). For SPA + BrowserRouter on Vercel, the correct base is `/` (absolute asset URLs).
- Vercel needs an SPA rewrite so all non-file routes map to `index.html`.

## Plan
### 1) Add Vercel SPA rewrites
- Create `vercel.json` at the repo root with a rewrite rule sending all routes to `/index.html`.
- This ensures routes like `/certificat` and `/linktree` work on refresh/direct entry.

### 2) Fix Vite base for deployment
- Update [vite.config.ts](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/vite.config.ts) to use `base: '/'` (or remove `base` so it defaults to `/`).
- This makes built asset links absolute (`/assets/...`) and reliable on any route.

### 3) Make the router respect the Vite base
- Update [App.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/App.jsx) to pass `basename={import.meta.env.BASE_URL}` to `BrowserRouter`.
- This keeps routing correct if you ever deploy under a subpath (and still works on Vercel root).

### 4) Verify deployment behavior locally
- Run `npm run build`.
- Run `npm run preview` and validate:
  - Direct-load `/certificat` and `/linktree`.
  - Navbar hash links still scroll correctly.

## Deployment note (Supabase)
- If you want certificate lookup to work on Vercel, set:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
- These are used in [supabase.ts](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/lib/supabase.ts).