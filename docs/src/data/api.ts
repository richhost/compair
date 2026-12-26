export const stylingCss = `[data-compair-root] {
  position: relative;
  overflow: clip;
  aspect-ratio: 16 / 10;
  /* Optional: keep oversized knobs inside 0% and 100% edges */
  --handle-inset: 22px;
}

[data-compair-divider] {
  width: 2px;
  background: #174d96;
}

[data-compair-handle] {
  width: 44px;
}

[data-compair-root][data-dragging] [data-compair-divider] {
  width: 3px;
}

[data-compair-root][data-disabled] {
  opacity: 0.6;
  pointer-events: none;
}`;

export const dragModes = [
  {
    value: "auto",
    isDefault: true,
    summary:
      "Mouse drags anywhere on Root. In horizontal mode, touch locks to the slider only when horizontal movement exceeds touchSlop (1.5x primary-to-cross ratio); vertical swipes yield to native scroll. In vertical mode, touch requires grabbing the Handle.",
  },
  {
    value: "touch-handle",
    isDefault: false,
    summary:
      "Mouse can click or drag anywhere on Root, while touch devices must grab the Handle directly. Ideal for tall editorial pages.",
  },
  {
    value: "handle",
    isDefault: false,
    summary:
      "Both mouse and touch must grab the Handle to move the split. Clicking the image panes does not jump the slider.",
  },
  {
    value: "root",
    isDefault: false,
    summary:
      "Every pointer and touch interaction anywhere on Root drags the split (touch still applies touchSlop + axis lock).",
  },
] as const;

export const propsRows = [
  {
    name: "position",
    type: "number",
    defaultVal: "undefined",
    desc: "Controlled split percentage (0–100). Supports bind:position in Svelte and v-model:position in Vue.",
  },
  {
    name: "defaultPosition",
    type: "number",
    defaultVal: "50",
    desc: "Initial split percentage when used uncontrolled.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultVal: '"horizontal"',
    desc: "Split axis. Horizontal sweeps left-to-right; vertical sweeps top-to-bottom.",
  },
  {
    name: "dragMode",
    type: '"auto" | "root" | "handle" | "touch-handle"',
    defaultVal: '"auto"',
    desc: "Pointer & touch arbitration strategy. See Touch Arbitration.",
  },
  {
    name: "touchSlop",
    type: "number",
    defaultVal: "8",
    desc: "Pixel threshold before a touch gesture locks to dragging or yields to page scroll.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultVal: "false",
    desc: "Disables pointer, touch, and keyboard interaction.",
  },
  {
    name: "step",
    type: "number",
    defaultVal: "5",
    desc: "Percentage increment for Arrow keys. Set to 0 to disable keyboard stepping.",
  },
  {
    name: "label",
    type: "string",
    defaultVal: '"Compare slider"',
    desc: "Accessible aria-label applied to the slider handle.",
  },
  {
    name: "onPositionChange",
    type: "(position: number) => void",
    defaultVal: "undefined",
    desc: "Called whenever the split position updates.",
  },
  {
    name: "onDraggingChange",
    type: "(dragging: boolean) => void",
    defaultVal: "undefined",
    desc: "Called when a drag gesture starts or ends.",
  },
] as const;

export const dataAttrs = [
  {
    attr: "data-compair-root",
    el: "Root",
    desc: "Applied to the root container.",
  },
  {
    attr: "data-compair-before",
    el: "Before",
    desc: "Applied to the before-layer wrapper.",
  },
  {
    attr: "data-compair-after",
    el: "After",
    desc: "Applied to the after-layer wrapper (clipped via --position).",
  },
  {
    attr: "data-compair-divider",
    el: "Divider",
    desc: "Applied to the optional unclamped decorative split line (aria-hidden, pointer-events: none).",
  },
  {
    attr: "data-compair-handle",
    el: "Handle",
    desc: 'Applied to the draggable separator (role="slider").',
  },
  {
    attr: 'data-orientation="horizontal" | "vertical"',
    el: "Root / Handle / Divider",
    desc: "Current split orientation.",
  },
  {
    attr: "data-dragging",
    el: "Root / Handle / Divider",
    desc: "Present while a pointer or touch drag is active.",
  },
  {
    attr: "data-disabled",
    el: "Root / Handle / Divider",
    desc: "Present when disabled is true.",
  },
  {
    attr: "--position",
    el: "Root (CSS var)",
    desc: "Current percentage value (e.g. 52%) updated in real time.",
  },
  {
    attr: "--handle-inset",
    el: "Root / Handle (CSS var)",
    desc: "Optional edge-clamping inset (e.g. 44px) so oversized handle knobs stay inside the container at 0% and 100% while the split reaches full edges.",
  },
] as const;

export const shortcuts = [
  {
    keys: "ArrowLeft / ArrowRight",
    action: "Decrease or increase position by step (default 5%)",
  },
  {
    keys: "ArrowUp / ArrowDown",
    action: "Axis-aware step: horizontal (+/-), vertical (-/+)",
  },
  {
    keys: "Shift + Arrow* / PageUp / PageDown",
    action: "Move by step * 2 (default 10%)",
  },
  { keys: "Home", action: "Jump to 0%" },
  { keys: "End", action: "Jump to 100%" },
  {
    keys: "Cmd / Ctrl / Alt + Arrow*",
    action: "Passed through to browser navigation shortcuts",
  },
  { keys: "Tab", action: "Moves focus cleanly without being blocked" },
] as const;

export const packages = [
  {
    id: "svelte",
    name: "@compair/svelte",
    label: "Svelte 5",
    installCmd: "bun add @compair/svelte",
    binding: "bind:position or defaultPosition",
    summary: "Svelte 5 runes compound primitives + createCompare()",
  },
  {
    id: "react",
    name: "@compair/react",
    label: "React",
    installCmd: "bun add @compair/react",
    binding: "position + onPositionChange or defaultPosition",
    summary: "React 18/19 compound primitives ('use client') + useCompare()",
  },
  {
    id: "vue",
    name: "@compair/vue",
    label: "Vue 3",
    installCmd: "bun add @compair/vue",
    binding: "v-model:position or defaultPosition",
    summary: "Vue 3.3+ compound primitives + useCompare() composable",
  },
  {
    id: "solid",
    name: "@compair/solid",
    label: "Solid 2",
    installCmd: "bun add @compair/solid",
    binding: "position={pos()} + onPositionChange or defaultPosition",
    summary: "Solid 2.0 compound primitives + createCompare()",
  },
  {
    id: "core",
    name: "@compair/core",
    label: "Vanilla JS",
    installCmd: "bun add @compair/core",
    binding: "createCompareSlider(options) + bindRoot/bindHandle",
    summary: "Zero-dependency framework-agnostic controller",
  },
] as const;

export const quickRules = [
  "Pure headless: zero built-in CSS or icons. Always give Compare.Handle explicit dimensions and visuals.",
  "Never put pointer-events: none on interactive handle knobs or readout tags inside Compare.Handle, or handle/touch-handle dragging breaks.",
  "Use label=\"...\" on Compare.Root to set the handle's aria-label (or pass aria-label directly on Compare.Handle).",
  "In @compair/core, slider.setOptions(next) replaces the full options object; omitted options reset to defaults.",
  "Set draggable=\"false\" (or draggable={false}) on <img> elements inside Before/After.",
  "To keep oversized handle knobs inside 0% and 100% edges, render <Compare.Divider /> (unclamped split line) alongside <Compare.Handle /> and set --handle-inset (e.g. half the knob width) on [data-compair-root].",
] as const;
