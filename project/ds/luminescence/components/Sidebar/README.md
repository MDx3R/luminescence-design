# Sidebar

> Каноническая спецификация компонента `Luminescence.Sidebar`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Единая левая навигационная панель для всех трёх разделов: **Папка / Без папки**, **Источники**, **Мои агенты**.
- **Инвариант ширины:** строго `--sidebar-w` (`280px`) во всех разделах без исключений; в свёрнутом состоянии скрыта целиком.
- **Инвариант шапки:** строго `--header-h` (`48px`), заголовок во всех трёх шапках (`Sidebar.Head`, `WorkspaceHeader`, `Panel.Head`) — строго `--text-sm` (`14px`) / `--leading-ui` (`1.4`), выровнены по одной горизонтальной линии.
- **Единая горизонтальная сетка выравнивания (Alignment Grid):**
  - **Внешнее поле (outer gutter):** `--space-2` (`8px`) слева и справа у всех контейнеров с интерактивными строками/элементами (`.sidebar-banner`, `.sidebar-zones`, `.sidebar-seg-wrap`, `.sidebar-scroll` / `.sidebar-list`, `.sidebar-foot`). Hover-подложки строк и кнопок всегда начинаются и заканчиваются ровно на `8px` от краёв сайдбара.
  - **Внутренний отступ строки (inner inset):** `--space-2` (`8px`) слева и справа внутри `SidebarRow` (`ListRow`), `Sidebar.FolderButton`, `Sidebar.Banner`, `Sidebar.More`.
  - **Опорная вертикальная линия контента (content rail):** `8px + 8px = 16px` (`--space-4`) от левого края сайдбара. На этой линии строго выстраиваются:
    - плитка/иконка папки в `Sidebar.FolderButton` и статичный заголовок в `Sidebar.Head` (`Источники`, `Мои агенты`),
    - иконка/спиннер в `Sidebar.Banner`,
    - ведущие иконки `16px` (`--icon-md`) зон в `Sidebar.Zones`,
    - заголовок секции в `Sidebar.PaneHead`,
    - заголовки групп `Sidebar.Group`,
    - ведущие иконки `16px` (`--icon-md`) / плитки `20px` (`Tile[size="sm"]`) в `SidebarRow`,
    - ведущая иконка в `Sidebar.Footer`.
  - **Правая опорная сетка:** внешняя правая линия (`8px` / `--space-2`) — правый край hover-подложки `SidebarRow` и кнопок `IconButton` в `Sidebar.Head` / `Sidebar.PaneHead`; внутренняя правая линия контента (`16px` / `--space-4`) — правый край `meta`, `StatusIndicator` и `row-actions` внутри `SidebarRow` (`8px` внешнее поле + `8px` внутренний `padding-inline`).
- **Инвариант `SidebarRow`:** каждая строка списка и зоны в сайдбаре строится **строго на компоненте `ListRow` (`.row`)** без кастомных обёрток (`.picker-frow`, `.sidebar-irow`, `.src-src-row`, `.cp-irow`).
- **Жёсткое правило размещения `StatusIndicator`:** индикатор статуса (`working`, `waiting`, `new`, `error`, `paused`, `done`) **НИКОГДА не заменяет и не смещает `leading`-иконку/плитку** сущности. Он **ВСЕГДА** располагается в `trailing`-слоте `ListRow` (справа от заголовка, перед/вместо `meta`) и автоматически скрывается при `:hover` / `:focus-within`, уступая место `actions` (`pin` / `ellipsis`).

