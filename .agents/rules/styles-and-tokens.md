---
trigger: glob
globs: design-system/project/**
description: Tokens, centralized bundle.css, zero inline/preview component CSS, and visual preservation
---

# Styles and Tokens

## Single Source of Truth

1. **Tokens (`design-system/project/tokens.json`):** Every color, spacing, border, radius, shadow, font size, font weight, line height, font family, width, and motion parameter (`--duration-*`, `--ease-*`) MUST come from `tokens.json` / `:root` typography tokens.
   - Zero `#hex` or `rgb(`/`rgba(` color literals in `bundle.css`, `preview.html`, or `.dc.html`.
   - Zero off-token `px` literals for spacing, radii, font sizes, or component dimensions.
   - **Typography tokens required:** Literal `font-size: <N>px`, numeric `font-weight: 400|500|600|700`, and literal `line-height` numbers are FORBIDDEN in `bundle.css`, `preview.html` (including showcase `<style>`), and `project/*.dc.html`. Always use `var(--text-*)`, `var(--weight-*)`, `var(--leading-*)`, `var(--font-sans)`, and `var(--font-mono)`.
   - If a token is missing, add it to `design-system/project/tokens.json` first and report it.
   - **No semantic token misuse:** Using a token for an unrelated purpose (e.g., `--rail-w` as padding, `--toast-pad-x` as vertical spacing, `--tooltip-kbd-bg` as modal scrim) is a defect. Add a dedicated semantic token to `tokens.json` first and report it.
2. **Centralized Component CSS (`design-system/project/components/bundle.css`):** All component styles live in `bundle.css`.
   - **Zero component CSS in `preview.html`:** `<style>` blocks in `design-system/project/components/*/preview.html` MUST ONLY contain showcase layout rules (`.showcase-*` and `body` showcase styling outside `[data-shot]`), with zero `#hex`/`rgb(` literals and zero literal typography values.
   - **Zero inline `style="..."` inside `[data-shot]`:** Descendants of `[data-shot]` MUST NOT use inline `style="..."` attributes, except to pass CSS custom properties (`--*`, e.g., `style="--w: 42%"`).
   - **DS Component ↔ Artboard Parity (Independent Reviewer Gate):** Every DS component root mounted in `project/*.dc.html` MUST match a canonical `[data-shot]` variant in `preview.html` + `bundle.css` 1:1 in normalized DOM structure and computed visual/layout styles (ignoring text copy, `dc-runtime` `.sc-interp` wrappers / `data-dc-*` / `data-baoyu-*`, repeated list item counts, and inner `<svg>` `<path>` geometry). Artboard slot classes on shell/floating roots may control ONLY external placement (`position`, `inset`/`top`/`right`/`bottom`/`left`, `z-index`, `transform`, `pointer-events`, shell flex growth) and MUST NEVER override internal `padding`, `gap`, `background-color`, `border*`, `border-radius`, `font-family`, `font-size`, `font-weight`, `line-height`, `color`, `box-shadow`, or control `height` of `bundle.css` components. Compliance MUST be verified by an **independent Reviewer subagent** after every DS or artboard edit (no heuristic audit scripts).
3. **Scrollbars:** Thin arrowless scrollbars (`width: var(--scrollbar-w)`, `::-webkit-scrollbar-button { display: none; }`) are required. `scrollbar-gutter: stable` on app panels and sidebars is FORBIDDEN.

## Gap-First Spacing & Zero Double-Spacing

- **Use `gap` on flex/grid containers** to space sibling elements and sections.
- **Forbidden:**
  - Sibling or section `margin` crutches (e.g., `.tabs + :not(...) { margin-top: ... }`, `.section + .section { margin-top: ... }`, or `margin-bottom` on every child when the parent is a flex/grid column).
  - Negative-margin gap-fighting (`margin-top: calc(-1 * ...)` to cancel a parent `gap`).
  - `gap` + `margin` stacking (combining parent `gap` with child `margin` on the same axis).

## Icons

- Icons MUST render as inline `<svg class="icon" ...>` using paths from `design-system/project/assets/Icons/*.svg` with `stroke-width="var(--stroke-<size>)"`.
- CSS `mask` and `vector-effect` MUST NOT be used for monochrome icons.

## Minimal Flat Semantic HTML

- Keep component DOM flat and semantic.
- **Forbidden:** empty layout spacer elements (`<span class="*-sp"></span>`), redundant nested text wrappers (`<span><span><b>...</b></span></span>`), and decorative `<i></i>` elements when CSS/flex (`flex: 1`, `gap`, `margin-left: auto`, `::after`) suffices.

## Unified State Modifier Convention

- Interactive state classes MUST use ONLY `.is-hover`, `.is-pressed`, `.is-focus`, `.is-on` (plus native `:disabled`, `[aria-selected="true"]`, `[aria-checked="true"]`).
- **Forbidden:** legacy shorthand or variant state classes (`.hov`, `.prs`, `.foc`, `.ina`, `.is-sel`, `.tab-on`).

## Visual Preservation + Natural Bugfixes

When migrating styles into `bundle.css` and cleaning up `preview.html`:

- **Preserve the visual design** (colors, typography, spacing, borders, shadows, hierarchy).
- **Fix genuine layout/markup hacks** encountered along the way — for example, in `Message/ready`, removing manual `\n` line breaks inside `<pre class="code">` that artificially constrained code blocks to ~50% width so text wraps/flows naturally within the container.
