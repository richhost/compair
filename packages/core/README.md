# @compair/core

Zero-dependency headless compare slider controller with WAI-ARIA slider semantics, CSS `--position` clipping, and mobile touch-scroll arbitration.

## Install

```bash
bun add @compair/core
```

## Minimal Example

```ts
import { createCompareSlider } from "@compair/core";

const root = document.querySelector<HTMLElement>("[data-compair-root]")!;
const handle = document.querySelector<HTMLElement>("[data-compair-handle]")!;

const slider = createCompareSlider({
  defaultPosition: 50,
  dragMode: "auto",
  onPositionChange: (pos) => console.log(pos),
});

slider.bindRoot(root);
slider.bindHandle(handle);
```

## Exports

- `createCompareSlider(options?)` -> `{ getSnapshot, subscribe, setOptions, setPosition, increment, decrement, reset, getRootAttrs, getBeforeAttrs, getAfterAttrs, getHandleAttrs, bindRoot, bindHandle }`
- Utilities: `clamp`, `mergeClass`, `mergeStyle`, `toStyleString`
- Types: `CompareSliderOptions`, `CompareSliderState`, `CompareSliderInstance`, `DragMode`, `Orientation`, `StyleInput`

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variable: `--position` (`0%`–`100%`)

## Pitfalls

- `slider.setOptions(next)` **replaces** the full options object; omitted options reset to defaults.
- Never put `pointer-events: none` on the interactive handle element if using `dragMode="handle"` or `"touch-handle"`.
- Headless: `getHandleAttrs()` sets positioning & `role="slider"`, not width/height/colors. Style `[data-compair-handle]` yourself.
