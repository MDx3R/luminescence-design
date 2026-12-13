# Tabs

> Каноническая спецификация компонента `Luminescence.Tabs`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Горизонтальная навигация по вкладкам раздела с нижней разделительной линией и акцентным индикатором активной вкладки.
- **Инварианты:**
  - Активная вкладка подчёркивается линией `2px` `--accent` поверх нижней границы `--line` (`bottom: -1px`).
  - Всегда `role="tablist"` с кнопками `role="tab"` и `aria-selected`.

### 2. Анатомия
- `<div class="tabs" role="tablist">`:
  - `<button type="button" class="tab [is-on|is-hover|is-focus]" role="tab" aria-selected="true|false">` → `item.label`.

### 3. Геометрия и токены
- **Контейнер (`.tabs`):** `display: flex; width: 100%; gap: var(--space-4)` (`16px`), `padding: 0`, `border-bottom: 1px solid var(--line)` (`#E8E6DC`).
- **Вкладка (`.tab`):** `position: relative; display: inline-flex; align-items: center; height: var(--row-h)` (`36px`), `padding: 0; border: 0; background: transparent; color: var(--muted)` (`#66645E`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`).
- **Состояния вкладки:**
  - Hover (`.is-hover` / `:hover`): `color: var(--ink)` (`#43413E`).
  - Active (`.is-on`): `color: var(--ink); font-weight: var(--weight-medium)` (`500`); `::before`: `height: var(--focus-ring)` (`2px`), `bottom: -1px`, `border-radius: var(--focus-ring)`, `background: var(--accent)` (`#5B5BD6`).
  - Focus (`.is-focus` / `:focus-visible`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring); border-radius: var(--radius-xs)` (`4px`).
  - Disabled (`:disabled`): `opacity: 0.4; cursor: default; color: var(--muted)`.

### 4. Варианты и состояния
- **Состояния:** `is-on`, `is-hover`, `is-focus`, `:disabled`.

### 5. Текущие расхождения с реализацией
- Отсутствует состояние `:active` / `.is-pressed`.
- В `.tab.is-on::before` используется `border-radius: var(--focus-ring)` (токен размера фокуса вместо токена радиуса) и литерал `bottom: -1px`.
- Нет поддержки roving `tabIndex` / `aria-controls`.
