---
trigger: glob
globs: project/*.dc.html
description: Artboard composition, bundle.css linkage, unified sidebar width, and zero-defect DS gate
---

# Artboards (`project/*.dc.html`)

Every interactive screen artboard in `project/<Screen>.dc.html` represents one 1440×900 screen. (`project/<Screen>Notes.dc.html` is rationale only and never part of the UI.)

## Canonical Composition & `bundle.css` Linkage

1. **Link `bundle.css` & `bundle.js`:** Every interactive `project/*.dc.html` MUST link `ds/luminescence/components/bundle.css` and `ds/luminescence/components/bundle.js` immediately after `./support.js`.
2. **Canonical DS Component Mounting (`<x-import>`):**
   - **DS Components:** Mount all 46 canonical DS components via `<x-import component-from-global-scope="Luminescence.<Name>" dc-props="{{...}}">`. Manually duplicating DS component markup/CSS in `.dc.html` is FORBIDDEN when a `Luminescence.*` component exists.
   - **Target Screens:** The 12 interactive 1440×900 screens (`page: "screens"` in `project/canvas.json`) hold screen layout, slot positioning, mock data, and `DCLogic` flow state.
3. **No raw literals or orphan classes:**
   - HTML, `<style>`, and `<script>` MUST have zero raw `#hex`, `rgb(`, or `rgba(` color literals; all colors MUST reference DS tokens.
   - Literal `font-size: <N>px`, numeric `font-weight: 400|500|600|700`, and numeric `line-height` literals are FORBIDDEN in `project/*.dc.html`; always use `var(--text-*)`, `var(--weight-*)`, `var(--leading-*)`, `var(--font-sans)`, and `var(--font-mono)`.
   - Zero static or state inline `style="..."` attributes in `project/*.dc.html` templates (only `--*` CSS custom properties for genuine runtime geometry or series values, e.g., `style="--w: 42%"`).
   - Zero sibling/section `margin` crutches, zero double-spacing (`gap` + `margin`), and zero empty flex spacers (`<span class="*-sp"></span>`).
   - Zero undefined or orphan CSS classes in HTML and `<script>`.
4. **Minimal `<head><style>` in `.dc.html`, Slot Classes & Scrollbars:**
   - `<head><style>` in `.dc.html` may hold at most minimal screen-specific slot rules, with zero component CSS, zero off-token `px` literals, and zero typography literals.
   - Artboard slot classes on shell or floating roots may control ONLY external placement (`position`, `inset`/`top`/`right`/`bottom`/`left`, `z-index`, `transform`, `pointer-events`, shell flex growth) and MUST NEVER override internal `padding`, `gap`, `background-color`, `border*`, `border-radius`, `font-family`, `font-size`, `font-weight`, `line-height`, `color`, `box-shadow`, or control `height` of `bundle.css` components.
   - `scrollbar-gutter: stable` on app panels and sidebars is FORBIDDEN; scrollable panes MUST rely on the thin arrowless scrollbars (`var(--scrollbar-w)`) from `bundle.css`.
   - Any UI block appearing in `>= 2` artboards MUST live in `design-system/project/components/bundle.css` and `bundle.js`.
5. **Independent Reviewer Gate:** After every artboard or DS edit, an **independent Reviewer subagent** MUST verify line-by-line that all DS components are mounted via `<x-import>`, `bundle.css` / `bundle.js` / `tokens.json` are synced (`ds-sync --check`), and zero raw literals, style-dumps, or off-token `px` rules exist.
6. **Unified sidebar width:** The left sidebar width is unified to `--sidebar-w: 280px` across all sections (`Папки и чаты`, `Мои агенты`, `Источники`).
7. **Mock state:** Interactive artboards hold realistic Russian mock state matching the DS voice and copy rules.

## Zero-Defect DS Gate

No frontend implementation work in `MDx3R/luminescence-web` may begin on a DS release until `luminescence-design` passes all checks (`make check`, `make lint`, `ds-sync --check`, Docker `make shots`, and **mandatory verification by an independent Reviewer subagent after every artboard/DS edit** confirming that all rules in `.agents/rules/*.md` were followed) with zero defects.
