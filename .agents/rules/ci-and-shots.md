---
trigger: always_on
description: Deterministic Docker component shots, CI checks, and CHANGELOG rules
---

# CI and Deterministic Shots

## Docker Snapshot Environment

All reference PNGs in `shots/components/` and `shots/artboards/` MUST be generated inside the Docker image `mcr.microsoft.com/playwright:v1.65.1-noble` via `make shots` using self-hosted `.woff2` fonts (`Inter` 400/500/600, `JetBrains Mono` 400/500) and Chromium flags:

- `--font-render-hinting=none`
- `--disable-lcd-text`

`shootArtboards` is preserved in `scripts/shots.mjs` for clean artboards (`DS-3`/`DS-4` and final pixel-perfect Artboard VRT in `MDx3R/luminescence-web`). During `DS-1`–`DS-2` component refactoring, `package.json` `shots:ci` temporarily passes `--components-only` to `scripts/shots.mjs` (removed in `DS-4`).

## Mandatory Pre-Merge Checks

Every merge to `main` MUST pass in GitHub Actions CI:

- `make lint` (`npx prettier --check .`)
- `make check` (`artifact.mjs check .` and `artifact.mjs check design-system`)
- `node .agents/skills/claude-design/scripts/artifact.mjs ds-sync . luminescence --check`
- `[ -z "$(git status -s shots/)" ] && git diff --exit-code shots/`

Semantic rules in `.agents/rules/*.md` are enforced by Author + Independent Reviewer subagents before merge.

## `CHANGELOG.md` Rules

Every change merged to `main` MUST be recorded under a dated heading at the top of `CHANGELOG.md` (`## YYYY-MM-DD`, or `## YYYY-MM-DD.2`, `.3`, etc. if a release already exists for that date). Leaving an `## Unreleased` / `## Без версии` section on `main` is forbidden.
