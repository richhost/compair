import type {
  AfterAttrs,
  BeforeAttrs,
  CompareSliderInstance,
  CompareSliderOptions,
  CompareSliderState,
  DividerAttrs,
  HandleAttrs,
  Orientation,
  RootAttrs,
} from "./types.js";
import { clamp } from "./utils.js";

const BEFORE_ATTRS: Record<Orientation, BeforeAttrs> = {
  horizontal: Object.freeze({
    "data-compair-before": "",
    "data-orientation": "horizontal",
    style: "clip-path: inset(0 calc(100% - var(--position)) 0 0);",
  }),
  vertical: Object.freeze({
    "data-compair-before": "",
    "data-orientation": "vertical",
    style: "clip-path: inset(0 0 calc(100% - var(--position)) 0);",
  }),
};

const AFTER_ATTRS: Record<Orientation, AfterAttrs> = {
  horizontal: Object.freeze({
    "data-compair-after": "",
    "data-orientation": "horizontal",
    style: "position: absolute; inset: 0; clip-path: inset(0 0 0 var(--position));",
  }),
  vertical: Object.freeze({
    "data-compair-after": "",
    "data-orientation": "vertical",
    style: "position: absolute; inset: 0; clip-path: inset(var(--position) 0 0 0);",
  }),
};

function normalizeStep(value?: number): number {
  if (value === undefined || !Number.isFinite(value)) return 5;
  return Math.max(0, value);
}

function normalizeTouchSlop(value?: number): number {
  if (value === undefined || !Number.isFinite(value)) return 8;
  return Math.max(0, value);
}

function findTouchById(list: TouchList, id: number | null): Touch | undefined {
  if (id === null) return undefined;
  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];
    if (item && item.identifier === id) return item;
  }
  return undefined;
}

