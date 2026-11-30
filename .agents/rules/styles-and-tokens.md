---
trigger: glob
globs: design-system/project/**
description: Tokens, centralized bundle.css, zero inline/preview component CSS, and visual preservation
---

# Styles and Tokens

## Single Source of Truth

1. **Tokens (`design-system/project/tokens.json`):** Every color, spacing, border, radius, shadow, font size, width, and motion parameter (`--duration-*`, `--ease-*`) MUST come from `tokens.json`.
   - Zero `#hex` or `rgb(`/`rgba(` color literals in `bundle.css`, `preview.html`, or `.dc.html`.
   - Zero off-token `px` literals for spacing, radii, font sizes, or component dimensions.
   - If a token is missing, add it to `design-system/project/tokens.json` first and report it.
2. **Centralized Component CSS (`design-system/project/components/bundle.css`):** All component styles live in `bundle.css`.
   - **Zero component CSS in `preview.html`:** `<style>` blocks in `design-system/project/components/*/preview.html` MUST ONLY contain showcase layout rules (`.showcase-*` and `body` showcase styling outside `[data-shot]`), with zero `#hex`/`rgb(` literals.
   - **Zero inline `style="..."` inside `[data-shot]`:** Descendants of `[data-shot]` MUST NOT use inline `style="..."` attributes, except to pass CSS custom properties (`--*`, e.g., `style="--w: 42%"`).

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
