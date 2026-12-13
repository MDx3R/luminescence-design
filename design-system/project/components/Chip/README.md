# Chip

> Каноническая спецификация компонента `Luminescence.Chip`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Компактная пилюля-метка для области поиска (`scope`), упоминания `@агента` (`mention`), `#тега` (`tag`) и тарифного плана (`plan`).
- **Инварианты:**
  - Всегда однострочная (`white-space: nowrap`), `border-radius: var(--radius-pill)` (`999px`).
  - Кнопка удаления (`chip-close`) присутствует только при переданном `onClose` и имеет иконку `close` `10px`.

### 2. Анатомия
- `<span class="chip chip-{scope|mention|tag}">` (или `<span class="chip-plan [is-paid]">`):
  - `leading` (опционально: `Tile` `xs` или `Icon`)
  - `children` (текст метки)
  - `closeEl` (опционально: `<button type="button" class="chip-close">` → `<svg class="icon" width="10">`)

### 3. Геометрия и токены
| Вариант | `height` | `padding` (без `leading`/`close`) | `background` | `color` | Типографика |
|---|---|---|---|---|---|
| `scope` | `--tile-24` (`24px`; в `.palette`: `--seg-h` `26px`) | `0 var(--space-2)` (`0 8px`) | `--fill` (`#F0EEE7`) | `--ink` (`#43413E`) | `--text-sm` (`14px`) / `--weight-medium` (`500`) |
| `mention` | `--tile-24` (`24px`) | `0 var(--space-2)` (`0 8px`) | `--accent-tint` (`#E8E8FB`) | `--accent-ink` (`#4A4ACF`) | `--text-sm` (`14px`) / `--weight-medium` (`500`) |
| `tag` | `--tile-24` (`24px`) | `0 var(--space-2)` (`0 8px`) | `--tag-tint` (`#F1ECFD`) | `--tag` (`#6D28D9`) | `--text-sm` (`14px`) / `--weight-medium` (`500`) |
| `plan` | `--status` (`20px`) | `0 var(--space-2)` (`0 8px`) | `--fill` (`#F0EEE7`) | `--muted` (`#66645E`) | `--text-xs` (`12px`) / `--weight-medium` (`500`) / `--leading-none` (`1`) |
| `plan.is-paid` | `--status` (`20px`) | `0 var(--space-2)` (`0 8px`) | `--accent-tint` (`#E8E8FB`) | `--accent-ink` (`#4A4ACF`) | `--text-xs` (`12px`) / `--weight-medium` (`500`) / `--leading-none` (`1`) |

- **Модификаторы отступов:** `.chip.has-leading { padding-left: var(--space-1); }` (`4px`), `.chip.has-close { padding-right: var(--space-1); }` (`4px`). В ряду метаданных все строковые чипы (`scope`, `mention`, `tag`) имеют строго одинаковую высоту `24px` и поля `0 8px`.

- Общий `gap`: `--space-1.5` (`6px`).
- `.chip-close`: `width/height: var(--tile-18)` (`18px`), `border-radius: var(--radius-pill)`, `color: var(--subtle)` (`#75726B`), `background: transparent`.

### 4. Варианты и состояния
- **Варианты:** `variant`: `scope | mention | tag | plan`; `paid` (для `plan`); `onClose`.
- **Состояния:** `.chip-close` должен иметь `:hover` / `:active` / `:focus-visible`.

### 5. Текущие расхождения с реализацией
- `variant="plan"` не получает базовый класс `.chip` (объявлен отдельно на строке 5285 без `gap` и `white-space: nowrap`).
- Проп `tone` в `bundle.js` добавляет класс `tone-*`, но в `bundle.css` нет правил `.chip.tone-*`.
- У `.chip` не задан `line-height` (зависит от наследования).
- У `.chip-close` отсутствуют `:hover`, `:active`, `:focus-visible` в `bundle.css`.
- В `tokens.json` для `info-tint`/`info` указано «Фон чипа @агента», но `.chip-mention` использует `--accent-tint`/`--accent-ink`.
