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

- `createCompareSlider(options?)` -> `{ getSnapshot, subscribe, setOptions, setPosition, increment, decrement, reset, getRootAttrs, getBeforeAttrs, getAfterAttrs, getDividerAttrs, getHandleAttrs, bindRoot, bindHandle }`
- Utilities: `clamp`, `mergeClass`, `mergeStyle`, `toStyleString`
- Types: `CompareSliderOptions`, `CompareSliderState`, `CompareSliderInstance`, `RootAttrs`, `BeforeAttrs`, `AfterAttrs`, `DividerAttrs`, `HandleAttrs`, `DragMode`, `Orientation`, `StyleInput`

## Styling Contract

- Parts: `[data-compair-root]`, `[data-compair-before]`, `[data-compair-after]`, `[data-compair-divider]`, `[data-compair-handle]`
- States: `[data-orientation="horizontal" | "vertical"]`, `[data-dragging]`, `[data-disabled]`
- CSS variables: `--position` (`0%`–`100%`), optional `--handle-inset` (default `0px`, clamps handle center inside `[inset, 100% - inset]` for decoupled divider lines)

## Pitfalls

- `slider.setOptions(next)` **replaces** the full options object; omitted options reset to defaults.
- Never put `pointer-events: none` on the interactive handle element if using `dragMode="handle"` or `"touch-handle"`.
- Headless: `getHandleAttrs()` sets positioning & `role="slider"`, not width/height/colors. Style `[data-compair-handle]` yourself.
- Decoupled divider: use `getDividerAttrs()` for an unclamped visual split line (`left: var(--position)`) alongside `--handle-inset` on `[data-compair-root]` to keep oversized knobs inside `0%` and `100%`.
