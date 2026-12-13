# Tooltip

> Каноническая спецификация компонента `Luminescence.Tooltip`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Компактная тёмная подсказка действия (опционально с `Kbd`), объясняющая **что произойдёт**, а не название контрола.
- **Инварианты:**
  - Всегда однострочный (`white-space: nowrap`), без тени, на `--ink` с текстом `--on-ink`.
  - Поддерживается в двух формах: React-компонент `<Tooltip>` и CSS-атрибут `.tip.tip-{pos}[data-tip]`.

### 2. Анатомия
- **Компонент:** `<span class="tooltip" role="tooltip">` → `children | text` + опционально `<kbd>`.
- **Атрибут:** `<el class="tip tip-{t|b|l|r|tl|bl|br}" data-tip="…">` → псевдоэлемент `::after`.

### 3. Геометрия и токены
- **`.tooltip` и `.tip::after`:** `padding: var(--space-1) var(--space-2)` (`4px 8px`), `border-radius: var(--radius-sm)` (`6px`), `background: var(--ink)` (`#43413E`), `color: var(--on-ink)` (`#FAF9F5`), `font-family: var(--font-sans)`, `font-size: var(--text-xs)` (`12px`), `font-weight: var(--weight-medium)` (`500`), `line-height: var(--leading-tooltip)` (`1.3`), `white-space: nowrap`.
- **Зазор до `kbd`:** `gap: var(--space-1.5)` (`6px`).
- **Смещение `.tip::after`:** `var(--space-1.5)` (`6px`) от края элемента, `z-index: 60`, `pointer-events: none`.

### 4. Варианты и состояния
- **Варианты:** текстовый или с `shortcut` (`<kbd>`); направления `.tip`: `t | b | l | r | tl | bl | br`.
- **Состояния:** `.tip` появляется на `:hover` и `:focus-visible`.

### 5. Текущие расхождения с реализацией
- Компонент `<Tooltip>` в `bundle.js` не выставляет `role="tooltip"` по умолчанию.
- В `bundle.css` `.tip-bl` и `.tip-br` имеют одинаковое правило (`right: 0`), т.е. `tip-bl` не выравнивается по левому краю (`left: 0`); аналогично `.tip-tl` (`bundle.css:508–512`) задаёт `right: 0` при отсутствии `.tip-tr`.
