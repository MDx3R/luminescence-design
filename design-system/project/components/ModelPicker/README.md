# ModelPicker

> Каноническая спецификация компонента `Luminescence.ModelPicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** 2 режима — `quick` (быстрый выбор модели из композера) и `catalog` (полный каталог моделей).
  - `header`:
    - в `quick`: featured-строка `autoOption` (`Tile { size: "md", tone: "accent", icon: "quick-actions" }`, `titleClass="model-picker-auto"` цвета `--accent-ink`, `sub`, `check`) в слоте `header`.
    - в `catalog`: `.picker-search` (слева `IconButton size="sm"` `arrow-left` или `search` 16px + input «Найти модель…») + `.model-picker-chips` (pill-фильтры «Все» / «Рассуждения» / «Быстрые»).
  - `content`: `.model-picker-list` → группы `.model-picker-group` («Недавние», «Anthropic») + `ListRow` (`Tile size="md"`, `name` с `--weight-medium`, `sub`, опциональный `meta` `.model-tag` `is-reason` `--accent-tint`/`--accent-ink` или `is-fast` `--success-tint`/`--success`, `trailing`: `check` 12px) + опциональные `moreAction` («Показать больше») / `allModelsAction` («Все модели» с `chevron-right` 12px).
  - `footer`: `.divider` + 1–2 строки `.row-foot` (`thinkingToggle` с `role="menuitemcheckbox"` и `Switch`, и/или `configureAction` с `sliders-horizontal` 16px «Настроить модель»).
- **Токенная геометрия:**
  - Ширина: `var(--sidebar-w)` (`280px`) в `quick`; `var(--panel-w)` (`340px`) в `catalog`.
  - Внешний отступ списка: `padding: var(--space-1.5)` (`6px`).
  - Строка `.model-picker-list .row` (**эталон двухстрочного `PickerRow`**): `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2.5)` (`10px`).
  - Фильтры `.model-filter-chip`: `height: var(--tile-24)` (`24px`), `padding: 0 var(--space-2.5)`, `radius-pill`, покой `--fill`/`--muted`, активный `--ink`/`--on-ink`.
  - Тег `.model-tag`: `height: var(--tile-18)` (`18px`), `padding: 0 var(--space-1.5)`, `radius-pill`, `--text-2xs` (`10.5px`), `--weight-medium`.
- **Варианты:** `quick-menu`, `sonnet-selected`, `catalog`, `catalog-query`.
- **Инварианты:** в `quick` всегда первой идёт строка `Auto`, отделённая разделителем; переключатель «Расширенное мышление» остаётся в футере и не получает заливку `.is-on` при включённом `Switch`.
- **Текущие расхождения (drifts):**
  1. `bundle.js:2073–2163`: `autoOption` (header) и `thinkingToggle`/`configureAction` (footer) свалены **внутрь** одного `.model-picker-list` и отделены внутренним `<hr class="divider">` с `margin: var(--space-1) var(--space-0.5)` вместо настоящих слотов `header` и `footer` с `border-bottom`/`border-top: 1px solid var(--line)` на всю ширину. При появлении скролла `Auto` и футер уедут вместе со списком.
  2. `bundle.css:1620–1627`: активная строка `.row.is-on` имеет разный фон в двух режимах (`var(--rail)` в `quick`, `var(--fill)` в `catalog`), хотя в остальных пикерах используется `var(--selected)`.
  3. `bundle.css:1695–1700`: `.model-picker-group` дословно дублирует `.picker-group` (`bundle.css:1370–1375`).
  4. `bundle.css:1669`: `.model-picker-chips` имеет `padding: var(--space-2) var(--space-2.5) var(--space-1)` без нижнего разделителя, и нет единого стиля с `.filter-chip` (`bundle.css:6105`).
  5. `bundle.css:1133` vs `1350`: тот же баг цвета `.picker-check` на `.row.is-on`.
