# ListRow

> Каноническая спецификация компонента `Luminescence.ListRow`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Единый строковый примитив для всех списков, меню, пикеров и палитры команд.
- **Инварианты:**
  - **Единая слотовая архитектура:** `leading` (только иконка/плитка/контрол сущности — **никогда** `StatusIndicator`) → `body` (`row-title` или `row-stack`) → `meta` → `trailing` (`StatusIndicator` / `Kbd` / `Switch` / `check`) → `actions`.
  - **Скрытие метаданных и статуса при hover-действиях:** при наличии `.row-actions` на `:hover` / `.is-hover` / `:focus-within` появляются `.row-actions`, а `.row-meta` и **любой** `StatusIndicator` в `trailing` (`.status`, `.spin`, `.status-done`, `.status-dot`) автоматически скрываются (`display: none`) без скачка высоты строки (`36px`).
  - **Обрезка длинных имён:** `.row-title` и `.row-sub` всегда `flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`.
  - **Отступ от края строки/контента (не от иконки):** горизонтальный отступ `padding-inline: var(--inset, var(--space-2))` (где `--inset` — локальная CSS-переменная контейнера, не токен `tokens.json`) задаётся от края строки одинаково для строк с иконкой и без; для двухстрочных строк (`.row-stack`) обязателен вертикальный отступ `padding-block: var(--space-1.5)` (`6px`).
  - **Контракт `PickerRow` и `SidebarRow`:** в пикерах (`PickerRow`) запрещены `position: absolute` hover-кнопки поверх строки (только `.row-actions`) и обязателен `padding: var(--space-1.5) var(--space-2)` (`gap: var(--space-2.5)` для 2-строчных строк / `tile-md`); в сайдбаре (`SidebarRow`) `padding-inline: var(--space-2)` внутри внешнего отступа `8px` даёт единую опорную ось `16px` от края панели.
  - **Отсутствие вложенных `<button>`:** при переданном `actions` тег корня автоматически переключается с `<button>` на `<div>`.

### 2. Анатомия (слоты / DOM-структура)
```html
<button|div|a class="row [is-on|is-hover|is-focus|is-danger|is-locked|row-more]">
  <!-- 1. leading (flex: none): Icon 16px | Tile (xs/sm/md) | Checkbox | Radio -->
  <!-- 2. body (flex: 1; min-width: 0):
          Однострочный: <span class="row-title [is-unread|is-medium|is-scope|is-tag]">
          Двухстрочный: <span class="row-stack">
                          <span class="row-title">...</span>
                          <span class="row-sub">...</span>
                        </span> -->
  <!-- 3. meta (flex: none): <span class="row-meta"> (время, счётчик, шеврон) -->
  <!-- 4. trailing (flex: none): StatusIndicator | Kbd | Switch | check (.picker-check) -->
  <!-- 5. actions (flex: none, hidden until hover/focus-within): <span class="row-actions"> (IconButton sm) -->
</button|div|a>
```

### 3. Геометрия и токены
- **Базовая строка (`.row`):** `display: flex; align-items: center; gap: var(--space-2)` (`8px`), `width: 100%`, `min-height: var(--row-h)` (`36px`), `padding-inline: var(--inset, var(--space-2))` (`8px`), `border: 0`, `border-radius: var(--radius-sm)` (`6px`), `background: transparent`, `color: var(--subtle)` (`#75726B`), `font-size: var(--text-sm)` (`14px`), `text-align: left`.
- **Слоты:**
  - `.row-title`: `color: var(--ink)` (`#43413E`); модификаторы: `.is-unread` (`--weight-semibold` `600`), `.is-medium` (`--weight-medium` `500`), `.is-scope` (`--cite` `#1D4ED8`), `.is-tag` (`--tag` `#6D28D9`).
  - `.row-sub`: `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `color: var(--subtle)` (`#75726B`).
  - `.row-meta`: `font-size: var(--text-xs)` (`12px`), `color: var(--faint)` (`#A8A59B`).
  - `.row-actions`: `gap: var(--space-0.5)` (`2px`).
  - `.row.row-more`: `width: fit-content`, `padding: 0 var(--space-2.5)` (`0 10px`), `color: var(--subtle)`, `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`).
- **Контекстные адаптации высоты/зазора (по шкале `README.md`):**
  - `Sidebar` зоны (`.sidebar-zones .row`): `min-height: var(--zone-h)` (`40px`).
  - `Menu` (`.menu .row`): `min-height: var(--row-h)` (`36px`), `.is-on .row-title` → `--weight-medium`.
  - `CommandPalette` (`.palette-list .row`): `min-height: var(--palette-row-h)` (`40px`), `gap: var(--space-2.5)` (`10px`), `border-radius: var(--radius-md)` (`8px`), `.is-on` → `background: var(--fill)` (`#F0EEE7`).
  - `Participants` / `SourcePicker` / `ModelPicker` (двухстрочные строки с `tile-md`): `gap: var(--space-2.5)` (`10px`).

### 4. Варианты и состояния
- **Варианты:** `as`: `button | div | a`; однострочная / двухстрочная (`subtitle`); `danger` (`.is-danger`: текст и иконка `--danger` `#C2410C`); `locked` (`.is-locked`: `cursor: default`, без hover-фона); `more` (`.row-more`).
- **Состояния:**
  - Hover (`.is-hover` / `:hover`): `background: var(--hover)` (`#EFEDE6`).
  - Active / Selected (`.is-on`): `background: var(--selected)` (`#E8E6DC`), `color: var(--ink)`, `> .icon { color: var(--ink) }`. Если строка содержит встроенный контрол (`.cb`, `.switch`, `.radio`), фон `.is-on` сбрасывается в `transparent` (на hover — `--hover`).
  - Focus (`.is-focus` / `:focus-visible`): `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.

### 5. Текущие расхождения с реализацией
- У `.row` не задан `line-height: var(--leading-ui)` (`1.4`), несмотря на токен `ui-row` в `tokens.json`.
- Отсутствуют стили `:active` / `.is-pressed` и `:disabled` / `.is-disabled` в `bundle.css` (а при `as="div"` проп `disabled` вообще не применяется).
- `ListRow` в `bundle.js` не принимает пропы `focus` (для `.is-focus`) и `pressed` (для `.is-pressed`).
- При автоматическом переключении корня на `<div>` (когда есть `actions`) не добавляется клавиатурная фокусируемость (`tabIndex`) — строка теряет фокус при навигации с клавиатуры, если вызывающий код не добавил обёртку.
- У `.row-sub` нет `truncate` (при длинной второй строке текст переносится, нарушая фиксированную геометрию строки).
- В `bundle.css:1171–1181` используется легаси-селектор `.status:not(:first-child)` и **не скрываются** `.status-done` (`bundle.css:381`) и `.status-dot` (`bundle.css:5266`) при появлении `.row-actions`.
- В `FolderPicker` (`.picker-frow`, `bundle.css:1376–1431`) контракт `ListRow` нарушен: hover-кнопки `.picker-pin`/`.picker-dots` позиционируются `position: absolute` со сдвигом `padding-right`.
- В базовом `.row` (`bundle.css:1101`) не задан `padding-block` для `.row-stack`, из-за чего пикеры задают разрозненные паддинги (`bundle.css:1384, 1493, 1528, 1568, 1617`).
