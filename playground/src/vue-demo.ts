import { Compare, type DragMode, type Orientation } from "@compair/vue";
import { createApp, defineComponent, h, reactive } from "vue";
import type { BenchSceneChoice } from "./main.js";
import { SCENE_MAP } from "./scenes.js";

function chevronSvg() {
  return h(
    "svg",
    { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none" },
    [
      h("path", {
        d: "M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5",
        stroke: "currentColor",
        "stroke-width": 1.6,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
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
          SCENE_MAP[state.sceneChoice === "mixed" ? "brand" : state.sceneChoice];
        const stateLabel = state.disabled
          ? "Locked"
          : state.dragging
            ? "Dragging"
            : "Idle";

        return h("div", { class: "card" }, [
          h("div", { class: "card-head" }, [
            h("span", { class: "badge" }, "@compair/vue"),
            h("span", { class: "fig-code" }, "04 / Vue 3"),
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
          h("div", { class: "compare-stage" }, [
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
                h(Compare.Before, null, () => [
                  h("img", {
                    src: scene.beforeUrl,
                    alt: `${scene.title} before`,
                    draggable: false,
                  }),
                  h("span", { class: "stage-badge stage-badge--before", "aria-hidden": "true" }, "Before"),
                ]),
                h(Compare.After, null, () => [
                  h("img", {
                    src: scene.afterUrl,
                    alt: `${scene.title} after`,
                    draggable: false,
                  }),
                  h("span", { class: "stage-badge stage-badge--after", "aria-hidden": "true" }, "After"),
                ]),
                h(Compare.Handle, { class: "demo-handle" }, () => [
                  h("div", { class: "demo-handle-line" }),
                  h(
                    "div",
                    { class: "demo-handle-grip", "aria-hidden": "true" },
                    [chevronSvg()],
                  ),
                ]),
              ],
            ),
          ]),
          h(
            "div",
            { class: "progress-track", style: `--pos: ${state.position}%` },
            [h("div", { class: "progress-fill" })],
          ),
          h("div", { class: "specimen-footer" }, [
            h("div", [
              h("h2", { class: "specimen-title" }, "Vue 3"),
              h(
                "div",
                { class: "specimen-index" },
                `${scene.title} · ${scene.category}`,
              ),
            ]),
            h("div", { class: "specimen-telemetry" }, [
              h("span", { class: "tele-strong" }, `${state.position.toFixed(1)}%`),
              h("span", `${state.events} events · ${state.touchSlop}px slop`),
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
              "Reset",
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
