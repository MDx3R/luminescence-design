---
trigger: glob
globs: design-system/project/components/**/preview.html
description: Strict [data-shot] DOM contract and minimal non-cartesian shot matrix for shots/components/
---

# Component Shots

`preview.html` is the component showcase. `shootComponents` extracts each `[data-shot]` node into `shots/components/<Name>/<id>.png`.

## Strict `[data-shot]` DOM Contract

Every shot in `design-system/project/components/<Name>/preview.html` MUST obey all of the following rules:

1. **Bare `<div>` wrapper only:** `tagName === "DIV"` with **ONLY** the `data-shot="<id>"` attribute. Zero `class`, `style`, `role`, or other attributes on the `[data-shot]` element itself.
   - `<id>` MUST match `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` (lowercase ASCII, digits, hyphens; no Russian transliteration, no duplicates).
2. **Single root component element:** `el.children.length === 1` after `window.Luminescence.*` mounts via React 18 (`ReactDOM.createRoot`). Sibling top-level components inside a single `[data-shot]` are forbidden.
3. **Zero showcase captions or legends:** No direct non-whitespace text nodes inside `[data-shot]`, and no showcase labels/headers (`.cap`, `.hcap`, `.src`, `.lbl`, `.sec`, `.head`, or explanatory text) inside `[data-shot]`.
4. **Russian UI copy only:** No English placeholder copy such as `"Label"` inside `[data-shot]`. Keyboard shortcuts use `+` (e.g., `Ctrl + K`, `Esc`), never `⌘ ⌥ ⇧ ⌫`.
5. **100% real product content (no toy mockups):** Simplifying or replacing real product content with toy/invented mockups in `preview.html` is forbidden. Every structural shot MUST reproduce real Luminescence artboard structure on flat `bundle.css` classes inside bare `<div data-shot="<id>">`.

```html
<div data-shot="fill">
  <button class="button fill">Сохранить</button>
</div>
<div data-shot="line-hover">
  <button class="button line is-hover">Наведение</button>
</div>
```

## Minimal Non-Cartesian Shot Matrix

Shots MUST cover all meaningful interactive states and visual variants without cartesian explosion:

- **Interactive primitives** (`Button`, `IconButton`, `Checkbox`, `Switch`, `Radio`, `Field`, `SegmentedControl`, `Tabs`) cover `idle`, `hover`, `pressed`, `focus`, `disabled`, and applicable state variants (`on`, `selected`, `mixed`, `active`, `error`).
- **Sized/toned primitives** use a minimal non-cartesian matrix:
  - `Icon`: 3 sizes (`sm`, `md`, `lg`).
  - `Tile`: 7 sizes + 8 tones = 15 shots (not `7 × 8`).
  - `Kbd`: 2 variants.
- **No non-existent legend shots:** Never add legend/gallery grids (e.g. `Message/step-icons`) as `[data-shot]`.

## Snapshot Framing

`shootComponents` renders each `[data-shot]` independently on `--bg` with `--space-4` (`16px`) padding, `animations: "disabled"`, `caret: "hide"`, `scale: "css"`, and `reducedMotion: "reduce"`. Stretching components receive their artboard layout slot width (`column-w`, `profile`, `bare`, `folder`, `sources`, `agents`).
