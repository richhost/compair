# @compair/vue

Pure headless Vue 3 compare slider compound primitives built on `@compair/core`.

## Install

```bash
bun add @compair/vue
```

## Minimal Example

```vue
<script setup lang="ts">
import { Compare } from "@compair/vue";
import { ref } from "vue";

const position = ref(50);
</script>

<template>
  <Compare.Root v-model:position="position" drag-mode="auto" label="Before and after">
    <Compare.Before>
      <img src="/before.jpg" alt="Before" draggable="false" />
    </Compare.Before>
    <Compare.After>
      <img src="/after.jpg" alt="After" draggable="false" />
    </Compare.After>
    <Compare.Handle class="handle" />
  </Compare.Root>
</template>
```

## Exports

- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider`, `Compare.Handle` (also `CompareRoot`, `CompareBefore`, `CompareAfter`, `CompareDivider`, `CompareHandle`)
- `useCompare(options?)` composable, `useCompareContext()`
- Types: `CompareRootProps`, `CompareBeforeProps`, `CompareAfterProps`, `CompareDividerProps`, `CompareHandleProps` + `@compair/core` types

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`)

## Pitfalls

- Pure headless: give `<Compare.Handle>` explicit dimensions and visual styling.
- Never put `pointer-events: none` on interactive handle knobs/tags inside `<Compare.Handle>`.
- Set `draggable="false"` on `<img>` elements inside `Before` / `After`.
- Array `:style="[styleA, styleB]"` and user `aria-*` overrides are supported natively on all parts.
- For oversized knobs, render `<Compare.Divider />` alongside `<Compare.Handle />` and set `--handle-inset` on `[data-compair-root]` so the knob stays inside `0%` and `100%`.
