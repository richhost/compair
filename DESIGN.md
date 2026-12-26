# compair — Golden-Hour Daylight Sky & Liquid Glass Design System

> Visual specification for `compair` documentation (`docs/`) and interactive bench (`playground/`).
> Atmospheric morning cerulean sky transitioning into a warm golden-peach dawn horizon over `#f4f3f0` stone-neutral canvas, paired with level `#ffffff` cards, `#1c2430` graphite-slate ink, and Liquid Glass circular compare handles.

## 1. Aesthetic Thesis

- **Golden-Hour Sky into Stone-Neutral Canvas:** A multi-stop cerulean-to-azure-to-peach `.sky-backdrop` (`#174d96` → `#4c9eeb` → `#fbe6d4` → `#f4f3f0`) with volumetric white clouds (`mix-blend-mode: screen`) scoped to the Header + Hero, dissolving seamlessly into the `#f4f3f0` page canvas.
- **Graphite-Slate Ink Hierarchy:** Neutral text and hairlines use `#1c2430` across 4 opacity steps (`100%`, `72%`, `54%`, `38%`) instead of pure black.
- **Level Tactile Geometry:** `20px`–`24px` level cards (`#ffffff`), `16px`–`18px` inner compare viewports, `999px` pill buttons/tabs/badges, `0.5px` slate hairlines (`rgba(28, 36, 48, 0.11)`), and soft ambient elevation.
- **Liquid Glass & Action Contrast:** Primary pill actions use `#181a1f` (`hover: #000000`) or `#ffffff` (on sky); active accents, badges, and focus rings use `#174d96`; primary compare handles use frosted Liquid Glass (`backdrop-filter: blur(18px) saturate(165%)`) with `<Compare.Divider />` and `--handle-inset` edge clamping.

## 2. CSS Design Tokens

```css
:root {
  /* Surfaces */
  --color-page: #f4f3f0;
  --color-surface: #ffffff;
  --color-surface-alt: #f8f7f4;

  /* Sky & Dawn */
  --color-sky-deep: #174d96;
  --color-sky-mid: #4c9eeb;
  --color-sky-bright: #7ec1f2;
  --color-dawn-warm: #fbe6d4;

  /* Graphite-Slate Ink */
  --color-ink: #1c2430;
  --color-ink-soft: rgba(28, 36, 48, 0.72);
  --color-ink-mute: rgba(28, 36, 48, 0.54);
  --color-ink-faint: rgba(28, 36, 48, 0.38);

  /* Hairlines */
  --color-line: rgba(28, 36, 48, 0.11);
  --color-line-soft: rgba(28, 36, 48, 0.06);
  --color-line-strong: rgba(28, 36, 48, 0.22);

  /* Actions & Status */
  --color-action: #181a1f;
  --color-action-hover: #000000;
  --color-live: #12b76a;

  /* Radii */
  --radius-pill: 999px;
  --radius-shell: 30px;
  --radius-showcase: 24px;
  --radius-card: 20px;
  --radius-inner: 16px;

  /* Shadows */
  --shadow-card: 0 1px 2px 0 rgba(28, 36, 48, 0.06);
  --shadow-showcase: 0 2px 6px rgba(28, 36, 48, 0.06), 0 16px 40px -22px rgba(28, 36, 48, 0.22);
  --shadow-pill: 0 4px 36px 0 rgba(15, 45, 96, 0.14);
  --shadow-float: 0 12px 36px -8px rgba(23, 77, 150, 0.18), 0 2px 6px rgba(28, 36, 48, 0.06);
}
```

## 3. Core Visual Primitives

1. **`.sky-backdrop`:** Golden-Hour vertical gradient (`#174d96` 0%, `#225fb1` 12%, `#357fd2` 26%, `#4c9eeb` 40%, `#7ec1f2` 54%, `#b7dcf5` 65%, `#f2e5da` 76%, `#fbe6d4` 84%, `#f7eee6` 92%, `#f4f3f0` 100%).
2. **Pure White Hero Typography:** Crisp `#ffffff` display text with `.hero-title-shadow` (`text-shadow: 0 2px 24px rgba(15, 50, 108, 0.16)`).
3. **`.glass-pill`:** `backdrop-filter: blur(50px)`, `background: rgba(255, 255, 255, 0.14)`, `border: 0.5px solid rgba(255, 255, 255, 0.58)`, `box-shadow: var(--shadow-pill), inset 0 4px 8px 0 rgba(255, 255, 255, 0.24)`.
4. **Liquid Glass Circular Handle:** Frosted translucent warm-white gradient with `backdrop-filter: blur(18px) saturate(165%)`, `2px solid rgba(255, 255, 255, 0.94)`, `#1c2430` chevrons, paired with decoupled `<Compare.Divider />` and `--handle-inset` edge clamping.

## 4. Typography (4-Voice System)

- **Display (`--font-display`):** `"Plus Jakarta Sans"`, weight `500`–`600`, tight tracking (`-0.035em`), `font-synthesis-weight: none`.
- **Body (`--font-sans`):** `"Inter"`, `16px`–`18px`, `line-height: 1.6`, `--color-ink-soft`.
- **UI Controls (`--font-ui`):** `"Geist"`, `font-feature-settings: "ss02" 1`, `tabular-nums` for live percentages.
- **Code & API (`--font-mono`):** `"JetBrains Mono"` for code blocks, props, and data attributes.

## 5. Interactive & Accessibility Invariants

- **Handle Hitbox:** `36px` (`44px` on `pointer: coarse`); never put `pointer-events: none` on interactive handle knobs or readout tags — only on inner decorative divider lines (`Compare.Divider`).
- **Focus:** `outline: 2px solid var(--color-sky-deep); outline-offset: 2px;`.
- **Reduced Motion:** Opt in to spatial motion per rule via `@media (prefers-reduced-motion: no-preference)`. Never use a global `animation-duration: 0.01ms` reset.
- **Accessible Tabs & Tables:** Single-row `role="tablist"` with arrow-key navigation and `hidden="until-found"` panels (`beforematch` sync); desktop tables wrapped in `role="region" tabindex="0"`.

## 6. Application Mapping

- **`docs/` (`Astro 7 + Tailwind v4 + Svelte 5`):** `.sky-backdrop` Header + Hero + `InstallBar`, level `ShowcaseBelt` comparison marquee (`"Drag once. Compare anywhere."`) on `#f4f3f0`, `HeroDemo` studio configurator, `CodeTabs`, `2×2` `dragMode` cards, API/keyboard tables, and footer.
- **`playground/` (`Vite + 5 Frameworks`):** `.sky-backdrop` header dissolving into `#f4f3f0` behind a floating white `.toolbar` driving 5 rounded comparison cards (`@compair/svelte`, `@compair/solid`, `@compair/react`, `@compair/vue`, `@compair/core`) with Liquid Glass handles.
