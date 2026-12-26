import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, defineComponent, h, nextTick, ref, type App } from "vue";
import { Compare } from "./index.js";

describe("@compair/vue (pure headless compound parts)", () => {
  let container: HTMLDivElement | undefined;
  let app: App<Element> | undefined;

  afterEach(() => {
    app?.unmount();
    app = undefined;
    container?.remove();
    container = undefined;
  });

  it("renders compound parts with custom classes, merged styles, and zero default DOM", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Compare.Root,
            {
              defaultPosition: 35,
              class: "v-root",
              style: { borderRadius: "12px" },
            },
            {
              default: () => [
                h(
                  Compare.Before,
                  { class: "v-before", style: "opacity: 0.9;" },
                  () => h("span", "Before"),
                ),
                h(
                  Compare.After,
                  { class: "v-after", style: { opacity: "0.8" } },
                  () => h("span", "After"),
                ),
                h(Compare.Divider, { class: "v-divider", style: "width: 2px;" }),
                h(Compare.Handle, { class: "v-handle", style: "width: 4px;" }),
              ],
            },
          );
      },
    });

    app = createApp(Host);
    app.mount(container);

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    const beforeEl = container.querySelector("[data-compair-before]") as HTMLElement;
    const afterEl = container.querySelector("[data-compair-after]") as HTMLElement;
    const handleEl = container.querySelector("[data-compair-handle]") as HTMLElement;

    expect(rootEl.classList.contains("v-root")).toBe(true);
    expect(beforeEl.classList.contains("v-before")).toBe(true);
    expect(afterEl.classList.contains("v-after")).toBe(true);
    expect(handleEl.classList.contains("v-handle")).toBe(true);
    expect(handleEl.children.length).toBe(0);
    expect(rootEl.getAttribute("style")).toContain("--position: 35%");
    expect(rootEl.getAttribute("style")).toContain("border-radius: 12px");
    expect(handleEl.getAttribute("style")).toContain("width: 4px");
    expect(handleEl.getAttribute("aria-valuenow")).toBe("35");
  });

  it("supports scoped slot state on Handle and throws outside Root", () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    const Host = defineComponent({
      setup() {
        return () =>
          h(Compare.Root, { defaultPosition: 50 }, () =>
            h(Compare.Handle, null, {
              default: ({ state }: { state: { position: number } }) =>
                h("span", { "data-custom": "" }, String(state.position)),
            }),
          );
      },
    });

    app = createApp(Host);
    app.mount(container);
    expect(container.querySelector("[data-custom]")?.textContent).toBe("50");
    app.unmount();

    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const Broken = defineComponent({
      setup() {
        return () => h(Compare.Handle);
      },
    });
    expect(() => {
      app = createApp(Broken);
      app.mount(container!);
    }).toThrow("Compare compound parts must be rendered inside <Compare.Root>.");
    warnSpy.mockRestore();
  });

  it("supports v-model:position, pointer drag, and keyboard without blocking Tab", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    const pos = ref(20);
    const onPositionChange = vi.fn();

    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Compare.Root,
            {
              position: pos.value,
              "onUpdate:position": (v: number) => {
                pos.value = v;
              },
              onPositionChange,
            },
            () => [h(Compare.Before), h(Compare.After), h(Compare.Handle)],
          );
      },
    });

    app = createApp(Host);
    app.mount(container);

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    const handleEl = container.querySelector("[data-compair-handle]") as HTMLElement;
    expect(handleEl.getAttribute("aria-valuenow")).toBe("20");

    pos.value = 60;
    await nextTick();
    expect(handleEl.getAttribute("aria-valuenow")).toBe("60");

    rootEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    rootEl.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 150, pointerId: 1 }));
    rootEl.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    await nextTick();
    expect(onPositionChange).toHaveBeenCalledWith(75);
    expect(handleEl.getAttribute("aria-valuenow")).toBe("75");

    handleEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", cancelable: true }));
    await nextTick();
    expect(handleEl.getAttribute("aria-valuenow")).toBe("0");

    const tab = new KeyboardEvent("keydown", { key: "Tab", cancelable: true });
    handleEl.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(false);
  });

  it("survives multi-frame pointer/touch drags, supports array :style, and honors user aria-label", async () => {
    container = document.createElement("div");
    document.body.appendChild(container);

    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Compare.Root,
            {
              defaultPosition: 50,
              style: [{ borderRadius: "12px" }, "opacity: 0.9"],
            },
            () => [
              h(Compare.Before, { style: [{ opacity: 0.95 }, "z-index: 1"] }),
              h(Compare.After),
              h(Compare.Handle, { "aria-label": "Custom label" }),
            ],
          );
      },
    });

    app = createApp(Host);
    app.mount(container);

    const rootEl = container.querySelector("[data-compair-root]") as HTMLElement;
    const beforeEl = container.querySelector("[data-compair-before]") as HTMLElement;
    const handleEl = container.querySelector("[data-compair-handle]") as HTMLElement;

    expect(rootEl.style.borderRadius).toBe("12px");
    expect(rootEl.style.opacity).toBe("0.9");
    expect(beforeEl.style.opacity).toBe("0.95");
    expect(beforeEl.style.zIndex).toBe("1");
    expect(handleEl.getAttribute("aria-label")).toBe("Custom label");

    rootEl.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

    rootEl.dispatchEvent(new PointerEvent("pointerdown", { button: 0, clientX: 60, pointerId: 1 }));
    await nextTick();
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("30%");

    rootEl.dispatchEvent(new PointerEvent("pointermove", { clientX: 160, pointerId: 1 }));
    await nextTick();
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("80%");

    rootEl.dispatchEvent(new PointerEvent("pointerup", { pointerId: 1 }));
    await nextTick();
    expect(rootEl.hasAttribute("data-dragging")).toBe(false);

    // Multi-frame TouchEvent drag across nextTick
    const makeTouch = (type: "touchstart" | "touchmove" | "touchend", x: number, y: number) => {
      const t = new Touch({ identifier: 1, target: rootEl, clientX: x, clientY: y });
      return new TouchEvent(type, {
        touches: type === "touchend" ? [] : [t],
        changedTouches: [t],
        cancelable: true,
        bubbles: true,
      });
    };

    rootEl.dispatchEvent(makeTouch("touchstart", 160, 50));
    await nextTick();
    rootEl.dispatchEvent(makeTouch("touchmove", 120, 50));
    await nextTick();
    expect(rootEl.hasAttribute("data-dragging")).toBe(true);
    expect(rootEl.style.getPropertyValue("--position")).toBe("60%");

    rootEl.dispatchEvent(makeTouch("touchmove", 40, 50));
    await nextTick();
    expect(rootEl.style.getPropertyValue("--position")).toBe("20%");

    rootEl.dispatchEvent(makeTouch("touchend", 40, 50));
    await nextTick();
    expect(rootEl.hasAttribute("data-dragging")).toBe(false);
  });
});
