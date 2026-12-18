# @compair/solid

Pure headless Solid 2.0 compare slider compound primitives built on `@compair/core`.

## Install

```bash
bun add @compair/solid
```

## Minimal Example

```tsx
import { Compare } from "@compair/solid";
import { createSignal } from "solid-js";

export function Example() {
  const [position, setPosition] = createSignal(50);

  return (
    <Compare.Root
      position={position()}
      onPositionChange={setPosition}
      dragMode="auto"
      label="Before and after"
    >
      <Compare.Before>
        <img src="/before.jpg" alt="Before" draggable={false} />
      </Compare.Before>
      <Compare.After>
        <img src="/after.jpg" alt="After" draggable={false} />
      </Compare.After>
      <Compare.Handle class="handle" />
    </Compare.Root>
  );
}
```

## Exports

- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Handle` (also `CompareRoot`, `CompareBefore`, `CompareAfter`, `CompareHandle`)
- `createCompare(() => options)` primitive, `useCompareContext()`
- Re-exports `createCompareSlider` and core types from `@compair/core`

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variable: `--position` (`0%`–`100%`)

## Pitfalls

- Pure headless: give `<Compare.Handle>` explicit dimensions and visual styling.
- Never put `pointer-events: none` on interactive handle knobs/tags inside `<Compare.Handle>`.
- Set `draggable={false}` on `<img>` elements inside `Before` / `After`.
