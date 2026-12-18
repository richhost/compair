<script lang="ts">
  import { Compare, type DragMode, type Orientation } from "@compair/svelte";
  import type { BenchSceneChoice } from "./main.js";
  import { SCENE_MAP } from "./scenes.js";

  let {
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
  } = $props();

  let position = $state(50);
  let dragging = $state(false);
  let events = $state(0);

  const scene = $derived(
    SCENE_MAP[sceneChoice === "mixed" ? "eclipse" : sceneChoice],
  );
  const stateLabel = $derived(
    disabled ? "LOCKED" : dragging ? "DRAG" : "IDLE",
  );
</script>

<div class="card">
  <div class="card-head">
    <span class="badge">@COMPAIR/SVELTE</span>
    <span class="fig-code">FIG.01</span>
    <span class="status-pill" data-dragging={dragging} data-disabled={disabled}>
      {stateLabel}
    </span>
  </div>

  <div class="mg-frame">
    <Compare.Root
      {orientation}
      {disabled}
      {dragMode}
      {touchSlop}
      bind:position
      onPositionChange={() => (events += 1)}
      onDraggingChange={(value) => (dragging = value)}
    >
      <Compare.Before>
        <img src={scene.beforeUrl} alt={`${scene.title} before`} draggable="false" />
      </Compare.Before>
      <Compare.After>
        <img src={scene.afterUrl} alt={`${scene.title} after`} draggable="false" />
      </Compare.After>
      <Compare.Handle class="demo-handle">
        <div class="demo-handle-line"></div>
        <div class="demo-handle-grip" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1" />
            <path d="M10 1v3M10 16v3M1 10h3M16 10h3M6.5 10h7M10 6.5v7" stroke="currentColor" stroke-width="1.25" />
          </svg>
        </div>
      </Compare.Handle>
    </Compare.Root>
  </div>

  <div class="mg-ruler" style="--pos: {position}%">
    <div class="mg-ruler-dot"></div>
  </div>

  <div class="specimen-footer">
    <div>
      <h2 class="specimen-title">SVELTE 5</h2>
      <div class="specimen-index">INDEX 01 / A · {scene.title}</div>
    </div>
    <div class="specimen-telemetry">
      <span class="tele-strong">POS {position.toFixed(1).padStart(5, "0")}%</span>
      <span>STATE // {stateLabel}</span>
      <span>EVENTS {String(events).padStart(3, "0")}</span>
      <span>SLOP {String(touchSlop).padStart(2, "0")}PX</span>
    </div>
  </div>

  <div class="controls">
    <input
      type="range"
      min="0"
      max="100"
      bind:value={position}
      aria-label="Svelte slider position"
      {disabled}
    />
    <button
      type="button"
      class="btn"
      onclick={() => (position = 50)}
      {disabled}
    >
      RESET
    </button>
  </div>
</div>
