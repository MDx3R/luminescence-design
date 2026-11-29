# CI и детерминированные снимки

## Окружение генерации PNG

Все эталонные PNG в `shots/components/` и `shots/artboards/` обязаны генерироваться внутри Docker-образа `mcr.microsoft.com/playwright:v1.65.1-noble` командой `make shots` со встроенными (self-hosted) шрифтами `.woff2` (`Inter` 400/500/600, `JetBrains Mono` 400/500) и флагами Chromium:

- `--font-render-hinting=none`
- `--disable-lcd-text`

## Обязательные проверки перед слиянием в `main`

Каждое слияние в `main` обязано проходить в GitHub Actions CI:

- `make lint`
- `make check`
- `node .agents/skills/claude-design/scripts/artifact.mjs ds-sync . luminescence --check`
- `git diff --exit-code shots/`

Все изменения в `main` обязаны быть зафиксированы под датированным заголовком в `CHANGELOG.md`; оставлять секцию `## Без версии` на `main` запрещено.
