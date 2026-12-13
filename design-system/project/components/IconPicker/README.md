# IconPicker

> Каноническая спецификация компонента `Luminescence.IconPicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** специализированный пикер выбора иконки и цвета плитки (`.pop.icon-picker`, `role="dialog"`, `aria-label="Выбор иконки"`).
  - `header`: `SegmentedControl variant="text"` (режимы: «Буква», «Знак», «Эмодзи», опционально «Фото»).
  - `content`: зависит от режима:
    - `letter`: опционально `.icon-picker-head` (`Tile size="lg"` 36px превью + `TextInput maxLength={2}` с `text-transform: uppercase`).
    - `glyph`: `.icon-picker-grid` (`repeat(8, var(--control-sm))`, `justify-content: space-between`, `row-gap: var(--space-1)`), ячейки `.ipk-gl` (`--control-sm` 30×30px, `radius-md`, иконки 16px, `role="radiogroup"` / `role="radio"`).
    - `emoji`: та же сетка `.icon-picker-grid`, шрифт `--text-icon-md` (`17px`), `--leading-none`.
    - `photo`: дропзона `.ipk-drop` (`border: var(--border-stroke) dashed var(--line-control)`, `radius-card`, фон `--bg`, `padding: var(--space-3)`, иконка `image` 18px) или `.ipk-photo-row` (превью `--row-h` 36×36px + `Button size="sm"` «Заменить» / «Убрать»).
  - `footer` (когда `showHues !== false`, т.е. все режимы кроме `photo`): `.divider` + `.icon-picker-hues` (`role="radiogroup"`, 8 кругов `.icon-picker-hue` `--tile-18` 18×18px, `radius-pill`, палитра `accent`, `teal`, `csv`, `amber`, `danger`, `rose`, `tag`, `slate`; активный — двойное кольцо `0 0 0 var(--focus-ring) var(--surface), 0 0 0 var(--space-1) var(--ink)`).
- **Токенная геометрия:**
  - Целевая ширина: строго `var(--sidebar-w)` (`280px`) — 8 колонок по `30px` (`240px`) при `padding: 6px` дают симметричный горизонтальный и вертикальный зазор `~4px` (сейчас `calc(var(--sidebar-w) + var(--space-4))` = `296px`).
  - Внутренний отступ: `padding: var(--space-2)` (`8px`), `gap: var(--space-2)` (`8px`).
- **Варианты:** `letter`, `glyph`, `emoji`, `photo`.
- **Инварианты:** режимы `glyph`, `emoji` и выбор оттенка всегда оформлены как `role="radiogroup"` с `role="radio"` и `aria-checked`; в режиме `photo` палитра оттенков скрывается.
- **Текущие расхождения (drifts):**
  1. `bundle.css:1868`: ширина задана через `calc(var(--sidebar-w) + var(--space-4))` (296px) — нестандартное составное значение вне шкалы `tokens.json`.
  2. `bundle.js:2300–2340`: нет разделения на слоты `header` / `content` / `footer` с `border-bottom`/`border-top: 1px solid var(--line)` на всю ширину — используется общий `padding: var(--space-2)` и внутренний `<hr class="divider">`.
  3. `bundle.js:2329`: `aria-label` кнопок оттенков передаёт технический ключ (`"accent"`, `"csv"`, `"slate"`) вместо русских названий цветов (нарушение `README.md` «Весь интерфейс на русском»).
