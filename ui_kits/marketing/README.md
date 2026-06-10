# Marketing — UI kit

A brand-faithful recreation of the **hiveautonomy.no** marketing homepage,
composed from HIVE tokens and component primitives.

> Extrapolation, not a copy of a live site — no marketing source was provided.

## Run it

Open `index.html`. A single scrolling homepage:

1. **Header** — sticky, glassy, logo + nav + demo CTA.
2. **Hero** — dark, "One control room. Limitless reach." with a live-fleet stat
   panel and navy-tinted control-room imagery.
3. **Capabilities** — Perceive / Decide / Coordinate / Supervise tile grid.
4. **Industries** — pits, tunnelling, roads, warehousing (hover-reveal rows).
5. **Statement** — the brand line about operator-less machines.
6. **Footer CTA** — dark, demo CTA + link columns.

## Files

- `index.html` — page shell + full stylesheet.
- `Header.jsx` — `SiteHeader` + `Hero`.
- `Sections.jsx` — `Capabilities`, `Industries`, `Statement`, `CTAFooter`.
- `data.jsx` — Lucide-geometry icon set (`MK_I`).

Buttons, status dots and mono labels come from `window.HiveDesignSystem_ca8e5e`.
