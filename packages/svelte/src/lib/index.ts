import CompareAfter from "./compare-after.svelte";
import CompareBefore from "./compare-before.svelte";
import CompareDivider from "./compare-divider.svelte";
import CompareHandle from "./compare-handle.svelte";
import CompareRoot from "./compare-root.svelte";

export const Compare = {
  Root: CompareRoot,
  Before: CompareBefore,
  After: CompareAfter,
  Divider: CompareDivider,
  Handle: CompareHandle,
};

export { CompareAfter, CompareBefore, CompareDivider, CompareHandle, CompareRoot };
export { useCompareContext, type CompareContext } from "./context.js";
export { createCompare } from "./create-compare.svelte.js";
export { createCompareSlider } from "@compair/core";
export type {
  CompareSliderOptions,
  CompareSliderState,
  DragMode,
  Orientation,
  StyleInput,
} from "@compair/core";
export type {
  CompareAfterProps,
  CompareBeforeProps,
  CompareDividerProps,
  CompareHandleProps,
  CompareRootProps,
} from "./types.js";
