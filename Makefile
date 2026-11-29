# Холст и дизайн-система. Команды из корня репозитория: make, make system, make sync, make shots, make format.

CANVAS := node .agents/skills/claude-design/scripts/artifact.mjs
SYSTEM := node .agents/skills/claude-design-system/scripts/artifact.mjs
PW_IMAGE := mcr.microsoft.com/playwright:v1.65.1-noble
DOCKER ?= docker --context default

.PHONY: canvas system sync listen check shots shots-ci format lint

.DEFAULT_GOAL := canvas

canvas:
	$(CANVAS) open .

system:
	$(SYSTEM) open design-system

sync:
	$(CANVAS) ds-sync . luminescence

listen:
	$(CANVAS) comments . --wait

check:
	$(CANVAS) check .
	$(SYSTEM) check design-system

shots-ci:
	npm run shots:ci

shots:
	$(DOCKER) run --rm --ipc=host --init -v "$(CURDIR):/work" -v luminescence-design-nm:/work/node_modules -w /work $(PW_IMAGE) sh -lc "npm ci && npm run shots:ci"

format:
	npx prettier --write .

lint:
	npx prettier --check .
