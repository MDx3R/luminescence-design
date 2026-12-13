# Kbd

> Каноническая спецификация компонента `Luminescence.Kbd`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Визуальная подсказка горячей клавиши (в меню, тултипах, шапках).
- **Инварианты:**
  - Пилюля без обводки, шрифт `--font-sans` (не mono), сочетания словами (`Ctrl + K`), без символов `⌘⌥⇧`.
  - Внутри `.tooltip` автоматически адаптирует высоту, кегль и фон (`--tooltip-kbd-bg`).

### 2. Анатомия
- `<kbd class="kbd">` → `children` (строка сочетания).

### 3. Геометрия и токены
- **Базовый (`.kbd`):** `height: var(--status)` (`20px`), `padding: 0 var(--space-2)` (`0 8px`), `border-radius: var(--radius-pill)` (`999px`), `border: 0`, `background: var(--hover)` (`#EFEDE6`), `color: var(--muted)` (`#66645E`), `font-family: var(--font-sans)`, `font-size: var(--text-xs)` (`12px`), `font-weight: var(--weight-medium)` (`500`), `line-height: var(--leading-none)` (`1`), `white-space: nowrap`.
- **Внутри `.tooltip` (`.tooltip kbd`):** `height: var(--icon-md)` (`16px`), `padding: 0 var(--space-1.5)` (`0 6px`), `font-size: var(--text-2xs)` (`10.5px`), `background: var(--tooltip-kbd-bg)` (`rgba(250, 249, 245, 0.14)`), `color: var(--on-ink)` (`#FAF9F5`).

### 4. Варианты и состояния
- Неинтерактивный примитив, без состояний. Контекстный вариант — внутри `.tooltip`.

### 5. Текущие расхождения с реализацией
- В `bundle.css` задано `display: flex` вместо `display: inline-flex` (растягивается на всю ширину в блочном контексте).
- Присутствует off-token литерал `1px` в `padding: 1px var(--space-2) 0`.
