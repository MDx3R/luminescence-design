# FolderPicker

> Каноническая спецификация компонента `Luminescence.FolderPicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** `.pop.picker` (`role="dialog"`, `aria-label="Выбор папки"`).
  - `header`: `.picker-search` (`search` 16px + input «Найти папку…»).
  - `content`: `.picker-body` с группами `Picker.Group` («Закреплённые», «Недавние»), опциональной строкой «Без папки» (`.picker-loose` `--tile-24` 24×24px, `border: 1px dashed var(--line-control)`, `radius-sm`, иконка `chat` 16px) и строками `PickerRow` (`ListRow` + `actions`).
  - `footer`: `.picker-foot.is-stack` с `ListRow` (`plus` 16px + подпись + опциональный `.picker-foot-hint` `↑↓ ↵`).
- **Токенная геометрия:**
  - Ширина: `var(--sidebar-w)` (`280px`).
  - Строка (`PickerRow`): `min-height: var(--row-h)` (`36px`), `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2.5)` (`10px`).
  - `leading`: **`Tile size="md"` (`--tile-24` 24×24px)** или `.picker-loose` (`--tile-24`, `radius-sm`, иконка `chat` `16px`).
  - `trailing`: только канонические статусы `StatusIndicator` (`running` spin / `unread` синяя точка `7px` / `wait` янтарная точка + счётчик / `error`; **звезда `sparkles` запрещена**); на hover/focus-within появляются `.row-actions` (`IconButton size="sm"` `pin` и `ellipsis`).
- **Варианты:** `picker` (с группами и статусами), `empty-search` (`.picker-empty` + footer «Создать папку «…»»).
- **Инварианты:** не более одного активного элемента (`aria-current="true"`), ховер-кнопки в `.row-actions` скрывают статус без сдвига строки, все плитки строго `Tile size="md"` (`24×24px`).
