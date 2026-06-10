# Control Room — UI kit

A high-fidelity recreation of **HIVE's fleet-supervision console**: the single
screen from which one operator supervises an autonomous fleet of industrial
machines. Built entirely on the HIVE design tokens and component primitives.

> This kit is a **brand-faithful extrapolation**, not a recreation of shipping
> product code — no HIVE software was provided. It demonstrates how the system's
> tokens and components compose into a real product surface.

## Run it

Open `index.html`. Flow:

1. **Login** — operator access screen (the brand hero: *"One control room.
   Limitless reach."*). Click **Enter control room**.
2. **Fleet overview** — live zone map (digital-twin imagery), metric tiles,
   active-alerts panel and the fleet list. Click any machine row to drill in.
3. **Machine detail** — digital-twin/camera feed with HUD overlays, subsystem
   telemetry, and the task queue. **Halt** opens a confirm dialog.

Use the left rail to switch sections; **Fleet** returns to the overview.

## Files

- `index.html` — shell, full stylesheet, and the interactive state machine.
- `AppShell.jsx` — sidebar rail + top bar (search, operator, alerts).
- `LoginScreen.jsx` — operator access / sign-in.
- `FleetOverview.jsx` — map + metrics + alerts + fleet list dashboard.
- `MachineDetail.jsx` — single-machine supervision view.
- `data.jsx` — mock fleet data + Lucide-derived icon set (`CR_I`).

## Composition notes

- Components come from `window.HiveDesignSystem_ca8e5e` (Button, MetricTile,
  StatusDot, Tag, ProgressBar, Dialog, …). Screens add only layout + chrome.
- Dark surfaces (rail, login, map, twin) follow the "one state per surface" rule.
- Imagery is tinted toward navy under HUD text via gradient overlays.
- Icons are Lucide-geometry SVGs (2px stroke, square caps) — substitute an
  official HIVE set here if one exists.
