# Panel

> Каноническая спецификация компонента `Luminescence.Panel`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Правая выдвижная/закреплённая панель двух канонических типов:
  1. **Настройки сущности (`default` / `is-settings`)** — ширина `--panel-w` (`340px`), фон `--surface` (`#FFFFFF`).
  2. **Чат по папке / агенту (`variant="chat"`)** — ширина `--chat-panel-w` (`380px`), фон `--bg` (`#FAF9F5`).
- **Инвариант шапки:** `Panel.Head` строго `--header-h` (`48px`), выровнена с `WorkspaceHeader` и `Sidebar.Head`.
- Встроенные подкомпоненты для предсказуемой структуры: `Panel.Head`, `Panel.Body`, `Panel.Messages`, `Panel.ChatSwitch`, `Panel.Orchestrator`, `Panel.Knowledge`.

#### Анатомия (слоты / DOM-структура)
```html
<aside class="panel [panel-chat] [app-panel] [is-settings]" aria-label="…">
  <!-- resizeHandle (опционально) -->
  <div class="panel-head">
    <!-- default: span.panel-title + headActions + IconButton[size="sm", icon="close"] -->
    <!-- chat: Panel.ChatSwitch + IconButton(swap) + wh-avatars-btn + IconButton(maximize-2) + IconButton(panel-right) -->
  </div>
  <!-- subhead (опционально): Panel.Orchestrator + Tabs -->
  <!-- Контент:
       - default: div.panel-body (scroll, gap: --space-4) -> ModelConfig / Panel.Knowledge / поля
       - chat: div.panel-messages (scroll, gap: --space-5) -> Message[compact][] + Composer -->
  <!-- footer / popovers (опционально) -->
</aside>
```

#### Геометрия и токены
- `default` (`.panel`): `width: var(--panel-w)` (`340px`), `background: var(--surface)` (`#FFFFFF`), `border-left: 1px solid var(--line)`.
- `variant="chat"` (`.panel-chat`): `width: var(--chat-panel-w)` (`380px`), `background: var(--bg)` (`#FAF9F5`); в standalone — `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`); в каркасе (`.app-panel.panel-chat`) — `border-left: 1px solid var(--line)`, остальные границы и радиус `0`.
- `Panel.Head`: `height: var(--header-h)` (`48px`), `padding: 0 var(--space-2.5) 0 var(--space-4)` (`0 10px 0 16px`), `gap: var(--space-2)` (`8px`), `border-bottom: 1px solid var(--line)` (`#E8E6DC`; сейчас в `bundle.css:2617` ошибочно `--hover`).
  - `.panel-title`: `--text-sm` (`14px`), `--weight-semibold` (`600`), `--leading-ui` (`1.4`), `--ink`.
- `Panel.Body`: `padding: var(--space-4)` (`16px`), `gap: var(--space-4)` (`16px`), `overflow-y: auto`.
- Вкладки `.panel > .tabs`: `padding: 0 var(--space-4)` (`0 16px`).
- `Panel.Messages`: `padding: var(--space-4) var(--space-4) var(--space-2)` (`16px 16px 8px`), `gap: var(--space-5)` (`20px`).
- `Panel.Orchestrator`: `padding: var(--space-3) var(--space-4)` (`12px 16px`), `gap: var(--space-3)` (`12px`); строка `.panel-orchestrator-row` — `gap: var(--space-3)` (`12px`, по шкале `README.md` для `Tile[size="lg"]` `36px`; сейчас в `bundle.css:2662` ошибочно `--space-2.5`). Плашка изменений `.panel-mod`: `padding: var(--space-2) var(--space-2) var(--space-2) var(--space-2.5)`, `border-radius: var(--radius-md)` (`8px`), `background: var(--wait-tint)`, `color: var(--wait-ink)`, `--text-xs` (`12px`).
- `Panel.ChatSwitch`: `height: var(--control-sm)` (`30px`), `padding: 0 var(--space-1.5)` (`0 6px`), `margin-left: calc(var(--space-1.5) * -1)` (`-6px`), `gap: var(--space-1.5)` (`6px`), `border-radius: var(--radius-sm)` (`6px`), `--text-sm` (`14px`), `--weight-semibold` (`600`).
- Композер внутри `.panel-chat > .composer`: `width: auto`, `margin: var(--space-2.5) var(--space-3) var(--space-3)` (`10px 12px 12px`).

#### Варианты и состояния
- Варианты: `default` (настройки чата/сущности), `variant="chat"` (боковой чат), `shell` (`.app-panel` для встраивания в `.app-shell`), кастомная ширина через проп `width` (переопределяет `--panel-w`).
- Состояния `Panel.ChatSwitch`: обычный заголовок (`--ink`, `600`) и `placeholder` (`.is-placeholder` — `--subtle`, `400`).
- Состояния `Panel.Orchestrator`: обычный и изменённый (`modifiedText` + кнопка `Вернуть`).

#### Текущие расхождения с реализацией
1. **Отсутствие `overflow-y: auto` у `.panel-messages` (`bundle.css:2643–2650`):** в отличие от `.panel-body` (`2633`), у `.panel-messages` не задан `overflow-y: auto`, что может ломать прокрутку длинной истории в `Panel[variant="chat"]`.
2. **Граница `.panel-head` (`bundle.css:2617`):** `border-bottom: 1px solid var(--hover)` вместо семантического `--line`.
3. **Зазор в `.panel-orchestrator-row` (`bundle.css:2662`):** при `Tile[size="lg"]` (`36px`, `Panel/preview.html:58`) используется `gap: var(--space-2.5)` (`10px`), тогда как по 4-ступенчатой шкале `README.md` для `tile-lg` положен `--space-3` (`12px`).
4. **Дублирование в `Panel/preview.html:105–111`:** кнопка переключения чата собрана сырым `<button class="panel-chat-switch">` вместо существующего `Panel.ChatSwitch`.
5. **Переопределение `--panel-w` при `variant="chat"` (`bundle.js:2929–2934`):** проп `width` всегда пишет `--panel-w`, игнорируя `--chat-panel-w`, из-за чего в режиме `variant="chat"` проп `width` не сработает.
6. **Чужой класс точки ожидания (`bundle.js:3032`):** `.panel-mod` в `Panel.Orchestrator` использует класс `fe-wait-dot` из `FileEdits` вместо `StatusIndicator[status="dot-wait"]`.
