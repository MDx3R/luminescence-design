# SourcePicker

> Каноническая спецификация компонента `Luminescence.SourcePicker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** 2 варианта (`default` — диалог выбора источников, `mention` — быстрая вставка источника).
  - `header`: `.picker-search` (в `default` при `onQueryChange`) + опционально `modeTabs` (`SegmentedControl`: «Вся библиотека» / «Выбранные») в `.picker-header`.
  - `content`: `.source-picker-body` (`role="menu"`, `max-height: calc(var(--space-10) * 10)` = 400px, `overflow-y: auto`) → `lockedRows` (`PickerRow selection="locked"`), full-bleed `.divider` + `allRow` (`PickerRow selection="single"` с `Tile size="md" tone="neutral" icon="layers"`), затем `sections` (`Picker.Group` + `PickerRow selection="multi"` с `Tile size="md"` и `Checkbox decorative`).
  - `footer`: в `default` — `.source-picker-foot` (`padding: var(--space-1.5) var(--space-2)`, `border-top: 1px solid var(--line)`, `footerNote` + `Button size="sm"` «Сбросить» / «Готово»); в `mention` — `.picker-kbd-foot`.
- **Токенная геометрия:**
  - Ширина: `var(--chat-panel-w)` (`380px`) в `default`; `var(--dialog-w)` (`360px`) в `mention`.
  - Строки (`PickerRow`): `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2.5)` (`10px`), `border-radius: var(--radius-sm)` (`6px`).
  - `leading`: строго **`Tile size="md"` (`24×24px`)** во всех строках (включая `lockedRows`, `allRow`, файловые `ext` и `mention`-режим).
- **Варианты:** `folder-sources`, `chat-sources` (с `modeTabs`), `mention-list`.
- **Инварианты:** заблокированные строки (`is-locked`) не имеют hover-подсветки и `cursor: default`; наследованный выбор (`implied`) передаётся через `aria-checked="mixed"` и `Checkbox mixed`; кастомные `.mention-lead` запрещены.
