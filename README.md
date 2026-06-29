# Y35.5 — Ledo de Ananaso

Interactive web presentation for the concept album **Y35.5**.

- **Desktop:** a Windows 7 forensic-office workstation simulation (player, report, case files).
- **Mobile / portrait:** a MAX messenger simulation (auto-selected when window width ≤ height).
- **Languages:** Russian, English, Esperanto (`index.html` → `ru.html` / `en.html` / `eo.html`).

Static site — no backend. Deploy by serving the repository root.

## Structure
- `index.html` — language picker
- `ru.html` / `en.html` / `eo.html` — thin per-language entry points (define `window.LANG`)
- `app.js` / `style.css` — desktop engine
- `mobile.js` / `mobile.css` — mobile (MAX) engine
- `*.mp3` — 10 tracks
- `21.08.2027*.txt` — story (RU/EN/EO)
- `*_background*.png`, `report_photo.jpg`, `lmms.png`, `max_logo.png`, `hand_phone_bg.png` — assets

## Deploy
Recommended: Cloudflare Pages (handles the large audio well). GitHub Pages also works.
`.nojekyll` is included so all files are served verbatim.