#### Анатомия (слоты / DOM-структура)
```html
<aside class="sidebar [app-sidebar]" aria-label="…">
  <!-- 1. Шапка (48px, flex: none) -->
  <div class="sidebar-head">
    <!-- Либо Sidebar.FolderButton (плитка + .sidebar-title + chevron-down),
         либо span.sidebar-title + 1–2 IconButton (search, settings, plus) -->
  </div>

  <!-- 2. Опциональный баннер активного процесса -->
  <button|div class="sidebar-banner">
    <!-- StatusIndicator (working) + span.sidebar-banner-text -->
  </button|div>

  <!-- 3. Опциональный блок зон (Папка: Агенты/Чаты/Документы; Источники: Базы знаний/Теги/Все источники) -->
  <div class="sidebar-zones" role="tablist">
    <!-- ListRow (min-height: --zone-h 40px, leading: Icon 16px, title) -->
  </div>

  <!-- 4. Разделитель (только между zones и paneHead) -->
  <hr class="divider" />

  <!-- 5. Опциональный SegmentedControl (Мои агенты: Все / Свои / Библиотека) -->
  <div class="sidebar-seg-wrap">
    <!-- SegmentedControl -->
  </div>

  <!-- 6. Заголовок активного списка (PaneHead, 36px) -->
  <div class="sidebar-pane-head">
    <span>Название зоны</span>
    <span class="sidebar-pane-actions"><!-- filter/sort + plus IconButton[size="sm"] --></span>
  </div>

  <!-- 7. Прокручиваемый список (flex: 1 1 0; min-height: 0; overflow-y: auto) -->
  <div class="sidebar-scroll sidebar-list">
    <div class="sidebar-group">Закреплённые</div>
    <!-- или button.sidebar-sec-btn (раскрываемая группа) -->
    <!-- SidebarRow = ListRow (leading: Icon 16px | Tile sm 20px, title, trailing: StatusIndicator?, meta?, actions: IconButton[size="sm"][]) -->
    <!-- Sidebar.More = ListRow[more] («Ещё N») -->
    <!-- Sidebar.Empty («Ничего не нашлось») -->
  </div>

  <!-- 8. Опциональный подвал (Мои агенты: «Библиотека агентов») -->
  <div class="sidebar-foot">
    <!-- ListRow -->
  </div>

  <!-- 9. Поповеры (FolderPicker, контекстное Menu) -->
</aside>
```

