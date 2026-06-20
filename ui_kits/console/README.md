# Console UI Kit

A representative product surface — **Account & Workspace Settings** — that composes the TezPi primitives (`Button`, `Input`, `Card`, `Badge`, `Switch`, `Alert`) into a real interface. It is a cosmetic recreation for prototyping, not production code.

## Files
- `index.html` — interactive entry. Mounts `Console` from the compiled bundle.
- `Console.jsx` — the screen: `Sidebar`, `Topbar`, `OverviewPanel`, `ProfilePanel`.

## What it demonstrates
- **Layout** — fixed 240px sidebar + 64px topbar, scrollable main, 12-col-friendly grids using spacing tokens only.
- **Theming** — the "Dark" switch flips `data-theme` on `<html>`; every token re-points live.
- **Interaction** — sidebar nav switches panels; "Save changes" raises a success `Alert` for 3s.
- **Icons** — inline stroked SVG at 1.75 weight (see Iconography in the root readme).

Open `index.html` to click through Overview ↔ Profile, toggle dark mode, and save.
