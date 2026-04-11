# Dynamique Module

This route is served at `/dynamique`.

All customizable files are grouped in this single folder:
- `DynamiquePage.jsx`: page UI and behavior
- `reviews.json`: editable review/demo content
- `assets/background.png`: page background
- `assets/logo-kweektech.png`: footer logo

Quick edits:
- Change displayed content by editing `reviews.json` entries.
- Change redirect target by editing `PLACE_ID` in `DynamiquePage.jsx`.
- Reset local demo history by clicking the "Reinitialiser la demo" button on the page.

Technical note:
- Used review IDs are persisted in `localStorage` under key `dynamique_used_ids`.
