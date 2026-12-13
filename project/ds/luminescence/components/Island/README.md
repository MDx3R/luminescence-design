# Island

> Каноническая спецификация компонента `Luminescence.Island`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Базовый плавающий pill-островок контекста и быстрых действий поверх рабочей области документа или источника (например, контекст папки/источника, теги, выбор агента, «Ещё»).
- Всегда белая поверхность `--surface` с чёткой рамкой `--line-strong`, тенью `--shadow-pop` и формой пилюли `--radius-pill` (`999px`).
- Все вложенные `Button`, `IconButton` и `Island.Chip` наследуют `border-radius: var(--radius-pill)`.

#### Анатомия (слоты / DOM-структура)
```html
<div|span class="island" role="toolbar" aria-label="…">
  <!-- Island.Chip (button.island-chip[.is-tile][.is-strong][.is-ink][.is-on]) -->
  <!-- Island.Divider (span.divider-v) -->
  <!-- Island.Scope (span.island-scope), Island.Tag (span.island-tag) внутри Island.Chip -->
  <!-- IconButton[size="sm"] -->
</div|span>
```

#### Геометрия и токены
- Контейнер `.island`: `display: inline-flex`, `flex-wrap: wrap`, `align-items: center`, `gap: var(--space-0.5)` (`2px`), `width: max-content`, `max-width: 100%`, `padding: var(--space-1)` (`4px`), `border-radius: var(--radius-pill)` (`999px`), `border: 1px solid var(--line-strong)` (`#E3E1D8`), `background: var(--surface)` (`#FFFFFF`), `box-shadow: var(--shadow-pop)`, `--text-sm` (`14px`).
- `Island.Chip`: `height: calc(var(--tile-24) + var(--space-1))` (`28px`), `padding: 0 var(--space-2.5)` (`0 10px`), `gap: var(--space-1.5)` (`6px`), `border-radius: var(--radius-pill)`, `--text-sm` (`14px`), `--leading-ui` (`1.4`), `--ink`.
  - `.is-tile`: `padding-left: var(--menu-pad)` (`5px`) под `Tile[size="xs"]` (`18px`) или `Tile[size="sm"]` (`20px`).
  - `.is-strong`: `--weight-medium` (`500`).
  - `.is-ink`: `background: var(--ink)`, `color: var(--on-ink)`, `--weight-medium` (`500`).
- `Island.Divider` (`.island .divider-v`): `height: var(--icon-lg)` (`18px`), `margin: 0 var(--space-0.5)` (`0 2px`).
- `Island.Scope`: `color: var(--cite)` (`#1D4ED8`); `Island.Tag`: `color: var(--tag)` (`#6D28D9`).

#### Варианты и состояния
- Варианты: `folder` (статус-островок папки: папка | базы знаний + теги + оркестратор + переход в «Настройки папки», без дублирующих переключателей), `source` (базы знаний + теги | история + сохранить + «Ещё»).
- Состояния `Island.Chip`: `default`, `hover` / `active` (`.is-on`, `background: var(--hover)`), `ink` (тёмная акцентная кнопка), `disabled` (`opacity: 0.45`).

#### Текущие расхождения с реализацией
1. **Размер плитки в `Island/preview.html` vs `README.md`:** в `README.md:62` указано «Островок держит папку и агента на 20px» (`Tile[size="sm"]`), тогда как `Island/preview.html:48,63` и `ReviewIsland/preview.html:50,60,75` используют `Tile[size="xs"]` (`18px`).
2. **Высота `Island.Chip` (`bundle.css:2784`):** задана формулой `calc(var(--tile-24) + var(--space-1))` (`28px`), при том что рядом стоящие `IconButton[size="sm"]` имеют `26px` (`--seg-h`), а в `EditingIsland` кнопки `.island-btn` имеют `30px` (`--control-sm`) — отсутствует единая высота контролов внутри островка.
3. **Hover у `.island-chip.is-ink` (`bundle.css:2815–2817`):** цвет фона на hover остаётся `var(--ink)` без визуальной обратной связи.
