import type { DragMode, Orientation } from "@compair/core";
import { render } from "@solidjs/web";
import { createSignal } from "solid-js";
import { mountCoreDemo } from "./core-demo.js";
import { mountReactDemo } from "./react-demo.js";
import type { SceneId } from "./scenes.js";
import { SolidDemo } from "./solid-demo.js";
import "./styles.css";
import { mountSvelteDemo } from "./svelte-mount.svelte.js";
import { mountVueDemo } from "./vue-demo.js";

export type BenchSceneChoice = SceneId | "mixed";

const app = document.getElementById("app")!;

app.innerHTML = `
  <main class="page">
    <header class="bench-header">
      <div>
        <div class="bench-eyebrow">MICROGRAPHICS // SPECIMEN BENCH</div>
        <h1 class="title">COMPAIR</h1>
        <p class="subtitle">Pure headless compound parts across Svelte 5, Solid 2.0, React, Vue 3, and vanilla @compair/core.</p>
      </div>
      <div class="bench-meta">
        <div>TARGETS // <strong>05 ADAPTERS</strong></div>
        <div>KEYS // <strong>ARROW · SHIFT · HOME · END</strong></div>
      </div>
    </header>

    <div class="toolbar">
      <div class="tool-group tool-group--axis">
        <span class="tool-label">AXIS</span>
        <div class="segmented" role="group" aria-label="Orientation">
          <button type="button" data-orient="horizontal" aria-pressed="true">HORIZ</button>
          <button type="button" data-orient="vertical" aria-pressed="false">VERT</button>
        </div>
      </div>

      <div class="tool-group tool-group--mode">
        <span class="tool-label">MODE</span>
        <div class="segmented" role="group" aria-label="Drag mode">
          <button type="button" data-drag-mode="auto" aria-pressed="true">AUTO</button>
          <button type="button" data-drag-mode="root" aria-pressed="false">ROOT</button>
          <button type="button" data-drag-mode="touch-handle" aria-pressed="false">TOUCH-H</button>
          <button type="button" data-drag-mode="handle" aria-pressed="false">HANDLE</button>
        </div>
      </div>

      <div class="tool-group tool-group--slop">
        <span class="tool-label">SLOP</span>
        <div class="segmented" role="group" aria-label="Touch slop">
          <button type="button" data-slop="0" aria-pressed="false">00</button>
          <button type="button" data-slop="8" aria-pressed="true">08</button>
          <button type="button" data-slop="16" aria-pressed="false">16</button>
        </div>
      </div>

      <div class="tool-group tool-group--scene">
        <span class="tool-label">SCENE</span>
        <div class="segmented" role="group" aria-label="Specimen scene">
          <button type="button" data-scene="mixed" aria-pressed="true">MIXED</button>
          <button type="button" data-scene="eclipse" aria-pressed="false">ECLIPSE</button>
          <button type="button" data-scene="saddle" aria-pressed="false">SADDLE</button>
          <button type="button" data-scene="matrix" aria-pressed="false">MATRIX</button>
          <button type="button" data-scene="frequency" aria-pressed="false">FREQ</button>
          <button type="button" data-scene="link" aria-pressed="false">LINK</button>
        </div>
      </div>

      <label class="checkbox checkbox--lock" data-disabled-label>
        <input type="checkbox" data-disabled-toggle />
        LOCKED
      </label>
    </div>

    <section class="grid">
      <div id="svelte-slot"></div>
      <div id="solid-slot"></div>
      <div id="react-slot"></div>
      <div id="vue-slot"></div>
      <div id="core-slot"></div>
    </section>
  </main>
`;

const svelteSlot = document.getElementById("svelte-slot")!;
const solidSlot = document.getElementById("solid-slot")!;
const reactSlot = document.getElementById("react-slot")!;
const vueSlot = document.getElementById("vue-slot")!;
const coreSlot = document.getElementById("core-slot")!;

const [orientation, setOrientation] = createSignal<Orientation>("horizontal");
const [disabled, setDisabled] = createSignal(false);
const [dragMode, setDragMode] = createSignal<DragMode>("auto");
const [touchSlop, setTouchSlop] = createSignal(8);
const [sceneChoice, setSceneChoice] = createSignal<BenchSceneChoice>("mixed");

const svelteDemo = mountSvelteDemo(svelteSlot);
render(
  () => SolidDemo({ orientation, disabled, dragMode, touchSlop, sceneChoice }),
  solidSlot,
);
const reactDemo = mountReactDemo(reactSlot);
const vueDemo = mountVueDemo(vueSlot);
const coreDemo = mountCoreDemo(coreSlot);

function broadcast(next: {
  orientation?: Orientation;
  disabled?: boolean;
  dragMode?: DragMode;
  touchSlop?: number;
  sceneChoice?: BenchSceneChoice;
}) {
  svelteDemo.setOptions(next);
  reactDemo.setOptions(next);
  vueDemo.setOptions(next);
  coreDemo.setOptions(next);
}

const orientButtons = Array.from(
  app.querySelectorAll<HTMLButtonElement>("[data-orient]"),
);
for (const btn of orientButtons) {
  btn.addEventListener("click", () => {
    const next = btn.dataset.orient as Orientation;
    setOrientation(next);
    broadcast({ orientation: next });
    for (const b of orientButtons) {
      b.setAttribute("aria-pressed", String(b.dataset.orient === next));
    }
  });
}

const dragModeButtons = Array.from(
  app.querySelectorAll<HTMLButtonElement>("[data-drag-mode]"),
);
for (const btn of dragModeButtons) {
  btn.addEventListener("click", () => {
    const next = btn.dataset.dragMode as DragMode;
    setDragMode(next);
    broadcast({ dragMode: next });
    for (const b of dragModeButtons) {
      b.setAttribute("aria-pressed", String(b.dataset.dragMode === next));
    }
  });
}

const slopButtons = Array.from(
  app.querySelectorAll<HTMLButtonElement>("[data-slop]"),
);
for (const btn of slopButtons) {
  btn.addEventListener("click", () => {
    const next = Number(btn.dataset.slop);
    setTouchSlop(next);
    broadcast({ touchSlop: next });
    for (const b of slopButtons) {
      b.setAttribute("aria-pressed", String(Number(b.dataset.slop) === next));
    }
  });
}

const sceneButtons = Array.from(
  app.querySelectorAll<HTMLButtonElement>("[data-scene]"),
);
for (const btn of sceneButtons) {
  btn.addEventListener("click", () => {
    const next = btn.dataset.scene as BenchSceneChoice;
    setSceneChoice(next);
    broadcast({ sceneChoice: next });
    for (const b of sceneButtons) {
      b.setAttribute("aria-pressed", String(b.dataset.scene === next));
    }
  });
}

const disabledLabel = app.querySelector<HTMLElement>("[data-disabled-label]")!;
const disabledToggle = app.querySelector<HTMLInputElement>("[data-disabled-toggle]")!;
disabledToggle.addEventListener("change", () => {
  const next = disabledToggle.checked;
  setDisabled(next);
  broadcast({ disabled: next });
  disabledLabel.classList.toggle("is-locked", next);
});
