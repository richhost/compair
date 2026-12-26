import { CompareAfter } from "./compare-after.js";
import { CompareBefore } from "./compare-before.js";
import { CompareDivider } from "./compare-divider.js";
import { CompareHandle } from "./compare-handle.js";
import { CompareRoot } from "./compare-root.js";

export const Compare = {
  Root: CompareRoot,
  Before: CompareBefore,
  After: CompareAfter,
  Divider: CompareDivider,
  Handle: CompareHandle,
};

export { CompareAfter, CompareBefore, CompareDivider, CompareHandle, CompareRoot };
export { useCompareContext } from "./context.js";
export { createCompare, type CreateCompareReturn } from "./create-compare.js";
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
