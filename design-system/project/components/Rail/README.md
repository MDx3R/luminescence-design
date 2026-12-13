# Rail

> Каноническая спецификация компонента `Luminescence.Rail`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Постоянный вертикальный тулбар разделов слева (activity bar) фиксированной ширины `--rail-w` (`48px`).
- Всегда остаётся видимым при сворачивании `Sidebar`; повторный клик по активному разделу сворачивает/разворачивает `Sidebar`.
- Все кнопки разделов — `IconButton` размера `toolbar` (`--control-lg`: `34px`) с иконкой `--icon-lg` (`18px`) и тултипом справа (`tipPos="r"`).
- Индикатор ожидания HILT (`.rail-dot`) на кнопке «Папки» не теряется при свёрнутом сайдбаре и имеет обводку цветом `--rail` (`#F4F3EE`) для контраста (2.9:1 → разделение кольцом `--focus-ring`: `2px`).

#### Анатомия (слоты / DOM-структура)
```html
<nav class="rail [app-rail]" aria-label="Основные разделы">
  <div class="rail-brand">
    <span class="rail-logo" aria-hidden="true"></span>
  </div>
  <div class="rail-nav">
    <!-- Rail.Item -> IconButton[size="toolbar"] или span.rail-nav-btn > IconButton + span.rail-dot -->
  </div>
  <div class="rail-foot">
    <!-- Настройки (IconButton[size="toolbar"]), Аккаунт (IconButton + Tile[size="sm"].rail-avatar) -->
  </div>
</nav>
```

#### Геометрия и токены
- Ширина: `--rail-w` (`48px`), в каркасе (`shell: true`) `flex: 0 0 var(--rail-w)`, `height: 100%`, `border-right: 1px solid var(--line)`, `border-radius: 0`.
- Внутренние отступы: `padding: var(--space-2.5) 0` (`10px 0`) в `.app-rail`; вертикальный зазор между кнопками `gap: var(--space-1)` (`4px`).
- Фон: `--rail` (`#F4F3EE`).
- Логотип `.rail-brand`: `height: var(--control-lg)` (`34px`); точка `.rail-logo`: `var(--icon-sm)` × `var(--icon-sm)` (`12px`), `border-radius: var(--radius-pill)` (`999px`), `background: var(--accent)` (`#5B5BD6`), `box-shadow: var(--shadow-logo)`.
- Точка ожидания `.rail-dot`: `top/right: var(--space-1)` (`4px`), размер `--dot-size` (`7px`) — канонический токен уведомления, `border-radius: var(--radius-pill)`, `background: var(--wait)` (`#D97706`), `box-shadow: 0 0 0 var(--focus-ring) var(--rail)`.
- Аватар `.rail-avatar`: `Tile[size="sm"]` (`--status`: `20px`), `border-radius: var(--radius-pill)`, `background: var(--selected)`, `color: var(--muted)`.
- Поповер аккаунта `.rail-acct-pop`: `left: calc(var(--rail-w) - var(--space-1.5))`, `bottom: var(--space-2.5)`, `width: var(--popover-w)` (`240px`).

#### Варианты и состояния
- Режимы: `shell` (`.app-rail`, полная высота экрана, `border-radius: 0`, правая граница `--line`) и standalone (`.rail`, `border-radius: var(--radius-md)` `8px`).
- Состояния `Rail.Item`: `default`, `hover` (`--hover` / `--ink`), `active` (`--selected` / `--ink`, `aria-pressed="true"`), `focus` (`--focus-ring` `2px` `--accent`), `disabled`, `dot` (индикатор HILT `.rail-dot`).

#### Текущие расхождения с реализацией
1. **Размер `.rail-dot` (`bundle.css:2334–2335`):** задан `var(--space-1.5)` (`6px`), тогда как для точки статуса в `tokens.json` есть токен `--dot-size` (`7px`, используется в `.status-dot`).
2. **Расхождение DOM точки в `Rail/preview.html:62–67` vs `bundle.js:2679–2686`:** `Rail.Item` оборачивает кнопку в `<span class="rail-nav-btn">` и кладёт `.rail-dot` рядом с кнопкой, а `preview.html` вешает `.rail-nav-btn` прямо на `IconButton` и вкладывает `.rail-dot` внутрь кнопки (не используя `Rail.Item` вообще).
3. **Разные вертикальные паддинги (`bundle.css:2323` vs `5002`):** `.rail` имеет `padding: var(--space-2) 0` (`8px 0`), а `.app-rail` переопределяет на `var(--space-2.5) 0` (`10px 0`).
