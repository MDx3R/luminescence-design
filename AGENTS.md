# Agents in `luminescence-design`

This repository holds the **design system and screen artboards only**. No application code is written here: the Next.js app lives in `MDx3R/luminescence-web`, which consumes this repository's design system, tokens, artboards, and reference component snapshots.

Before creating or modifying any screen or component, read `design-system/project/README.md` and `design-system/project/tokens.json`. Every spacing, border, radius, shadow, font size, and color MUST come from `tokens.json` — literal `#hex`/`rgb()` values and off-token `px` constants are defects. Existing components in `design-system/project/components/` MUST be reused, and icons MUST come from `design-system/project/assets/Icons/*.svg`. If a token is missing, add it to `design-system/project/tokens.json` first and report the added token.

## Canvas and Design System Workflow

- **Canvas (`project/`):** Edit artboards using `.agents/skills/claude-design/SKILL.md` — one screen artboard per `project/<Screen>.dc.html` file.
- **Design System (`design-system/`):** Edit tokens, components, and previews using `.agents/skills/claude-design-system/SKILL.md`.
- **Centralized Component Styles & Bundle:** All shared component CSS lives in `design-system/project/components/bundle.css`, and all 46 canonical React 18 components are exported on `window.Luminescence` in `design-system/project/components/bundle.js` (with local React 18 UMD libraries in `design-system/project/components/lib/`). Artboards mount DS components via `<x-import component-from-global-scope="Luminescence.*" dc-props="{{...}}">`. Component `preview.html` files and `project/*.dc.html` artboards MUST NOT duplicate component CSS rules or DS HTML markup.
- **Canvas Sync:** After any change to `design-system/`, sync the canvas copy with `make sync` (verified by `node .agents/skills/claude-design/scripts/artifact.mjs ds-sync . luminescence --check`). The canvas editor reads `project/ds/luminescence`, not `design-system/` directly.
- **Formatting & Linting:** Prettier formats JS, JSON, CSS, and HTML (including `.dc.html`) with line width 100 (`make format` to write, `make lint` to check).
- **Rule Enforcement:** Semantic rules in `.agents/rules/*.md` are enforced by **Author + Independent Reviewer** subagents (no heuristic audit scripts).

## Canvas Comments

When working on canvas comments, start `make canvas` and `make listen` in the background. When a comment thread arrives, re-read the target artboard file, fix only the requested area, reply with `comment-reply`, and restart `make listen` without closing the thread yourself.

## Mandatory Rules

All rules in `.agents/rules/*.md` are mandatory and carry equal weight with this file:

- `.agents/rules/architecture-and-taxonomy.md` — 1 concept/interface = 1 component folder, canonical 37-component catalog, retired/forbidden folders.
- `.agents/rules/component-shots.md` — bare `<div data-shot="<id>">` contract, single root element, minimal non-cartesian shot matrix.
- `.agents/rules/styles-and-tokens.md` — `tokens.json` + centralized `bundle.css`, zero `#hex`/`rgb` or off-token `px`, zero component CSS in `preview.html`, visual preservation + natural bugfixes.
- `.agents/rules/artboards.md` — `project/*.dc.html` linkage to `ds/luminescence/components/bundle.css`, canonical DS markup, unified `--sidebar-w: 280px`, zero-defect DS gate.
- `.agents/rules/ci-and-shots.md` — Docker `mcr.microsoft.com/playwright:v1.65.1-noble` `make shots` (`shots/components/` and `shots/artboards/`), CI checks, and `CHANGELOG.md` rules.

## Reference Snapshots (`shots/`)

Reference PNGs are generated inside Docker `mcr.microsoft.com/playwright:v1.65.1-noble` via `make shots`:
- `shots/components/<Name>/<id>.png` — component variation snapshots.
- `shots/artboards/<Screen>.png` — `shootArtboards` is preserved in `scripts/shots.mjs` for clean artboards (`DS-3`/`DS-4` and final pixel-perfect Artboard VRT in `MDx3R/luminescence-web`). During `DS-1`–`DS-2` component refactoring, `shots:ci` temporarily passes `--components-only` to `scripts/shots.mjs`.

`MDx3R/luminescence-web` pins a specific commit SHA from `main` in `design-system.version` and verifies DS-owned baselines against it.

## Changelog and Relative Paths

- **Changelog:** Every merge to `main` MUST have a dated entry (`## YYYY-MM-DD`, or `## YYYY-MM-DD.2`, `.3`, etc. for multiple releases on the same day) at the top of `CHANGELOG.md` listing added, changed, or removed tokens, components, icons, and artboard updates.
- **Relative Paths Only:** All paths committed to the repository (including `artifact` in `project/canvas.json`) MUST be relative. Never commit machine-specific absolute paths, `.artifact-server.json`, logs, `history/`, or `exports/`.
