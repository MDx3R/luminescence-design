# SourcePicker

> Каноническая спецификация компонента `Luminescence.SourcePicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** 2 варианта (`default` — диалог выбора источников, `mention` — быстрая вставка источника).
  - `header`: `.picker-search` (в `default` при `onQueryChange`, поиск по базам знаний и источникам) + опционально `modeTabs` и/или полоса pill-фильтров по тегам (`tagFilters`, `activeTag`, `onTagFilter`) в `.picker-header` (`.source-picker-tags` → `.publish-tag-bar` с `.publish-tag-pill.is-all` для «Все» и `.publish-tag-pill` в фирменных цветах `--tag-tint`/`--tag` для тегов). Теги работают исключительно как фильтр и метаданные на источниках — самостоятельной секции «Теги» в списке выбора нет.
  - `content`: `.source-picker-body` (`role="menu"`, `max-height: calc(var(--space-10) * 10)` = 400px, `overflow-y: auto`) → `lockedRows` (`PickerRow selection="locked"`), затем `sections` («Базы знаний», «Источники» — `Picker.Group` + `PickerRow selection="multi"` с `Tile size="md"` и `Checkbox decorative`). Переключатель «Вся библиотека» в пикере отсутствует (режим `#Вся библиотека` включается как снимаемый чип в `Composer`).
  - `footer`: в `default` — `.source-picker-foot` (`padding: var(--space-1.5) var(--space-2)`, `border-top: 1px solid var(--line)`, `footerNote` + `Button size="sm"` «Сбросить» / «Готово»); в `mention` — `.picker-kbd-foot`.
- **Токенная геометрия:**
  - Ширина: `var(--chat-panel-w)` (`380px`) в `default`; `var(--dialog-w)` (`360px`) в `mention`.
  - Строки (`PickerRow`): `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2.5)` (`10px`), `border-radius: var(--radius-sm)` (`6px`).
  - `leading`: строго **`Tile size="md"` (`24×24px`)** во всех строках (включая `lockedRows`, базы знаний, файловые `ext` и `mention`-режим).
- **Варианты:** `folder-sources`, `chat-sources`, `mention-list`.
- **Инварианты:** заблокированные строки (`is-locked`) не имеют hover-подсветки и `cursor: default`; наследованный выбор (`implied`) передаётся через `aria-checked="mixed"` и `Checkbox mixed`; кастомные `.mention-lead` запрещены.
