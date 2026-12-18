# compair — Micrographics Design System

> Visual specification for `compair` documentation (`docs/`) and interactive bench (`playground/`).
> Inspired by *Micrographics. Part. IV* — Swiss editorial optical & drafting-table specimen sheets.

## 1. Aesthetic Thesis

- **Achromatic Paper & Ink:** Pure `#FFFFFF` paper, `#0B0B0B` primary ink, zero chromatic accents, zero gradients, zero drop shadows (`box-shadow: none`), and zero blurred glass (`backdrop-filter: none`).
- **Hierarchy via Line Weight & Whitespace:** Visual structure relies exclusively on 3 stroke weights, generous perimeter breathing room, inverted-ink active states, and 45° diagonal hatching.
- **Sharp Geometry:** `0px` border-radius across all containers, buttons, inputs, tables, and code blocks. Circular `9999px` geometry is reserved strictly for solid anchor dots, hollow terminal nodes, and radial reticle dials.

## 2. CSS Design Tokens

```css
:root {
  /* Paper & Ink */
  --paper: #ffffff;
  --paper-subtle: #fafafa;
  --paper-muted: #f4f4f5;
  --ink: #0b0b0b;
  --ink-body: #3f3f46;
  --ink-muted: #71717a;

  /* Hairlines & Strokes */
  --rule: rgba(11, 11, 11, 0.16);
  --rule-strong: rgba(11, 11, 11, 0.55);
  --rule-ink: #0b0b0b;
  --stroke-hairline: 1px;
  --stroke-primary: 1.5px;
  --stroke-accent: 2.5px;

  /* Geometry */
  --radius-none: 0px;
  --radius-full: 9999px;
  --shadow-none: none;

  /* Typography */
  --font-display: "Mona Sans", "Inter", -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace;

  /* 45° Diagonal Hatch */
  --hatch-45: repeating-linear-gradient(
    -45deg,
    transparent,
    transparent 4px,
    rgba(11, 11, 11, 0.22) 4px,
    rgba(11, 11, 11, 0.22) 5px
  );
}
```

## 3. Stroke-Weight Hierarchy

1. **Hairline (`0.75px`–`1px`):** Outer specimen frames, ruler ticks, cardinal crosshairs, dimension lines, table dividers.
2. **Primary (`1.25px`–`1.75px`):** Core specimen geometry (meshes, concentric harmonics, bezier splines, handle reticles).
3. **Accent (`2.5px`–`3px`):** Active section top borders, `SLICE` title underline, active handle pointer edges.

## 4. Typography & Catalog Grammar

- **Display / Series Titles:** Sans-serif (`--font-display`), `700` weight, uppercase, tight tracking (`-0.02em`).
- **Telemetry & Metadata:** Monospace (`--font-mono`), uppercase, `font-variant-numeric: tabular-nums`, zero-padded numbers (`08`, `52.0%`), using `.` / `/` / `_` delimiters:
  - Catalog IDs: `CH.391`, `FIG.609`, `REF.554`
  - Sheet Indices: `INDEX 10 / B`, `SHEET 03 / A`, `PL. 07 / C`
  - Telemetry Stacks (4 lines): Glyph ID (`VECTOR_13 / C04`), Mode (`TRANSIT`), Parameters (`DEPTH 04 / DENSITY 28`), Seed (`SEED 74793667554`)
- **Documentation Prose:** Normal sentence-case sans-serif (`14px`–`15px`, `line-height: 1.65`, `--ink-body`) for comfortable long-form reading.

## 5. Nine Reusable Micro-Ornament Primitives

1. **Ticked Calibration Frame (`.mg-frame`):** `1px` `#0B0B0B` box with inward perimeter tick marks and 2 diagonal corner anchor dots.
2. **Angled-End Linear Tick Ruler (`.mg-ruler`):** Horizontal `1px` baseline with downward ticks, `45°` slanted end-ticks, and a live `--pos` tracking dot.
3. **Circular Reticle Dial:** Radial tick ring with 4 cardinal crosshairs and 1 solid orbital dot.
4. **Dimension Callout (`.mg-dim-line`):** `•——— LABEL ———•` with `4px` solid terminal dots.
5. **Hollow-Dot Leader Line:** Horizontal hairline terminating in a hollow circle.
6. **45° Diagonal Hatch (`--hatch-45`):** Used for disabled states, locked controls, and intersecting specimen regions.
7. **Stepped Dot Matrix & `+` Crosshairs:** Radial-weighted filled dots paired with `+` registration marks.
8. **Solid-to-Hollow `LINK` Splines:** Top solid nodes routed via pinched cubic-bezier curves to bottom hollow nodes.
9. **Segmented Pulse Strip & Vertical Margin Labels:** Inline rectangular pulse indicators and `writing-mode: vertical-rl` rotated plate codes.

## 6. Three Layout Archetypes

- **Archetype A — Standard Specimen Sheet:** Top 2-column header (`SERIES` / `REF.`) -> Centered calibrated frame -> Bottom asymmetric footer (left bold title + index; right 4-line mono telemetry). Used in `playground/` cards.
- **Archetype B — Asymmetric Split Telemetry (`SLICE`):** Left ~65% calibrated canvas + bottom ruler; right ~35% instrument dial, thick-underlined title, 4-line live telemetry, and stacked hairline controls. Used in `docs/` `HeroDemo`.
- **Archetype C — Radial / Centered Emblem:** Centered radial reticle with perimeter callouts and vertical margin labels. Used for `docs/` architecture and touch-arbitration diagrams.

## 7. Interactive States & Accessibility Invariants

- **Active / Selected:** Inverted ink (`background: #0b0b0b; color: #ffffff;`).
- **Focus:** `outline: 2px solid #0b0b0b; outline-offset: 2px;`.
- **Disabled:** `opacity: 0.65` + `--hatch-45` overlay.
- **Dual-Contrast Handle Rule:** Interactive handles use a `36px` hit target without `pointer-events: none` on the knob/tag/dots (only on the inner guide line), paired with `#0B0B0B` + `#FFFFFF` dual-contrast edges so the divider remains legible over both white paper and inverted `#0B0B0B` plates.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables transitions.

## 8. Application Mapping

- **`docs/` (`Astro 7 + Tailwind v4 + Svelte 5`):** Sticky opaque `#FFFFFF` header, Archetype B `HeroDemo` with 5 switchable procedural specimens, `LINK` adapter routing diagram, `CodeTabs` with monochrome highlighting, collapsed `1px` `dragMode` grid, and accurate API/keyboard tables.
- **`playground/` (`Vite + 5 Frameworks`):** Global `1px` specimen bench toolbar (`ORIENTATION`, `DRAG MODE`, `SLOP`, `SCENE`, `DISABLED`) driving 5 Archetype A specimen cards (`FIG.01`–`FIG.05`) for `@compair/svelte`, `@compair/solid`, `@compair/react`, `@compair/vue`, and `@compair/core`.
