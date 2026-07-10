# BlueCycle Technologies — Design System

A working design system for BlueCycle Technologies, a nature-based water-tech company selling to municipalities, utilities, and public agencies.

## The idea

**The cycle is the thesis.** BlueCycle's whole business is a closed loop — intercept nutrients upstream, remove what's already there, transform the waste into renewable value. So the system is built around the ring: the logo mark, the pill buttons, the orbital "Cycle" diagram, the arc-tick eyebrows, and the concentric background texture are all one geometry.

## Choices, and why

- **Palette from the materials.** Indigo `#1E22AA` (the brand) anchors everything. A luminous **aqua** stands for clean, treated water; a single warm **amber** is the biocrude — reserved only for the "transform / value" step. You can read where a section sits in the loop from its hue.
- **Type is engineered, not decorative.** Archivo Expanded gives headlines an infrastructural weight; IBM Plex Sans keeps technical copy legible; IBM Plex Mono is the "measurement" voice — the same face for eyebrows, data, and lab readings. It suits a science-and-measurement firm.
- **Not the AI-default look.** No cream-and-serif, no acid-green-on-black eco cliché, no broadsheet hairlines. Every decision traces back to BlueCycle's world.

## Structure

- **Foundations** — Color, Typography, Logo & mark, Iconography
- **Signature** — The Cycle (orbital Prevent · Mitigate · Transform diagram), Flow animation (side-stream capture as lightweight animated SVG)
- **Components** — Buttons, Technology cards, Challenge cards, Feature row (alternating image + text — the backbone of the technology pages), Stats & metrics, CTA band, Header/nav, Form fields, Partner wall, Footer

All components pull from `shared/ds.css`, which holds the full token set (color, type, space, radius, elevation, motion) as CSS variables. Reuse those tokens when building pages — don't hardcode values.

## Rules

- **The recurring "Get started" CTA is always indigo** (`.bc-btn`, or `.bc-btn--invert` on dark surfaces). **Amber buttons (`.bc-btn--amber`) are reserved for transform/value content only** — HTL-360™, biocrude, resource recovery — never the global CTA.
- **Fonts load via `<link>`** (preconnect + stylesheet) in each page's `<head>`, not `@import` — the exact tags are documented at the top of `shared/ds.css`.
- **Motion carries meaning or it doesn't ship.** Water flows (dash-flow strokes, traveling dots, the flow animation); content settles in once on scroll; numbers tick like instruments. No decorative parallax, no hover gimmicks. Everything respects `prefers-reduced-motion`.

## Notes for the build

- **Stats are illustrative.** Figures on the Stats card (e.g. N −92%) are placeholders to show the pattern — swap in BlueCycle's verified performance data before publishing.
- **Partner logos** are the low-res rasters from the old site. Fine at rest (desaturated), but re-source SVGs for a crisp logo wall.
- Curated brand photography and the full asset library live alongside this system in the project's `reference/` handoff.
