## Goal
- Make navbar links navigate to sections via hash and smooth-scroll using [ScrollToHash.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/components/UI/ScrollToHash.jsx).
- Make the welcome overlay appear only on the user’s first entry (not when navigating away and back).

## Findings
- Sections exist for `solutions`, `stack`, `industries`, `methodology`, `contact` (IDs are present).
- There is no `services` section/component, so `#services` currently points to nothing.
- [ScrollToHash.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/components/UI/ScrollToHash.jsx) is not mounted anywhere yet, so it can’t run on navigation.
- Welcome screen is mounted inside [Home.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/pages/Home.jsx), so it reappears every time Home remounts (e.g., after visiting `/certificat`).

## Changes To Make
### 1) Enable hash scrolling globally
- Import and render `<ScrollToHash />` inside the router in [App.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/App.jsx) so it runs whenever `location.hash` changes.
- Improve `ScrollToHash` slightly to be more reliable when navigating from another route (optional but recommended): if the element isn’t found on the first frame, retry for a few animation frames before giving up.

### 2) Make navbar links drive hash navigation correctly
- In [Navbar.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/components/Layout/Navbar.jsx), change the link targets so they always produce a proper router location with hash:
  - From Home route: `to="#solutions"` / `to="#contact"` etc.
  - From other routes: `to="/#solutions"` / `to="/#contact"` etc.
- Remove or hide the `services` link (since there is no `id="services"` section). This avoids a dead link.

### 3) Show welcome screen only on first entry
- In [Home.jsx](file:///c:/Users/YESINFO2211/Desktop/kweek/kweektesting/src/pages/Home.jsx), gate the welcome overlay using `sessionStorage` (or `localStorage` if you want “once ever”):
  - On first visit in a session, show it and immediately mark it as shown.
  - On subsequent navigations back to `/`, skip it.
- Keep the same animation/timer behavior, but ensure it never triggers again within the same session.

## Verification
- Run `npm run dev` and confirm:
  - Clicking navbar items on `/` smoothly scrolls to the correct section.
  - Clicking navbar items from `/certificat` returns to `/` and scrolls to the section.
  - Welcome screen appears on the very first entry, and does not reappear when going to `/certificat` and back.
- Run `npm run build` to ensure the production build still succeeds.
