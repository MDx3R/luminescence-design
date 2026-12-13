# WorkspaceHeader

> Каноническая спецификация компонента `Luminescence.WorkspaceHeader`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Единая верхняя шапка над рабочей областью документа, чата, источника или страницы агента.
- **Инвариант высоты:** строго `--header-h` (`48px`), совпадает с `Sidebar.Head` и `Panel.Head`.
- **Инвариант пути:** один линейный путь `Раздел / [иконка|плитка] Название [статус]`; отдельные хлебные крошки не заводятся.
- **Инвариант действий:** слева только кнопка переключения левой панели (`panel-left`); справа — переключатель вида (`SegmentedControl`, опционально), стек аватаров участников (опционально), до двух действий сущности и **последней** — кнопка правой панели (`panel-right`). Действия с содержимым текста здесь не дублируются.

#### Анатомия (слоты / DOM-структура)
```html
<header class="wh" aria-label="…">
  <!-- leading: IconButton (panel-left) -->
  <div class="wh-path">
    <span class="wh-scope">Раздел</span>
    <span class="wh-sep" aria-hidden="true">/</span>
    <span class="wh-name">
      <!-- Icon (16px) или Tile[size="xs"] -->
      <span class="wh-name-text">Название</span>
    </span>
    <!-- Опциональный один статус: span.wh-status[.is-done|.wh-wait] -->
  </div>
  <!-- avatars: button.wh-avatars-btn > span.wh-avatars > Tile[size="xs"][] -->
  <!-- actions: SegmentedControl?, IconButton[] (последний — panel-right) -->
</header>
```

#### Геометрия и токены
- Контейнер `.wh`: `width: 100%`, `height: var(--header-h)` (`48px`), `padding: 0 var(--space-2.5)` (`0 10px`), `gap: var(--space-1)` (`4px`), `background: var(--bg)` (`#FAF9F5`), `border-bottom: 1px solid var(--line)` (`#E8E6DC`; сейчас в `bundle.css:2507` ошибочно `--hover`).
- Путь `.wh-path`: `flex: 1 1 0`, `min-width: 0`, `gap: var(--space-1.5)` (`6px`), `margin-left: var(--space-1)` (`4px`), `--text-sm` (`14px`), `--leading-ui` (`1.4`), `--ink`.
  - `.wh-scope`: `color: var(--muted)` (`#66645E`).
  - `.wh-sep`: `color: var(--faint)` (`#A8A59B`).
  - `.wh-name`: `gap: var(--space-1.5)` (`6px`), `--weight-medium` (`500`), усечение `.wh-name-text` через `text-overflow: ellipsis`.
- Статус `.wh-status`: `color: var(--subtle)`; `.is-done` — `color: var(--success)` (`#256D47`); `.wh-wait` (плашка ожидания) — `height: var(--seg-h)` (`26px`), `padding: 0 var(--space-2.5)` (`0 10px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-pill)`, `background: var(--wait-tint)` (`#FCEFD6`), `color: var(--wait-ink)` (`#8A5A0B`), `--text-xs` (`12px`), `--weight-medium` (`500`).
- Стек аватаров `.wh-avatars-btn`: `padding: var(--space-1)` (`4px`), `border-radius: var(--radius-sm)` (`6px`), hover/active — `--hover`; перекрытие плиток `.wh-avatars .tile + .tile`: `margin-left: calc(-1 * var(--space-1))` (`-4px`), `box-shadow: 0 0 0 var(--focus-ring) var(--bg)`.
- Встроенный `.wh .seg button`: `width: var(--seg-h)` (`26px`), `flex: none`.

#### Варианты и состояния
- Варианты по сущности: документ папки (`SegmentedControl` вида + оглавление + чат папки), чат папки (аватары участников + настройки чата), чат без папки, источник (`Tile[size="xs"]` с первой буквой расширения: `P`, `D`, `X` и т.д.), агент (`Tile[size="xs"]` + «Ещё»).
- Состояния статуса сохранения:
  - **Сохранено (`.wh-status.is-done`):** зелёная иконка `check` `16px` (`--success`). Документы папки сохраняются автоматически, источники — явным нажатием на «Сохранить».
  - **Есть несохранённые правки (`.wh-status`):** приглушённая серая иконка `check` `16px` (`--subtle`).
  - **Ждёт вас:** плашка `.wh-wait` или `StatusIndicator[status="dot-wait"]`.

#### Текущие расхождения с реализацией
1. **Нижняя граница (`bundle.css:2507`):** используется `1px solid var(--hover)` (аналогично `.panel-head:2617`), хотя `--hover` — токен состояния наведения, а для разделителей панелей в `tokens.json` предназначен `--line` (`#E8E6DC`).
2. **Размер иконки в `.wh-name` (`WorkspaceHeader/preview.html:83,102,121,131,149`):** используются иконки `size: 18` при тексте `--text-sm` (`14px`), что противоречит правилу `README.md` («знак в паре с текстом на 2px крупнее кегля: иконка 16px и текст 14px»).
3. **`WorkspaceHeader/preview.html:49–63` не использует встроенные пропсы `scope`/`icon`/`title`/`status`:** собирает `makePath` вручную в `<span class="wh-path">`, дублируя разметку из `bundle.js:2855–2892`.
4. **Двойной способ показа статуса ожидания:** в `bundle.js:2869` и `bundle.css:5335` это пилюля `.wh-wait`, а в `WorkspaceHeader/preview.html:151–155` — голая точка `StatusIndicator[status="dot-wait"]` без подписи.
