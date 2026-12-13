# Picker

> Каноническая спецификация компонента `Luminescence.Picker`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

## 1. Universal `Picker` — базовый контракт

### 1.1. Единый неизменный Layout (Zero Adaptivity)

Пикер — это компактный всплывающий контейнер фиксированной токенной ширины. Его сетка **никогда не перестраивается адаптивно** и не меняет анатомию от типа сущности: любой пикер собирается из неизменного каркаса `.pop.picker` и трёх строго заданных слотов (`header`, `content`, `footer`).

- **Внешняя оболочка (`.pop.picker`):**
  - Фон: `var(--surface)` (`#FFFFFF`).
  - Граница: `1px solid var(--line-strong)` (`#E3E1D8`).
  - Радиус: `var(--radius-lg)` (`12px`).
  - Тень: `var(--shadow-pop)` (`0 8px 24px rgba(31,30,29,0.12)`); для модальной `CommandPalette` — `var(--shadow-palette)` (`0 24px 60px rgba(31,30,29,0.20)`).
  - Компоновка: `box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; --inset: var(--space-2)`.
  - Шкала фиксированных ширин (только из `tokens.json`, никаких `calc()` и адаптивных брейкпоинтов):
    - **Компактный пикер (стандарт):** `var(--sidebar-w)` (`280px`) — `FolderPicker`, `ModelPicker` (quick), `AgentPicker` (select), `IconPicker` (8 колонок × `30px` = `240px` + `padding: 6px` дают симметричный зазор `~4px`).
    - **Средний пикер (2-строчные карточки / описание / фильтры):** `var(--panel-w)` (`340px`) — `AgentPicker` (picker), `ModelPicker` (catalog), `Participants`.
    - **Расширенный пикер (источники + чекбоксы / mention):** `var(--chat-panel-w)` (`380px`) для `SourcePicker` (`default`), `var(--dialog-w)` (`360px`) для `mention`-режимов (`SourcePicker`, `AgentPicker`).
    - **Палитра команд:** фиксированная ширина `--palette-w` (`640px`, `[NEW]` новый токен к добавлению).
  - **Единый неизменный внешний padding слотов:** все три слота (`header`, `content`, `footer`) имеют **единый внешний отступ `padding: var(--space-1.5)` (`6px`)** от границ поповера; внутренние элементы (`PickerRow`, поисковая строка, панель кнопок) выравниваются по общей внутренней оси `padding-inline: var(--space-2)` (`8px`), так что иконка поиска, строки и футер совпадают по левому и правому краю (`14px` от рамки).
  - **Единый разделитель слотов:** `1px solid var(--line)` (`#E8E6DC`) на всю ширину контейнера (без инсетов и без подмены на `--fill`).

- **Слот `header` (опциональный, `flex: none`, `padding: var(--space-1.5)` `6px`, `border-bottom: 1px solid var(--line)`):**
  Допускает ровно три канонических наполнения:
  1. **Поисковая строка (`.picker-search`):** внутренняя строка `height: var(--row-h)` (`36px`, в `CommandPalette` — `var(--space-14)` `56px`), `padding: 0 var(--space-2)` (`8px`), `gap: var(--space-2)` (`8px`). Слева — иконка `search` (`--icon-md` 16px, цвет `--subtle`) или `IconButton size="sm"` (`arrow-left` для возврата). Поле `.picker-search-input`: `font-size: var(--text-sm)` (`14px`) в компактных пикерах и `var(--text-base)` (`16px`) в `CommandPalette`, цвет `--ink`, плейсхолдер `--faint`. Справа опционально `IconButton size="sm"` (`close`) при непустом запросе.
  2. **Featured-строка (например, `Auto` в `ModelPicker`):** рендерится как `PickerRow` внутри слота `header` (`padding: var(--space-1.5)`).
  3. **Панель вкладок / фильтров:** `SegmentedControl` или ряд pill-чипов (`.picker-chips`) с `gap: var(--space-1)` (`4px`) внутри слота `header` (`padding: var(--space-1.5)`).

