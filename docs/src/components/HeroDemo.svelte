<script lang="ts">
  import { Compare, type DragMode, type Orientation } from "@compair/svelte";
  import { SCENE_MAP, SCENES, type SceneId } from "../lib/scenes.js";

  type HandleSkin = "reticle" | "calibrated" | "hairline";

  let sceneId = $state<SceneId>("eclipse");
  let position = $state(52);
  let orientation = $state<Orientation>("horizontal");
  let dragMode = $state<DragMode>("auto");
  let skin = $state<HandleSkin>("reticle");
  let disabled = $state(false);
  let dragging = $state(false);

  const scene = $derived(SCENE_MAP[sceneId]);

  const dragModes: { value: DragMode; label: string }[] = [
    { value: "auto", label: "AUTO" },
    { value: "root", label: "ROOT" },
    { value: "handle", label: "HANDLE" },
    { value: "touch-handle", label: "TOUCH-H" },
  ];

  const skins: { value: HandleSkin; label: string }[] = [
    { value: "reticle", label: "RETICLE" },
    { value: "calibrated", label: "TAG" },
    { value: "hairline", label: "LINE" },
  ];

  const sceneLabels: Record<SceneId, string> = {
    eclipse: "ECLIPSE",
    saddle: "SADDLE",
    matrix: "MATRIX",
    frequency: "FREQ",
    link: "LINK",
  };
</script>

