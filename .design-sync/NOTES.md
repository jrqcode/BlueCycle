# design-sync notes — BlueCycle Design System

- **Target project:** `BlueCycle Design System` (`f14296b4-c2be-4291-a821-1ccdf7b3602b`), re-adopted (user directed the sync into it).
- **Shape:** hand-authored HTML/CSS, off-script for the converter. No `package.json`, no Storybook, no React/esbuild bundle. `claude-design/` is the source of truth and mirrors the project root 1:1.
- **What gets synced:** `README.md`, `shared/ds.css`, `components/*.html`, `foundations/*.html`, `assets/**`. Each component HTML carries its own `@dsCard` first-line marker; the app builds `_ds_manifest.json` / `_ds_bundle.js` from those.
- **Preserve on every sync (never delete):** `scraps/` (user sketches), `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` — all app-generated or user-owned, not in this repo.
- **Recompile:** writing `_ds_needs_recompile` after an upload prompts the app to rebuild its manifest/bundle so cards refresh.
