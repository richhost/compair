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
    SCENE_MAP[sceneChoice === "mixed" ? "hero" : sceneChoice],
  );
  const stateLabel = $derived(
    disabled ? "Locked" : dragging ? "Dragging" : "Idle",
  );
</script>

<div class="card">
  <div class="card-head">
    <span class="badge">@compair/svelte</span>
    <span class="fig-code">01 / Svelte 5</span>
    <span class="status-pill" data-dragging={dragging} data-disabled={disabled}>
      {stateLabel}
    </span>
  </div>

  <div class="compare-stage">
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
        <span class="stage-badge stage-badge--before" aria-hidden="true">Before</span>
      </Compare.Before>
      <Compare.After>
        <img src={scene.afterUrl} alt={`${scene.title} after`} draggable="false" />
        <span class="stage-badge stage-badge--after" aria-hidden="true">After</span>
      </Compare.After>
      <Compare.Handle class="demo-handle">
        <div class="demo-handle-line"></div>
        <div class="demo-handle-grip" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </Compare.Handle>
    </Compare.Root>
  </div>

  <div class="progress-track" style="--pos: {position}%">
    <div class="progress-fill"></div>
  </div>

  <div class="specimen-footer">
    <div>
      <h2 class="specimen-title">Svelte 5</h2>
      <div class="specimen-index">{scene.title} · {scene.category}</div>
    </div>
    <div class="specimen-telemetry">
      <span class="tele-strong">{position.toFixed(1)}%</span>
      <span>{events} events · {touchSlop}px slop</span>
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
      Reset
    </button>
  </div>
</div>