<div class="grid border border-[var(--rule-ink)] bg-[var(--paper)] lg:grid-cols-[minmax(0,1fr)_312px]">
  <!-- Left Stage: Dimension Callout + Calibrated Frame + Linear Ruler -->
  <div class="flex min-w-0 flex-col gap-3 p-3 sm:gap-4 sm:p-6">
    <div class="mg-dim-line">
      <span class="mg-dim-track min-w-[10px]"></span>
      <span class="truncate font-semibold">{scene.series}</span>
      <span class="shrink-0 text-[var(--ink-muted)]">/</span>
      <span class="shrink-0 text-[var(--ink-muted)]">{scene.refCode}</span>
      <span class="mg-dim-track mg-dim-track--end min-w-[10px]"></span>
    </div>

    <div class="flex items-stretch gap-3">
      <div class="hidden items-center justify-center sm:flex">
        <span class="mg-vertical-label font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {scene.glyphId}
        </span>
      </div>

      <div class="mg-frame flex-1">
        <Compare.Root
          bind:position
          {orientation}
          {dragMode}
          {disabled}
          label="Interactive micrographics comparison"
          onDraggingChange={(v) => (dragging = v)}
          class="demo-root"
        >
          <Compare.Before class="demo-pane">
            <img
              src={scene.beforeUrl}
              alt={`${scene.title} before — ${scene.beforeLabel}`}
              class="block h-full w-full select-none object-cover"
              draggable="false"
            />
          </Compare.Before>

          <Compare.After class="demo-pane">
            <img
              src={scene.afterUrl}
              alt={`${scene.title} after — ${scene.afterLabel}`}
              class="block h-full w-full select-none object-cover"
              draggable="false"
            />
          </Compare.After>

          <Compare.Handle class="demo-handle skin-{skin}">
            {#if skin === "reticle"}
              <div class="skin-line"></div>
              <div class="skin-reticle-knob" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1" />
                  <path
                    d="M10 1v3M10 16v3M1 10h3M16 10h3M6.5 10h7M10 6.5v7"
                    stroke="currentColor"
                    stroke-width="1.25"
                  />
                </svg>
              </div>
            {:else if skin === "calibrated"}
              <div class="skin-line skin-line--bold"></div>
              <div class="skin-calibrated-tag font-mono">{Math.round(position)}%</div>
            {:else}
              <div class="skin-line"></div>
              <div class="skin-hairline-dot skin-hairline-dot--start" aria-hidden="true"></div>
              <div class="skin-hairline-dot skin-hairline-dot--end" aria-hidden="true"></div>
            {/if}
          </Compare.Handle>
        </Compare.Root>
      </div>
    </div>

    <!-- Bottom SLICE Ruler -->
    <div class="flex flex-col gap-1.5 pt-1">
      <div class="mg-ruler" style="--pos: {position}%">
        <div class="mg-ruler-dot"></div>
      </div>
      <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] tabular-nums">
        <span class="shrink-0">000</span>
        <span class="min-w-0 truncate px-2 text-center">{scene.beforeLabel} // {scene.afterLabel}</span>
        <span class="shrink-0">100</span>
      </div>
    </div>
  </div>

  <!-- Right Telemetry & Control Rail (SLICE Archetype B) -->
  <aside class="flex min-w-0 flex-col justify-between gap-4 border-t border-[var(--rule-ink)] bg-[var(--paper)] p-3.5 sm:p-5 lg:border-l lg:border-t-0">
    <div class="flex flex-col gap-4">
      <!-- Top Instrument Dial + Status -->
      <div class="flex items-center justify-between">
        <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="#0B0B0B" stroke-width="1" />
          <path d="M16 1v4M16 27v4M1 16h4M27 16h4" stroke="#0B0B0B" stroke-width="1" />
          <g transform="rotate({-135 + position * 2.7} 16 16)">
            <line x1="16" y1="16" x2="16" y2="5.5" stroke="#0B0B0B" stroke-width="1.5" />
            <circle cx="16" cy="5.5" r="1.8" fill="#0B0B0B" />
          </g>
          <circle cx="16" cy="16" r="2" fill="#0B0B0B" />
        </svg>

        <span
          class="inline-flex items-center gap-1.5 border border-[var(--rule-ink)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider {disabled
            ? 'mg-hatch text-[var(--ink)]'
            : dragging
              ? 'bg-[var(--ink)] text-white'
              : 'bg-[var(--paper)] text-[var(--ink)]'}"
        >
          <span
            class="inline-block h-1.5 w-1.5 rounded-full {dragging && !disabled ? 'bg-white' : 'bg-[var(--ink)]'}"
          ></span>
          {disabled ? "LOCKED" : dragging ? "ACTIVE" : "READY"}
        </span>
      </div>

      <!-- Bold Underlined Title + 4-Line Telemetry -->
      <div>
        <h2 class="border-b-[3px] border-[var(--ink)] pb-2 text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--ink)]">
          {scene.title}
        </h2>
        <dl class="mt-2.5 space-y-0.5 font-mono text-[11px] uppercase leading-[1.55] text-[var(--ink-muted)] tabular-nums">
          <div class="flex justify-between">
            <dt class="sr-only">Specimen</dt>
            <dd class="text-[var(--ink)]">{scene.glyphId}</dd>
            <dd>MODE // {scene.subtitle}</dd>
          </div>
          <div class="flex justify-between">
            <dt class="sr-only">Position</dt>
            <dd class="text-[var(--ink)]">
              POS {position.toFixed(1).padStart(5, "0")}%
            </dd>
            <dd>{orientation === "horizontal" ? "HORIZ" : "VERT"}</dd>
          </div>
          <div>{scene.metaLine}</div>
          <div>{scene.seed}</div>
        </dl>
      </div>

      <!-- Specimen Selector -->
      <div class="border-t border-[var(--rule)] pt-3">
        <div class="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
          SPECIMEN
        </div>
        <div class="grid grid-cols-5 border border-[var(--rule-ink)]">
          {#each SCENES as item (item.id)}
            <button
              type="button"
              onclick={() => (sceneId = item.id)}
              class="min-h-[36px] border-r border-[var(--rule)] font-mono text-[10px] uppercase tracking-normal transition-colors last:border-r-0 sm:min-h-0 sm:py-1.5 sm:tracking-wider {sceneId === item.id
                ? 'bg-[var(--ink)] text-white'
                : 'bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              {sceneLabels[item.id]}
            </button>
          {/each}
        </div>
      </div>

      <!-- Position Slider -->
      <div class="border-t border-[var(--rule)] pt-3">
        <div class="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span class="text-[var(--ink-muted)]">POSITION</span>
          <button
            type="button"
            onclick={() => (position = 50)}
            {disabled}
            class="min-h-[30px] border border-[var(--rule)] px-2.5 text-[10px] text-[var(--ink)] hover:border-[var(--rule-ink)] disabled:opacity-40 sm:min-h-0 sm:px-1.5 sm:py-0.5"
          >
            RESET
          </button>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          bind:value={position}
          {disabled}
          aria-label="Compare slider position"
          class="mg-range"
        />
      </div>

      <!-- Orientation & Handle Skin -->
      <div class="grid grid-cols-1 gap-3 border-t border-[var(--rule)] pt-3 sm:grid-cols-[2fr_3fr] lg:grid-cols-1">
        <div>
          <div class="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            AXIS
          </div>
          <div class="grid grid-cols-2 border border-[var(--rule-ink)]">
            {#each ["horizontal", "vertical"] as const as item (item)}
              <button
                type="button"
                onclick={() => (orientation = item)}
                class="min-h-[36px] border-r border-[var(--rule)] font-mono text-[10px] uppercase transition-colors last:border-r-0 sm:min-h-[32px] {orientation === item
                  ? 'bg-[var(--ink)] text-white'
                  : 'bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
              >
                {item === "horizontal" ? "HORIZONTAL" : "VERTICAL"}
              </button>
            {/each}
          </div>
        </div>

        <div>
          <div class="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            HANDLE
          </div>
          <div class="grid grid-cols-3 border border-[var(--rule-ink)]">
            {#each skins as item (item.value)}
              <button
                type="button"
                onclick={() => (skin = item.value)}
                class="min-h-[36px] border-r border-[var(--rule)] font-mono text-[10px] uppercase transition-colors last:border-r-0 sm:min-h-[32px] {skin === item.value
                  ? 'bg-[var(--ink)] text-white'
                  : 'bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
              >
                {item.label}
              </button>
            {/each}
          </div>
        </div>
      </div>

      <!-- Drag Mode & Disabled -->
      <div class="border-t border-[var(--rule)] pt-3">
        <div class="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span class="text-[var(--ink-muted)]">DRAG MODE</span>
          <label class="-mr-1.5 flex cursor-pointer items-center gap-1.5 px-1.5 py-1 text-[var(--ink)]">
            <input type="checkbox" bind:checked={disabled} class="h-4 w-4 accent-[#0b0b0b] sm:h-3.5 sm:w-3.5" />
            <span>LOCK</span>
          </label>
        </div>
        <div class="grid grid-cols-2 border border-[var(--rule-ink)]">
          {#each dragModes as item, i (item.value)}
            <button
              type="button"
              onclick={() => (dragMode = item.value)}
              class="min-h-[36px] font-mono text-[10px] uppercase tracking-wider transition-colors sm:min-h-[30px] {i % 2 === 0
                ? 'border-r border-[var(--rule)]'
                : ''} {i < 2 ? 'border-b border-[var(--rule)]' : ''} {dragMode === item.value
                ? 'bg-[var(--ink)] text-white'
                : 'bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'}"
            >
              {item.label}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <!-- Bottom Index + SLICE Segmented Pulse Strip -->
    <div class="flex items-center justify-between border-t border-[var(--rule)] pt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
      <span>{scene.indexCode}</span>
      <svg width="76" height="10" viewBox="0 0 76 10" fill="none" aria-hidden="true">
        <line x1="0" y1="5" x2="76" y2="5" stroke="#0B0B0B" stroke-width="1" />
        <rect x="4" y="1" width="8" height="8" fill={sceneId === "eclipse" ? "#0B0B0B" : "#FFFFFF"} stroke="#0B0B0B" stroke-width="1" />
        <rect x="18" y="1" width="12" height="8" fill={sceneId === "saddle" ? "#0B0B0B" : "#FFFFFF"} stroke="#0B0B0B" stroke-width="1" />
        <rect x="36" y="1" width="8" height="8" fill={sceneId === "matrix" ? "#0B0B0B" : "#FFFFFF"} stroke="#0B0B0B" stroke-width="1" />
        <rect x="50" y="1" width="10" height="8" fill={sceneId === "frequency" ? "#0B0B0B" : "#FFFFFF"} stroke="#0B0B0B" stroke-width="1" />
        <rect x="65" y="1" width="7" height="8" fill={sceneId === "link" ? "#0B0B0B" : "#FFFFFF"} stroke="#0B0B0B" stroke-width="1" />
      </svg>
    </div>
  </aside>
</div>

<style>
  :global(.demo-root) {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    user-select: none;
    background: #ffffff;
  }

  :global(.demo-pane) {
    position: absolute;
    inset: 0;
  }

  :global(.demo-handle) {
    display: flex;
    align-items: center;
    justify-content: center;
    outline: none;
  }

  @media (pointer: coarse) {
    :global(.demo-root[data-orientation="horizontal"] .demo-handle) {
      width: 44px;
    }

    :global(.demo-root[data-orientation="vertical"] .demo-handle) {
      height: 44px;
    }

    .skin-reticle-knob {
      width: 40px;
      height: 40px;
    }
  }

  :global(.demo-root[data-orientation="horizontal"] .demo-handle) {
    width: 36px;
    height: 100%;
    transform: translateX(-50%);
    cursor: ew-resize;
  }

  :global(.demo-root[data-orientation="vertical"] .demo-handle) {
    width: 100%;
    height: 36px;
    transform: translateY(-50%);
    cursor: ns-resize;
  }

  :global(.demo-root[data-disabled] .demo-handle) {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .skin-line {
    position: absolute;
    background: #0b0b0b;
    box-shadow: 0 0 0 1px #ffffff;
    pointer-events: none;
  }

  .skin-line--bold {
    background: #0b0b0b;
  }

  :global(.demo-root[data-orientation="horizontal"]) .skin-line {
    width: 1.5px;
    height: 100%;
  }

  :global(.demo-root[data-orientation="horizontal"]) .skin-line--bold {
    width: 2px;
  }

  :global(.demo-root[data-orientation="vertical"]) .skin-line {
    width: 100%;
    height: 1.5px;
  }

  :global(.demo-root[data-orientation="vertical"]) .skin-line--bold {
    height: 2px;
  }

  .skin-reticle-knob {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 9999px;
    background: #ffffff;
    color: #0b0b0b;
    border: 1.5px solid #0b0b0b;
    box-shadow: 0 0 0 1px #ffffff;
    transition: transform 120ms ease, background-color 120ms ease, color 120ms ease;
  }

  :global(.demo-root[data-orientation="vertical"]) .skin-reticle-knob svg {
    transform: rotate(90deg);
  }

  :global(.demo-handle:focus-visible) .skin-reticle-knob,
  :global(.demo-root[data-dragging]) .skin-reticle-knob {
    background: #0b0b0b;
    color: #ffffff;
    transform: scale(1.06);
  }

  .skin-calibrated-tag {
    position: relative;
    z-index: 1;
    padding: 3px 8px;
    background: #0b0b0b;
    color: #ffffff;
    font-size: 11px;
    line-height: 1.2;
    border: 1px solid #ffffff;
    outline: 1px solid #0b0b0b;
    font-variant-numeric: tabular-nums;
  }

  .skin-hairline-dot {
    position: absolute;
    width: 7px;
    height: 7px;
    border-radius: 9999px;
    background: #0b0b0b;
    border: 1px solid #ffffff;
  }

  :global(.demo-root[data-orientation="horizontal"]) .skin-hairline-dot--start {
    top: 8px;
  }

  :global(.demo-root[data-orientation="horizontal"]) .skin-hairline-dot--end {
    bottom: 8px;
  }

  :global(.demo-root[data-orientation="vertical"]) .skin-hairline-dot--start {
    left: 8px;
  }

  :global(.demo-root[data-orientation="vertical"]) .skin-hairline-dot--end {
    right: 8px;
  }
</style>
