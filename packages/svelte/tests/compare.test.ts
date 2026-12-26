import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Compare } from "../src/lib/index.js";
import TestHost from "./test-host.svelte";
import TestPrimitive from "./test-primitive.svelte";

describe("@compair/svelte (pure headless compound parts)", () => {
  let target: HTMLElement | undefined;
  let instance: Record<string, unknown> | undefined;

  afterEach(() => {
    if (instance) {
      unmount(instance);
      instance = undefined;
    }
    target?.remove();
    target = undefined;
  });

  it("renders compound parts with custom classes, zero default visuals, and state snippet", () => {
    target = document.createElement("div");
    document.body.appendChild(target);

    instance = mount(TestHost, {
      target,
      props: { position: 40 },
    });
    flushSync();

    const root = target.querySelector("[data-compair-root]") as HTMLElement;
    const before = target.querySelector("[data-compair-before]") as HTMLElement;
    const after = target.querySelector("[data-compair-after]") as HTMLElement;
    const divider = target.querySelector("[data-compair-divider]") as HTMLElement;
    const handle = target.querySelector("[data-compair-handle]") as HTMLElement;
    const custom = target.querySelector("[data-custom-handle]") as HTMLElement;

    expect(root.classList.contains("my-root")).toBe(true);
    expect(before.classList.contains("my-before")).toBe(true);
    expect(after.classList.contains("my-after")).toBe(true);
    expect(divider.classList.contains("my-divider")).toBe(true);
    expect(divider.getAttribute("aria-hidden")).toBe("true");
    expect(divider.getAttribute("style")).toContain("left: var(--position)");
    expect(divider.getAttribute("style")).toContain("pointer-events: none");
    expect(handle.classList.contains("my-handle")).toBe(true);
    expect(custom.textContent).toBe("40");
    expect(root.getAttribute("style")).toContain("--position: 40%");
    expect(handle.getAttribute("role")).toBe("slider");
    expect(handle.getAttribute("aria-valuenow")).toBe("40");
  });

  it("throws when Compare.Handle is mounted outside Compare.Root", () => {
    target = document.createElement("div");
    document.body.appendChild(target);

    expect(() => {
      mount(Compare.Handle, { target: target! });
    }).toThrow("Compare compound parts must be rendered inside <Compare.Root>.");
  });

  it("updates position on pointer drag and keyboard without blocking Tab", () => {
    target = document.createElement("div");
    document.body.appendChild(target);
    const onPositionChange = vi.fn();

    instance = mount(TestHost, {
      target,
      props: { position: 50, step: 10, onPositionChange },
    });
    flushSync();

    const root = target.querySelector("[data-compair-root]") as HTMLElement;
    const divider = target.querySelector("[data-compair-divider]") as HTMLElement;
    const handle = target.querySelector("[data-compair-handle]") as HTMLElement;
    root.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 25, pointerId: 1 }));
    flushSync();
    expect(handle.getAttribute("aria-valuenow")).toBe("25");
    expect(onPositionChange).toHaveBeenCalledWith(25);

    root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flushSync();

    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", cancelable: true }));
    flushSync();
    expect(handle.getAttribute("aria-valuenow")).toBe("35");

    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    handle.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
  });

  it("survives multi-frame pointer drag across flushSync", () => {
    target = document.createElement("div");
    document.body.appendChild(target);

    instance = mount(TestHost, {
      target,
      props: { position: 50 },
    });
    flushSync();

    const root = target.querySelector("[data-compair-root]") as HTMLElement;
    const divider = target.querySelector("[data-compair-divider]") as HTMLElement;
    const handle = target.querySelector("[data-compair-handle]") as HTMLElement;
    root.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 60, pointerId: 1 }));
    flushSync();
    expect(root.hasAttribute("data-dragging")).toBe(true);
    expect(divider.hasAttribute("data-dragging")).toBe(true);
    expect(handle.getAttribute("aria-valuenow")).toBe("30");

    root.dispatchEvent(new PointerEvent("pointermove", { clientX: 160, pointerId: 1 }));
    flushSync();
    expect(root.hasAttribute("data-dragging")).toBe(true);
    expect(divider.hasAttribute("data-dragging")).toBe(true);
    expect(handle.getAttribute("aria-valuenow")).toBe("80");

    root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flushSync();
    expect(root.hasAttribute("data-dragging")).toBe(false);
    expect(divider.hasAttribute("data-dragging")).toBe(false);
  });

  it("keeps uncontrolled Compare.Root uncontrolled, merges styles, and drives createCompare", () => {
    target = document.createElement("div");
    document.body.appendChild(target);

    instance = mount(TestPrimitive, {
      target,
      props: { defaultPosition: 30 },
    });
    flushSync();

    const root = target.querySelector("[data-compair-root]") as HTMLElement;
    const before = target.querySelector("[data-compair-before]") as HTMLElement;
    const after = target.querySelector("[data-compair-after]") as HTMLElement;
    const handle = target.querySelector("[data-compair-handle]") as HTMLElement;
    const posEl = target.querySelector("[data-uncontrolled-pos]") as HTMLElement;

    expect(root.getAttribute("style")).toContain("border-radius: 12px");
    expect(before.getAttribute("style")).toContain("opacity: 0.9");
    expect(after.getAttribute("style")).toContain("opacity: 0.8");
    expect(handle.getAttribute("style")).toContain("width: 4px");
    expect(posEl.textContent).toBe("30");

    root.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 80, pointerId: 1 }));
    root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flushSync();
    expect(posEl.textContent).toBe("80");

    const primRoot = target.querySelector("[data-primitive-root]") as HTMLElement;
    const primPos = target.querySelector("[data-primitive-pos]") as HTMLElement;
    expect(primPos.textContent).toBe("45");
    primRoot.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    primRoot.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 70, pointerId: 2 }));
    primRoot.dispatchEvent(new PointerEvent("pointerup", { pointerId: 2 }));
    flushSync();
    expect(primPos.textContent).toBe("70");
  });
});
