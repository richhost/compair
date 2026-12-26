# @compair/react

Pure headless React 18/19 compare slider compound primitives built on `@compair/core` (`"use client"` ready).

## Install

```bash
bun add @compair/react
```

## Minimal Example

```tsx
import { Compare } from "@compair/react";
import { useState } from "react";

export function Example() {
  const [position, setPosition] = useState(50);

  return (
    <Compare.Root
      position={position}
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
      <Compare.Handle className="handle" />
    </Compare.Root>
  );
}
```

## Exports

- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider`, `Compare.Handle` (also `CompareRoot`, `CompareBefore`, `CompareAfter`, `CompareDivider`, `CompareHandle`)
- `useCompare(options?)` hook, `useCompareContext()`
- Re-exports `createCompareSlider` and core types from `@compair/core`

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`)

## Pitfalls

- Pure headless: give `<Compare.Handle>` explicit dimensions and visual styling.
- Never put `pointer-events: none` on interactive handle knobs/tags inside `<Compare.Handle>`.
- Set `draggable={false}` on `<img>` elements inside `Before` / `After`.
- Use `label="..."` on `Compare.Root` (or `aria-label` on `Compare.Handle`) for accessible naming.
- For oversized knobs, render `<Compare.Divider />` alongside `<Compare.Handle />` and set `--handle-inset` on `[data-compair-root]` so the knob stays inside `0%` and `100%`.
