# Radio

> Каноническая спецификация компонента `Luminescence.Radio`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Переключатель единственного выбора в группе.
- **Инварианты:**
  - `<label>` всегда оборачивает реальный `<input type="radio" class="sr-only">` с `name` и `value`.
  - Активное состояние выражается утолщением кольца (border `5px`), а не вложенным элементом.

### 2. Анатомия
- `<label class="radio [is-on|is-hover|is-pressed|is-focus|is-disabled]">`:
  - `<input type="radio" class="sr-only" name="…" value="…">`
  - `<span class="dot">`
  - `label | children`

### 3. Геометрия и токены
- **Контейнер (`.radio`):** `display: inline-flex; align-items: center; gap: var(--space-2)` (`8px`), `height: var(--row-h)` (`36px`), `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-none)` (`1`), `color: var(--ink)` (`#43413E`).
- **Круг (`.dot`):** `width/height: var(--icon-md)` (`16px`), `border-radius: var(--radius-pill)` (`999px`), `border: var(--check-border)` (`1.5px`) `solid var(--line-control)` (`#DAD8CE`), `background: var(--surface)` (`#FFFFFF`).
- **Состояния `.dot`:**
  - Unchecked hover: `border-color: var(--muted)` (`#66645E`).
  - Unchecked pressed: `border-color: var(--ink)`, `background: var(--hover)` (`#EFEDE6`).
  - Checked (`.is-on` / `:checked`): `border: var(--radio-border)` (`5px`) `solid var(--ink)` (`#43413E`); hover → `border-color: var(--ink-body)` (`#3D3B37`); pressed → `border-color: var(--ink-body)`, `opacity: 0.9`.
  - Focus: `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Disabled: `cursor: default`, `.dot { opacity: 0.45 }`.

### 4. Варианты и состояния
- **Состояния:** `is-on`, `is-hover`, `is-pressed`, `is-focus`, `is-disabled` / `:disabled`.

### 5. Текущие расхождения с реализацией
- В покое обводка использует `--line-control` (`#DAD8CE`), а не `--line-check` (`#C9C6BB`, как у `Checkbox`).
- В `disabled` затемняется только `.dot`, текст подписи остаётся `--ink`.
- Активное кольцо окрашено в `--ink`, тогда как `Checkbox` и `Switch` используют `--accent`.
