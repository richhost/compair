import { Compare, type DragMode, type Orientation } from "@compair/vue";
import { createApp, defineComponent, h, reactive } from "vue";
import type { BenchSceneChoice } from "./main.js";
import { SCENE_MAP } from "./scenes.js";

function reticleSvg() {
  return h(
    "svg",
    { width: 18, height: 18, viewBox: "0 0 20 20", fill: "none" },
    [
      h("circle", { cx: 10, cy: 10, r: 7.5, stroke: "currentColor", "stroke-width": 1 }),
      h("path", {
        d: "M10 1v3M10 16v3M1 10h3M16 10h3M6.5 10h7M10 6.5v7",
        stroke: "currentColor",
        "stroke-width": 1.25,
      }),
    ],
  );
}

export function mountVueDemo(target: HTMLElement) {
  const state = reactive<{
    orientation: Orientation;
    disabled: boolean;
    dragMode: DragMode;
    touchSlop: number;
    sceneChoice: BenchSceneChoice;
    position: number;
    dragging: boolean;
    events: number;
  }>({
    orientation: "horizontal",
    disabled: false,
    dragMode: "auto",
    touchSlop: 8,
    sceneChoice: "mixed",
    position: 50,
    dragging: false,
    events: 0,
  });

  const VueDemo = defineComponent({
    setup() {
      return () => {
        const scene =
          SCENE_MAP[state.sceneChoice === "mixed" ? "frequency" : state.sceneChoice];
        const stateLabel = state.disabled
          ? "LOCKED"
          : state.dragging
            ? "DRAG"
            : "IDLE";

        return h("div", { class: "card" }, [
          h("div", { class: "card-head" }, [
            h("span", { class: "badge" }, "@COMPAIR/VUE"),
            h("span", { class: "fig-code" }, "FIG.04"),
            h(
              "span",
              {
                class: "status-pill",
                "data-dragging": String(state.dragging),
                "data-disabled": String(state.disabled),
              },
              stateLabel,
            ),
          ]),
          h("div", { class: "mg-frame" }, [
            h(
              Compare.Root,
              {
                orientation: state.orientation,
                disabled: state.disabled,
                dragMode: state.dragMode,
                touchSlop: state.touchSlop,
                position: state.position,
                "onUpdate:position": (v: number) => {
                  state.position = v;
                  state.events += 1;
                },
                onDraggingChange: (v: boolean) => {
                  state.dragging = v;
                },
              },
              () => [
                h(Compare.Before, null, () =>
                  h("img", {
                    src: scene.beforeUrl,
                    alt: `${scene.title} before`,
                    draggable: false,
                  }),
                ),
                h(Compare.After, null, () =>
                  h("img", {
                    src: scene.afterUrl,
                    alt: `${scene.title} after`,
                    draggable: false,
                  }),
                ),
                h(Compare.Handle, { class: "demo-handle" }, () => [
                  h("div", { class: "demo-handle-line" }),
                  h(
                    "div",
                    { class: "demo-handle-grip", "aria-hidden": "true" },
                    [reticleSvg()],
                  ),
                ]),
              ],
            ),
          ]),
          h(
            "div",
            { class: "mg-ruler", style: `--pos: ${state.position}%` },
            [h("div", { class: "mg-ruler-dot" })],
          ),
          h("div", { class: "specimen-footer" }, [
            h("div", [
              h("h2", { class: "specimen-title" }, "VUE 3"),
              h(
                "div",
                { class: "specimen-index" },
                `INDEX 04 / B · ${scene.title}`,
              ),
            ]),
            h("div", { class: "specimen-telemetry" }, [
              h(
                "span",
                { class: "tele-strong" },
                `POS ${state.position.toFixed(1).padStart(5, "0")}%`,
              ),
              h("span", `STATE // ${stateLabel}`),
              h("span", `EVENTS ${String(state.events).padStart(3, "0")}`),
              h("span", `SLOP ${String(state.touchSlop).padStart(2, "0")}PX`),
            ]),
          ]),
          h("div", { class: "controls" }, [
            h("input", {
              type: "range",
              min: 0,
              max: 100,
              value: state.position,
              disabled: state.disabled,
              "aria-label": "Vue slider position",
              onInput: (e: Event) => {
                state.position = Number((e.target as HTMLInputElement).value);
              },
            }),
            h(
              "button",
              {
                type: "button",
                class: "btn",
                disabled: state.disabled,
                onClick: () => {
                  state.position = 50;
                },
              },
              "RESET",
            ),
          ]),
        ]);
      };
    },
  });

  const app = createApp(VueDemo);
  app.mount(target);

  return {
    setOptions(next: {
      orientation?: Orientation;
      disabled?: boolean;
      dragMode?: DragMode;
      touchSlop?: number;
      sceneChoice?: BenchSceneChoice;
    }) {
      if (next.orientation !== undefined) state.orientation = next.orientation;
      if (next.disabled !== undefined) state.disabled = next.disabled;
      if (next.dragMode !== undefined) state.dragMode = next.dragMode;
      if (next.touchSlop !== undefined) state.touchSlop = next.touchSlop;
      if (next.sceneChoice !== undefined) state.sceneChoice = next.sceneChoice;
    },
    destroy() {
      app.unmount();
    },
  };
}
