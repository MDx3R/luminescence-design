# SegmentedControl

> Каноническая спецификация компонента `Luminescence.SegmentedControl`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Компактный сегментный переключатель (2–4 взаимоисключающих режима, иконки или текст) на подложке `--fill`.
- **Инварианты:**
  - Активный сегмент поднимается на `--surface` с мягкой тенью `--shadow-seg`.
  - Поддерживает ARIA-роли `tablist` (по умолчанию, кнопки `role="tab"`, `aria-selected`) и `radiogroup` (кнопки `role="radio"`, `aria-checked`).

### 2. Анатомия
- `<div class="seg [text] [is-auto]" role="tablist|radiogroup">`:
  - `<button type="button" class="[is-on|is-hover|is-focus]" role="tab|radio">`:
    - `iconEl` (опционально)
    - `opt.label`
    - `countEl` (опционально: `<span class="num lib-tab-count">`)

### 3. Геометрия и токены
- **Контейнер (`.seg`):** `display: flex; width: 100%; gap: var(--space-0.5)` (`2px`), `padding: var(--space-0.5)` (`2px`), `border-radius: var(--radius-md)` (`8px`), `background: var(--fill)` (`#F0EEE7`).
  - `.seg.is-auto`: `display: inline-flex; width: auto`.
- **Сегмент (`.seg button`):** `flex: 1; height: var(--seg-h)` (`26px`), `border: 0; border-radius: var(--radius-sm)` (`6px`), `background: transparent; color: var(--muted)` (`#66645E`), `gap: var(--space-1.5)` (`6px`), `padding: 0`, `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `white-space: nowrap`.
  - `.seg.text button`: `padding: 0 var(--space-1.5)` (`0 6px`).
  - `.seg.is-auto button`: `flex: 0 0 auto; padding: 0 var(--space-3)` (`0 12px`).
- **Состояния сегмента:**
  - Hover (`.is-hover` / `:hover`): `color: var(--ink)` (`#43413E`).
  - Active (`.is-on`): `background: var(--surface)` (`#FFFFFF`), `color: var(--ink)`, `font-weight: var(--weight-medium)` (`500`), `box-shadow: var(--shadow-seg)` (`0 1px 2px rgba(31,30,29,0.10)`).
  - Focus (`.is-focus` / `:focus-visible`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.
  - Disabled (`:disabled`): `opacity: 0.4; cursor: default; color: var(--muted)`.

### 4. Варианты и состояния
- **Варианты:** `variant`: `default` (иконки) | `text`; `autoWidth` (`.is-auto`); `role`: `tablist | radiogroup`.
- **Состояния:** `is-on`, `is-hover`, `is-focus`, `:disabled`.

### 5. Текущие расхождения с реализацией
- Отсутствует состояние `:active` / `.is-pressed`.
- `bundle.js` рендерит счётчик с классом `.lib-tab-count`, но такого селектора в `bundle.css` нет.
- Дефолтный `iconSize` равен `16px` даже в текстовом варианте с кеглем `12px` (`--text-xs`).
- В `bundle.css:1007–1015` правило `.seg.text button` (`padding: 0 var(--space-1.5)`) идёт после `.seg.is-auto button` (`padding: 0 var(--space-3)`), из-за чего при `variant="text"` + `autoWidth={true}` горизонтальный отступ сбрасывается с `12px` до `6px`.
