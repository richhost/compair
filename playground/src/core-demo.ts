import {
  createCompareSlider,
  type DragMode,
  type Orientation,
} from "@compair/core";
import type { BenchSceneChoice } from "./main.js";
import { SCENE_MAP } from "./scenes.js";

function applyAttrs(el: HTMLElement, attrs: Record<string, unknown>) {
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(key, String(value));
    }
  }
}

export function mountCoreDemo(container: HTMLElement) {
  let currentTouchSlop = 8;
  let currentSceneChoice: BenchSceneChoice = "mixed";
  let events = 0;
  let lastPosition = 50;

  const slider = createCompareSlider({
    defaultPosition: 50,
    step: 5,
    touchSlop: currentTouchSlop,
  });

  const initialScene = SCENE_MAP.mobile;

  container.innerHTML = `
    <div class="card">
      <div class="card-head">
        <span class="badge">@compair/core</span>
        <span class="fig-code">05 / Vanilla</span>
        <span class="status-pill" data-core-status>Idle</span>
      </div>
      <div class="compare-stage">
        <div data-core-root>
          <div data-core-before>
            <img data-core-before-img src="${initialScene.beforeUrl}" alt="${initialScene.title} before" draggable="false" />
            <span class="stage-badge stage-badge--before" aria-hidden="true">Before</span>
          </div>
          <div data-core-after>
            <img data-core-after-img src="${initialScene.afterUrl}" alt="${initialScene.title} after" draggable="false" />
            <span class="stage-badge stage-badge--after" aria-hidden="true">After</span>
          </div>
          <div class="demo-handle" data-core-handle>
            <div class="demo-handle-line"></div>
            <div class="demo-handle-grip" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="progress-track" data-core-ruler style="--pos: 50%">
        <div class="progress-fill"></div>
      </div>
      <div class="specimen-footer">
        <div>
          <h2 class="specimen-title">Vanilla</h2>
          <div class="specimen-index" data-core-index>${initialScene.title} · ${initialScene.category}</div>
        </div>
        <div class="specimen-telemetry">
          <span class="tele-strong" data-core-pos>50.0%</span>
          <span data-core-meta>0 events · 8px slop</span>
        </div>
      </div>
      <div class="controls">
        <input type="range" min="0" max="100" value="50" aria-label="Core slider position" data-core-range />
        <button type="button" class="btn" data-core-reset>Reset</button>
      </div>
    </div>
  `;

  const root = container.querySelector("[data-core-root]") as HTMLElement;
  const before = container.querySelector("[data-core-before]") as HTMLElement;
  const after = container.querySelector("[data-core-after]") as HTMLElement;
  const handle = container.querySelector("[data-core-handle]") as HTMLElement;
  const beforeImg = container.querySelector("[data-core-before-img]") as HTMLImageElement;
  const afterImg = container.querySelector("[data-core-after-img]") as HTMLImageElement;
  const status = container.querySelector("[data-core-status]") as HTMLElement;
  const ruler = container.querySelector("[data-core-ruler]") as HTMLElement;
  const indexEl = container.querySelector("[data-core-index]") as HTMLElement;
  const posEl = container.querySelector("[data-core-pos]") as HTMLElement;
  const metaEl = container.querySelector("[data-core-meta]") as HTMLElement;
  const range = container.querySelector("[data-core-range]") as HTMLInputElement;
  const resetBtn = container.querySelector("[data-core-reset]") as HTMLButtonElement;

  const sync = () => {
    const snap = slider.getSnapshot();
    if (!Object.is(snap.position, lastPosition)) {
      events += 1;
      lastPosition = snap.position;
    }

    const stateLabel = snap.disabled ? "Locked" : snap.dragging ? "Dragging" : "Idle";

    applyAttrs(root, slider.getRootAttrs(snap) as unknown as Record<string, unknown>);
    applyAttrs(before, slider.getBeforeAttrs(snap) as unknown as Record<string, unknown>);
    applyAttrs(after, slider.getAfterAttrs(snap) as unknown as Record<string, unknown>);
    applyAttrs(handle, slider.getHandleAttrs(snap) as unknown as Record<string, unknown>);

    status.textContent = stateLabel;
    status.setAttribute("data-dragging", String(snap.dragging));
    status.setAttribute("data-disabled", String(snap.disabled));
    ruler.style.setProperty("--pos", `${snap.position}%`);
    posEl.textContent = `${snap.position.toFixed(1)}%`;
    metaEl.textContent = `${events} events · ${currentTouchSlop}px slop`;
    range.value = String(snap.position);
    range.disabled = snap.disabled;
    resetBtn.disabled = snap.disabled;
  };

  sync();
  const unsub = slider.subscribe(sync);
  const unbindRoot = slider.bindRoot(root);
  const unbindHandle = slider.bindHandle(handle);

  const onRangeInput = () => slider.setPosition(Number(range.value));
  const onReset = () => slider.reset();
  range.addEventListener("input", onRangeInput);
  resetBtn.addEventListener("click", onReset);

  return {
    setOptions(next: {
      orientation?: Orientation;
      disabled?: boolean;
      dragMode?: DragMode;
      touchSlop?: number;
      sceneChoice?: BenchSceneChoice;
    }) {
      if (next.touchSlop !== undefined) {
        currentTouchSlop = next.touchSlop;
      }
      if (next.sceneChoice !== undefined) {
        currentSceneChoice = next.sceneChoice;
        const scene =
          SCENE_MAP[currentSceneChoice === "mixed" ? "mobile" : currentSceneChoice];
        beforeImg.src = scene.beforeUrl;
        beforeImg.alt = `${scene.title} before`;
        afterImg.src = scene.afterUrl;
        afterImg.alt = `${scene.title} after`;
        indexEl.textContent = `${scene.title} · ${scene.category}`;
      }

      const current = slider.getSnapshot();
      slider.setOptions({
        orientation: next.orientation ?? current.orientation,
        disabled: next.disabled ?? current.disabled,
        dragMode: next.dragMode ?? current.dragMode,
        step: current.step,
        touchSlop: currentTouchSlop,
      });
      metaEl.textContent = `${events} events · ${currentTouchSlop}px slop`;
    },
    destroy() {
      unsub();
      unbindRoot();
      unbindHandle();
      range.removeEventListener("input", onRangeInput);
      resetBtn.removeEventListener("click", onReset);
    },
  };
}
