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
    return SCENE_MAP[choice === "mixed" ? "saddle" : choice];
  });

  const stateLabel = () =>
    props.disabled() ? "LOCKED" : dragging() ? "DRAG" : "IDLE";

  return (
    <div class="card">
      <div class="card-head">
        <span class="badge">@COMPAIR/SOLID</span>
        <span class="fig-code">FIG.02</span>
        <span
          class="status-pill"
          data-dragging={dragging()}
          data-disabled={props.disabled()}
        >
          {stateLabel()}
        </span>
      </div>

      <div class="mg-frame">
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
          </Compare.Before>
          <Compare.After>
            <img src={scene().afterUrl} alt={`${scene().title} after`} draggable={false} />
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
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1" />
                      <path
                        d="M10 1v3M10 16v3M1 10h3M16 10h3M6.5 10h7M10 6.5v7"
                        stroke="currentColor"
                        stroke-width="1.25"
                      />
                    </svg>
                  </div>
                )}
              </>
            )}
          </Compare.Handle>
        </Compare.Root>
      </div>

      <div class="mg-ruler" style={`--pos: ${position()}%`}>
        <div class="mg-ruler-dot" />
      </div>

      <div class="specimen-footer">
        <div>
          <h2 class="specimen-title">SOLID 2</h2>
          <div class="specimen-index">INDEX 02 / A · {scene().title}</div>
        </div>
        <div class="specimen-telemetry">
          <span class="tele-strong">POS {position().toFixed(1).padStart(5, "0")}%</span>
          <span>STATE // {stateLabel()}</span>
          <span>EVENTS {String(events()).padStart(3, "0")}</span>
          <span>SLOP {String(props.touchSlop()).padStart(2, "0")}PX</span>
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
          TAG
        </button>
        <button
          type="button"
          class="btn"
          onClick={() => setPosition(50)}
          disabled={props.disabled()}
        >
          RESET
        </button>
      </div>
    </div>
  );
}
