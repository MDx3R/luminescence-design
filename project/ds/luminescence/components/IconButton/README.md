# IconButton

> Каноническая спецификация компонента `Luminescence.IconButton`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Квадратная кнопка с единственной иконкой — основной паттерн действий в интерфейсе Luminescence.
- **Инварианты:**
  - Обязательно имеет доступное имя (`label` → `aria-label`) и, как правило, тултип (`tip`).
  - `border: 0`, `background: transparent` в покое, `flex: none`, `type="button"` по умолчанию.

### 2. Анатомия
- `<button type="button" class="icon-btn [icon-btn-toolbar|icon-btn-sm]" aria-label="…">` → `<svg class="icon">` (или `children`).

### 3. Геометрия и токены
| Размер | Габариты (`width`/`height`) | Иконка по умолчанию | `border-radius` |
|---|---|---|---|
| `sm` (`.icon-btn-sm`) | `--seg-h` (`26px`) | `--icon-sm` (`12px`) | `--radius-sm` (`6px`) |
| `md` (default) | `--control-sm` (`30px`) | `--icon-md` (`16px`) | `--radius-sm` (`6px`) |
| `toolbar` (`.icon-btn-toolbar`) | `--control-lg` (`34px`) | `--icon-lg` (`18px`) | `--radius-sm` (`6px`) |

- **Цвета и состояния:**
  - Rest: `background: transparent; color: var(--muted)` (`#66645E`).
  - Hover (`:hover`, `.is-hover`): `background: var(--hover)` (`#EFEDE6`); `color: var(--ink)` (`#43413E`).
  - Pressed / Active (`:active`, `.is-pressed`, `.is-on`): `background: var(--selected)` (`#E8E6DC`); `color: var(--ink)` (`#43413E`).
  - Focus (`:focus-visible`, `.is-focus`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Disabled (`:disabled`): `opacity: 0.4; cursor: default`.

### 4. Варианты и состояния
- **Варианты:** `size`: `sm | md | toolbar`.
- **Состояния:** `hover`, `pressed`, `focus`, `active` (`.is-on`), `disabled`.

### 5. Текущие расхождения с реализацией
- В `README.md` / `tokens.json` для иконок действий (шапки панелей, островок) указан `--icon-lg` (`18px`), но `IconButton` при `size="md"` (default) рендерит иконку `16px` (`18px` только при `size="toolbar"`).
- Проп `active` добавляет `.is-on`, но не выставляет `aria-pressed="true"` автоматически.
- В `bundle.css:635–645` правила `:hover`/`:active` не ограничены `:not(:disabled)`, из-за чего отключённая кнопка меняет фон на hover/active.
