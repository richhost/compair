<script lang="ts">
  import { Compare } from "@compair/svelte";
  import { SCENES } from "../lib/scenes.js";

  let position = $state(50);
  let beforeLayerEl: HTMLElement | undefined = $state();
  let afterLayerEl: HTMLElement | undefined = $state();
  let syncingScroll = false;

  function handleLayerScroll(source: "before" | "after") {
    if (syncingScroll || !beforeLayerEl || !afterLayerEl) return;
    syncingScroll = true;
    if (source === "before") {
      afterLayerEl.scrollLeft = beforeLayerEl.scrollLeft;
    } else {
      beforeLayerEl.scrollLeft = afterLayerEl.scrollLeft;
    }
    requestAnimationFrame(() => {
      syncingScroll = false;
    });
  }
</script>

<div class="belt-showcase">
  <div class="mx-auto mb-5 max-w-[1240px] px-4 text-center sm:mb-7 sm:px-8">
    <h2 class="text-[clamp(2rem,4.4vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--color-ink)]">
      Drag once. Compare anywhere.
    </h2>
  </div>

  <!-- Stage-Wide Single Compare.Root -->
  <Compare.Root
    bind:position
    dragMode="handle"
    step={1}
    label="Compare designs before and after"
    class="belt-stage"
  >
    <!-- Bottom Layer: After -->
    <Compare.After class="belt-layer belt-layer--after">
      <div
        class="belt-scroll-wrap"
        bind:this={afterLayerEl}
        onscroll={() => handleLayerScroll("after")}
      >
        <div class="belt-track">
          {#each [false, true] as isDup (isDup ? "after-dup" : "after-main")}
            <div
              class="belt-copy"
              aria-hidden={isDup ? "true" : undefined}
              data-duplicate={isDup ? "true" : undefined}
            >
              {#each SCENES as scene (scene.id)}
                <figure class="belt-card">
                  <div class="belt-photo">
                    <img
                      src={scene.afterUrl}
                      alt={`${scene.title} — ${scene.afterLabel}`}
                      class="belt-image"
                      draggable="false"
                    />
                    <span class="belt-label belt-label--after font-ui" aria-hidden="true">
                      After
                    </span>
                  </div>
                  <figcaption class="belt-caption">{scene.title}</figcaption>
                </figure>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    </Compare.After>

    <!-- Top Layer: Before (clipped by --position) -->
    <Compare.Before class="belt-layer belt-layer--before">
      <div
        class="belt-scroll-wrap"
        bind:this={beforeLayerEl}
        onscroll={() => handleLayerScroll("before")}
      >
        <div class="belt-track">
          {#each [false, true] as isDup (isDup ? "before-dup" : "before-main")}
            <div
              class="belt-copy"
              aria-hidden={isDup ? "true" : undefined}
              data-duplicate={isDup ? "true" : undefined}
            >
              {#each SCENES as scene (scene.id)}
                <figure class="belt-card">
                  <div class="belt-photo">
                    <img
                      src={scene.beforeUrl}
                      alt={`${scene.title} — ${scene.beforeLabel}`}
                      class="belt-image"
                      draggable="false"
                    />
                    <span class="belt-label belt-label--before font-ui" aria-hidden="true">
                      Before
                    </span>
                  </div>
                  <figcaption class="belt-caption">{scene.title}</figcaption>
                </figure>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    </Compare.Before>

    <!-- Decoupled Unclamped Thick White Divider Line -->
    <Compare.Divider class="belt-divider-line" style="top: 14px; bottom: 14px;" />

    <!-- Clamped Stage-Wide Interactive Liquid Glass Handle -->
    <Compare.Handle class="belt-slider">
      <span class="belt-knob" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5"></path>
        </svg>
      </span>
    </Compare.Handle>
  </Compare.Root>
</div>

<style>
  .belt-showcase {
    position: relative;
    isolation: isolate;
    width: 100%;
    padding-bottom: 16px;
  }

  :global(.belt-stage) {
    --belt-card-width: clamp(280px, 76vw, 390px);
    --handle-inset: 42px;
    width: 100%;
    height: calc(var(--belt-card-width) * 0.625 + 124px);
    contain: layout paint;
  }

  :global(.belt-layer) {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  :global(.belt-layer--after) {
    z-index: 0;
  }

  :global(.belt-layer--before) {
    z-index: 1;
  }

  .belt-scroll-wrap {
    width: 100%;
    height: 100%;
    overflow: hidden;
    scrollbar-width: none;
  }

  .belt-scroll-wrap::-webkit-scrollbar {
    display: none;
  }

  .belt-track {
    display: flex;
    width: max-content;
    height: 100%;
  }

  .belt-copy {
    display: flex;
    align-items: center;
    gap: 28px;
    height: 100%;
    padding-right: 28px;
  }

  @keyframes belt-ticker {
    from {
      transform: translate3d(-50%, 0, 0);
    }
    to {
      transform: translate3d(0, 0, 0);
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .belt-track {
      animation: belt-ticker 58s linear infinite;
      will-change: transform;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .belt-copy[data-duplicate="true"] {
      display: none;
    }

    .belt-scroll-wrap {
      overflow-x: auto;
      overscroll-behavior-x: contain;
    }
  }

  .belt-card {
    width: var(--belt-card-width);
    flex: none;
    margin: 0;
    padding: 10px 10px 0;
    border-radius: 24px;
    background: #ffffff;
    border: 1px solid rgba(28, 36, 48, 0.08);
    box-shadow: var(--shadow-showcase);
  }

  .belt-photo {
    position: relative;
    aspect-ratio: 16 / 10;
    border-radius: 16px;
    overflow: hidden;
    background: var(--color-surface-alt);
    user-select: none;
  }

  .belt-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }

  .belt-label {
    position: absolute;
    top: 14px;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.25;
    pointer-events: none;
    background: rgba(24, 26, 31, 0.62);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #ffffff;
    border: 0.5px solid rgba(255, 255, 255, 0.28);
    box-shadow: 0 2px 10px rgba(28, 36, 48, 0.14);
  }

  .belt-label--before {
    left: 14px;
  }

  .belt-label--after {
    right: 14px;
  }

  .belt-caption {
    padding: 14px 6px 16px;
    font-family: var(--font-display);
    font-size: 19px;
    font-weight: 500;
    letter-spacing: -0.03em;
    line-height: 1.2;
    color: var(--color-ink);
  }

  /* Decoupled Unclamped Thick White Vertical Bar */
  :global(.belt-divider-line) {
    z-index: 3;
    width: 10px;
    border-radius: 999px;
    background: #ffffff;
    box-shadow: 0 0 12px rgba(28, 36, 48, 0.16);
  }

  /* Clamped Stage-Wide Interactive Handle */
  :global(.belt-slider) {
    z-index: 4;
    width: 92px;
    outline: none;
  }

  .belt-knob {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 84px;
    height: 84px;
    border-radius: 50%;
    background: linear-gradient(
      155deg,
      rgba(255, 255, 255, 0.78) 0%,
      rgba(255, 255, 255, 0.42) 52%,
      rgba(251, 230, 212, 0.54) 100%
    );
    backdrop-filter: blur(18px) saturate(165%);
    -webkit-backdrop-filter: blur(18px) saturate(165%);
    color: var(--color-ink);
    border: 2px solid rgba(255, 255, 255, 0.94);
    box-shadow:
      inset 0 2px 5px rgba(255, 255, 255, 0.9),
      inset 0 -3px 8px rgba(28, 36, 48, 0.08),
      0 8px 28px -4px rgba(28, 36, 48, 0.24),
      0 2px 8px rgba(28, 36, 48, 0.1);
    transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;
  }

  :global(.belt-slider:hover) .belt-knob,
  :global(.belt-slider[data-dragging]) .belt-knob {
    background: linear-gradient(
      155deg,
      rgba(255, 255, 255, 0.88) 0%,
      rgba(255, 255, 255, 0.54) 52%,
      rgba(251, 230, 212, 0.62) 100%
    );
    box-shadow:
      inset 0 2px 5px rgba(255, 255, 255, 0.95),
      inset 0 -3px 8px rgba(28, 36, 48, 0.08),
      0 0 0 6px rgba(255, 255, 255, 0.44),
      0 10px 30px -4px rgba(28, 36, 48, 0.26);
    transform: translate(-50%, -50%) scale(1.04);
  }

  :global(.belt-slider:focus-visible) .belt-knob {
    box-shadow:
      0 0 0 3px #ffffff,
      0 0 0 6px var(--color-sky-deep),
      0 10px 30px -4px rgba(28, 36, 48, 0.28);
  }

  @media (max-width: 640px) {
    :global(.belt-stage) {
      --handle-inset: 36px;
    }

    .belt-copy {
      gap: 20px;
      padding-right: 20px;
    }

    :global(.belt-divider-line) {
      width: 8px;
    }

    :global(.belt-slider) {
      width: 80px;
    }

    .belt-knob {
      width: 72px;
      height: 72px;
    }

    .belt-knob svg {
      width: 26px;
      height: 26px;
    }
  }
</style>
