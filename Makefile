# Холст и дизайн-система. Команды из корня репозитория: make, make system, make sync, make shots.

CANVAS := node .agents/skills/claude-design/scripts/artifact.mjs
SYSTEM := node .agents/skills/claude-design-system/scripts/artifact.mjs

.PHONY: canvas system sync listen check shots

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

shots:
	$(CANVAS) open .
	$(SYSTEM) open design-system
	node scripts/shots.mjs
