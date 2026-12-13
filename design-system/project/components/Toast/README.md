# Toast

> Каноническая спецификация компонента `Luminescence.Toast`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Временное всплывающее подтверждение действия (внизу экрана) на тёмной подложке `--ink`.
- **Инварианты:**
  - `role="status"` по умолчанию.
  - Высокий контраст: текст `--on-ink` (`#FAF9F5`) на `--ink` (`#43413E`), иконка успеха `--success-mark` (`#9BD3B8`), иконка отказа/удаления `--toast-dismiss` (`#E8928A` — не `--danger`, т.к. у `--danger` низкий контраст на `--ink`).
  - Не более одного текстового микро-действия (`actionLabel`).

### 2. Анатомия
- `<div class="toast" role="status">`:
  - `iconEl` (опционально): `<span class="ok|no">` → `<svg class="icon" width="16">` (`check` или `close`)
  - `children` (текст уведомления)
  - `actEl` (опционально): `<button type="button" class="toast-action">`

### 3. Геометрия и токены
- **Контейнер (`.toast`):** `display: inline-flex; align-items: center; gap: var(--space-2)` (`8px`), `padding: var(--space-2) var(--toast-pad-x)` (`8px 14px`), `border-radius: var(--radius-md)` (`8px`), `background: var(--ink)` (`#43413E`), `color: var(--on-ink)` (`#FAF9F5`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`), `box-shadow: var(--shadow-pop)` (`0 8px 24px rgba(31,30,29,0.12)`).
- **Иконка (`.ok` / `.no`):** `width/height: var(--icon-md)` (`16px`), цвет `--success-mark` (`#9BD3B8`) / `--toast-dismiss` (`#E8928A`).
- **Действие (`.toast-action`):** `margin-left: var(--space-1)` (`4px`), `color: var(--on-ink)`, `font-weight: var(--weight-medium)` (`500`), `text-decoration: underline`, `text-underline-offset: var(--space-0.5)` (`2px`).

### 4. Варианты и состояния
- **Варианты:** `tone`: `none | ok | no`; опциональное действие `actionLabel` + `onAction`.
- **Состояния:** `.toast-action` должен иметь `:hover`, `:active`, `:focus-visible`.

### 5. Текущие расхождения с реализацией
- В `tokens.json` стиль `body-sm` для тостов имеет `lineHeight: 1.5` (`--leading-normal`), но `.toast` в `bundle.css` использует `--leading-ui` (`1.4`).
- `.toast-action` в `bundle.css` не имеет состояний `:hover`, `:active`, `:focus-visible`.
