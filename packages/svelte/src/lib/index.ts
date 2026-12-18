import CompareAfter from "./compare-after.svelte";
import CompareBefore from "./compare-before.svelte";
import CompareHandle from "./compare-handle.svelte";
import CompareRoot from "./compare-root.svelte";

export const Compare = {
  Root: CompareRoot,
  Before: CompareBefore,
  After: CompareAfter,
  Handle: CompareHandle,
};

export { CompareAfter, CompareBefore, CompareHandle, CompareRoot };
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
  CompareHandleProps,
  CompareRootProps,
} from "./types.js";
