import type { DragMode, Orientation } from "@compair/core";
import type { HTMLAttributes } from "vue";

export type CompareRootProps = HTMLAttributes & {
  /** Slider orientation. @default "horizontal" */
  orientation?: Orientation;
  /** Controlled or `v-model:position` percentage (0-100). */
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
};

export type CompareBeforeProps = HTMLAttributes;

export type CompareAfterProps = HTMLAttributes;

export type CompareDividerProps = HTMLAttributes;

export type CompareHandleProps = HTMLAttributes;
