# compair — Agent Guide

## Workspace Map

- `packages/core`: Zero-dependency TypeScript engine (`@compair/core`).
- `packages/{svelte,react,vue,solid}`: Thin compound-primitive adapters (`Compare.Root/Before/After/Divider/Handle`).
- `packages/*/examples/basic.*`: Canonical examples typechecked by `check:examples` and imported into `docs`.
- `docs`: Astro 7 + Tailwind v4 + Svelte 5 documentation site (`/llms.txt`, `/llms-full.txt`).
- `playground`: Vite multi-framework specimen bench (`svelte`, `solid`, `react`, `vue`, `core`).
- `scripts/check-examples.ts`: Typechecks all 5 examples and verifies `CompareSliderOptions` parity with `docs/src/data/api.ts`.
- `skills/compair/SKILL.md`: Consumer skill for coding agents using `@compair/*`.
- `DESIGN.md`: Golden-Hour Daylight Sky & Liquid Glass visual specification for `docs/` and `playground/`.

## Authoritative Commands

- Full verification: `bun run verify`
- Individual steps: `bun run build`, `bun run check`, `bun run check:examples`, `bun run test`, `bun run lint:pkg`, `bun run docs:build`

## Cross-Package Sync Rules

- Changing `CompareSliderOptions` or behavior in `packages/core/src/types.ts` requires updating:
  1. All 4 adapters (`packages/{svelte,react,vue,solid}`)
  2. `docs/src/data/api.ts` (enforced by `bun run check:examples`)
  3. Affected `packages/*/README.md` and `packages/*/examples/basic.*`

## Core & Adapter Invariants

- **Headless**: Never inject default colors, icons, or `<style>` blocks into `packages/*`.
- **Handle Hitbox**: Never put `pointer-events: none` on interactive handle knobs/tags; only on inner decorative guide lines.
- **`setOptions` Semantics**: `slider.setOptions(next)` is a full replacement, not a shallow merge.
- **Attribute Precedence**: Spread `{...coreAttrs, ...userAttrs}` so user `aria-*` / `tabindex` overrides work consistently across all adapters.
- **React**: Keep `banner: { js: '"use client";' }` in `packages/react/tsdown.config.ts` and stable ref composition (`useComposedRef`).
- **Tests**: Adapter drag tests must span framework flush boundaries (`act`, `nextTick`, `flushSync`, `flush`).
- **Docs & Playground**: Follow `DESIGN.md` (Golden-Hour Daylight Sky & Liquid Glass specification). In Astro 7 + Tailwind v4, never use `@apply` inside `<style>` blocks.
