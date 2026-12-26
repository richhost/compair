import { Compare, type DragMode, type Orientation } from "@compair/solid";
import { createMemo, createSignal, type Accessor } from "solid-js";
import type { BenchSceneChoice } from "./main.js";
import { SCENE_MAP } from "./scenes.js";

export function SolidDemo(props: {
  orientation: Accessor<Orientation>;
  disabled: Accessor<boolean>;
  dragMode: Accessor<DragMode>;
  touchSlop: Accessor<number>;
  sceneChoice: Accessor<BenchSceneChoice>;
}) {
  const [position, setPosition] = createSignal(50);
  const [dragging, setDragging] = createSignal(false);
  const [events, setEvents] = createSignal(0);
  const [customHandle, setCustomHandle] = createSignal(false);

  const scene = createMemo(() => {
    const choice = props.sceneChoice();
    return SCENE_MAP[choice === "mixed" ? "dashboard" : choice];
  });

  const stateLabel = () =>
    props.disabled() ? "Locked" : dragging() ? "Dragging" : "Idle";

  return (
    <div class="card">
      <div class="card-head">
        <span class="badge">@compair/solid</span>
        <span class="fig-code">02 / Solid 2</span>
        <span
          class="status-pill"
          data-dragging={dragging()}
          data-disabled={props.disabled()}
        >
          {stateLabel()}
        </span>
      </div>

      <div class="compare-stage">
        <Compare.Root
          orientation={props.orientation()}
          disabled={props.disabled()}
          dragMode={props.dragMode()}
          touchSlop={props.touchSlop()}
          position={position()}
          onPositionChange={(v) => {
            setPosition(v);
            setEvents((c) => c + 1);
          }}
          onDraggingChange={setDragging}
        >
          <Compare.Before>
            <img src={scene().beforeUrl} alt={`${scene().title} before`} draggable={false} />
            <span class="stage-badge stage-badge--before" aria-hidden="true">Before</span>
          </Compare.Before>
          <Compare.After>
            <img src={scene().afterUrl} alt={`${scene().title} after`} draggable={false} />
            <span class="stage-badge stage-badge--after" aria-hidden="true">After</span>
          </Compare.After>
          <Compare.Handle
            class={customHandle() ? "demo-handle demo-handle-pill" : "demo-handle"}
          >
            {(state) => (
              <>
                <div class="demo-handle-line" />
                {customHandle() ? (
                  <div class="custom-pill">{Math.round(state().position)}%</div>
                ) : (
                  <div class="demo-handle-grip" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5"
                        stroke="currentColor"
                        stroke-width="1.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </>
            )}
          </Compare.Handle>
        </Compare.Root>
      </div>

      <div class="progress-track" style={`--pos: ${position()}%`}>
        <div class="progress-fill" />
      </div>

      <div class="specimen-footer">
        <div>
          <h2 class="specimen-title">Solid 2</h2>
          <div class="specimen-index">{scene().title} · {scene().category}</div>
        </div>
        <div class="specimen-telemetry">
          <span class="tele-strong">{position().toFixed(1)}%</span>
          <span>{events()} events · {props.touchSlop()}px slop</span>
        </div>
      </div>

      <div class="controls">
        <input
          type="range"
          min="0"
          max="100"
          value={position()}
          onInput={(e) => setPosition(Number(e.currentTarget.value))}
          aria-label="Solid slider position"
          disabled={props.disabled()}
        />
        <button
          type="button"
          class="btn"
          aria-pressed={customHandle()}
          onClick={() => setCustomHandle((v) => !v)}
        >
          Pill
        </button>
        <button
          type="button"
          class="btn"
          onClick={() => setPosition(50)}
          disabled={props.disabled()}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
