# Panel

> Каноническая спецификация компонента `Luminescence.Panel`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Правая выдвижная/закреплённая панель чата по папке (`variant="chat"` / `folder-chat`) — ширина `--chat-panel-w` (`380px`), фон `--bg` (`#FAF9F5`).
- Правая боковая панель настроек чата (`chat-settings`) выведена из DS и экранов; для управления базами знаний на карточке агента используется подкомпонент `Panel.Knowledge`.
- **Инвариант шапки:** `Panel.Head` строго `--header-h` (`48px`), выровнена с `WorkspaceHeader` и `Sidebar.Head`.
- Встроенные подкомпоненты: `Panel.Head`, `Panel.Body`, `Panel.Messages`, `Panel.ChatSwitch`, `Panel.Knowledge`.

#### Анатомия (слоты / DOM-структура)
```html
<aside class="panel panel-chat [app-panel]" aria-label="…">
  <!-- resizeHandle (опционально) -->
  <div class="panel-head">
    <!-- Panel.ChatSwitch + IconButton(swap) + wh-avatars-btn + IconButton(maximize-2) + IconButton(panel-right) -->
  </div>
  <!-- Контент: div.panel-messages (scroll, gap: --space-5) -> Message[compact][] + Composer -->
  <!-- footer / popovers (опционально) -->
</aside>
```

#### Геометрия и токены
- `variant="chat"` (`.panel-chat`): `width: var(--chat-panel-w)` (`380px`), `background: var(--bg)` (`#FAF9F5`); в standalone — `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`); в каркасе (`.app-panel.panel-chat`) — `border-left: 1px solid var(--line)`, остальные границы и радиус `0`.
- `Panel.Head`: `height: var(--header-h)` (`48px`), `padding: 0 var(--space-2.5) 0 var(--space-4)` (`0 10px 0 16px`), `gap: var(--space-2)` (`8px`), `border-bottom: 1px solid var(--line)`.
  - `.panel-title`: `--text-sm` (`14px`), `--weight-semibold` (`600`), `--leading-ui` (`1.4`), `--ink`.
- `Panel.Messages`: `padding: var(--space-4) var(--space-4) var(--space-2)` (`16px 16px 8px`), `gap: var(--space-5)` (`20px`).
- `Panel.ChatSwitch`: `height: var(--control-sm)` (`30px`), `padding: 0 var(--space-1.5)` (`0 6px`), `margin-left: calc(var(--space-1.5) * -1)` (`-6px`), `gap: var(--space-1.5)` (`6px`), `border-radius: var(--radius-sm)` (`6px`), `--text-sm` (`14px`), `--weight-semibold` (`600`).
- Композер внутри `.panel-chat > .composer`: `width: auto`, `margin: var(--space-2.5) var(--space-3) var(--space-3)` (`10px 12px 12px`).

#### Варианты и состояния
- Варианты: `variant="chat"` (боковой чат, шот `folder-chat`), `shell` (`.app-panel` для встраивания в `.app-shell`).
- Состояния `Panel.ChatSwitch`: обычный заголовок (`--ink`, `600`) и `placeholder` (`.is-placeholder` — `--subtle`, `400`).