/** Creates a framework-agnostic compare slider controller. */
export function createCompareSlider(
  initialOptions: CompareSliderOptions = {},
): CompareSliderInstance {
  let options: CompareSliderOptions = { ...initialOptions };
  let defaultPosition = clamp(initialOptions.defaultPosition ?? 50, 0, 100);
  let isControlled = initialOptions.position !== undefined;
  const abortActiveGestures = new Set<(silent?: boolean) => void>();

  let snapshot: CompareSliderState = {
    position: isControlled
      ? clamp(initialOptions.position!, 0, 100)
      : defaultPosition,
    dragging: false,
    orientation: initialOptions.orientation ?? "horizontal",
    disabled: initialOptions.disabled ?? false,
    step: normalizeStep(initialOptions.step),
    label: initialOptions.label ?? "Compare slider",
    dragMode: initialOptions.dragMode ?? "auto",
  };

  const listeners = new Set<() => void>();

  function notify() {
    for (const listener of listeners) {
      listener();
    }
  }

  function updateState(partial: Partial<CompareSliderState>): boolean {
    const next: CompareSliderState = {
      position: partial.position ?? snapshot.position,
      dragging: partial.dragging ?? snapshot.dragging,
      orientation: partial.orientation ?? snapshot.orientation,
      disabled: partial.disabled ?? snapshot.disabled,
      step: partial.step ?? snapshot.step,
      label: partial.label ?? snapshot.label,
      dragMode: partial.dragMode ?? snapshot.dragMode,
    };

    if (
      Object.is(next.position, snapshot.position) &&
      Object.is(next.dragging, snapshot.dragging) &&
      Object.is(next.orientation, snapshot.orientation) &&
      Object.is(next.disabled, snapshot.disabled) &&
      Object.is(next.step, snapshot.step) &&
      Object.is(next.label, snapshot.label) &&
      Object.is(next.dragMode, snapshot.dragMode)
    ) {
      return false;
    }

    snapshot = next;
    notify();
    return true;
  }

  function setPosition(value: number) {
    const clamped = clamp(value, 0, 100);
    if (Object.is(clamped, snapshot.position)) return;

    if (!isControlled) {
      updateState({ position: clamped });
    }
    options.onPositionChange?.(clamped);
  }

  function setDragging(dragging: boolean) {
    if (updateState({ dragging })) {
      options.onDraggingChange?.(dragging);
    }
  }

  function setOptions(nextOptions: CompareSliderOptions) {
    const prevOrientation = snapshot.orientation;
    const prevDragMode = snapshot.dragMode;
    const wasDragging = snapshot.dragging;

    options = { ...nextOptions };
    isControlled = nextOptions.position !== undefined;
    if (nextOptions.defaultPosition !== undefined) {
      defaultPosition = clamp(nextOptions.defaultPosition, 0, 100);
    }

    const nextDisabled = nextOptions.disabled ?? false;
    const nextOrientation = nextOptions.orientation ?? "horizontal";
    const nextDragMode = nextOptions.dragMode ?? "auto";
    const shouldAbort =
      nextDisabled ||
      nextOrientation !== prevOrientation ||
      nextDragMode !== prevDragMode;

    if (shouldAbort) {
      for (const abort of abortActiveGestures) {
        abort(true);
      }
    }

    updateState({
      position: isControlled
        ? clamp(nextOptions.position!, 0, 100)
        : snapshot.position,
      dragging: shouldAbort ? false : snapshot.dragging,
      orientation: nextOrientation,
      disabled: nextDisabled,
      step: normalizeStep(nextOptions.step),
      label: nextOptions.label ?? "Compare slider",
      dragMode: nextDragMode,
    });

    if (shouldAbort && wasDragging) {
      options.onDraggingChange?.(false);
    }
  }

  function increment(amount = snapshot.step) {
    if (snapshot.disabled || !Number.isFinite(amount) || amount <= 0) return;
    setPosition(snapshot.position + amount);
  }

  function decrement(amount = snapshot.step) {
    if (snapshot.disabled || !Number.isFinite(amount) || amount <= 0) return;
    setPosition(snapshot.position - amount);
  }

  function reset() {
    if (snapshot.disabled) return;
    setPosition(defaultPosition);
  }

  function isTouchHandleOnly(state: CompareSliderState): boolean {
    return (
      state.dragMode === "handle" ||
      state.dragMode === "touch-handle" ||
      (state.dragMode === "auto" && state.orientation === "vertical")
    );
  }

  function getRootAttrs(state: CompareSliderState = snapshot): RootAttrs {
    const touchAction = isTouchHandleOnly(state)
      ? "auto"
      : state.orientation === "horizontal"
        ? "pan-y pinch-zoom"
        : "pan-x pinch-zoom";

    const attrs: RootAttrs = {
      "data-compair-root": "",
      "data-orientation": state.orientation,
      "data-dragging": state.dragging ? "" : undefined,
      "data-disabled": state.disabled ? "" : undefined,
      style: `--position: ${state.position}%; position: relative; overflow: clip; touch-action: ${touchAction}; user-select: none;`,
    };
    return attrs;
  }

  function getBeforeAttrs(state: CompareSliderState = snapshot): BeforeAttrs {
    return BEFORE_ATTRS[state.orientation];
  }

  function getAfterAttrs(state: CompareSliderState = snapshot): AfterAttrs {
    return AFTER_ATTRS[state.orientation];
  }

  function getDividerAttrs(state: CompareSliderState = snapshot): DividerAttrs {
    const isHorizontal = state.orientation === "horizontal";
    const positionStyle = isHorizontal
      ? "position: absolute; top: 0; bottom: 0; left: var(--position); transform: translateX(-50%);"
      : "position: absolute; left: 0; right: 0; top: var(--position); transform: translateY(-50%);";

    const attrs: DividerAttrs = {
      "data-compair-divider": "",
      "data-orientation": state.orientation,
      "data-dragging": state.dragging ? "" : undefined,
      "data-disabled": state.disabled ? "" : undefined,
      "aria-hidden": "true",
      style: `${positionStyle} pointer-events: none;`,
    };
    return attrs;
  }

  function getHandleAttrs(state: CompareSliderState = snapshot): HandleAttrs {
    const isHorizontal = state.orientation === "horizontal";
    const positionStyle = isHorizontal
      ? "position: absolute; top: 0; bottom: 0; left: clamp(var(--handle-inset, 0px), var(--position), calc(100% - var(--handle-inset, 0px))); transform: translateX(-50%);"
      : "position: absolute; left: 0; right: 0; top: clamp(var(--handle-inset, 0px), var(--position), calc(100% - var(--handle-inset, 0px))); transform: translateY(-50%);";
    const cursorStyle = state.disabled
      ? "not-allowed"
      : isHorizontal
        ? "ew-resize"
        : "ns-resize";

    const handleTouchAction =
      isTouchHandleOnly(state) || !isHorizontal ? "none" : "pan-y pinch-zoom";

    const attrs: HandleAttrs = {
      "data-compair-handle": "",
      "data-orientation": state.orientation,
      "data-dragging": state.dragging ? "" : undefined,
      "data-disabled": state.disabled ? "" : undefined,
      role: "slider",
      tabindex: state.disabled ? -1 : 0,
      "aria-label": state.label,
      "aria-valuenow": Math.round(state.position * 100) / 100,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-orientation": state.orientation,
      "aria-disabled": state.disabled,
      style: `${positionStyle} touch-action: ${handleTouchAction}; cursor: ${cursorStyle};`,
    };
    return attrs;
  }

  function bindRoot(element: HTMLElement): () => void {
    const isInsideHandle = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      const handle = target.closest("[data-compair-handle]");
      if (!handle || !element.contains(handle)) return false;
      const closestRoot = handle.closest("[data-compair-root]");
      return closestRoot === null || closestRoot === element;
    };

    const updateFromCoords = (
      clientX: number,
      clientY: number,
      rect: DOMRect,
      grabOffset = 0,
    ) => {
      const isHorizontal = snapshot.orientation === "horizontal";
      const max = isHorizontal ? rect.width : rect.height;
      if (max <= 0) return;
      const coord = isHorizontal ? clientX : clientY;
      const offset = isHorizontal ? rect.left : rect.top;
      setPosition(((coord - grabOffset - offset) / max) * 100);
    };

    const computeGrabOffset = (
      clientX: number,
      clientY: number,
      rect: DOMRect,
    ): number => {
      const isHorizontal = snapshot.orientation === "horizontal";
      const max = isHorizontal ? rect.width : rect.height;
      const coord = isHorizontal ? clientX : clientY;
      const offset = isHorizontal ? rect.left : rect.top;
      const handleCoord = offset + (snapshot.position / 100) * max;
      return coord - handleCoord;
    };

    // Mouse / Pen (PointerEvent; touch is handled exclusively via TouchEvent below)
    let activePointerCleanup: ((silent?: boolean) => void) | null = null;

    const onPointerDown = (event: PointerEvent) => {
      if (snapshot.disabled || event.button !== 0 || event.pointerType === "touch") {
        return;
      }
      const startedOnHandle = isInsideHandle(event.target);
      if (snapshot.dragMode === "handle" && !startedOnHandle) {
        return;
      }

      activePointerCleanup?.();
      activePointerCleanup = null;

      const pointerId = event.pointerId;
      const rect = element.getBoundingClientRect();
      const grabOffset = startedOnHandle
        ? computeGrabOffset(event.clientX, event.clientY, rect)
        : 0;

      const endPointerDrag = (silent = false) => {
        if (!activePointerCleanup) return;
        const cleanup = activePointerCleanup;
        activePointerCleanup = null;
        cleanup(silent);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerId !== pointerId) return;
        if (snapshot.disabled) {
          endPointerDrag();
          return;
        }
        updateFromCoords(
          e.clientX,
          e.clientY,
          element.getBoundingClientRect(),
          grabOffset,
        );
      };

      const onPointerEnd = (e: PointerEvent) => {
        if (e.pointerId !== pointerId) return;
        endPointerDrag();
      };

      activePointerCleanup = (silent = false) => {
        try {
          if (element.hasPointerCapture?.(pointerId)) {
            element.releasePointerCapture(pointerId);
          }
        } catch {
          // Ignore synthetic pointer events in test environments.
        }
        element.removeEventListener("pointermove", onPointerMove);
        element.removeEventListener("pointerup", onPointerEnd);
        element.removeEventListener("pointercancel", onPointerEnd);
        element.removeEventListener("lostpointercapture", onPointerEnd);
        if (!silent) setDragging(false);
      };

      try {
        element.setPointerCapture?.(pointerId);
      } catch {
        // Ignore synthetic pointer events in test environments.
      }

      element.addEventListener("pointermove", onPointerMove);
      element.addEventListener("pointerup", onPointerEnd);
      element.addEventListener("pointercancel", onPointerEnd);
      element.addEventListener("lostpointercapture", onPointerEnd);

      setDragging(true);
      if (!startedOnHandle) {
        updateFromCoords(event.clientX, event.clientY, rect, 0);
      }
    };

    const onDragStart = (event: DragEvent) => {
      if (!snapshot.disabled) {
        event.preventDefault();
      }
    };

    // Touch (TouchEvent with passive touchstart + non-passive touchmove axis lock)
    let touchPhase: "idle" | "pending" | "comparing" | "scrolling" = "idle";
    let activeTouchId: number | null = null;
    let startX = 0;
    let startY = 0;
    let touchGrabOffset = 0;

    const resetTouch = (silent = false) => {
      const wasComparing = touchPhase === "comparing";
      touchPhase = "idle";
      activeTouchId = null;
      touchGrabOffset = 0;
      if (!silent && wasComparing) setDragging(false);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (snapshot.disabled) return;
      if (event.touches.length > 1) {
        resetTouch();
        return;
      }

      const startedOnHandle = isInsideHandle(event.target);
      const touchHandleOnly = isTouchHandleOnly(snapshot);
      if (touchHandleOnly && !startedOnHandle) {
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) return;

      activeTouchId = touch.identifier;
      startX = touch.clientX;
      startY = touch.clientY;
      const rect = element.getBoundingClientRect();
      touchGrabOffset = startedOnHandle
        ? computeGrabOffset(touch.clientX, touch.clientY, rect)
        : 0;

      const touchSlop = normalizeTouchSlop(options.touchSlop);
      if (touchHandleOnly && startedOnHandle) {
        touchPhase = "comparing";
        setDragging(true);
      } else if (touchSlop === 0) {
        touchPhase = "comparing";
        setDragging(true);
        if (!startedOnHandle) {
          updateFromCoords(touch.clientX, touch.clientY, rect, 0);
        }
      } else {
        touchPhase = "pending";
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (touchPhase === "idle" || touchPhase === "scrolling") return;
      if (event.touches.length > 1) {
        resetTouch();
        return;
      }

      const touch = findTouchById(event.touches, activeTouchId);
      if (!touch) return;

      if (snapshot.disabled) {
        resetTouch();
        return;
      }

      if (touchPhase === "comparing") {
        if (event.cancelable) event.preventDefault();
        updateFromCoords(
          touch.clientX,
          touch.clientY,
          element.getBoundingClientRect(),
          touchGrabOffset,
        );
        return;
      }

      if (touchPhase === "pending") {
        if (!event.cancelable) {
          touchPhase = "scrolling";
          return;
        }

        const dx = Math.abs(touch.clientX - startX);
        const dy = Math.abs(touch.clientY - startY);
        const touchSlop = normalizeTouchSlop(options.touchSlop);
        if (dx * dx + dy * dy < touchSlop * touchSlop) return;

        const isHorizontal = snapshot.orientation === "horizontal";
        const primaryDelta = isHorizontal ? dx : dy;
        const crossDelta = isHorizontal ? dy : dx;
        if (primaryDelta < crossDelta * 1.5) {
          touchPhase = "scrolling";
          return;
        }

        touchPhase = "comparing";
        if (event.cancelable) event.preventDefault();
        setDragging(true);
        updateFromCoords(
          touch.clientX,
          touch.clientY,
          element.getBoundingClientRect(),
          touchGrabOffset,
        );
      }
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (activeTouchId === null) return;
      const ended =
        event.touches.length === 0 ||
        findTouchById(event.changedTouches, activeTouchId) !== undefined;
      if (ended) {
        resetTouch();
      }
    };

    const abortGestures = (silent = false) => {
      activePointerCleanup?.(silent);
      activePointerCleanup = null;
      resetTouch(silent);
    };
    abortActiveGestures.add(abortGestures);

    element.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("dragstart", onDragStart);
    element.addEventListener("touchstart", onTouchStart, { passive: true });
    element.addEventListener("touchmove", onTouchMove, { passive: false });
    element.addEventListener("touchend", onTouchEnd);
    element.addEventListener("touchcancel", onTouchEnd);

    return () => {
      abortActiveGestures.delete(abortGestures);
      abortGestures(false);
      element.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("dragstart", onDragStart);
      element.removeEventListener("touchstart", onTouchStart);
      element.removeEventListener("touchmove", onTouchMove);
      element.removeEventListener("touchend", onTouchEnd);
      element.removeEventListener("touchcancel", onTouchEnd);
    };
  }

  function bindHandle(element: HTMLElement): () => void {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        snapshot.disabled ||
        snapshot.step <= 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const delta = event.shiftKey ? snapshot.step * 2 : snapshot.step;
      const isHorizontal = snapshot.orientation === "horizontal";

      let handled = true;
      switch (event.key) {
        case "ArrowRight":
          increment(delta);
          break;
        case "ArrowLeft":
          decrement(delta);
          break;
        case "ArrowUp":
          if (isHorizontal) increment(delta);
          else decrement(delta);
          break;
        case "ArrowDown":
          if (isHorizontal) decrement(delta);
          else increment(delta);
          break;
        case "PageUp":
          if (isHorizontal) increment(snapshot.step * 2);
          else decrement(snapshot.step * 2);
          break;
        case "PageDown":
          if (isHorizontal) decrement(snapshot.step * 2);
          else increment(snapshot.step * 2);
          break;
        case "Home":
          setPosition(0);
          break;
        case "End":
          setPosition(100);
          break;
        default:
          handled = false;
      }

      if (handled) {
        event.preventDefault();
      }
    };

    element.addEventListener("keydown", onKeyDown);
    return () => element.removeEventListener("keydown", onKeyDown);
  }

  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setOptions,
    setPosition,
    increment,
    decrement,
    reset,
    getRootAttrs,
    getBeforeAttrs,
    getAfterAttrs,
    getDividerAttrs,
    getHandleAttrs,
    bindRoot,
    bindHandle,
  };
}
