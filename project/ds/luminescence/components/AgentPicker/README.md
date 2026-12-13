# AgentPicker

> Каноническая спецификация компонента `Luminescence.AgentPicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** 3 варианта (`picker`, `select`, `mention`).
  - `header`: `.picker-search` (только в `variant="picker"` при переданном `onQueryChange`).
  - `content`: `.picker-body` (опционально `.is-scroll`, `max-height: calc(var(--row-h) * 7)`) → `Picker.Group` + `PickerRow` (`leading`: строго **`Tile size="md"` (`24×24px`)** во всех вариантах; `body`: `name` + опциональный `sub`; `trailing`: `check` 12px `.picker-check` цвета `--accent`).
  - `footer`: `.picker-foot.is-stack` (1–2 `ListRow`: «Библиотека агентов», «Настройки чата») **или** `.picker-kbd-foot` (в `mention`: `Kbd Enter` + `Kbd Esc`).
- **Токенная геометрия:**
  - `variant="picker"` (оркестратор папки/чата): ширина `var(--panel-w)` (`340px`). `PickerRow`: `padding: var(--space-1.5) var(--space-2)`, `gap: var(--space-2.5)`.
  - `variant="select"` (смена оркестратора): ширина `var(--sidebar-w)` (`280px`), `PickerRow` (`Tile size="md"`, `padding: var(--space-1.5) var(--space-2)`, `gap: var(--space-2.5)`).
  - `variant="mention"` (вызов `@агента`): ширина `var(--dialog-w)` (`360px`), `PickerRow` (`Tile size="md"`, `name` + правый `meta`, `padding: var(--space-1.5) var(--space-2)`, `gap: var(--space-2.5)`).
- **Варианты и ARIA:** `picker` (`role="menu"`, строки `menuitemradio`, `aria-checked`); `select` и `mention` (`role="listbox"`, строки `option`, `aria-selected`).
- **Инварианты:** все варианты `AgentPicker` построены поверх `Picker` + `PickerRow`, используют строго `Tile size="md"` (`24×24px`), а отступ строки всегда считается от её края вокруг всего контента.
