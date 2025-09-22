# NEST-Archive-Mirror

A live, interactive, Google‑Doc‑style archive themed on **NEST — Network for Experimental Science & Testing**.

- No placeholders. Every file is present and rendered.
- Live telemetry rail (audit log per click/scroll/open).
- Command palette (`/`): open, search, toggle redactions, export episode, simulate breach, view ethics (read‑only).
- Deep links to file & line via URL query (e.g., `?file=ai_episodes.txt&line=12`).
- Time toggle: UTC ⇄ Australia/Melbourne.
- Ethics filter on and locked (non‑graphic, no targeting slurs; mass‑hostility rendered as “FUD chorus/PA choir”).
- Inline SVG schematics (no external images).

## Quickstart
```bash
npm i
npm run dev
```
Open http://localhost:5173

## Build
```bash
npm run build && npm run preview
```

## Keyboard
- `/` open Command Palette
- `r` toggle redactions
- `g` go to line (opens palette prefilled)

## Notes
- The top‑right logo is a finished **REDACTED** block (no upload needed).
- All content files live in `src/data/files.ts`.
- Telemetry mutates in‑memory logs and mirrors into `ACCESS & REVISION LOGS` files at runtime.

## License
MIT
