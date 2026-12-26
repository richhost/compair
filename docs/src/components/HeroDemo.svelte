<script lang="ts">
  import { Compare, type DragMode, type Orientation } from "@compair/svelte";
  import { SCENE_MAP, SCENES, type SceneId } from "../lib/scenes.js";

  type HandleSkin = "knob" | "pill" | "minimal";

  let sceneId = $state<SceneId>("hero");
  let position = $state(52);
  let orientation = $state<Orientation>("horizontal");
  let dragMode = $state<DragMode>("auto");
  let skin = $state<HandleSkin>("knob");
  let disabled = $state(false);
  let dragging = $state(false);

  const scene = $derived(SCENE_MAP[sceneId]);

  const dragModes: { value: DragMode; label: string }[] = [
    { value: "auto", label: "Auto" },
    { value: "root", label: "Root" },
    { value: "handle", label: "Handle" },
    { value: "touch-handle", label: "Touch-H" },
  ];

  const skins: { value: HandleSkin; label: string }[] = [
    { value: "knob", label: "Liquid Glass" },
    { value: "pill", label: "Live Pill" },
    { value: "minimal", label: "Minimal" },
  ];
</script>

<div class="flex flex-col gap-6">
  <!-- Scene Category Pill Bar -->
  <div class="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Comparison scenes">
    {#each SCENES as item (item.id)}
      <button
        type="button"
        aria-pressed={sceneId === item.id}
        onclick={() => (sceneId = item.id)}
        class="font-ui min-h-[38px] rounded-full px-4 py-2 text-[13px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.98] {sceneId === item.id
          ? 'bg-[var(--color-action)] text-white'
          : 'bg-white text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)]'}"
        style={sceneId === item.id ? "" : "border: 0.5px solid var(--color-line); box-shadow: var(--shadow-card);"}
      >
        {item.title}
      </button>
    {/each}
  </div>

  <!-- Studio Configurator Card -->
  <div
    class="grid overflow-hidden rounded-[24px] bg-white lg:grid-cols-[1.18fr_0.82fr]"
    style="border: 0.5px solid var(--color-line); box-shadow: var(--shadow-card);"
  >
    <!-- Left Interactive Viewport -->
    <div class="flex min-w-0 flex-col gap-3.5 p-4 sm:p-6">
      <div class="overflow-hidden rounded-[18px]" style="border: 0.5px solid var(--color-line);">
        <Compare.Root
          bind:position
          {orientation}
          {dragMode}
          {disabled}
          label="Interactive compare studio"
          onDraggingChange={(v) => (dragging = v)}
          class="studio-root"
        >
          <Compare.Before class="studio-pane">
            <img
              src={scene.beforeUrl}
              alt={`${scene.title} before — ${scene.beforeLabel}`}
              class="block h-full w-full select-none object-cover"
              draggable="false"
            />
            {#if orientation === "horizontal"}
              <span class="studio-badge studio-badge--before font-ui" aria-hidden="true">
                {scene.beforeLabel}
              </span>
            {/if}
          </Compare.Before>

          <Compare.After class="studio-pane">
            <img
              src={scene.afterUrl}
              alt={`${scene.title} after — ${scene.afterLabel}`}
              class="block h-full w-full select-none object-cover"
              draggable="false"
            />
            {#if orientation === "horizontal"}
              <span class="studio-badge studio-badge--after font-ui" aria-hidden="true">
                {scene.afterLabel}
              </span>
            {/if}
          </Compare.After>

          <Compare.Handle class="studio-handle skin-{skin}">
            {#if skin === "knob"}
              <div class="skin-line"></div>
              <div class="skin-knob" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M6.2 5.2 2.8 9l3.4 3.8M11.8 5.2 15.2 9l-3.4 3.8"
                    stroke="currentColor"
                    stroke-width="1.65"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            {:else if skin === "pill"}
              <div class="skin-line skin-line--bold"></div>
              <div class="skin-pill font-ui">{Math.round(position)}%</div>
            {:else}
              <div class="skin-line"></div>
              <div class="skin-bead skin-bead--start" aria-hidden="true"></div>
              <div class="skin-bead skin-bead--end" aria-hidden="true"></div>
            {/if}
          </Compare.Handle>
        </Compare.Root>
      </div>

      <div class="font-ui flex items-center justify-between px-1 text-[12px] text-[var(--color-ink-mute)]">
        <span>{scene.beforeLabel}</span>
        <span>{scene.afterLabel}</span>
      </div>
    </div>

    <!-- Right Configurator Rail -->
    <aside
      class="flex min-w-0 flex-col justify-between gap-5 border-t-[0.5px] border-[var(--color-line)] p-5 sm:p-7 lg:border-l-[0.5px] lg:border-t-0"
    >
      <div class="flex flex-col gap-5">
        <!-- Header + Live Readout -->
        <div class="flex items-start justify-between gap-3">
          <div>
            <span class="font-ui text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-mute)]">
              {scene.category}
            </span>
            <h3 class="mt-1 text-[26px] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--color-ink)] sm:text-[30px]">
              {scene.title}
            </h3>
            <p class="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
              {scene.summary}
            </p>
          </div>

          <div class="flex shrink-0 flex-col items-end gap-1.5">
            <span class="font-ui inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface-alt)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink)]" style="border: 0.5px solid var(--color-line);">
              <span
                class="h-1.5 w-1.5 rounded-full {disabled
                  ? 'bg-[var(--color-ink-faint)]'
                  : dragging
                    ? 'bg-[var(--color-sky-deep)]'
                    : 'bg-[var(--color-live)]'}"
              ></span>
              {disabled ? "Locked" : dragging ? "Dragging" : "Ready"}
            </span>
            <span class="font-ui text-[18px] font-semibold text-[var(--color-sky-deep)] tabular-nums">
              {position.toFixed(1)}%
            </span>
          </div>
        </div>

        <!-- Position Slider -->
        <div class="border-t-[0.5px] border-[var(--color-line)] pt-4">
          <div class="mb-1.5 flex items-center justify-between">
            <span class="font-ui text-[12px] font-semibold text-[var(--color-ink)]">Position</span>
            <button
              type="button"
              onclick={() => (position = 50)}
              {disabled}
              class="font-ui rounded-full px-3 py-1 text-[12px] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-alt)] disabled:opacity-40"
              style="border: 0.5px solid var(--color-line);"
            >
              Reset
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
            class="sky-range"
          />
        </div>

        <!-- Orientation & Handle Skin -->
        <div class="grid gap-4 border-t-[0.5px] border-[var(--color-line)] pt-4 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <div class="font-ui mb-2 text-[12px] font-semibold text-[var(--color-ink)]">Orientation</div>
            <div class="grid grid-cols-2 gap-2">
              {#each ["horizontal", "vertical"] as const as item (item)}
                <button
                  type="button"
                  onclick={() => (orientation = item)}
                  class="font-ui min-h-[36px] rounded-full px-3 text-[13px] font-semibold transition-[background-color,color] duration-150 {orientation === item
                    ? 'bg-[var(--color-action)] text-white'
                    : 'bg-[var(--color-surface-alt)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'}"
                  style={orientation === item ? "" : "border: 0.5px solid var(--color-line);"}
                >
                  {item === "horizontal" ? "Horizontal" : "Vertical"}
                </button>
              {/each}
            </div>
          </div>

          <div>
            <div class="font-ui mb-2 text-[12px] font-semibold text-[var(--color-ink)]">Handle Style</div>
            <div class="grid grid-cols-3 gap-2">
              {#each skins as item (item.value)}
                <button
                  type="button"
                  onclick={() => (skin = item.value)}
                  class="font-ui min-h-[36px] rounded-full px-2.5 text-[12px] font-semibold transition-[background-color,color] duration-150 {skin === item.value
                    ? 'bg-[var(--color-action)] text-white'
                    : 'bg-[var(--color-surface-alt)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'}"
                  style={skin === item.value ? "" : "border: 0.5px solid var(--color-line);"}
                >
                  {item.label}
                </button>
              {/each}
            </div>
          </div>
        </div>

        <!-- Drag Mode -->
        <div class="border-t-[0.5px] border-[var(--color-line)] pt-4">
          <div class="font-ui mb-2 text-[12px] font-semibold text-[var(--color-ink)]">Drag Mode</div>
          <div class="grid grid-cols-4 gap-1.5">
            {#each dragModes as item (item.value)}
              <button
                type="button"
                onclick={() => (dragMode = item.value)}
                class="font-ui min-h-[34px] rounded-full px-2 text-[12px] font-semibold transition-[background-color,color] duration-150 {dragMode === item.value
                  ? 'bg-[var(--color-action)] text-white'
                  : 'bg-[var(--color-surface-alt)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'}"
                style={dragMode === item.value ? "" : "border: 0.5px solid var(--color-line);"}
              >
                {item.label}
              </button>
            {/each}
          </div>
        </div>
      </div>

      <!-- Disable Interaction Card -->
      <label
        class="flex cursor-pointer items-center justify-between gap-4 rounded-[18px] bg-[var(--color-surface-alt)] p-4 transition-colors hover:bg-[#f1efe9]"
        style="border: 0.5px solid var(--color-line);"
      >
        <div>
          <div class="font-ui text-[14px] font-semibold text-[var(--color-ink)]">
            Disable interaction
          </div>
          <div class="text-[12px] text-[var(--color-ink-mute)]">
            Locks pointer, touch, and keyboard input
          </div>
        </div>
        <span class="relative inline-flex shrink-0 items-center">
          <input
            type="checkbox"
            bind:checked={disabled}
            class="peer sr-only"
          />
          <span class="h-6 w-11 rounded-full bg-[var(--color-line-strong)] transition-colors peer-checked:bg-[var(--color-sky-deep)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-sky-deep)]"></span>
          <span class="pointer-events-none absolute left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5"></span>
        </span>
      </label>
    </aside>
  </div>
</div>

<style>
  :global(.studio-root) {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    user-select: none;
    background: var(--color-surface-alt);
  }

  :global(.studio-pane) {
    position: absolute;
    inset: 0;
  }

  .studio-badge {
    position: absolute;
    top: 12px;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.3;
    pointer-events: none;
  }

  .studio-badge--before {
    left: 12px;
    background: rgba(255, 255, 255, 0.9);
    color: var(--color-ink);
    backdrop-filter: blur(12px);
    border: 0.5px solid var(--color-line);
  }

  .studio-badge--after {
    right: 12px;
    background: var(--color-sky-deep);
    color: #ffffff;
  }

  :global(.studio-handle) {
    display: flex;
    align-items: center;
    justify-content: center;
    outline: none;
  }

  :global(.studio-root[data-orientation="horizontal"] .studio-handle) {
    width: 36px;
    height: 100%;
    transform: translateX(-50%);
    cursor: ew-resize;
  }

  :global(.studio-root[data-orientation="vertical"] .studio-handle) {
    width: 100%;
    height: 36px;
    transform: translateY(-50%);
    cursor: ns-resize;
  }

  @media (pointer: coarse) {
    :global(.studio-root[data-orientation="horizontal"] .studio-handle) {
      width: 44px;
    }

    :global(.studio-root[data-orientation="vertical"] .studio-handle) {
      height: 44px;
    }

    .skin-knob {
      width: 42px;
      height: 42px;
    }
  }

  :global(.studio-root[data-disabled] .studio-handle) {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .skin-line {
    position: absolute;
    background: var(--color-sky-deep);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.9);
    pointer-events: none;
  }

  :global(.studio-root[data-orientation="horizontal"]) .skin-line {
    width: 2px;
    height: 100%;
  }

  :global(.studio-root[data-orientation="horizontal"]) .skin-line--bold {
    width: 2.5px;
  }

  :global(.studio-root[data-orientation="vertical"]) .skin-line {
    width: 100%;
    height: 2px;
  }

  :global(.studio-root[data-orientation="vertical"]) .skin-line--bold {
    height: 2.5px;
  }

  :global(.studio-handle.skin-knob) .skin-line {
    background: #ffffff;
    box-shadow: 0 0 6px rgba(28, 36, 48, 0.24);
  }

  .skin-knob {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    background: linear-gradient(
      155deg,
      rgba(255, 255, 255, 0.84) 0%,
      rgba(255, 255, 255, 0.48) 55%,
      rgba(251, 230, 212, 0.56) 100%
    );
    backdrop-filter: blur(14px) saturate(160%);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    color: var(--color-ink);
    border: 1.5px solid rgba(255, 255, 255, 0.94);
    box-shadow:
      inset 0 1px 3px rgba(255, 255, 255, 0.9),
      0 4px 14px rgba(28, 36, 48, 0.22);
    transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
  }

  :global(.studio-root[data-orientation="vertical"]) .skin-knob svg {
    transform: rotate(90deg);
  }

  :global(.studio-handle:focus-visible) .skin-knob,
  :global(.studio-root[data-dragging]) .skin-knob {
    border-color: var(--color-sky-deep);
    box-shadow:
      0 0 0 4px rgba(255, 255, 255, 0.45),
      0 6px 18px rgba(23, 77, 150, 0.28);
    transform: scale(1.06);
  }

  .skin-pill {
    position: relative;
    z-index: 1;
    padding: 4px 11px;
    border-radius: 999px;
    background: var(--color-sky-deep);
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.2;
    border: 1.5px solid #ffffff;
    box-shadow: 0 2px 8px rgba(23, 77, 150, 0.3);
    font-variant-numeric: tabular-nums;
  }

  .skin-bead {
    position: absolute;
    z-index: 1;
    width: 9px;
    height: 9px;
    border-radius: 999px;
    background: var(--color-sky-deep);
    border: 1.5px solid #ffffff;
    box-shadow: 0 1px 4px rgba(23, 77, 150, 0.3);
  }

  :global(.studio-root[data-orientation="horizontal"]) .skin-bead--start {
    top: 10px;
  }

  :global(.studio-root[data-orientation="horizontal"]) .skin-bead--end {
    bottom: 10px;
  }

  :global(.studio-root[data-orientation="vertical"]) .skin-bead--start {
    left: 10px;
  }

  :global(.studio-root[data-orientation="vertical"]) .skin-bead--end {
    right: 10px;
  }
</style>
