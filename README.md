# compair

Pure headless, framework-agnostic compare slider compound primitives built on a zero-dependency TypeScript core (`@compair/core`), with thin adapters for **Svelte 5** (`@compair/svelte`), **Solid 2.0** (`@compair/solid`), **React** (`@compair/react`), and **Vue 3** (`@compair/vue`).

- **Zero built-in visual chrome**: no icons, no colors, no `<style>` blocks. You own 100% of the markup and styling.
- **Compound Parts**: `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider`, `Compare.Handle` (also exported flat as `CompareRoot`, `CompareBefore`, `CompareAfter`, `CompareDivider`, `CompareHandle`).
- **Accessible by default**: WAI-ARIA `role="slider"`, `aria-valuenow`, `aria-orientation`, `aria-disabled`, and keyboard navigation (`Arrow*`, `Shift+Arrow*`, `PageUp/PageDown`, `Home`, `End`) without blocking `Tab`.
- **Touch scroll vs drag arbitration**: Built-in `touchSlop` (default `8px`) + biased axis lock (`dragMode: "auto"` by default: horizontal allows dragging anywhere while yielding vertical/diagonal swipes to scroll; vertical restricts touch to `<Compare.Handle>` so page scrolling never conflicts). Also supports `"root"`, `"touch-handle"`, and `"handle"`.

## Usage

### `@compair/svelte`

```svelte
<script lang="ts">
  import { Compare } from "@compair/svelte";

  let position = $state(50);
</script>

<Compare.Root bind:position step={5}>
  <Compare.Before>
    <img src="/before.jpg" alt="Before" draggable="false" />
  </Compare.Before>
  <Compare.After>
    <img src="/after.jpg" alt="After" draggable="false" />
  </Compare.After>
  <Compare.Handle class="my-handle">
    {#snippet children(state)}
      <span>{Math.round(state.position)}%</span>
    {/snippet}
  </Compare.Handle>
</Compare.Root>
```

### `@compair/solid`

```tsx
import { Compare } from "@compair/solid";

export function Example() {
  return (
    <Compare.Root defaultPosition={50}>
      <Compare.Before>
        <img src="/before.jpg" alt="Before" draggable={false} />
      </Compare.Before>
      <Compare.After>
        <img src="/after.jpg" alt="After" draggable={false} />
      </Compare.After>
      <Compare.Handle class="my-handle">
        {(state) => <span>{Math.round(state().position)}%</span>}
      </Compare.Handle>
    </Compare.Root>
  );
}
```

### `@compair/react`

```tsx
import { Compare } from "@compair/react";

export function Example() {
  return (
    <Compare.Root defaultPosition={50}>
      <Compare.Before>
        <img src="/before.jpg" alt="Before" draggable={false} />
      </Compare.Before>
      <Compare.After>
        <img src="/after.jpg" alt="After" draggable={false} />
      </Compare.After>
      <Compare.Handle className="my-handle">
        {(state) => <span>{Math.round(state.position)}%</span>}
      </Compare.Handle>
    </Compare.Root>
  );
}
```

### `@compair/vue`

```vue
<script setup lang="ts">
import { Compare } from "@compair/vue";
import { ref } from "vue";

const position = ref(50);
</script>

<template>
  <Compare.Root v-model:position="position">
    <Compare.Before>
      <img src="/before.jpg" alt="Before" draggable="false" />
    </Compare.Before>
    <Compare.After>
      <img src="/after.jpg" alt="After" draggable="false" />
    </Compare.After>
    <Compare.Handle class="my-handle" #default="{ state }">
      <span>{{ Math.round(state.position) }}%</span>
    </Compare.Handle>
  </Compare.Root>
</template>
```

### `@compair/core`

```ts
import { createCompareSlider } from "@compair/core";

const slider = createCompareSlider({ defaultPosition: 50, step: 5 });
```

## Styling & Data Attributes

The headless parts expose `data-*` attributes and CSS variables for styling:

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`, clamps handle center inside `[inset, 100% - inset]` when decoupled from `<Compare.Divider />`)

```css
[data-compair-root] {
  --handle-inset: 22px; /* keep a 44px knob inside 0% and 100% edges */
}
[data-compair-divider] {
  width: 2px;
  background: #093f92;
}
```
