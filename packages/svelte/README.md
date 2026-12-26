# @compair/svelte

Pure headless Svelte 5 compare slider compound primitives built on `@compair/core`.

## Install

```bash
bun add @compair/svelte
```

## Minimal Example

```svelte
<script lang="ts">
  import { Compare } from "@compair/svelte";
  let position = $state(50);
</script>

<Compare.Root bind:position dragMode="auto" label="Before and after">
  <Compare.Before>
    <img src="/before.jpg" alt="Before" draggable="false" />
  </Compare.Before>
  <Compare.After>
    <img src="/after.jpg" alt="After" draggable="false" />
  </Compare.After>
  <Compare.Handle class="handle" />
</Compare.Root>
```

## Exports

- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider`, `Compare.Handle` (also `CompareRoot`, `CompareBefore`, `CompareAfter`, `CompareDivider`, `CompareHandle`)
- `createCompare(() => options)` Svelte 5 runes primitive, `useCompareContext()`
- Re-exports `createCompareSlider` and core types from `@compair/core`

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`)

## Pitfalls

- Pure headless: give `<Compare.Handle>` explicit dimensions and visual styling.
- Never put `pointer-events: none` on interactive handle knobs/tags inside `<Compare.Handle>`.
- `position` on `Compare.Root` is `$bindable()`. Use `bind:position` for two-way binding, or `createCompare()` for strict one-way controlled state.
- Set `draggable="false"` on `<img>` elements inside `Before` / `After`.
- For oversized knobs, render `<Compare.Divider />` alongside `<Compare.Handle />` and set `--handle-inset` on `[data-compair-root]` so the knob stays inside `0%` and `100%`.
