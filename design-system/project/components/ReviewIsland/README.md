# ReviewIsland

> Каноническая спецификация компонента `Luminescence.ReviewIsland`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Плавающий островок разбора AI-правок в документе, построенный поверх `Island`.
- Закрывает 4 фиксированных сценария (`mode`):
  1. `reviewing` — сквозной разбор правок по файлу (агент/файл | навигация `‹ 1 из N ›` + режим «без пометок» `eye`/`eye-off` | `Отклонить в файле` + `Принять в файле`).
  2. `file-checked` — все правки в файле разобраны (агент/файл | `✓ Файл проверен` | `Следующий файл →`).
  3. `above-edit` — компактный островок над конкретной правкой (только `✓ Принять` и `✕ Отклонить`).
  4. `suggested-edit` — островок над предложенной правкой агента (агент | опционально `Повторить` + `✓ Принять` + `✕ Отклонить`).
- Кнопки принятия/отклонения имеют семантический цвет иконки: `.is-accept` (`--success` `#256D47`) и `.is-reject` (`--diff-del` `#A61E1E`).
- Пакетные текстовые действия («Отклонить в файле» / «Принять в файле») — строго компактные pill-кнопки (`--radius-pill`).

#### Анатомия (слоты / DOM-структура)
```html
<!-- mode="reviewing" (по умолчанию) -->
<div|span class="island" role="toolbar" aria-label="Разбор правок">
  <button class="island-chip is-tile is-strong"><!-- tile + name + chevron-down? --></button>
  <span class="divider-v" aria-hidden="true"></span>
  <!-- IconButton[size="sm", chevron-left] -->
  <span class="island-count">1 из 3</span>
  <!-- IconButton[size="sm", chevron-right], IconButton[size="sm", eye|eye-off] -->
  <span class="divider-v" aria-hidden="true"></span>
  <!-- Button[variant="quiet", size="sm", pill] "Отклонить в файле" -->
  <!-- Button[variant="fill", size="sm", pill] "Принять в файле" -->
</div|span>
```
- `mode="file-checked"`: `Island.Chip` (агент) | `Island.Divider` | `<span class="island-done">` (`check` 16px + текст) | `Island.Divider` | `Island.Chip[ink]` («Следующий файл» + `arrow-right`).
- `mode="above-edit"`: `IconButton[size="sm"].is-accept` + `IconButton[size="sm"].is-reject`.
- `mode="suggested-edit"`: `Island.Chip` (агент) | `Island.Divider` | `IconButton[size="sm", refresh-cw]?` + `.is-accept` + `.is-reject`.

#### Геометрия и токены
- Оболочка: наследует `.island`.
- Счётчик `.island-count`: `min-width: calc(var(--space-10) + var(--space-1))` (`44px`), `text-align: center`, `font-variant-numeric: tabular-nums`, `color: var(--muted)` (`#66645E`), `--text-sm` (`14px`).
- Статус завершения `.island-done`: `gap: var(--space-1.5)` (`6px`), `padding: 0 var(--space-2)` (`0 8px`), `color: var(--success)` (`#256D47`), `--weight-medium` (`500`), `--text-sm` (`14px`).
- Кнопки действий: `IconButton[size="sm"]` (`--seg-h`: `26px`, `border-radius: var(--radius-pill)`), `.is-accept` (`--success`), `.is-reject` (`--diff-del`).
- Кнопка «Отклонить в файле»: `Button[variant="quiet", size="sm", pill]` (`height: var(--seg-h)` `26px`, `border-radius: var(--radius-pill)`).

#### Варианты и состояния
- Режимы: `reviewing`, `file-checked`, `above-edit`, `suggested-edit`.
- Состояние `cleanView` в `reviewing`: переключает иконку `eye` ↔ `eye-off`, `active` и `aria-pressed="true"|"false"`.

#### Текущие расхождения с реализацией
1. **Неканонический размер иконки `arrow-right` (`bundle.js:3377`):** в `mode="file-checked"` рендерится `renderIconSvg("arrow-right", 14)` (`14px`), хотя в `README.md:60` и `tokens.json` прямо указано: «иконки 14px в системе нет» (каноническая шкала: `12px` / `16px` / `18px`).
2. **Несогласованная высота парных кнопок в `mode="reviewing"` (`bundle.js:3423–3428`):** «Отклонить все» — `Button[size="sm", pill]` высотой `26px` (`--seg-h`), а рядом «Принять все» — `IslandChip[ink]` высотой `28px` (`calc(var(--tile-24) + var(--space-1))`). Обе кнопки должны быть одной высоты (`--seg-h`: `26px`, т.е. `Button[variant="fill", size="sm", pill]`).
3. **Лишний `IslandDivider` при пустом `p.agent` (`bundle.js:3320, 3365, 3394`):** если проп `agent` не передан, `IslandDivider` всё равно рендерится первым элементом островка.
