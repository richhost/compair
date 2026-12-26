export type Orientation = "horizontal" | "vertical";

export type DragMode = "auto" | "root" | "handle" | "touch-handle";

export type StyleInput =
  | string
  | Record<string, string | number | null | undefined>
  | null
  | undefined;

export interface CompareSliderOptions {
  /** Slider orientation. @default "horizontal" */
  orientation?: Orientation;
  /** Controlled position percentage (0-100). */
  position?: number;
  /** Uncontrolled initial position percentage (0-100). @default 50 */
  defaultPosition?: number;
  /** Keyboard step percentage. Set to 0 to disable keyboard stepping. @default 5 */
  step?: number;
  /** Whether slider movement is disabled. @default false */
  disabled?: boolean;
  /** Accessible label for the slider handle. @default "Compare slider" */
  label?: string;
  /**
   * Minimum touch movement in pixels before locking into a drag gesture.
   * Helps distinguish scrolling from dragging on touchscreens.
   * Set to `0` to drag immediately on touchstart.
   * @default 8
   */
  touchSlop?: number;
  /**
   * Controls where pointer/touch drag gestures can start:
   * - `"auto"` (default): Horizontal allows dragging anywhere on Root (touch requires deliberate horizontal swipe, never blocks vertical scroll); Vertical allows mouse anywhere on Root, but restricts touch to Handle (`touch-action: auto` on Root).
   * - `"root"`: anywhere inside Root for both orientations (touch uses slop + axis lock).
   * - `"touch-handle"`: mouse anywhere inside Root; touch only on Handle (`touch-action: auto` on Root).
   * - `"handle"`: both mouse and touch only on Handle (`touch-action: auto` on Root).
   * @default "auto"
   */
  dragMode?: DragMode;
  /** Callback fired when position changes. */
  onPositionChange?: (position: number) => void;
  /** Callback fired when dragging state changes. */
  onDraggingChange?: (dragging: boolean) => void;
}

export interface CompareSliderState {
  readonly position: number;
  readonly dragging: boolean;
  readonly orientation: Orientation;
  readonly disabled: boolean;
  readonly step: number;
  readonly label: string;
  readonly dragMode: DragMode;
}

export interface RootAttrs {
  "data-compair-root": "";
  "data-orientation": Orientation;
  "data-dragging"?: "";
  "data-disabled"?: "";
  style: string;
}

export interface BeforeAttrs {
  "data-compair-before": "";
  "data-orientation": Orientation;
  style: string;
}

export interface AfterAttrs {
  "data-compair-after": "";
  "data-orientation": Orientation;
  style: string;
}

export interface DividerAttrs {
  "data-compair-divider": "";
  "data-orientation": Orientation;
  "data-dragging"?: "";
  "data-disabled"?: "";
  "aria-hidden": "true";
  style: string;
}

export interface HandleAttrs {
  "data-compair-handle": "";
  "data-orientation": Orientation;
  "data-dragging"?: "";
  "data-disabled"?: "";
  role: "slider";
  tabindex: number;
  "aria-label": string;
  "aria-valuenow": number;
  "aria-valuemin": 0;
  "aria-valuemax": 100;
  "aria-orientation": Orientation;
  "aria-disabled": boolean;
  style: string;
}

export interface CompareSliderInstance {
  getSnapshot(): CompareSliderState;
  subscribe(listener: () => void): () => void;
  /** Replaces the full options object; omitted options reset to their defaults. */
  setOptions(options: CompareSliderOptions): void;
  setPosition(value: number): void;
  increment(amount?: number): void;
  decrement(amount?: number): void;
  reset(): void;
  getRootAttrs(state?: CompareSliderState): RootAttrs;
  getBeforeAttrs(state?: CompareSliderState): BeforeAttrs;
  getAfterAttrs(state?: CompareSliderState): AfterAttrs;
  getDividerAttrs(state?: CompareSliderState): DividerAttrs;
  getHandleAttrs(state?: CompareSliderState): HandleAttrs;
  bindRoot(element: HTMLElement): () => void;
  bindHandle(element: HTMLElement): () => void;
}
