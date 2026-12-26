import type { CompareSliderState, DragMode, Orientation } from "@compair/core";
import type { HTMLAttributes, ReactNode } from "react";

export type CompareRootProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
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
  /** Child content or render function receiving the current slider state. */
  children?: ReactNode | ((state: CompareSliderState) => ReactNode);
};

export type CompareBeforeProps = HTMLAttributes<HTMLDivElement>;

export type CompareAfterProps = HTMLAttributes<HTMLDivElement>;

export type CompareDividerProps = HTMLAttributes<HTMLDivElement>;

export type CompareHandleProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Optional custom handle content or render function receiving the current state. */
  children?: ReactNode | ((state: CompareSliderState) => ReactNode);
};
