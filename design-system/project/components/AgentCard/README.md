# AgentCard

> Каноническая спецификация компонента `Luminescence.AgentCard`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Карточка агента в каталоге «Библиотека агентов».
- **Инварианты:**
  - Аватар агента в шапке — строго `Tile` (`size="lg"`, `36×36px`, `--radius-card` `10px`), зазор до текстового блока — `--space-3` (`12px`, шкала `README.md`).
  - Описание роли `.agent-role` всегда усекается до 2 строк (`-webkit-line-clamp: 2`), сохраняя ровную высоту карточек в сетке.
  - Если вся карточка кликабельна (`as="button"` или `onClick`), действие «Открыть →» рендерится как `<span>`, чтобы избежать вложенного `<button>`.
  - Все бейджи статуса («ваш», «новый») должны использовать единую pill-геометрию примитива `Chip`.

### 2. Анатомия (слоты)
- **Корень:** `<article class="agent-card">` или `<button class="agent-card">`.
- **Шапка (`.agent-top`):** `avatar` (`Tile` `lg`) + `.agent-id` (`.agent-name` + опц. `.agent-by` с автором и опц. `.agent-verified` `shield-check` `12px`) + опц. `badge` (`.chip.agent-badge`).
- **Роль (`.agent-role`, опц.):** `<p>` до 2 строк.
- **Мета-строка (`.agent-meta`):** `model` (опц. `.is-auto`) + `toolsCount` (`Icon` `pencil` `12px` + число) + `copiesCount` (`Icon` `copy` `12px` + число) + `freshBadge` + `.agent-go` («Открыть» + `arrow-right` `12px`, `margin-left: auto`).

### 3. Геометрия и токены
- **`.agent-card`:** `padding: var(--space-4)` (`16px`), `gap: var(--space-2.5)` (`10px`), `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`), `background: var(--surface)`, `transition: var(--duration-fast) var(--ease-standard)`. Hover: `box-shadow: var(--shadow-card)`.
- **`.agent-top`:** `gap: var(--space-3)` (`12px`); `.agent-id`: `gap: var(--space-0.5)` (`2px`).
- **`.agent-name`:** `font-size: var(--text-sm)` (`14px`), `font-weight: var(--weight-semibold)` (`600`), `line-height: var(--leading-ui)` (`1.4`).
- **`.agent-by` / `.agent-meta`:** `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `color: var(--subtle)`; `.agent-verified`: `color: var(--info)`.
- **`.agent-badge`:** `height: var(--status)` (`20px`), `padding: 0 var(--space-2)` (`8px`), `gap: var(--space-1)` (`4px`), `background: var(--csv-tint)`, `color: var(--csv)`; `.is-fresh`: `background: var(--info-tint)`, `color: var(--info)`.
- **`.agent-role`:** `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-relaxed)` (`1.6`), `color: var(--ink-body)`.
- **`.agent-meta`:** `gap: var(--space-3)` (`12px`); `.agent-meta-item.is-auto` и `.agent-go`: `color: var(--accent-ink)`.

### 4. Варианты и состояния
- Карточка с бейджем «ваш» (`badge`), официальный агент (`official`), новый агент (`freshBadge`), режим Auto (`isAuto`), статичная (`article`) / интерактивная (`button`), hover (`.is-hover`).

### 5. Текущие расхождения с реализацией
1. **Сломанный `freshBadge` (`bundle.js:4735`):** рендерится `<span className="agent-badge is-fresh lib-fresh-badge">` **без** класса `.chip`, поэтому у него отсутствуют `display: inline-flex`, `align-items: center`, `border-radius: var(--radius-pill)` (теряет форму пилюли).
2. **Нецелевые токены:**
   - `.agent-card:hover` (`bundle.css:4490`) использует `border-color: var(--scroll)` (токен скроллбара вместо `--line-control`).
   - `.agent-role` (`bundle.css:4534`) использует `min-height: var(--palette-row-h)` (`40px`), что не соответствует высоте 2 строк `16px × 1.6 = 51.2px` и семантически неверно.
3. **Утечка артбордных классов в `bundle.js:4705, 4735`:** классы `lib-official-badge` и `lib-fresh-badge` зашиты в библиотечный компонент.
4. **Неполный `AgentCard/preview.html`:** только 1 шот (`card`), не покрыты `hover`, `official`, `freshBadge`, `as="button"`.
