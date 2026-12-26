import type { APIRoute } from "astro";
import coreCode from "../../../packages/core/examples/basic.ts?raw";
import reactCode from "../../../packages/react/examples/basic.tsx?raw";
import solidCode from "../../../packages/solid/examples/basic.tsx?raw";
import svelteCode from "../../../packages/svelte/examples/basic.svelte?raw";
import vueCode from "../../../packages/vue/examples/basic.vue?raw";
import {
  dataAttrs,
  dragModes,
  packages,
  propsRows,
  quickRules,
  shortcuts,
  stylingCss,
} from "../data/api.js";

export const GET: APIRoute = () => {
  const examples = [
    { label: "Svelte 5 (`@compair/svelte`)", lang: "svelte", code: svelteCode.trim() },
    { label: "React (`@compair/react`)", lang: "tsx", code: reactCode.trim() },
    { label: "Vue 3 (`@compair/vue`)", lang: "vue", code: vueCode.trim() },
    { label: "Solid 2 (`@compair/solid`)", lang: "tsx", code: solidCode.trim() },
    { label: "Vanilla JS (`@compair/core`)", lang: "ts", code: coreCode.trim() },
  ];

  const sections: string[] = [
    "# compair — Complete Reference",
    "",
    "> Zero-dependency headless compare slider primitives with WAI-ARIA slider semantics, CSS `--position` clipping, optional `--handle-inset` edge clamping, and mobile touch-scroll arbitration.",
    "",
    "## Quick Rules",
    ...quickRules.map((rule) => `- ${rule}`),
    "",
    "## Compound Parts",
    "- `Compare.Root` (`[data-compair-root]`): Container exposing `--position` (`0%`–`100%`) and accepting optional `--handle-inset`.",
    "- `Compare.Before` (`[data-compair-before]`): Before-layer wrapper.",
    "- `Compare.After` (`[data-compair-after]`): After-layer wrapper clipped via `--position`.",
    "- `Compare.Divider` (`[data-compair-divider]`): Optional decorative split line (`aria-hidden=\"true\"`, `pointer-events: none`) tracking the unclamped `--position`.",
    "- `Compare.Handle` (`[data-compair-handle]`): Interactive `role=\"slider\"` separator, clamped to `[--handle-inset, 100% - --handle-inset]` (default `0px`).",
    "",
    "## Packages",
    "",
    "| Package | Framework | Install | State Binding |",
    "| :--- | :--- | :--- | :--- |",
    ...packages.map(
      (p) => `| \`${p.name}\` | ${p.label} | \`${p.installCmd}\` | ${p.binding} |`,
    ),
    "",
    "## Examples",
    "",
    ...examples.flatMap((ex) => [
      `### ${ex.label}`,
      "",
      `\`\`\`${ex.lang}`,
      ex.code,
      "```",
      "",
    ]),
    "## Touch Arbitration (`dragMode` & `touchSlop`)",
    "",
    ...dragModes.map(
      (m) =>
        `- \`dragMode="${m.value}"\`${m.isDefault ? " (default)" : ""}: ${m.summary}`,
    ),
    "",
    "## Styling Contract",
    "",
    "```css",
    stylingCss.trim(),
    "```",
    "",
    "| Attribute / Variable | Element | Description |",
    "| :--- | :--- | :--- |",
    ...dataAttrs.map((d) => `| \`${d.attr}\` | ${d.el} | ${d.desc} |`),
    "",
    "## Options & Props (`Compare.Root` / `createCompareSlider`)",
    "",
    "| Prop | Type | Default | Description |",
    "| :--- | :--- | :--- | :--- |",
    ...propsRows.map(
      (r) => `| \`${r.name}\` | \`${r.type}\` | \`${r.defaultVal}\` | ${r.desc} |`,
    ),
    "",
    "## Keyboard Accessibility (`Compare.Handle`)",
    "",
    "| Key | Action |",
    "| :--- | :--- |",
    ...shortcuts.map((s) => `| \`${s.keys}\` | ${s.action} |`),
    "",
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
