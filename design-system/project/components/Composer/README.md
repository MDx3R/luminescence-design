# Composer

> Каноническая спецификация компонента `Luminescence.Composer`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Единое поле ввода сообщений чата (на главной, в основном чате, в узкой правой панели чата папки `380px`). Поддерживает верхние контекстные полосы (работающие агенты, сводка и список правок файлов), ввод текста с инлайн-токенами `#источник` / `@агент`, и режим записи голоса.
- **Инварианты:**
  - Карточка ввода всегда на поверхности `--surface` с рамкой `1px solid var(--line-control)`, скруглением `--radius-xl` (`14px`) и тенью `--shadow-hairline`.
  - В компактном режиме (`.composer-compact`) тулбар `.composer-bar` **не переносится** (`flex-wrap: nowrap`), чип агента обрезается через `text-overflow: ellipsis`.
  - В режиме записи голоса (`recording`) поле ввода и нижний тулбар полностью заменяются однострочной полосой `.composer-rec`.
  - Семантика: `<label class="composer-field">` допустим **только** если внутри находится реальный `<textarea>`; для статичного предпросмотра `draft` (`<div>`) должен использоваться `<div>`, а не `<label>`.
  - Кнопки действий в полосе правок — компактные `Button` (`size="sm"` / pill, `26px`) и `IconButton` (`size="sm"`, `26px`); кнопка отправки — круглая `30×30px` (`--control-sm`, `--radius-pill`).

### 2. Анатомия (слоты)
- **Корень:** `.composer` (опционально `.composer-compact`).
- **Верхние полосы (`bands`, опц.):** один или несколько `.composer-band`, разделённых `border-bottom: 1px solid var(--line)`:
  - Строка работающего агента (`.row` / `button.row`): `Tile` (`size="xs"`, `18px`) + `.composer-who` (`.composer-nm` + `.composer-task`) + `StatusIndicator` (`status="working"`).
  - Свёрнутая/раскрытая сводка (`.composer-rsum`): кнопка `.composer-sum` (`Icon` `chevron-right` `12px` + стек плиток `.composer-faces` или точка ожидания + подпись) + справа `StatusIndicator` либо пара `Button` (`variant="quiet"/"fill"`, `size="sm"`).
  - Список изменённых файлов (`.composer-files`): строки `.row` → кнопка `.composer-frow` (`Icon` `file-text` `16px` + `.composer-frow-path` + `.composer-diff` с `+N`/`−N`) + `.composer-row-actions` (`IconButton` `size="sm"` `check`, `close`).
- **Полоса прикреплённых файлов (`attachments`, опц.):** `.composer-att-wrap` → `.composer-attachments` (горизонтальный однострочный скролл с кнопками-стрелками `.composer-att-nav.is-prev/is-next` при переполнении) с компактными карточками `.composer-att` (`height: var(--control-md)` `36px`, `padding: 0 var(--space-2) 0 var(--space-2.5)`, `max-width: var(--popover-w)` `240px`, фон `--surface`, рамка `1px solid var(--line)`, `--radius-md`) над `.composer-field`. Внутри в 1 ряд: `Tile[size="sm", ext]` (`20×20px`) + `.composer-att-name` (`--text-sm` `14px`, обрезка `ellipsis`) + кнопка удаления `.composer-att-x` (`24×24px`, `close` `14px`).
- **Поле ввода:** `.composer-field` → `<textarea>` (либо `.composer-mirror-wrap` с `.composer-mirror` + `.composer-mirror-ta` для подсветки токенов `.composer-tok.is-source` / `.is-agent`, либо `.composer-draft`).
- **Нижний тулбар (`.composer-bar`):**
  - `leftActions`: `IconButton` (`paperclip`); на главной (`home`) — чип выбора папки (`Без папки ▾`); при явном выборе `#Вся библиотека` — снимаемый чип-статус `Chip[variant="scope"]` («Вся библиотека ×»). Кнопка `SourcePicker` в композере не отображается.
  - `rightActions` (`.composer-right`, `margin-left: auto`): `.composer-chip` агента + `IconButton` (`mic`) + кнопка отправки `.composer-send` (`Icon` `send`). Выбор модели в композере отсутствует — модель настраивается в карточке агента или в «Настройках чата».
- **Режим записи (`.composer-rec`):** `IconButton` (`size="sm"`, `close`) + `.composer-wave` (SVG-волна) + `.composer-time` + `IconButton` (`size="sm"`, `check`, опц.) + `.composer-send` (`send`).

