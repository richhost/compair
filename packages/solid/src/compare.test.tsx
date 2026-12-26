import { render } from "@solidjs/web";
import { createSignal, flush } from "solid-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Compare } from "./index.js";

describe("@compair/solid (pure headless compound parts)", () => {
  let container: HTMLDivElement | undefined;
  let dispose: (() => void) | undefined;

  afterEach(() => {
    dispose?.();
    dispose = undefined;
    container?.remove();
    container = undefined;
  });

  it("renders compound parts with custom classes and empty handle has zero default DOM", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    dispose = render(
      () => (
        <Compare.Root defaultPosition={35} class="s-root">
          <Compare.Before class="s-before">
            <span>Before</span>
          </Compare.Before>
          <Compare.After class="s-after">
            <span>After</span>
          </Compare.After>
          <Compare.Divider class="s-divider" style={{ width: "2px" }} />
          <Compare.Handle class="s-handle" />
        </Compare.Root>
      ),
      container,
    );

    const root = container.querySelector("[data-compair-root]") as HTMLElement;
    const before = container.querySelector("[data-compair-before]") as HTMLElement;
    const after = container.querySelector("[data-compair-after]") as HTMLElement;
    const handle = container.querySelector("[data-compair-handle]") as HTMLElement;

    expect(root.classList.contains("s-root")).toBe(true);
    expect(before.classList.contains("s-before")).toBe(true);
    expect(after.classList.contains("s-after")).toBe(true);
    expect(handle.classList.contains("s-handle")).toBe(true);
    expect(handle.children.length).toBe(0);
    expect(root.getAttribute("style")).toContain("--position: 35%");
    expect(handle.getAttribute("aria-valuenow")).toBe("35");
  });

  it("supports function children on Handle and throws outside Root", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    dispose = render(
      () => (
        <Compare.Root defaultPosition={50}>
          <Compare.Handle>
            {(state) => <span data-custom="">{state().position}</span>}
          </Compare.Handle>
        </Compare.Root>
      ),
      container,
    );
    expect(container.querySelector("[data-custom]")?.textContent).toBe("50");
    dispose();

    expect(() => {
      dispose = render(() => <Compare.Handle />, container!);
    }).toThrow("Compare compound parts must be rendered inside <Compare.Root>.");
  });

  it("reacts to controlled signal updates, pointer drag, and keyboard", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const onPositionChange = vi.fn();
    const [pos, setPos] = createSignal(20);

    dispose = render(
      () => (
        <Compare.Root
          position={pos()}
          onPositionChange={(v) => {
            onPositionChange(v);
            setPos(v);
          }}
        >
          <Compare.Before />
          <Compare.After />
          <Compare.Handle />
        </Compare.Root>
      ),
      container,
    );

    const root = container.querySelector("[data-compair-root]") as HTMLElement;
    const handle = container.querySelector("[data-compair-handle]") as HTMLElement;
    expect(handle.getAttribute("aria-valuenow")).toBe("20");

    setPos(60);
    flush();
    expect(handle.getAttribute("aria-valuenow")).toBe("60");

    root.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 150, pointerId: 1 }));
    root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flush();
    expect(onPositionChange).toHaveBeenCalledWith(75);
    expect(handle.getAttribute("aria-valuenow")).toBe("75");

    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", cancelable: true }));
    flush();
    expect(handle.getAttribute("aria-valuenow")).toBe("0");

    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    handle.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
  });

  it("composes user ref callbacks and merges custom styles on all parts", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    let userRoot: HTMLDivElement | undefined;
    let userHandle: HTMLDivElement | undefined;

    dispose = render(
      () => (
        <Compare.Root
          defaultPosition={40}
          ref={(el) => (userRoot = el)}
          style={{ borderRadius: "12px" }}
        >
          <Compare.Before style="opacity: 0.9;" />
          <Compare.After style={{ opacity: 0.8 }} />
          <Compare.Handle
            ref={(el) => (userHandle = el)}
            style={{ width: "4px" }}
          />
        </Compare.Root>
      ),
      container,
    );

    expect(userRoot).toBeInstanceOf(HTMLDivElement);
    expect(userHandle).toBeInstanceOf(HTMLDivElement);
    expect(userRoot!.getAttribute("style")).toContain("border-radius: 12px");
    expect(userHandle!.getAttribute("style")).toContain("width: 4px");

    userRoot!.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    userRoot!.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 160, pointerId: 1 }));
    userRoot!.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flush();
    expect(userHandle!.getAttribute("aria-valuenow")).toBe("80");
  });

  it("survives multi-frame pointer drag across flush()", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    dispose = render(
      () => (
        <Compare.Root defaultPosition={50}>
          <Compare.Before />
          <Compare.After />
          <Compare.Handle />
        </Compare.Root>
      ),
      container,
    );

    const root = container.querySelector("[data-compair-root]") as HTMLElement;
    const handle = container.querySelector("[data-compair-handle]") as HTMLElement;
    root.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

    root.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 60, pointerId: 1 }));
    flush();
    expect(root.hasAttribute("data-dragging")).toBe(true);
    expect(handle.getAttribute("aria-valuenow")).toBe("30");

    root.dispatchEvent(new PointerEvent("pointermove", { clientX: 160, pointerId: 1 }));
    flush();
    expect(root.hasAttribute("data-dragging")).toBe(true);
    expect(handle.getAttribute("aria-valuenow")).toBe("80");

    root.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    flush();
    expect(root.hasAttribute("data-dragging")).toBe(false);
  });
});
