import { Compare, type DragMode, type Orientation } from "@compair/react";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import type { BenchSceneChoice } from "./main.js";
import { SCENE_MAP } from "./scenes.js";

function ReactDemo({
  orientation,
  disabled,
  dragMode,
  touchSlop,
  sceneChoice,
}: {
  orientation: Orientation;
  disabled: boolean;
  dragMode: DragMode;
  touchSlop: number;
  sceneChoice: BenchSceneChoice;
}) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [events, setEvents] = useState(0);

  const scene = SCENE_MAP[sceneChoice === "mixed" ? "matrix" : sceneChoice];
  const stateLabel = disabled ? "LOCKED" : dragging ? "DRAG" : "IDLE";

  return (
    <div className="card">
      <div className="card-head">
        <span className="badge">@COMPAIR/REACT</span>
        <span className="fig-code">FIG.03</span>
        <span
          className="status-pill"
          data-dragging={dragging}
          data-disabled={disabled}
        >
          {stateLabel}
        </span>
      </div>

      <div className="mg-frame">
        <Compare.Root
          orientation={orientation}
          disabled={disabled}
          dragMode={dragMode}
          touchSlop={touchSlop}
          position={position}
          onPositionChange={(v) => {
            setPosition(v);
            setEvents((c) => c + 1);
          }}
          onDraggingChange={setDragging}
        >
          <Compare.Before>
            <img src={scene.beforeUrl} alt={`${scene.title} before`} draggable={false} />
          </Compare.Before>
          <Compare.After>
            <img src={scene.afterUrl} alt={`${scene.title} after`} draggable={false} />
          </Compare.After>
          <Compare.Handle className="demo-handle">
            <div className="demo-handle-line" />
            <div className="demo-handle-grip" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth={1} />
                <path
                  d="M10 1v3M10 16v3M1 10h3M16 10h3M6.5 10h7M10 6.5v7"
                  stroke="currentColor"
                  strokeWidth={1.25}
                />
              </svg>
            </div>
          </Compare.Handle>
        </Compare.Root>
      </div>

      <div className="mg-ruler" style={{ ["--pos" as string]: `${position}%` }}>
        <div className="mg-ruler-dot" />
      </div>

      <div className="specimen-footer">
        <div>
          <h2 className="specimen-title">REACT</h2>
          <div className="specimen-index">INDEX 03 / B · {scene.title}</div>
        </div>
        <div className="specimen-telemetry">
          <span className="tele-strong">POS {position.toFixed(1).padStart(5, "0")}%</span>
          <span>STATE // {stateLabel}</span>
          <span>EVENTS {String(events).padStart(3, "0")}</span>
          <span>SLOP {String(touchSlop).padStart(2, "0")}PX</span>
        </div>
      </div>

      <div className="controls">
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.currentTarget.value))}
          aria-label="React slider position"
          disabled={disabled}
        />
        <button
          type="button"
          className="btn"
          onClick={() => setPosition(50)}
          disabled={disabled}
        >
          RESET
        </button>
      </div>
    </div>
  );
}

export function mountReactDemo(target: HTMLElement) {
  const root = createRoot(target);
  let state: {
    orientation: Orientation;
    disabled: boolean;
    dragMode: DragMode;
    touchSlop: number;
    sceneChoice: BenchSceneChoice;
  } = {
    orientation: "horizontal",
    disabled: false,
    dragMode: "auto",
    touchSlop: 8,
    sceneChoice: "mixed",
  };

  const renderDemo = () => {
    root.render(<ReactDemo {...state} />);
  };

  renderDemo();

  return {
    setOptions(next: Partial<typeof state>) {
      state = { ...state, ...next };
      renderDemo();
    },
    destroy() {
      root.unmount();
    },
  };
}
