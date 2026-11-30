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
3. **No raw `#hex` literals:** Artboard `<style>` blocks MUST NOT contain `#hex` color literals; all colors MUST reference DS tokens.
4. **Unified sidebar width:** The left sidebar width is unified to `--sidebar-w: 280px` across all sections (`Папки и чаты`, `Мои агенты`, `Источники`).
5. **Mock state:** Interactive artboards hold realistic Russian mock state matching the DS voice and copy rules.

## Zero-Defect DS Gate

No frontend implementation work in `MDx3R/luminescence-web` may begin on a DS release until `luminescence-design` passes all checks (`make check`, `make lint`, `ds-sync --check`, Docker `make shots`, and Independent Reviewer verification against `.agents/rules/*.md`) with zero defects.
