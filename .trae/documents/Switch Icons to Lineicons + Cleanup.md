## What will change
- Replace every `lucide-react` icon usage with **Lineicons** icons.
- Remove `lucide-react` from dependencies and clean up any unused icon imports.
- Keep layout/design the same (only the icon source changes).

## Steps
### 1) Add Lineicons
- Install `lineicons-react`.
- Import the Lineicons CSS once globally (required when using the `LineIcon` component):
  - Add `import 'lineicons-react/dist/styles/styles.css'` in `src/main.jsx`.

### 2) Add a small icon wrapper (to keep code clean)
- Create `src/components/UI/Icon.jsx` that wraps `LineIcon` and standardizes props (size/className/color).
- This lets us replace icons consistently without changing design classes.

### 3) Replace icons across the project
Update these files (currently importing `lucide-react`) to use the new Lineicons wrapper:
- `src/components/Layout/Navbar.jsx` (menu / close)
- `src/components/Layout/Footer.jsx` (social icons)
- `src/components/UI/WelcomeScreen.jsx` (if any icon is added later; no lucide here now)
- `src/components/Sections/Hero.jsx` (sparkle, layers, arrow)
- `src/components/Sections/Services.jsx` (web/mobile/ai icons)
- `src/components/Sections/Solutions.jsx` (solution icons + arrow)
- `src/components/Sections/TechStack.jsx` (category icons)
- `src/components/Sections/Industries.jsx` (industry icons)
- `src/components/Sections/Contact.jsx` (mail/phone/map)
- `src/pages/Certificat.jsx` (search icon)

### 4) Dependency cleanup
- Remove `lucide-react` from `package.json` and uninstall it.
- Remove any unused icon imports that become dead code after the switch.
- Re-run `npm run build` to ensure everything still compiles.

## Mapping note
- I’ll map each Lucide icon to the closest Lineicons equivalent (same meaning + similar weight). If any specific icon name is missing, I’ll swap to the nearest alternative from Lineicons without changing layout.