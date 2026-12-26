---
name: compair
description: Build and style accessible before/after compare sliders using @compair/core, @compair/svelte, @compair/react, @compair/vue, or @compair/solid. Use when implementing image/UI comparison, troubleshooting handle dragging or mobile touch-scroll conflicts, or wiring controlled/uncontrolled slider state.
---

# compair

Pure headless compare slider compound primitives with WAI-ARIA slider semantics, CSS `--position` clipping, and mobile touch-scroll arbitration.

## Package Selection

| Framework | Package | Install | State Binding |
| :--- | :--- | :--- | :--- |
| Svelte 5 | `@compair/svelte` | `bun add @compair/svelte` | `bind:position` or `defaultPosition` |
| React 18/19 | `@compair/react` | `bun add @compair/react` | `position` + `onPositionChange` or `defaultPosition` |
| Vue 3 | `@compair/vue` | `bun add @compair/vue` | `v-model:position` or `defaultPosition` |
| Solid 2.0 | `@compair/solid` | `bun add @compair/solid` | `position={pos()}` + `onPositionChange` or `defaultPosition` |
| Vanilla JS | `@compair/core` | `bun add @compair/core` | `createCompareSlider(options)` + `bindRoot` / `bindHandle` |

## Compound Parts

- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider` (optional unclamped decorative split line), `Compare.Handle` (interactive `role="slider"` separator)

## High-Signal Rules & Anti-Patterns

1. **Pure headless**: Zero built-in CSS or icons. Always give `Compare.Handle` explicit dimensions (e.g. `width: 36px; height: 100%` for horizontal) and visual styling.
2. **Never put `pointer-events: none` on handle knobs or readout tags** inside `Compare.Handle`. Only inner decorative guide lines should use `pointer-events: none`; otherwise `dragMode="handle"`, `"touch-handle"`, and vertical `"auto"` dragging will break.
3. **Set `draggable="false"` (or `draggable={false}`)** on `<img>` elements inside `Compare.Before` and `Compare.After`.
4. **Use `label="..."` on `Compare.Root`** to set the handle's `aria-label` (or pass `aria-label` directly to `Compare.Handle`).
5. **`setOptions` in `@compair/core` is a full replacement**: Omitted options reset to defaults. Always pass the complete options object.
6. **Svelte 5 `position` is `$bindable()`**: Use `bind:position` for two-way binding, or `createCompare(() => options)` for strict one-way controlled state.
7. **Touch scroll vs drag**: Default `dragMode="auto"` lets mouse drag anywhere while yielding vertical swipes to page scroll in horizontal mode, and restricts vertical-mode touch to `Compare.Handle`. Use `dragMode="touch-handle"` on tall editorial pages.
8. **Testing**: Always flush framework renders between `pointerdown`, `pointermove`, and `pointerup` (`act`, `nextTick`, `flushSync`, `flush`).
9. **Decoupled divider & edge-clamped handle**: For oversized handle knobs that must not clip at `0%` / `100%`, render `<Compare.Divider />` (unclamped `var(--position)`) alongside `<Compare.Handle />` and set `--handle-inset: <radius>` (e.g. `44px` for an `88px` knob, with `@media` overrides) on `[data-compair-root]`. The split line and `clip-path` still reach `0%` and `100%` while the knob stays inside `[inset, 100% - inset]`.

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`, clamps handle center inside `[inset, 100% - inset]`)

## Local References

- Package-specific minimal examples: `node_modules/@compair/<pkg>/README.md`
- Full Markdown reference (when docs server is running): `/llms-full.txt`
