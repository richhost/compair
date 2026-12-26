import { describe, expect, it, vi } from "vitest";
import {
  clamp,
  createCompareSlider,
  mergeClass,
  mergeStyle,
  toStyleString,
} from "./index.js";

function mockRect(el: HTMLElement, rect: Partial<DOMRect>) {
  el.getBoundingClientRect = () =>
    ({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON: () => ({}),
      ...rect,
    }) as DOMRect;
}

describe("@compair/core", () => {
  it("initializes with defaults and clamps out-of-range values", () => {
    expect(clamp(120, 0, 100)).toBe(100);
    expect(clamp(-10, 0, 100)).toBe(0);
    expect(clamp(Number.NaN, 0, 100)).toBe(0);

    const slider = createCompareSlider({ defaultPosition: 150 });
    expect(slider.getSnapshot()).toEqual({
      position: 100,
      dragging: false,
      orientation: "horizontal",
      disabled: false,
      step: 5,
      label: "Compare slider",
      dragMode: "auto",
    });
  });

  it("supports uncontrolled updates, reset, and snapshot referential equality", () => {
    const slider = createCompareSlider({ defaultPosition: 30, step: 10 });
    const listener = vi.fn();
    const unsub = slider.subscribe(listener);

    const initial = slider.getSnapshot();
    slider.setPosition(30);
    expect(slider.getSnapshot()).toBe(initial);
    expect(listener).not.toHaveBeenCalled();

    slider.increment();
    expect(slider.getSnapshot().position).toBe(40);
    expect(listener).toHaveBeenCalledTimes(1);

    slider.decrement(15);
    expect(slider.getSnapshot().position).toBe(25);

    slider.reset();
    expect(slider.getSnapshot().position).toBe(30);

    unsub();
    slider.increment();
    expect(listener).toHaveBeenCalledTimes(3);
  });

  it("supports controlled mode without mutating internal position directly", () => {
    const onPositionChange = vi.fn();
    const slider = createCompareSlider({ position: 20, onPositionChange });

    slider.setPosition(80);
    expect(onPositionChange).toHaveBeenCalledWith(80);
    expect(slider.getSnapshot().position).toBe(20);

    slider.setOptions({ position: 80, onPositionChange });
    expect(slider.getSnapshot().position).toBe(80);
  });

  it("generates horizontal and vertical slot attributes", () => {
    const slider = createCompareSlider({ defaultPosition: 25, orientation: "vertical", disabled: true });
    const root = slider.getRootAttrs();
    const before = slider.getBeforeAttrs();
    const after = slider.getAfterAttrs();
    const handle = slider.getHandleAttrs();

    expect(root["data-orientation"]).toBe("vertical");
    expect(root["data-disabled"]).toBe("");
    expect(root.style).toContain("--position: 25%");
    expect(root.style).toContain("touch-action: auto");
    expect(before.style).toContain("inset(0 0 calc(100% - var(--position)) 0)");
    expect(after.style).toContain("inset(var(--position) 0 0 0)");
    expect(handle.tabindex).toBe(-1);
    expect(handle["aria-disabled"]).toBe(true);
    expect(handle["aria-orientation"]).toBe("vertical");
    expect(handle.style).toContain("top: clamp(var(--handle-inset, 0px), var(--position), calc(100% - var(--handle-inset, 0px)))");
    expect(handle.style).toContain("translateY(-50%)");
    expect(handle.style).toContain("touch-action: none");
    expect(handle.style).toContain("cursor: not-allowed");

    const vRootMode = createCompareSlider({ orientation: "vertical", dragMode: "root" }).getRootAttrs();
    expect(vRootMode.style).toContain("touch-action: pan-x pinch-zoom");

    const hHandle = createCompareSlider({ orientation: "horizontal" }).getHandleAttrs();
    expect(hHandle.style).toContain("left: clamp(var(--handle-inset, 0px), var(--position), calc(100% - var(--handle-inset, 0px)))");
    expect(hHandle.style).toContain("translateX(-50%)");
    expect(hHandle.style).toContain("touch-action: pan-y pinch-zoom");

    const vDivider = slider.getDividerAttrs();
    expect(vDivider["data-compair-divider"]).toBe("");
    expect(vDivider["data-orientation"]).toBe("vertical");
    expect(vDivider["data-disabled"]).toBe("");
    expect(vDivider["aria-hidden"]).toBe("true");
    expect(vDivider.style).toContain("top: var(--position)");
    expect(vDivider.style).toContain("translateY(-50%)");
    expect(vDivider.style).toContain("pointer-events: none");
    expect(vDivider.style).not.toContain("--handle-inset");

    const hDivider = createCompareSlider({ orientation: "horizontal" }).getDividerAttrs();
    expect(hDivider["data-orientation"]).toBe("horizontal");
    expect(hDivider.style).toContain("left: var(--position)");
    expect(hDivider.style).toContain("translateX(-50%)");
    expect(hDivider.style).toContain("pointer-events: none");
    expect(hDivider.style).not.toContain("--handle-inset");
  });

  it("handles pointer drag on root and cleans up on pointercancel or unbind", () => {
    const onDraggingChange = vi.fn();
    const slider = createCompareSlider({ onDraggingChange });
    const root = document.createElement("div");
    mockRect(root, { left: 100, width: 200 });

    const unbind = slider.bindRoot(root);

    // Right-click should be ignored
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 2, clientX: 150 }));
    expect(slider.getSnapshot().dragging).toBe(false);

    // Left-click drag
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 150, pointerId: 1 }));
    expect(slider.getSnapshot().dragging).toBe(true);
    expect(slider.getSnapshot().position).toBe(25);
    expect(onDraggingChange).toHaveBeenCalledWith(true);

    root.dispatchEvent(new PointerEvent("pointermove", { clientX: 250, pointerId: 1 }));
    expect(slider.getSnapshot().position).toBe(75);

    root.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1 }));
    expect(slider.getSnapshot().dragging).toBe(false);
    expect(onDraggingChange).toHaveBeenCalledWith(false);

    // Mid-drag unbind should clean up dragging state
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 200, pointerId: 2 }));
    expect(slider.getSnapshot().dragging).toBe(true);
    unbind();
    expect(slider.getSnapshot().dragging).toBe(false);
  });

  it("guards against zero-width rect and disabling mid-drag", () => {
    const onDraggingChange = vi.fn();
    const slider = createCompareSlider({ onDraggingChange });
    const root = document.createElement("div");
    mockRect(root, { width: 0 });

    const unbind = slider.bindRoot(root);
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 50, pointerId: 1 }));
    expect(slider.getSnapshot().position).toBe(50);

    slider.setOptions({ disabled: true, onDraggingChange });
    expect(slider.getSnapshot().dragging).toBe(false);
    expect(onDraggingChange).toHaveBeenLastCalledWith(false);
    unbind();
  });

  it("handles keyboard navigation without blocking Tab", () => {
    const slider = createCompareSlider({ defaultPosition: 50, step: 5 });
    const handle = document.createElement("div");
    const unbind = slider.bindHandle(handle);

    const arrowRight = new KeyboardEvent("keydown", { key: "ArrowRight", cancelable: true });
    handle.dispatchEvent(arrowRight);
    expect(arrowRight.defaultPrevented).toBe(true);
    expect(slider.getSnapshot().position).toBe(55);

    const shiftLeft = new KeyboardEvent("keydown", { key: "ArrowLeft", shiftKey: true, cancelable: true });
    handle.dispatchEvent(shiftLeft);
    expect(slider.getSnapshot().position).toBe(45);

    const home = new KeyboardEvent("keydown", { key: "Home", cancelable: true });
    handle.dispatchEvent(home);
    expect(slider.getSnapshot().position).toBe(0);

    const end = new KeyboardEvent("keydown", { key: "End", cancelable: true });
    handle.dispatchEvent(end);
    expect(slider.getSnapshot().position).toBe(100);

    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    handle.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);

    unbind();
  });

  it("merges string and object styles cleanly and joins classes", () => {
    expect(toStyleString({ backgroundColor: "red", "--position": "50%", empty: "" })).toBe(
      "background-color: red; --position: 50%",
    );
    expect(mergeStyle("position: relative;", { zIndex: 2 }, null)).toBe(
      "position: relative; z-index: 2",
    );
    expect(mergeClass("a", false, null, undefined, "b")).toBe("a b");
  });

  it("caches before/after attrs across position updates and emits explicit undefined data attrs", () => {
    const slider = createCompareSlider({ defaultPosition: 20 });
    const root1 = slider.getRootAttrs();
    const handle1 = slider.getHandleAttrs();
    expect("data-dragging" in root1).toBe(true);
    expect(root1["data-dragging"]).toBeUndefined();
    expect(root1["data-disabled"]).toBeUndefined();
    expect("data-dragging" in handle1).toBe(true);
    expect(handle1["data-dragging"]).toBeUndefined();

    const before1 = slider.getBeforeAttrs();
    const after1 = slider.getAfterAttrs();
    slider.setPosition(70);
    expect(slider.getBeforeAttrs()).toBe(before1);
    expect(slider.getAfterAttrs()).toBe(after1);
  });

  it("updates defaultPosition via setOptions and aborts active drag when disabled", () => {
    const onDraggingChange = vi.fn();
    const slider = createCompareSlider({ defaultPosition: 50, onDraggingChange });
    const root = document.createElement("div");
    mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
    const unbind = slider.bindRoot(root);

    slider.setOptions({ defaultPosition: 25, onDraggingChange });
    slider.setPosition(80);
    slider.reset();
    expect(slider.getSnapshot().position).toBe(25);

    // Start mouse drag, disable mid-drag, then re-enable without pointerup
    root.dispatchEvent(
      new PointerEvent("pointerdown", { pointerType: "mouse", button: 0, clientX: 100, pointerId: 1 }),
    );
    expect(slider.getSnapshot().dragging).toBe(true);

    slider.setOptions({ disabled: true, onDraggingChange });
    expect(slider.getSnapshot().dragging).toBe(false);
    expect(onDraggingChange).toHaveBeenLastCalledWith(false);

    slider.setOptions({ disabled: false, onDraggingChange });
    root.dispatchEvent(
      new PointerEvent("pointermove", { pointerType: "mouse", clientX: 180, pointerId: 1 }),
    );
    // Stale drag must NOT resume
    expect(slider.getSnapshot().position).toBe(50);
    unbind();
  });

  describe("touch gesture arbitration (TouchEvent + dragMode)", () => {
    function createTouchEvent(
      type: "touchstart" | "touchmove" | "touchend" | "touchcancel",
      target: EventTarget,
      points: Array<{ id?: number; x: number; y: number }>,
      options: { cancelable?: boolean; activeCount?: number } = {},
    ) {
      const touches = points.map(
        (p, idx) =>
          new Touch({
            identifier: p.id ?? idx + 1,
            target,
            clientX: p.x,
            clientY: p.y,
          }),
      );
      const activeTouches =
        type === "touchend" || type === "touchcancel"
          ? touches.slice(0, options.activeCount ?? 0)
          : touches;
      return new TouchEvent(type, {
        touches: activeTouches,
        changedTouches: touches,
        cancelable: options.cancelable ?? true,
        bubbles: true,
      });
    }

    it("defers touchstart on root, ignores movement below touchSlop, and does not jump on tap", () => {
      const onPositionChange = vi.fn();
      const onDraggingChange = vi.fn();
      const slider = createCompareSlider({ onPositionChange, onDraggingChange });
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);

      const moveSmall = createTouchEvent("touchmove", root, [{ x: 103, y: 50 }]);
      root.dispatchEvent(moveSmall);
      expect(moveSmall.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);

      root.dispatchEvent(createTouchEvent("touchend", root, [{ x: 103, y: 50 }]));
      expect(slider.getSnapshot().position).toBe(50);
      expect(onPositionChange).not.toHaveBeenCalled();
      expect(onDraggingChange).not.toHaveBeenCalled();
      unbind();
    });

    it("yields to vertical page scroll on horizontal slider without calling preventDefault", () => {
      const slider = createCompareSlider();
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));

      const verticalMove = createTouchEvent("touchmove", root, [{ x: 102, y: 62 }]);
      root.dispatchEvent(verticalMove);
      expect(verticalMove.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);

      const laterHorizontal = createTouchEvent("touchmove", root, [{ x: 180, y: 62 }]);
      root.dispatchEvent(laterHorizontal);
      expect(laterHorizontal.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("locks into comparing on horizontal touch swipe, calls preventDefault, and tracks 1:1", () => {
      const onDraggingChange = vi.fn();
      const slider = createCompareSlider({ onDraggingChange });
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));

      const lockMove = createTouchEvent("touchmove", root, [{ x: 120, y: 52 }]);
      root.dispatchEvent(lockMove);
      expect(lockMove.defaultPrevented).toBe(true);
      expect(slider.getSnapshot().dragging).toBe(true);
      expect(slider.getSnapshot().position).toBe(60);

      const followMove = createTouchEvent("touchmove", root, [{ x: 160, y: 52 }]);
      root.dispatchEvent(followMove);
      expect(followMove.defaultPrevented).toBe(true);
      expect(slider.getSnapshot().position).toBe(80);

      root.dispatchEvent(createTouchEvent("touchend", root, [{ x: 160, y: 52 }]));
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(onDraggingChange).toHaveBeenLastCalledWith(false);
      unbind();
    });

    it("yields when touchmove is non-cancelable (browser already claimed scroll)", () => {
      const slider = createCompareSlider();
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));
      root.dispatchEvent(
        createTouchEvent("touchmove", root, [{ x: 140, y: 50 }], { cancelable: false }),
      );
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("aborts pending touch gesture on multi-touch (pinch-to-zoom)", () => {
      const slider = createCompareSlider();
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ id: 1, x: 100, y: 50 }]));
      root.dispatchEvent(
        createTouchEvent("touchstart", root, [
          { id: 1, x: 100, y: 50 },
          { id: 2, x: 140, y: 50 },
        ]),
      );
      const move = createTouchEvent("touchmove", root, [
        { id: 1, x: 160, y: 50 },
        { id: 2, x: 180, y: 50 },
      ]);
      root.dispatchEvent(move);
      expect(move.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("yields angled thumb scroll (dx=10, dy=9) on horizontal slider to native scroll", () => {
      const slider = createCompareSlider();
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));
      const diagonalMove = createTouchEvent("touchmove", root, [{ x: 110, y: 59 }]);
      root.dispatchEvent(diagonalMove);
      expect(diagonalMove.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("yields vertical swipe starting on divider handle in horizontal auto mode", () => {
      const slider = createCompareSlider({ orientation: "horizontal", dragMode: "auto" });
      const root = document.createElement("div");
      const handle = document.createElement("div");
      handle.setAttribute("data-compair-handle", "");
      root.appendChild(handle);
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      handle.dispatchEvent(createTouchEvent("touchstart", handle, [{ x: 100, y: 50 }]));
      expect(slider.getSnapshot().dragging).toBe(false);

      const verticalMove = createTouchEvent("touchmove", handle, [{ x: 102, y: 70 }]);
      handle.dispatchEvent(verticalMove);
      expect(verticalMove.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("ignores touch on image in vertical auto mode (no scroll conflict), but drags on handle", () => {
      const slider = createCompareSlider({ orientation: "vertical" });
      const root = document.createElement("div");
      const handle = document.createElement("div");
      handle.setAttribute("data-compair-handle", "");
      root.appendChild(handle);
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      // Touch vertical swipe on image -> ignored so page scrolls smoothly
      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 20 }]));
      const scrollMove = createTouchEvent("touchmove", root, [{ x: 100, y: 75 }]);
      root.dispatchEvent(scrollMove);
      expect(scrollMove.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);

      // Touch directly on handle (even off-center at y=85 vs handle at y=50) -> locks without initial jump, then tracks delta
      handle.dispatchEvent(createTouchEvent("touchstart", handle, [{ id: 2, x: 100, y: 85 }]));
      expect(slider.getSnapshot().dragging).toBe(true);
      expect(slider.getSnapshot().position).toBe(50);

      handle.dispatchEvent(createTouchEvent("touchmove", handle, [{ id: 2, x: 100, y: 110 }]));
      expect(slider.getSnapshot().position).toBe(75);
      unbind();
    });

    it("enforces vertical axis lock when orientation is vertical and dragMode is root", () => {
      const slider = createCompareSlider({ orientation: "vertical", dragMode: "root" });
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 100, y: 50 }]));
      const horizontalMove = createTouchEvent("touchmove", root, [{ x: 120, y: 52 }]);
      root.dispatchEvent(horizontalMove);
      expect(horizontalMove.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().dragging).toBe(false);
      root.dispatchEvent(createTouchEvent("touchend", root, [{ x: 120, y: 52 }]));

      root.dispatchEvent(createTouchEvent("touchstart", root, [{ id: 2, x: 100, y: 50 }]));
      const verticalMove = createTouchEvent("touchmove", root, [{ id: 2, x: 102, y: 75 }]);
      root.dispatchEvent(verticalMove);
      expect(verticalMove.defaultPrevented).toBe(true);
      expect(slider.getSnapshot().dragging).toBe(true);
      expect(slider.getSnapshot().position).toBe(75);
      unbind();
    });

    it("supports dragMode: touch-handle (mouse anywhere, touch only on handle)", () => {
      const slider = createCompareSlider({ dragMode: "touch-handle" });
      expect(slider.getRootAttrs().style).toContain("touch-action: auto");

      const root = document.createElement("div");
      const handle = document.createElement("div");
      handle.setAttribute("data-compair-handle", "");
      root.appendChild(handle);
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      // Touch outside handle -> ignored
      root.dispatchEvent(createTouchEvent("touchstart", root, [{ x: 160, y: 50 }]));
      const move = createTouchEvent("touchmove", root, [{ x: 180, y: 50 }]);
      root.dispatchEvent(move);
      expect(move.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);

      // Mouse outside handle -> works
      root.dispatchEvent(
        new PointerEvent("pointerdown", { pointerType: "mouse", button: 0, clientX: 160, pointerId: 1 }),
      );
      expect(slider.getSnapshot().position).toBe(80);
      root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));

      // Touch on handle (off-center at x=115 vs handle at x=80%) -> no initial jump, tracks delta smoothly
      handle.dispatchEvent(createTouchEvent("touchstart", handle, [{ x: 115, y: 50 }]));
      expect(slider.getSnapshot().position).toBe(80);
      handle.dispatchEvent(createTouchEvent("touchmove", handle, [{ x: 35, y: 50 }]));
      expect(slider.getSnapshot().position).toBe(40);
      unbind();
    });

    it("supports dragMode: handle (both mouse and touch only on handle, with grab offset)", () => {
      const slider = createCompareSlider({ dragMode: "handle" });
      expect(slider.getRootAttrs().style).toContain("touch-action: auto");

      const root = document.createElement("div");
      const handle = document.createElement("div");
      handle.setAttribute("data-compair-handle", "");
      root.appendChild(handle);
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      // Mouse outside handle -> ignored
      root.dispatchEvent(
        new PointerEvent("pointerdown", { pointerType: "mouse", button: 0, clientX: 160, pointerId: 1 }),
      );
      expect(slider.getSnapshot().position).toBe(50);

      // Mouse on handle off-center (x=110 vs handle at x=100) -> no jump on down, tracks delta on move
      handle.dispatchEvent(
        new PointerEvent("pointerdown", { pointerType: "mouse", button: 0, clientX: 110, pointerId: 2, bubbles: true }),
      );
      expect(slider.getSnapshot().position).toBe(50);
      root.dispatchEvent(
        new PointerEvent("pointermove", { pointerType: "mouse", clientX: 170, pointerId: 2 }),
      );
      expect(slider.getSnapshot().position).toBe(80);
      root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 2 }));
      unbind();
    });

    it("ignores pointerdown with pointerType touch to avoid double handling", () => {
      const slider = createCompareSlider();
      const root = document.createElement("div");
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      root.dispatchEvent(
        new PointerEvent("pointerdown", { pointerType: "touch", button: 0, clientX: 180, pointerId: 1 }),
      );
      expect(slider.getSnapshot().dragging).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
      unbind();
    });

    it("preserves touch grabOffset on Handle in horizontal auto mode without jumping", () => {
      const slider = createCompareSlider({ defaultPosition: 50, orientation: "horizontal", dragMode: "auto" });
      const root = document.createElement("div");
      root.setAttribute("data-compair-root", "");
      const handle = document.createElement("div");
      handle.setAttribute("data-compair-handle", "");
      root.appendChild(handle);
      mockRect(root, { left: 0, top: 0, width: 200, height: 100 });
      const unbind = slider.bindRoot(root);

      // Handle is at x=100 (50%); touch starts off-center on handle edge at x=112 (grabOffset=+12)
      handle.dispatchEvent(createTouchEvent("touchstart", handle, [{ x: 112, y: 50 }]));
      // Cross touchSlop (8px) horizontally to x=122: finger moved +10px so position = 50% + 10/200 = 55%
      const moveLock = createTouchEvent("touchmove", handle, [{ x: 122, y: 50 }]);
      handle.dispatchEvent(moveLock);
      expect(moveLock.defaultPrevented).toBe(true);
      expect(slider.getSnapshot().dragging).toBe(true);
      expect(slider.getSnapshot().position).toBeCloseTo(55, 10);
      unbind();
    });
  });

  it("ignores modifier key combos, normalizes NaN step/touchSlop, and handles dragstart", () => {
    const slider = createCompareSlider({
      defaultPosition: 50,
      step: Number.NaN,
      touchSlop: Number.NaN,
    });
    expect(slider.getSnapshot().step).toBe(5);

    const root = document.createElement("div");
    const handle = document.createElement("div");
    const unbindRoot = slider.bindRoot(root);
    const unbindHandle = slider.bindHandle(handle);

    for (const mod of ["metaKey", "ctrlKey", "altKey"] as const) {
      const ev = new KeyboardEvent("keydown", { key: "ArrowLeft", [mod]: true, cancelable: true });
      handle.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
      expect(slider.getSnapshot().position).toBe(50);
    }

    slider.increment(Number.NaN);
    expect(slider.getSnapshot().position).toBe(50);

    const dragStart = new Event("dragstart", { cancelable: true });
    root.dispatchEvent(dragStart);
    expect(dragStart.defaultPrevented).toBe(true);

    slider.setOptions({ disabled: true, defaultPosition: 50 });
    const dragDisabled = new Event("dragstart", { cancelable: true });
    root.dispatchEvent(dragDisabled);
    expect(dragDisabled.defaultPrevented).toBe(false);

    unbindHandle();
    unbindRoot();
  });

  it("aborts drag atomically on disable or orientation change, reads fresh rect, and isolates nested handles", () => {
    const snapshots: Array<{ disabled: boolean; dragging: boolean }> = [];
    const onDraggingChange = vi.fn();
    const slider = createCompareSlider({ onDraggingChange });
    const unsub = slider.subscribe(() => {
      const s = slider.getSnapshot();
      snapshots.push({ disabled: s.disabled, dragging: s.dragging });
    });

    const outerRoot = document.createElement("div");
    outerRoot.setAttribute("data-compair-root", "");
    const innerRoot = document.createElement("div");
    innerRoot.setAttribute("data-compair-root", "");
    const innerHandle = document.createElement("div");
    innerHandle.setAttribute("data-compair-handle", "");
    innerRoot.appendChild(innerHandle);
    outerRoot.appendChild(innerRoot);
    mockRect(outerRoot, { left: 0, width: 200 });

    slider.setOptions({ dragMode: "handle", onDraggingChange });
    const unbind = slider.bindRoot(outerRoot);

    // DragMode=handle on outerRoot must NOT match innerHandle owned by innerRoot
    innerHandle.dispatchEvent(
      new PointerEvent("pointerdown", { button: 0, clientX: 100, pointerId: 9, bubbles: true }),
    );
    expect(slider.getSnapshot().dragging).toBe(false);

    slider.setOptions({ dragMode: "root", onDraggingChange });
    outerRoot.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 100, pointerId: 1 }));
    expect(slider.getSnapshot().dragging).toBe(true);

    // Resize outerRoot mid-drag -> pointermove uses fresh rect
    mockRect(outerRoot, { left: 0, width: 400 });
    outerRoot.dispatchEvent(new PointerEvent("pointermove", { clientX: 300, pointerId: 1 }));
    expect(slider.getSnapshot().position).toBe(75);

    snapshots.length = 0;
    onDraggingChange.mockClear();
    slider.setOptions({ disabled: true, onDraggingChange });
    // Single atomic notification: never { disabled: true, dragging: true }
    expect(snapshots).toEqual([{ disabled: true, dragging: false }]);
    expect(onDraggingChange).toHaveBeenCalledTimes(1);
    expect(onDraggingChange).toHaveBeenCalledWith(false);

    // Switching orientation mid-drag aborts active gesture
    slider.setOptions({ disabled: false, orientation: "horizontal", onDraggingChange });
    outerRoot.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 100, pointerId: 2 }));
    expect(slider.getSnapshot().dragging).toBe(true);
    onDraggingChange.mockClear();
    slider.setOptions({ orientation: "vertical", onDraggingChange });
    expect(slider.getSnapshot().dragging).toBe(false);
    expect(onDraggingChange).toHaveBeenCalledWith(false);

    unsub();
    unbind();
  });
});
