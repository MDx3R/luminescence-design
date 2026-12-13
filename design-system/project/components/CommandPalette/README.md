# CommandPalette

> Каноническая спецификация компонента `Luminescence.CommandPalette`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** модальный полнофункциональный пикер команд и поиска (`Ctrl + K`), `.palette` (`role="dialog"`, `aria-label="Поиск и команды"`), поверх `.dialog-backdrop` (`var(--backdrop)` `rgba(31,30,29,0.24)`, `z-index: 90`).
  - `header`: `.picker-search` повышенной высоты `calc(var(--space-10) + var(--space-4))` (`56px`), `padding: 0 var(--space-3) 0 var(--space-4)` (`0 12px 0 16px`), `gap: var(--space-2.5)` (`10px`). Внутри: иконка `search` (`--icon-lg` 18px), опциональный `Chip variant="scope"` (фильтр папки с крестиком), `.picker-search-input` (`--text-base` 16px), опционально `IconButton size="sm"` (`close`).
  - `content`: `.palette-list` (`padding: var(--space-1.5) var(--space-2) var(--space-2)`), группы `.palette-group` (`padding: var(--space-2.5) var(--space-3) var(--space-1)`, `--text-xs`, `--faint`), строки `ListRow role="option"` (`min-height: var(--palette-row-h)` 40px, `gap: var(--space-2.5)` 10px, `border-radius: var(--radius-md)` 8px, активная строка `.is-on` — `background: var(--fill)`). Подсветка совпадений `<mark>`: `background: var(--highlight)`, `radius-xs`. `trailing`: `Kbd` (`Ctrl + N`, `Ctrl + O`).
  - `footer`: `.palette-foot` (`height: var(--control-lg)` 34px, `justify-content: center`, `gap: var(--space-4)` 16px, `--text-xs`, `--faint`; клавиши `↑↓`, `↵`, `Esc`, `Backspace` в `<b>` цвета `--muted`, `--weight-semibold`).
- **Токенная геометрия:**
  - Ширина: `calc(var(--column-w) - var(--space-10) * 2)` (`640px`), `max-width: 100%`.
  - Оболочка: `background: var(--surface)`, `border: 1px solid var(--line-strong)`, `border-radius: var(--radius-lg)` (`12px`), `box-shadow: var(--shadow-palette)`, `--inset: var(--space-3)` (`12px`).
- **Варианты:** `palette` (с областью поиска `scope` и подсветкой `<mark>`), глобальный поиск (без `scope`), пустой результат (`.picker-empty`).
- **Инварианты:** стрелки `↑↓` и `↵` используются только в подвале палитры (и краткой подсказке `FolderPicker`), сочетания пишутся словами (`Ctrl + K`, без ⌘/⌥/⇧).
- **Текущие расхождения (drifts):**
  1. `bundle.css:1235`: ширина `calc(var(--column-w) - var(--space-10) * 2)` (640px) не вынесена в отдельный токен (например, `--palette-w`).
  2. `bundle.css:1244`: нижняя граница `.palette .picker-search` использует `var(--fill)` вместо канонического `var(--line)`.
  3. `bundle.css:1275–1283`: у `.palette-foot` отсутствует верхний разделитель `border-top: 1px solid var(--line)` (в отличие от `.picker-foot` и `.picker-kbd-foot`), хотя это слот `footer`.
  4. `bundle.css:1246–1250`: у `.palette-list` не задан `max-height` и `overflow-y: auto` — длинный список результатов не скроллится внутри палитры.