#### Геометрия и токены
- Контейнер: `width: var(--sidebar-w)` (`280px`), `background: var(--bg)` (`#FAF9F5`), в каркасе `border-right: 1px solid var(--line)`, `padding: 0 0 var(--space-2)` (`0 0 8px`), `gap: var(--space-1)` (`4px`).
- `Sidebar.Head`: `height: var(--header-h)` (`48px`), `padding: 0 var(--space-2) 0 var(--space-4)` (`0 8px 0 16px`), `gap: var(--space-2)` (`8px`).
  - `Sidebar.FolderButton`: `height: var(--row-h)` (`36px`), `margin-left: calc(-1 * var(--space-2))` (`-8px`), `padding: 0 var(--space-2)` (`0 8px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-sm)` (`6px`).
  - `.sidebar-title`: `--text-sm` (`14px`), `--weight-semibold` (`600`), `--leading-ui` (`1.4`), `--ink` (Примечание: в `tokens.json` для `ui-title` указано `16px`, см. расхождения).
- `Sidebar.Banner`: `margin: 0 var(--space-2)` (`0 8px`), `padding: var(--space-2)` (`8px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-md)` (`8px`), `background: var(--rail)` (`#F4F3EE`), `--text-sm` (`14px`), `--leading-ui` (`1.4`), `--ink`.
- `Sidebar.Zones`: `padding: 0 var(--space-2)` (`0 8px`), `gap: var(--space-0.5)` (`2px`); строки внутри — `ListRow` с `min-height: var(--zone-h)` (`40px`), `padding-inline: var(--space-2)` (`8px`).
- Разделитель `.sidebar .divider`: `margin: var(--space-1) 0` (`4px 0`), `1px solid var(--line)`.
- `Sidebar.PaneHead`: `height: var(--row-h)` (`36px`), `padding: 0 var(--space-2) 0 var(--space-4)` (`0 8px 0 16px`) снаружи списка (внутри `.sidebar-scroll`: `padding: 0 0 0 var(--space-2)`), `--text-sm` (`14px`), `--weight-semibold` (`600`), `--leading-ui` (`1.4`), `--ink`.
- `Sidebar.Group`: `padding: var(--space-2) var(--space-2) var(--space-1)` (`8px 8px 4px`; `:first-child` — `padding-top: var(--space-1)` `4px`), `--text-xs` (`12px`), `--weight-medium` (`500`), `--leading-snug` (`1.35`), цвет `--subtle` (`#75726B`).
- `SidebarRow` (`ListRow`): `min-height: var(--row-h)` (`36px`), `padding-inline: var(--inset, var(--space-2))` (`8px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-sm)` (`6px`), `--text-sm` (`14px`), `--leading-ui` (`1.4`). Вложенность подпапок задаётся локальными CSS-переменными компонента (не токены `tokens.json`): `--inset: calc(var(--space-2) + var(--level, 0) * var(--space-4))` (`+16px` на уровень; `--level` предлагается ввести взамен разрозненных `--indent`/`.cp-indent`).
- `Sidebar.Empty`: `padding: var(--space-6) var(--space-3)` (`24px 12px`), `--text-sm` (`14px`), `--leading-normal` (`1.5`), `--subtle`.
- `Sidebar.Footer` (`.sidebar-foot`): `padding: var(--space-1) var(--space-2) 0` (`4px 8px 0`), `margin-top: var(--space-1)` (`4px`), `border-top: 1px solid var(--line)`.

#### Варианты и состояния
- Варианты: `folder` (переключатель папки + баннер + зоны + список), `loose-chats` (переключатель «Без папки» + список без зон), `sources` (заголовок + 3 зоны + `PaneHead` с фильтром/сортировкой + список), `my-agents` (заголовок + `SegmentedControl` + сворачиваемые группы + `footer`).
- Состояния `SidebarRow`: `default`, `hover` (`--hover`, показываются `actions`, скрываются `meta` и `trailing` статус), `active` (`--selected`, `--ink`), `unread` (`.row-title.is-unread` — `--weight-semibold`), `renaming` (`.row-rename-input`, `height: var(--tile-24)` `24px`, `border: 1px solid var(--accent)`), `focus-visible` (`--focus-ring` `2px` `--accent`).

#### Текущие расхождения с реализацией
1. **Сломанная горизонтальная сетка в `bundle.css`:**
   - `.sidebar` в standalone (`bundle.css:2350, 2352`) имеет `padding: var(--space-2) 0` (`8px 0`, смещая `Sidebar.Head` вниз на `8px`) и `border-radius: var(--radius-md)`; `.app-sidebar` (`bundle.css:5045`) сбрасывает `padding-top`, но не сбрасывает `border-radius: 0`. Целевое правило: `padding: 0 0 var(--space-2)` везде и `border-radius: 0` на `.app-sidebar`.
   - `.sidebar-pane-head` (`bundle.css:2447`) имеет правый паддинг `var(--space-2.5)` (`10px`) вместо `var(--space-2)` (`8px`), а внутри `.sidebar-scroll` (`2454`) — `0 var(--space-0.5) 0 var(--space-2)` (`2px` + `8px` = `10px`), из-за чего кнопка `+` сдвинута на `2px` относительно кнопок в `Sidebar.Head`.
   - `.sidebar-scroll` (`bundle.css:5058`) дублирует `.sidebar-list` (`2410–2415`) и задаёт нижний паддинг `--space-4`, а в `Sidebar` (`bundle.js:2746`) вешаются оба класса одновременно.
   - `.row-more` в `.sidebar-list > .row-more` (`bundle.css:1189–1191`) имеет `margin-left: var(--space-6)` (`24px`) и `width: fit-content`, а `.sidebar-more` (`bundle.css:2465–2480`) — `width: 100%`, `padding: 0 var(--space-2)` (`8px`); при этом `Sidebar.More` (`bundle.js:2833`) рендерит `.row.sidebar-more`, смешивая два конфликтующих стиля.
2. **Недопустимый контраст `.sidebar-group` (`bundle.css:2460`):** цвет заголовков групп задан `var(--faint)` (`#A8A59B`, контраст 2.3:1), что прямо нарушает `tokens.json` и `README.md` («`--faint` только для плейсхолдеров и дат; текст не светлее `--subtle`»). Также отсутствует `font-weight: var(--weight-medium)` из типографического стиля `ui-meta`.
3. **Хаос в разметке строк сайдбара (главная претензия):**
   - `Sidebar/preview.html:107–134` оборачивает `ListRow` в `.picker-frow` и рендерит кастомные кнопки `.picker-pin` / `.picker-dots` вместо `ListRow.actions`, а в `Sidebar.Head` (`71–79`, `141–148`, `181–192`) не использует `Sidebar.FolderButton`.
   - `MyAgents.dc.html:106–108, 2063–2101` оборачивает `ListRow` в `.sidebar-irow`, сдвигает первый дочерний элемент через хак `.sidebar-irow > .row > :first-child { margin-left: ... }`, и кладёт кнопку `ellipsis` (`.more`) **снаружи** `ListRow`, а статус передаёт в `meta` вместо `trailing`.
   - `Sources.dc.html:1370–1385` вообще не использует `ListRow` для строк источников — рендерит `<button class="row src-src-row">` с внешней кнопкой `.src-row-act` и оборачивает иконки зон `16px` в `.ico-lg` (`18px`, `1419`), сбивая выравнивание.
   - `ChatPanel.dc.html:2209, 2226, 2235–2237, 2244–2255` (основной экран папки) использует кастомную обёртку `.cp-irow` поверх `ListRow` с внешними `<button class="pinx">`/`<button class="more">` (`12px`), оборачивает иконки зон `16px` в `.ico-lg` (`18px`), рендерит агентов с `Tile[size="xs"]` (`18px`) вместо `sm` (`20px`), задаёт вложенность через `<span class="cp-indent">` и инлайн-переименование через `.field-control` вместо `.row-rename-input`.
4. **Нарушение правила размещения и скрытия `StatusIndicator`:**
   - `Sources.dc.html:1375–1376` вставляет спиннер индексации и иконку ошибки **в `leading`-позицию** перед `.row-stack` (рядом/вместо иконки типа).
   - `Home.dc.html:289–294` передаёт `StatusIndicator` в `leading` у `ListRow` (хотя это список на главной, паттерн нарушает единое правило).
   - `bundle.css:1171–1181` при `:hover`/`:focus-within` скрывает только `.row-meta`, `.status:not(:first-child)` и `.spin`, но **не скрывает** `.status-done` (`bundle.js:829`) и `.status-dot` (`bundle.js:767`).
5. **Кегль `.sidebar-title`:** в `bundle.css:2388` уже используется целевой `--text-sm` (`14px`), но `tokens.json:487` (`ui-title`) и `README.md:45` всё ещё указывают `16px` (`--text-base`). **Обязательная правка:** обновить `ui-title` в `tokens.json` (`16px` → `14px`) и `README.md:45`, зафиксировав единый `14px` во всех трёх шапках (`Sidebar.Head`, `WorkspaceHeader`, `Panel.Head`).
6. **Сворачиваемая группа `Sidebar.Group` (`bundle.js:2808–2818` vs `bundle.css:5067–5076`):** `.sidebar-sec-btn` не имеет flex-выравнивания, `gap`, паддингов и типографики `.sidebar-group`, из-за чего `MyAgents.dc.html:121–125, 2283–2289` вынужден вкладывать `.sidebar-sec-btn` внутрь `.sidebar-group` и дописывать локальный `.ma-sec-btn`.
