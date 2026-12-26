import type { APIRoute } from "astro";
import { packages, quickRules } from "../data/api.js";

export const GET: APIRoute = () => {
  const lines: string[] = [
    "# compair",
    "",
    "> Zero-dependency headless compare slider primitives for Svelte 5, React, Vue 3, Solid 2, and Vanilla JS with mobile touch-scroll arbitration.",
    "",
    "## Quick Rules",
    ...quickRules.map((rule) => `- ${rule}`),
    "",
    "## Full Documentation",
    "- [Full Markdown Reference](/llms-full.txt): Complete API, examples for all 5 packages, touch arbitration, styling contract, and keyboard map",
    "- [Interactive Docs](/): Live showcase, interactive studio, and visual reference",
    "",
    "## Compound Parts",
    "- `Compare.Root`, `Compare.Before`, `Compare.After`, `Compare.Divider` (optional unclamped split line), `Compare.Handle` (clamped by optional `--handle-inset`)",
    "",
    "## Packages",
    ...packages.map(
      (pkg) =>
        `- ${pkg.name} (${pkg.label}): ${pkg.summary}. Install: \`${pkg.installCmd}\`. Binding: ${pkg.binding}.`,
    ),
    "",
    "## Agent Skill",
    "- Repository skill: `skills/compair/SKILL.md`",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