### 3. Геометрия и токены
- **Контейнер:** `width: 100%` (компактный: `width: var(--chat-panel-w)` = `380px`, `max-width: 100%`), `background: var(--surface)`, `border: 1px solid var(--line-control)`, `border-radius: var(--radius-xl)` (`14px`), `box-shadow: var(--shadow-hairline)`.
- **Полосы (`.composer-band`):** `padding: var(--space-1.5)` (`6px`), `gap: var(--space-2)` (`8px`), `border-bottom: 1px solid var(--line)`; `.row` / `.composer-rsum`: `min-height: var(--control-sm)` (`30px`), `padding: 0 var(--space-2)` (`8px`).
- **Поле (`.composer-field`):** `padding: var(--space-3) var(--space-4) var(--space-1)` (`12px 16px 4px`); `textarea`: `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-normal)` (`1.5`), `color: var(--ink)`, placeholder `var(--faint)`.
- **Инлайн-токены (`.composer-tok`):** `height: var(--tile-24)` (`24px`), `padding: 0 var(--space-2)` (`8px`), `border-radius: var(--radius-pill)`; `.is-source`: `--cite-tint`/`--cite`, `.is-agent`: `--accent-tint`/`--accent-ink`.
- **Тулбар (`.composer-bar`):** `padding: var(--space-1) var(--space-2) var(--space-2)` (`4px 8px 8px`), `gap: var(--space-1)` (`4px`), `min-height: calc(var(--control-sm) + var(--space-3))` (`42px`).
- **Чипы тулбара (`.composer-chip`):** `height: var(--control-sm)` (`30px`), `padding: 0 var(--space-2)` (`8px`), `gap: var(--space-1.5)` (`6px`), `border-radius: var(--radius-sm)` (`6px`), `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), hover `var(--hover)`.
- **Полоса правок (`composer-band`):** кнопка пакетного принятия подписывается как `Принять все` (в отличие от `Принять в файле` в `ReviewIsland`).
- **Отправка (`.composer-send`):** `width/height: var(--control-sm)` (`30px`), `border-radius: var(--radius-pill)`, `background: var(--ink)`, `color: var(--on-ink)`, `:disabled`: `background: var(--line-check)`.
- **Запись (`.composer-rec`):** `padding: var(--space-3) var(--space-2)` (`12px 8px`), `gap: var(--space-2)` (`8px`); `.composer-wave`: `height: var(--space-5)` (`20px`); `.composer-time`: `var(--text-xs)` (`12px`), `var(--subtle)`, `tabular-nums`.

### 4. Варианты и состояния
- `default` (чат), `home` (с чипом папки), `with-attachments` / `with-attachments-overflow` (с прикреплёнными файлами и горизонтальной прокруткой), `compact` (`380px`), `recording` (голосовой ввод).
- Полосы: `working-and-edits`, `two-working`, `many-agents` (свёрнуто/раскрыто), `edits-open`.
- Инлайн-токены: `source-selected` (`#`), `agent-mention` (`@`).
- Состояния: `sendDisabled`, hover на `.composer-chip` / `button.row`, раскрытие шеврона (`.composer-chev-open` — `rotate(90deg)`).

### 5. Текущие расхождения с реализацией
1. **Нарушение семантики HTML (`bundle.js:3538`):** `<label className="composer-field">` оборачивает `div.composer-draft`, когда передан `props.draft` (нет form control внутри `<label>`).
2. **Конфликт размеров на `.composer-send` (`bundle.js:3478, 3549`):** рендерится `IconButton` с `size: "sm"` (`.icon-btn-sm` `26×26px`), но `.composer-send` переопределяет размер на `30×30px` (`--control-sm`).
3. **Разнобой точки ожидания (`bundle.css:3983`):** `.composer-waitdot` имеет размер `var(--space-2)` (`8px`), тогда как в `FileEdits`/`Ask`/`Permission` — `6px` (`--space-1.5`), а в `StatusIndicator` — `7px` (`--dot-size`).
4. **Расхождение цветов diff-счётчиков (`bundle.css:4046-4051` vs `3091-3096`):** в `Composer` `.composer-diff-add/del` используют `--diff-add`/`--diff-del`, тогда как в `FileEdits` `.fe-stat.is-add/del` используют `--success`/`--danger`.
5. **Обход примитивов:** в `Composer/preview.html` спиннер рендерится сырым `<span className="spin">` вместо `StatusIndicator`; верхние полосы (`.composer-band`, `.composer-files`) не имеют структурированного API и собираются вручную в разметке.
6. **Сломанный hover у `.composer-send` (`bundle.css:635–639` vs `4103–4116`):** как и у `.comment-send`, `.icon-btn:hover` перебивает тёмный фон `--ink` на светлый `--hover` и цвет текста на `--ink`.
7. **Нецелевой токен `--focus-ring` в `.composer-faces .tile + .tile` (`bundle.css:3999`):** используется `var(--focus-ring)` (`2px`) как толщина кольца разделения стека плиток вместо `--border-accent` (`2px`, `[NEW]`).
