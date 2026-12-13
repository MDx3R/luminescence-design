# Switch

> Каноническая спецификация компонента `Luminescence.Switch`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Бинарный переключатель немедленного действия (вкл/выкл настройки).
- **Инварианты:**
  - Без подписи рендерится как `<button type="button" role="switch" aria-checked="true|false">`.
  - С подписью рендерится как `<label class="switch-row">` с `<input type="checkbox" class="sr-only">`.
  - Бегунок `::after` имеет фиксированный диаметр `16px` и отступ `2px` от края трека.

### 2. Анатомия
- **Без подписи:** `<button type="button" role="switch" aria-checked="…" class="switch [is-on]">`.
- **С подписью:** `<label class="switch-row [is-on|is-hover|is-pressed|is-focus|is-disabled]">` → `<input type="checkbox" class="sr-only">` + `<span class="switch">` + `label | children`.

### 3. Геометрия и токены
- **Строка (`.switch-row`):** `display: inline-flex; align-items: center; gap: var(--space-2)` (`8px`), `height: var(--row-h)` (`36px`), `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-none)` (`1`), `color: var(--ink)` (`#43413E`).
- **Трек (`.switch`):** `width: var(--row-h)` (`36px`), `height: var(--status)` (`20px`), `border-radius: var(--radius-pill)` (`999px`), `background: var(--fill)` (`#F0EEE7`).
- **Бегунок (`.switch::after`):** `width/height: var(--icon-md)` (`16px`), `top/left: var(--space-0.5)` (`2px`), `border-radius: var(--radius-pill)`, `background: var(--surface)` (`#FFFFFF`), `box-shadow: var(--shadow-hairline)` (`0 1px 3px rgba(31,30,29,0.12)`).
- **Состояния:**
  - Off hover: `background: var(--line-control)` (`#DAD8CE`).
  - Off pressed: `background: var(--scroll)` (`#D6D3C9`).
  - On (`.is-on` / `:checked` / `.row.is-on .switch`): `background: var(--accent)` (`#5B5BD6`), бегунок `left: auto; right: var(--space-0.5)`.
  - On hover: `background: var(--accent-ink)` (`#4A4ACF`); On pressed: `--accent-ink` + `opacity: 0.9`.
  - Focus: `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Disabled: `opacity: 0.45; cursor: default` (на всей `.switch-row` и `button.switch:disabled`).

### 4. Варианты и состояния
- **Варианты:** standalone (`button.switch`) и с подписью (`label.switch-row`).
- **Состояния:** `is-on`, `is-hover`, `is-pressed`, `is-focus`, `is-disabled` / `:disabled`.

### 5. Текущие расхождения с реализацией
- В `bundle.css` для standalone `button.switch` отсутствуют правила синтетических классов `.is-hover`, `.is-pressed`, `.is-focus` (есть только нативные `:hover`/`:active`/`:focus-visible`/`:disabled`), хотя `bundle.js:1159–1161` навешивает `.is-hover`, `.is-pressed`, `.is-focus` (без `.is-disabled`).
- В режиме `.switch-row` скрытый `<input type="checkbox">` не получает `role="switch"`.
- Перемещение бегунка через `left: auto; right: 2px` не поддерживает плавный `transition`.