- **Слот `content` (`.picker-body`, прокручиваемый список):**
  - Внешний отступ контейнера: **единый** `padding: var(--space-1.5)` (`6px`) со всех сторон (`display: flex; flex-direction: column; gap: var(--space-0.5)` `2px`).
  - Прокрутка: `overflow-y: auto`; ограничение высоты `--picker-max-h` (`252px`, опциональный `[NEW]`, сейчас `calc(var(--row-h) * 7)`) для обычных пикеров и `--source-picker-max-h` (`400px`, опциональный `[NEW]`, сейчас `calc(var(--space-10) * 10)`) для `SourcePicker`; тонкий скроллбар `--scrollbar-w` (`6px`), бегунок `--scroll`, дорожка `transparent`.
  - **Заголовок группы (`.picker-group`):** `padding: var(--space-2) var(--space-2) var(--space-1)` (`8px 8px 4px`), `font-size: var(--text-xs)` (`12px`), `font-weight: var(--weight-medium)` (`500`), `line-height: var(--leading-snug)` (`1.35`), цвет строго **`var(--subtle)`** (`#75726B` — по `README.md:123` текст не светлее `--subtle`).
  - **Разделитель внутри контента:** `.divider` (`height: 1px; background: var(--line); margin: var(--space-1) 0`).
  - **Пустое состояние (`.picker-empty`):** `padding: var(--space-2.5) var(--space-2)` (`10px 8px`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`), цвет `var(--subtle)`.

- **Слот `footer` (опциональный, `flex: none`, `padding: var(--space-1.5)` `6px`, `border-top: 1px solid var(--line)`):**
  1. **Стек строк действий (`.picker-foot.is-stack`):** `flex-direction: column; align-items: stretch; gap: var(--space-0.5)` (`2px`) — содержит 1–2 однострочных `ListRow` / `PickerRow` (`min-height: var(--row-h)` 36px).
  2. **Панель кнопок (`.picker-foot`):** `display: flex; align-items: center; gap: var(--space-2)` (`8px`), внутренняя ось выравнивания `padding-inline: var(--space-2)` (`8px`) — слева опциональный статус (`.source-picker-foot-note`, `--text-xs`, `--subtle`), справа `Button size="sm"` (`quiet` / `fill`).
  3. **Клавиатурные подсказки (`.picker-kbd-foot`):** `display: flex; align-items: center; gap: var(--space-2)`, `padding-inline: var(--space-2)` (`8px`), `font-size: var(--text-xs)` (`12px`), цвет `--subtle`, клавиши через `Kbd` или `<b>` цвета `--muted` (`--weight-semibold`).

---

### 1.2. Строгий контракт `PickerRow` (строго на базе `ListRow`)

Каждая интерактивная или информационная строка внутри `Picker` строится **исключительно на `ListRow` (`.row`)** и имеет три слота:

| Слот | Содержимое | Геометрия и токены |
|---|---|---|
| `leading` | **`Tile size="md"` (`--tile-24` 24×24px, `--radius-sm`, иконка `16px`)** — единый и единственный допустимый размер плитки во всех пикерах (`FolderPicker`, `AgentPicker`, `SourcePicker`, `ModelPicker`, `Participants`, как в `ModelPicker`). Для строк действий в футере — `Icon` (`--icon-md` 16px). | `flex: none`; вертикальное выравнивание по центру строки (`align-items: center`) |
| `body` | Однострочный `.row-title` **или** двухстрочный `.row-stack` (`.row-title` + `.row-sub`) | `flex: 1; min-width: 0`. `.row-title`: `--text-sm` (14px), `--leading-ui` (1.4), `--ink`, `ellipsis`. `.row-sub`: `--text-xs` (12px), `--leading-snug` (1.35), `--subtle` |
| `trailing` | Маркер выбора `check` (`--icon-sm` 12px, `--accent`), `Checkbox`, `Switch`, `IconButton size="sm"`, `Kbd`, `meta` (`--text-xs`, `--faint`/`--subtle`) или `tag` | `flex: none`; при hover-действиях (`.row-actions`) мета/статус скрываются |

**Единая геометрия `PickerRow`:**
- **Однострочная строка:** `min-height: var(--row-h)` (`36px`), `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-sm)` (`6px`).
- **Двухстрочная строка (с `.row-stack` и/или `Tile size="md"` 24px):** `min-height: var(--row-h)` (`36px`), **`padding: var(--space-1.5) var(--space-2)` (`6px 8px`)**, `gap: var(--space-2.5)` (`10px` — строго по 4-ступенчатой шкале `README.md`), `border-radius: var(--radius-sm)` (`6px` для всех пикеров и меню; `var(--radius-md)` `8px` — исключительно для `CommandPalette`).
- **Состояния:** покой `transparent`, hover `var(--hover)`, выбранная — строго `var(--selected)` для всех пикеров и меню (`var(--fill)` исключительно для `CommandPalette`), фокус `outline: var(--focus-ring) solid var(--accent); outline-offset: var(--focus-ring)`.

#### Инвариант отступов `PickerRow`: от края строки/контента, НИКОГДА от иконки

> **Критическое правило (разбор бага в `AgentPicker` vs эталон `ModelPicker`):**
> Вертикальный и горизонтальный `padding` строки `PickerRow` **обязан** задаваться от внешнего края самой строки `.row` вокруг её полного контента (включая многострочный `.row-stack`), т.е. `padding: var(--space-1.5) var(--space-2)` (`6px 8px`). **Запрещено** полагаться только на `min-height: var(--row-h)` (`36px`) при `padding-block: 0`.
>
> **Почему возникает баг в первых двух вариантах `AgentPicker` (`folder-orchestrator`, `chat-orchestrator`):**
> 1. Базовый `.row` (`bundle.css:1094–1101`) задаёт только `min-height: var(--row-h)` (`36px`) и `padding-inline: var(--inset, var(--space-2))`, оставляя `padding-block: 0`.
> 2. В `AgentPicker` (`bundle.js:1790–1818`) двухстрочные строки с `Tile size="md"` (24px) и `.row-stack` (`.row-title` 19.6px + `.row-sub` 16.2px ≈ 36px) рендерятся напрямую в `.picker-body` **без** правила `padding-block`.
> 3. В результате высота строки сжимается до высоты текста (~36px), и фон выделения `.row.is-on` прилипает вплотную к верхнему и нижнему краю текста (0px воздуха), тогда как вокруг 24px-плитки визуально образуются пустые поля по 6px — создаётся дефект «отступ посчитан от иконки, а не от края строки/контента», а соседние строки и 3-строчные описания («Методолог») слипаются без вертикального зазора.
> 4. В `ModelPicker` (`bundle.css:1616–1619`) это сделано правильно: `.model-picker-list .row { padding: var(--space-1.5) var(--space-2); gap: var(--space-2.5); }`, поэтому рамка выделения всегда даёт ровно `6px` воздуха сверху и снизу от всего текстового блока.
> 5. **Сопутствующий баг специфичности (`bundle.css:1133` vs `1350`):** правило `.row.is-on > .icon { color: var(--ink); }` (специфичность `0,3,0`) перебивает `.picker-check { color: var(--accent); }` (`0,1,0`), потому что `renderIconSvg("check", 12, { className: "picker-check" })` ставит оба класса на `<svg>`. Из-за этого галочка выбранного пункта в `AgentPicker` и `ModelPicker` рендерится тёмно-серой (`--ink`) вместо фирменного `--accent`.
