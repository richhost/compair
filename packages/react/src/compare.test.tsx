import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Compare } from "./index.js";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

describe("@compair/react (pure headless compound parts)", () => {
  let container: HTMLDivElement | undefined;
  let root: Root | undefined;

  afterEach(() => {
    if (root) {
      act(() => {
        root!.unmount();
      });
      root = undefined;
    }
    container?.remove();
    container = undefined;
  });

  it("renders compound parts with custom classes, zero default DOM, and user refs", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    let userRoot: HTMLDivElement | null = null;
    let userHandle: HTMLDivElement | null = null;

    act(() => {
      root!.render(
        <Compare.Root
          defaultPosition={35}
          className="r-root"
          style={{ borderRadius: "12px" }}
          ref={(el) => {
            userRoot = el;
          }}
        >
          <Compare.Before className="r-before" style={{ opacity: 0.9 }}>
            <span>Before</span>
          </Compare.Before>
          <Compare.After className="r-after" style={{ opacity: 0.8 }}>
            <span>After</span>
          </Compare.After>
          <Compare.Divider className="r-divider" style={{ width: "2px" }} />
          <Compare.Handle
            className="r-handle"
            style={{ width: "4px" }}
            ref={(el) => {
              userHandle = el;
            }}
          />
        </Compare.Root>,
      );
    });

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    const beforeEl = container.querySelector("[data-compair-before]") as HTMLElement;
    const afterEl = container.querySelector("[data-compair-after]") as HTMLElement;
    const handleEl = container.querySelector("[data-compair-handle]") as HTMLElement;

    expect(userRoot).toBe(rootEl);
    expect(userHandle).toBe(handleEl);
    expect(rootEl.classList.contains("r-root")).toBe(true);
    expect(beforeEl.classList.contains("r-before")).toBe(true);
    expect(afterEl.classList.contains("r-after")).toBe(true);
    expect(handleEl.classList.contains("r-handle")).toBe(true);
    expect(handleEl.children.length).toBe(0);
    expect(rootEl.style.getPropertyValue("--position")).toBe("35%");
    expect(rootEl.style.borderRadius).toBe("12px");
    expect(handleEl.style.width).toBe("4px");
    expect(handleEl.getAttribute("tabindex")).toBe("0");
    expect(handleEl.getAttribute("aria-valuenow")).toBe("35");
  });

  it("supports render-prop children on Handle and throws outside Root", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root!.render(
        <Compare.Root defaultPosition={50}>
          <Compare.Handle>
            {(state) => <span data-custom="">{state.position}</span>}
          </Compare.Handle>
        </Compare.Root>,
      );
    });
    expect(container.querySelector("[data-custom]")?.textContent).toBe("50");

    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => {
      act(() => {
        root!.render(<Compare.Handle />);
      });
    }).toThrow("Compare compound parts must be rendered inside <Compare.Root>.");
    spy.mockRestore();
  });

  it("supports controlled position, pointer drag, and keyboard without blocking Tab", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    const onPositionChange = vi.fn();

    function Controlled() {
      const [pos, setPos] = useState(20);
      return (
        <>
          <button type="button" data-set-60="" onClick={() => setPos(60)} />
          <Compare.Root
            position={pos}
            onPositionChange={(v) => {
              onPositionChange(v);
              setPos(v);
            }}
          >
            <Compare.Before />
            <Compare.After />
            <Compare.Handle />
          </Compare.Root>
        </>
      );
    }

    act(() => {
      root!.render(<Controlled />);
    });

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    const handleEl = container.querySelector("[data-compair-handle]") as HTMLElement;
    expect(handleEl.getAttribute("aria-valuenow")).toBe("20");

    act(() => {
      (container!.querySelector("[data-set-60]") as HTMLButtonElement).click();
    });
    expect(handleEl.getAttribute("aria-valuenow")).toBe("60");

    rootEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    act(() => {
      rootEl.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 150, pointerId: 1 }));
      rootEl.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    });
    expect(onPositionChange).toHaveBeenCalledWith(75);
    expect(handleEl.getAttribute("aria-valuenow")).toBe("75");

    act(() => {
      handleEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", cancelable: true }));
    });
    expect(handleEl.getAttribute("aria-valuenow")).toBe("0");

    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    act(() => {
      handleEl.dispatchEvent(tab);
    });
    expect(tab.defaultPrevented).toBe(false);
  });

  it("survives multi-frame pointer and touch drags across React commits even with inline refs", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    let userRoot: HTMLDivElement | null = null;
    let userHandle: HTMLDivElement | null = null;

    function Host() {
      return (
        <Compare.Root
          defaultPosition={50}
          ref={(el) => {
            userRoot = el;
          }}
        >
          <Compare.Before />
          <Compare.After />
          <Compare.Handle
            ref={(el) => {
              userHandle = el;
            }}
          />
        </Compare.Root>
      );
    }

    act(() => {
      root!.render(<Host />);
    });

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    expect(userRoot).toBe(rootEl);
    expect(userHandle).toBe(container.querySelector("[data-compair-handle]"));
    rootEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

    act(() => {
      rootEl.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 60, pointerId: 1 }));
    });
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("30%");

    act(() => {
      rootEl.dispatchEvent(new PointerEvent("pointermove", { clientX: 160, pointerId: 1 }));
    });
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("80%");

    act(() => {
      rootEl.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    });
    expect(rootEl.hasAttribute("data-dragging")).toBe(false);

    // Multi-frame TouchEvent drag
    const makeTouch = (type: "touchstart" | "touchmove" | "touchend", x: number, y: number) => {
      const t = new Touch({ identifier: 1, target: rootEl, clientX: x, clientY: y });
      return new TouchEvent(type, {
        touches: type === "touchend" ? [] : [t],
        changedTouches: [t],
        cancelable: true,
        bubbles: true,
      });
    };

    act(() => {
      rootEl.dispatchEvent(makeTouch("touchstart", 160, 50));
    });
    act(() => {
      rootEl.dispatchEvent(makeTouch("touchmove", 120, 50));
    });
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("60%");

    act(() => {
      rootEl.dispatchEvent(makeTouch("touchmove", 40, 50));
    });
    expect(rootEl.style.getPropertyValue("--position")).toBe("20%");

    act(() => {
      rootEl.dispatchEvent(makeTouch("touchend", 40, 50));
    });
    expect(rootEl.hasAttribute("data-dragging")).toBe(false);
  });
});
