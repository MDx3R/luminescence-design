# TextInput

> Каноническая спецификация компонента `Luminescence.TextInput`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Однострочное текстовое поле ввода (базовое и безрамочное `inline` для поисковых строк палитры/пикеров).
- **Инварианты:**
  - Одиночный нативный `<input>` без лишних обёрток.
  - Плейсхолдер строго `--faint` (`#A8A59B`).

### 2. Анатомия
- `<input class="text-input [is-inline|is-hover|is-focus|is-error]">`.

### 3. Геометрия и токены
- **Базовый (`.text-input`):** `width: 100%`, `height: var(--row-h)` (`36px`), `padding: 0 var(--space-3)` (`0 12px`), `border-radius: var(--radius-sm)` (`6px`), `border: 1px solid var(--line-control)` (`#DAD8CE`), `background: var(--surface)` (`#FFFFFF`), `color: var(--ink)` (`#43413E`), `font-family: var(--font-sans)`, `font-size: var(--text-base)` (`16px`), `font-weight: var(--weight-regular)` (`400`), `line-height: var(--leading-normal)` (`1.5`).
- **Inline (`.text-input.is-inline`):** `flex: 1 1 0; min-width: 0; width: auto; height: var(--palette-row-h)` (`40px`), `padding: 0; border: 0; border-radius: 0; background: transparent`; без focus-outline.
- **Состояния:**
  - Hover (`.is-hover` / `:hover:not(:disabled)`): `border-color: var(--line-check)` (`#C9C6BB`).
  - Focus (`.is-focus` / `:focus-visible`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Error (`.is-error`): `border-color: var(--danger)` (`#C2410C`).
  - Disabled (`:disabled`): `background: var(--fill)` (`#F0EEE7`), `color: var(--faint)` (`#A8A59B`), `opacity: 0.7`, `cursor: default`.

### 4. Варианты и состояния
- **Варианты:** `default` и `inline` (`.is-inline`).
- **Состояния:** `hover`, `focus`, `error`, `disabled`.

### 5. Текущие расхождения с реализацией
- В `tokens.json` для `text-sm` (`14px`) указаны «поля ввода», но `.text-input` задаёт `font-size: var(--text-base)` (`16px`).
- Проп `error` не добавляет `aria-invalid="true"`.
