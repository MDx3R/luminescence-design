# Field

> Каноническая спецификация компонента `Luminescence.Field`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Вертикальная обёртка поля формы: связывает подпись, контрол ввода, подсказку и текст ошибки.
- **Инварианты:**
  - `width: 100%`, вертикальный стек с фиксированным `gap: var(--space-1)` (`4px`).
  - Подпись (`.field-label`) всегда над контролом; подсказка (`.field-hint`) и ошибка (`.field-error`) — под контролом.

### 2. Анатомия
- `<div|label class="field">`:
  - `labelEl` (опционально): `<label|span class="field-label">`
  - `body`: `children` или встроенный контрол (`<input|textarea|select class="field-control">`)
  - `hintEl` (опционально): `<span class="field-hint">`
  - `errEl` (опционально, если `typeof error === "string"`): `<span class="field-error">`

### 3. Геометрия и токены
- **Контейнер (`.field`):** `display: flex; flex-direction: column; gap: var(--space-1)` (`4px`), `width: 100%`, `color: var(--ink)`.
- **`.field-label`:** `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `color: var(--subtle)` (`#75726B`).
- **`.field-hint`:** `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-ui)` (`1.4`), `color: var(--subtle)` (`#75726B`).
- **`.field-error`:** `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `color: var(--danger)` (`#C2410C`).
- **`.field-control`:** геометрия и состояния идентичны `TextInput` / `Textarea`.

### 4. Варианты и состояния
- **Варианты:** `as`: `div | label`; `control`: `input | textarea | select` (или произвольные `children`); `numeric` (`.num`).
- **Состояния:** проксирует `hover`, `focus`, `error`, `disabled` на встроенный `.field-control`.

### 5. Текущие расхождения с реализацией
- `.field-error` и `.field-hint` объявлены в другом конце `bundle.css` (строки 5534, 5566), и у `.field-hint` `line-height: var(--leading-ui)` (`1.4`) вместо `--leading-snug` (`1.35`).
- Не выставляются `aria-invalid="true"` и `aria-describedby` при передаче `error` / `hint`.
- При `as="div"` (по умолчанию) без `htmlFor` `<label class="field-label">` остаётся не связан с контролом.
