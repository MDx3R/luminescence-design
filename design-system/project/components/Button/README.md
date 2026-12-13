# Button

> Каноническая спецификация компонента `Luminescence.Button`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Текстовая кнопка действия (опционально с ведущей иконкой).
- **Инварианты:**
  - Стандартная кнопка (`size="md"`, `36px`, `--radius-sm`) — для диалогов, форм, настроек, `Ask`, `Permission`.
  - Компактная pill-кнопка (`size="sm"` / `pill`, `26px`, `--radius-pill`) — **только** для плавающих островков (`ReviewIsland`), баннеров правок (`FileEdits`, `Composer`) и микро-действий.
  - `type="button"` по умолчанию.

### 2. Анатомия
- `<button type="button" class="btn btn-{fill|line|quiet|danger|danger-fill} [btn-sm|btn-pill]">`:
  - `iconEl` (опционально: `<svg class="icon">` `16px` для `md`, `12px` для `sm`/`pill`)
  - `children` (текст кнопки)

### 3. Геометрия и токены
| Размер | `height` | `padding` | `border-radius` | `gap` | Типографика |
|---|---|---|---|---|---|
| `md` (default) | `--row-h` (`36px`) | `0 var(--space-3)` (`0 12px`) | `--radius-sm` (`6px`) | `--space-1.5` (`6px`) | `--text-sm` (`14px`) / `--leading-ui` (`1.4`) |
| `sm` / `pill` | `--seg-h` (`26px`) | `0 var(--space-2.5)` (`0 10px`) | `--radius-pill` (`999px`) | `--space-1` (`4px`) | `--text-xs` (`12px`) / `--leading-snug` (`1.35`) / `--weight-medium` (`500`) |

| Вариант | Rest (`bg` / `color` / `border`) | Hover (`.is-hover`) | Pressed (`.is-pressed`) |
|---|---|---|---|
| `fill` | `--ink` / `--on-ink` / `transparent` | `bg: --ink-body` (`#3D3B37`) | `bg: --ink-body`, `opacity: 0.9` |
| `line` | `--surface` / `--ink` / `1px --line-strong` (`#E3E1D8`) | `bg: --hover` (`#EFEDE6`) | `bg: --selected` (`#E8E6DC`) |
| `quiet` | `transparent` / `--ink` / `transparent` | `bg: --hover` (`#EFEDE6`) | `bg: --selected` (`#E8E6DC`) |
| `danger` | `transparent` / `--danger` (`#C2410C`) / `transparent` | `bg: --danger-tint` (`#FBE4E1`) | `bg: --danger-tint`, `opacity: 0.85` |
| `danger-fill` | `--danger` / `--on-ink` / `transparent` (`--weight-medium`) | `opacity: 0.92` | `opacity: 0.85` |

- **Focus (`.is-focus` / `:focus-visible`):** `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
- **Disabled (`:disabled`):** `opacity: 0.4; cursor: default`.

### 4. Варианты и состояния
- **Варианты:** `variant`: `line` (default) | `fill` | `quiet` | `danger` | `danger-fill`; `size`: `md | sm`; `pill`: `boolean`.
- **Состояния:** `hover` (`.is-hover`), `pressed` (`.is-pressed`), `focus` (`.is-focus`), `disabled`.

### 5. Текущие расхождения с реализацией
- `.btn-fill` не имеет состояния `:hover` / `.is-hover`; `.btn-danger-fill` не имеет `:active` / `.is-pressed`.
- В `bundle.css:554–579` правила `:hover`/`:active` не ограничены `:not(:disabled)`, из-за чего отключённая кнопка меняет фон на hover/active.
- `Button` принимает проп `active` и вешает класс `.is-on`, но в `bundle.css` нет правил `.btn.is-on`.
- `.btn-line` использует `--line-strong` (`#E3E1D8`), хотя в `tokens.json` для рамки вторичной кнопки назначен `--line-control` (`#DAD8CE`).
- `.btn-sm` и `.btn-pill` объединены в одно правило CSS — нельзя задать `sm` с `--radius-sm` или `md` с `--radius-pill`.
- У `.btn` не заданы `white-space: nowrap` и базовый `font-weight: var(--weight-medium)` (хотя `tokens.json` назначает кнопкам `weight-medium`).
