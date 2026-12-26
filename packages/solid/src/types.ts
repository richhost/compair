import type {
  CompareSliderState,
  DragMode,
  Orientation,
  StyleInput,
} from "@compair/core";
import type { JSX } from "@solidjs/web";
import type { Accessor } from "solid-js";

export type CompareRootProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "children" | "style"
> & {
  /** Custom inline style merged onto the root element. */
  style?: StyleInput;
  /** Slider orientation. @default "horizontal" */
  orientation?: Orientation;
  /** Controlled position percentage (0-100). */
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
  /** Child content or render function receiving the reactive slider state. */
  children?: JSX.Element | ((state: Accessor<CompareSliderState>) => JSX.Element);
};

export type CompareBeforeProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "style"
> & {
  /** Custom inline style merged onto the before container. */
  style?: StyleInput;
};

export type CompareAfterProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "style"
> & {
  /** Custom inline style merged onto the after container. */
  style?: StyleInput;
};

export type CompareDividerProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "style"
> & {
  /** Custom inline style merged onto the divider element. */
  style?: StyleInput;
};

export type CompareHandleProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "children" | "style"
> & {
  /** Custom inline style merged onto the handle element. */
  style?: StyleInput;
  /** Optional custom handle content or render function receiving reactive state. */
  children?: JSX.Element | ((state: Accessor<CompareSliderState>) => JSX.Element);
};
