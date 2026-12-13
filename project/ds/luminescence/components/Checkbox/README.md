# Checkbox

> Каноническая спецификация компонента `Luminescence.Checkbox`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Флажок множественного выбора с поддержкой смешанного/унаследованного состояния (`mixed`).
- **Инварианты:**
  - Интерактивный `<label>` всегда оборачивает реальный `<input type="checkbox" class="sr-only">` (для декоративного рендера внутри кликабельной строки используется `decorative` / `as="span"` с `aria-hidden="true"`).
  - Иконка строго соответствует состоянию: `check` (`12px`) для `checked`, `minus` (`12px`) для `mixed`, пусто для `unchecked`.

### 2. Анатомия
- **Интерактивный:** `<label class="checkbox [is-on|is-mixed|is-hover|is-pressed|is-focus|is-disabled]">` → `<input type="checkbox" class="sr-only">` + `<span class="cb">[svg 12px]</span>` + `label | children`.
- **Декоративный (`decorative`):** `<span class="checkbox …" aria-hidden="true">` → `<span class="cb">[svg 12px]</span>` + `label | children`.

### 3. Геометрия и токены
- **Контейнер (`.checkbox`):** `display: inline-flex; align-items: center; gap: var(--space-2)` (`8px`), `height: var(--row-h)` (`36px`), `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-none)` (`1`), `color: var(--ink)` (`#43413E`).
- **Квадрат (`.cb`):** `width/height: var(--icon-md)` (`16px`), `border-radius: var(--radius-check)` (`5px`), `border: var(--check-border)` (`1.5px`) `solid var(--line-check)` (`#C9C6BB`), `background: var(--surface)` (`#FFFFFF`), `color: var(--surface)`.
- **Состояния `.cb`:**
  - Unchecked hover: `border-color: var(--muted)` (`#66645E`).
  - Unchecked pressed: `border-color: var(--ink)`, `background: var(--hover)` (`#EFEDE6`).
  - Checked (`.is-on` / `:checked`): `background/border-color: var(--accent)` (`#5B5BD6`); hover → `--accent-ink` (`#4A4ACF`); pressed → `--accent-ink` + `opacity: 0.9`.
  - Mixed (`.is-mixed`): `background: var(--check-via)` (`#EEEEFB`), `border-color: var(--check-via-line)` (`#B9B9EE`), `color: var(--accent)`; hover → `border-color: var(--accent)`; pressed → `border-color: var(--accent-ink)`, `opacity: 0.9`.
  - Focus (`.is-focus` / `:has(:focus-visible)`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Disabled: `cursor: default`, `.cb { opacity: 0.45 }`.

### 4. Варианты и состояния
- **Варианты:** `checked`, `mixed`, `decorative`.
- **Состояния:** `is-on`, `is-mixed`, `is-hover`, `is-pressed`, `is-focus`, `is-disabled` / `:disabled`.

### 5. Текущие расхождения с реализацией
- При `mixed={true}` на `<input>` не выставляется `aria-checked="mixed"` / DOM `indeterminate`.
- В `bundle.css` для `.is-mixed` прописаны только синтетические `.is-mixed.is-hover` и `.is-mixed.is-pressed`, но нет нативных `:hover` / `:active`.
- В `disabled` затемняется только `.cb` (`opacity: 0.45`), текст подписи остаётся `--ink` (расхождение с `Switch`).
- Размер шрифта `--text-base` (`16px`), тогда как в строках списков (`ListRow`) и кнопках используется `--text-sm` (`14px`).
