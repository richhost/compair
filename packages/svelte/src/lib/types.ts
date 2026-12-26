import type { CompareSliderState, DragMode, Orientation } from "@compair/core";
import type { Snippet } from "svelte";
import type { SvelteHTMLElements } from "svelte/elements";

export type CompareRootProps = Omit<SvelteHTMLElements["div"], "children"> & {
  /** Slider orientation. @default "horizontal" */
  orientation?: Orientation;
  /** Bindable position percentage (0-100). Use `bind:position` for two-way binding, or `createCompare()` for one-way controlled updates. */
  position?: number;
  /** Uncontrolled initial position percentage (0-100). @default 50 */
  defaultPosition?: number;
  /** Keyboard step percentage. Set to 0 to disable. @default 5 */
  step?: number;
  /** Whether slider movement is disabled. @default false */
  disabled?: boolean;
  /** Accessible label for the slider handle. @default "Compare slider" */
  label?: string;
  /** Minimum touch movement (px) before locking into drag. @default 8 */
  touchSlop?: number;
  /** Controls where pointer/touch drag gestures can start. @default "auto" */
  dragMode?: DragMode;
  /** Callback fired when position changes. */
  onPositionChange?: (position: number) => void;
  /** Callback fired when dragging state changes. */
  onDraggingChange?: (dragging: boolean) => void;
  /** Child content receiving the current slider state. */
  children?: Snippet<[CompareSliderState]> | Snippet;
};

export type CompareBeforeProps = SvelteHTMLElements["div"];

export type CompareAfterProps = SvelteHTMLElements["div"];

export type CompareDividerProps = SvelteHTMLElements["div"];

export type CompareHandleProps = Omit<SvelteHTMLElements["div"], "children"> & {
  /** Optional custom handle content receiving the current slider state. */
  children?: Snippet<[CompareSliderState]> | Snippet;
};
