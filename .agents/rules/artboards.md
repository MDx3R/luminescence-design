---
trigger: glob
globs: project/*.dc.html
description: Artboard composition, bundle.css linkage, unified sidebar width, and zero-defect DS gate
---

# Artboards (`project/*.dc.html`)

Every interactive screen artboard in `project/<Screen>.dc.html` represents one 1440×900 screen. (`project/<Screen>Notes.dc.html` is rationale only and never part of the UI.)

## Canonical Composition & `bundle.css` Linkage

1. **Link `bundle.css`:** Every interactive `project/*.dc.html` MUST link `ds/luminescence/components/bundle.css` immediately after `./support.js`.
2. **Compose canonical DS markup:** Artboards MUST compose canonical DS components and classes from `bundle.css` (and `<dc-import>` / `<x-import>` where applicable) instead of copy-pasting monolithic `<style>` blocks or redrawing components inline.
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
   - Any UI block appearing in `>= 2` artboards MUST live in `design-system/project/components/bundle.css`.
5. **DS Component ↔ Artboard Parity (Independent Reviewer Gate):** Every DS component root mounted in `project/*.dc.html` MUST match a canonical `[data-shot]` variant in `design-system/project/components/<Name>/preview.html` + `bundle.css` 1:1 in normalized DOM structure and computed visual/layout styles (ignoring text copy, `dc-runtime` `.sc-interp` wrappers / `data-dc-*` / `data-baoyu-*`, repeated list item counts, and inner `<svg>` `<path>` geometry).
   - After every artboard or DS edit, an **independent Reviewer subagent** MUST verify this parity rule line-by-line (including byte-identical `bundle.css` / `tokens.json` sync, zero style-dump/bespoke DS classes such as `.ed-s*`, `*-zone`, `*-side-scroll`, zero off-token `<N>px` rules in `<style>`, and 1440×900 layout invariants).
6. **Unified sidebar width:** The left sidebar width is unified to `--sidebar-w: 280px` across all sections (`Папки и чаты`, `Мои агенты`, `Источники`).
7. **Mock state:** Interactive artboards hold realistic Russian mock state matching the DS voice and copy rules.

## Zero-Defect DS Gate

No frontend implementation work in `MDx3R/luminescence-web` may begin on a DS release until `luminescence-design` passes all checks (`make check`, `make lint`, `ds-sync --check`, Docker `make shots`, and **mandatory verification by an independent Reviewer subagent after every artboard/DS edit** confirming that all rules in `.agents/rules/*.md` were followed) with zero defects.
