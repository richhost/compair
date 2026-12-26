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

  const scene = SCENE_MAP[sceneChoice === "mixed" ? "photo" : sceneChoice];
  const stateLabel = disabled ? "Locked" : dragging ? "Dragging" : "Idle";

  return (
    <div className="card">
      <div className="card-head">
        <span className="badge">@compair/react</span>
        <span className="fig-code">03 / React</span>
        <span
          className="status-pill"
          data-dragging={dragging}
          data-disabled={disabled}
        >
          {stateLabel}
        </span>
      </div>

      <div className="compare-stage">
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
            <span className="stage-badge stage-badge--before" aria-hidden="true">Before</span>
          </Compare.Before>
          <Compare.After>
            <img src={scene.afterUrl} alt={`${scene.title} after`} draggable={false} />
            <span className="stage-badge stage-badge--after" aria-hidden="true">After</span>
          </Compare.After>
          <Compare.Handle className="demo-handle">
            <div className="demo-handle-line" />
            <div className="demo-handle-grip" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </Compare.Handle>
        </Compare.Root>
      </div>

      <div className="progress-track" style={{ ["--pos" as string]: `${position}%` }}>
        <div className="progress-fill" />
      </div>

      <div className="specimen-footer">
        <div>
          <h2 className="specimen-title">React</h2>
          <div className="specimen-index">{scene.title} · {scene.category}</div>
        </div>
        <div className="specimen-telemetry">
          <span className="tele-strong">{position.toFixed(1)}%</span>
          <span>{events} events · {touchSlop}px slop</span>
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
          Reset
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
