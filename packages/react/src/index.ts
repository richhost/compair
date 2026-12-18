import { CompareAfter } from "./compare-after.js";
import { CompareBefore } from "./compare-before.js";
import { CompareHandle } from "./compare-handle.js";
import { CompareRoot } from "./compare-root.js";

export const Compare = {
  Root: CompareRoot,
  Before: CompareBefore,
  After: CompareAfter,
  Handle: CompareHandle,
};

export { CompareAfter, CompareBefore, CompareHandle, CompareRoot };
export { useCompareContext } from "./context.js";
export type {
  CompareAfterProps,
  CompareBeforeProps,
  CompareHandleProps,
  CompareRootProps,
} from "./types.js";
export { useCompare, type UseCompareReturn } from "./use-compare.js";
export { createCompareSlider } from "@compair/core";
export type {
  CompareSliderOptions,
  CompareSliderState,
  DragMode,
  Orientation,
  StyleInput,
} from "@compair/core";
