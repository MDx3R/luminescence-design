# Message

> Каноническая спецификация компонента `Luminescence.Message`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Единый контейнер реплик в ленте чата: пользовательские сообщения (`role="user"`) и ответы ассистента (`role="assistant"`), включая трассировку шагов, делегирование субагентам, цитаты, решения по разрешениям, ошибки, источники, панель сведений о генерации и follow-up действия.
- **Инварианты:**
  - Реплика пользователя выровнена по правому краю (`align-self: flex-end`), ширина `fit-content`, `max-width` не превышает `80%` от `--column-w` (`576px`) или `85%` от `--chat-panel-w` (`323px`) в компактном режиме; исключение — `msg-answers` (`max-width: 100%`).
  - Реплика ассистента — вертикальный стек без внешней карточки (`max-width: var(--column-w)` = `720px`, `gap: var(--space-4)` = `16px`; в `compact` — `var(--space-2.5)` = `10px`).
  - Все действия под ответом — только `IconButton` (`size="sm"`, `26px`) в ряду `.msg-actions`.
  - Внутри кнопки источника `.msg-source` запрещено вкладывать интерактивный `<button class="cite-badge">` (нарушение HTML-валидности вложенных `<button>`).

### 2. Анатомия (слоты)
- **Реплика пользователя (`.msg.msg-user`):** опционально `.msg-quote` + текст/чипы (`Chip` `mention`/`tag`), либо список ответов `.msg-answers` (строки `.msg-ans`: `.msg-ans-q`, `.msg-ans-a`, `IconButton` `size="sm"` `pencil` в `.msg-ans-edit`).
- **Реплика ассистента (`.msg.msg-assistant`, опц. `.msg-compact`, `.msg-delegated`):**
  1. `head` (`.msg-head`): `Tile` (`size="sm"`, `20px`) + `<strong>` имя + `.msg-when` (модель/время).
  2. `trace` (`.msg-trace`): кнопка `.msg-trace-btn` (`StatusIndicator`/спиннер + `.msg-chev` `12px` + `.msg-trace-label` + `.msg-trace-meta` + `.msg-dots` из `.msg-kdot`) и раскрываемый `<ol class="msg-steps">` (элементы `.msg-step` с вертикальной линией `::before`, `.msg-kdot`, `.msg-step-txt` — заголовок/кнопка `.msg-step-btn`, `.msg-step-sub`, `<pre class="msg-step-detail">`, справа `.msg-step-dur`).
  3. `handoff` (`.msg-handoff`): карточка со строками `.row` (`Tile` `sm` + `.msg-handoff-txt` + `.msg-handoff-st` `.is-done`/`.is-busy`).
  4. `quote` (`blockquote.msg-quote`), `body` (`.msg-body`: `p`, `pre.msg-code`, `Citation`, `.msg-caret`).
  5. `decisionLines` (`.msg-dline`: `Icon` `check`/`close` `16px` + текст + `Button` `quiet`/`sm` «Вернуть»).
  6. `edits` (слот для `FileEdits`).
  7. `error` (`.msg-error-row`: текст + `Button` `quiet`/`sm` `.msg-error-retry`).
  8. `sources` (`.msg-sources`: чипы `.chip.msg-source` — индекс/плитка + `.msg-source-name` + `.msg-source-where`).
  9. `actions` (`.msg-actions`: ряд `IconButton` `size="sm"`).
  10. `generationInfo` (`.msg-info`: `.msg-info-head`, `.msg-info-kpis` 4 колонки, `.msg-info-split` 2 колонки с `.msg-info-bar` и `.msg-info-legend`).
  11. `followUps` (`.msg-tree`: элементы `.msg-fu` с уголком `.msg-elbow` + `.msg-book` или `.msg-fu-label` + `IconButton` сохранения).

### 3. Геометрия и токены
- **User bubble:** `padding: var(--space-3) var(--space-4)` (`12px 16px`), `border-radius: var(--radius-xl)` (`14px`), `background: var(--fill)`, `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-normal)` (`1.5`).
- **Answers card (`.msg-answers`):** `padding: var(--space-1.5)` (`6px`); `.msg-ans`: `padding: var(--space-1.5) var(--space-8) var(--space-1.5) var(--space-2)` (`6px 32px 6px 8px`), `border-radius: var(--radius-md)` (`8px`), hover `var(--selected)`.
- **Head (`.msg-head`):** `gap: var(--space-2)` (`8px`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`), `color: var(--subtle)`, имя `var(--ink)` / `var(--weight-semibold)`, время `var(--faint)`.
- **Trace (`.msg-trace`):** `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`), `background: var(--surface)`, `box-shadow: var(--shadow-hairline)`. `.msg-trace-btn`: `min-height: var(--palette-row-h)` (`40px`), `padding: 0 var(--space-3)` (`12px`), `font-size: var(--text-base)` (`16px`). `.msg-kdot`: `var(--tile-24)` (`24px`), `border-radius: var(--radius-pill)`, тона: `route` (`--fill`/`--muted`), `think` (`--accent-tint`/`--accent-ink`), `book` (`--cite-tint`/`--cite`), `web` (`--info-tint`/`--info`), `answer` (`--success-tint`/`--success`).
- **Code block (`.msg-code`):** `padding: var(--space-3) var(--space-4)` (`12px 16px`), `border: 1px solid var(--line)`, `border-radius: var(--radius-card)` (`10px`), `background: var(--surface)`, `font-family: var(--font-mono)`, `font-size: var(--text-mono)` (`15px`), `line-height: var(--leading-relaxed)` (`1.6`).
- **Sources (`.msg-source`):** `height: var(--seg-h)` (`26px`), `padding: 0 var(--space-2)` (`8px`), `border: 1px solid var(--line)`, `background: var(--surface)`, `font-size: var(--text-xs)` (`12px`).
- **Error row (`.msg-error-row`):** `padding: var(--space-1.5) var(--space-2.5)` (`6px 10px`), `border-radius: var(--radius-md)` (`8px`), `background: var(--danger-tint)`, `color: var(--danger)`, `font-size: var(--text-sm)` (`14px`).
- **Delegated (`.msg-delegated`):** `padding-left: var(--space-3)` (`12px`), `gap: var(--space-3)` (`12px`), `border-left: 2px solid var(--amber)` (сейчас `--focus-ring`).
- **Follow-up elbow (`.msg-elbow`):** `width/height: var(--space-3)` (`12px`), `border-left/bottom: var(--border-stroke) solid var(--line-control)` (`1.5px`), `border-bottom-left-radius: var(--radius-xs)` (`4px`).

### 4. Варианты и состояния
- `user`, `user-mentions`, `user-answers` (вкл. `skip`, `hover`).
- `writing` (спиннер в trace + `.msg-caret`), `ready`, `steps-open`, `handoff` (+ вложенный `delegated`), `error`, `compact` (`380px`), `permission-result`, `saving` / `saved` (followUps), `generation-info`.

### 5. Текущие расхождения с реализацией
1. **Невалидный HTML — вложенные `<button>` (`Message/preview.html:220, 226` + `bundle.js:3799`):** `.msg-source` рендерится как `<button>`, а внутри него передаётся `Citation mode="badge"`, который также является `<button>`! Индекс внутри кнопки источника должен быть неинтерактивным `<span>`.
2. **Сломанный объектный API `handoff` (`bundle.js:3709-3726` vs `bundle.css:3744-3757`):** `.msg-handoff` имеет `flex-direction: column`, ожидая строки `.row`, но объектная ветка `bundle.js` рендерит `tile`, `txt`, `status` напрямую в `.msg-handoff` без обёртки `.row`, ломая раскладку в колонку.
3. **Нецелевое использование токена `--focus-ring` (`bundle.css:3800, 5357`):** `--focus-ring` (`2px`) использован для толщины декоративной левой полосы `.msg-delegated` и `.msg-quote`.
4. **Сырой спиннер вместо `StatusIndicator` (`bundle.js:3629, 3640, 3831`):** в `trace` и `followUps` рендерится `<span className="spin">`.
5. **Нет API для `generationInfo`:** карточка `.msg-info` собирается вручную в JSX; в шоте `handoff` (`Message/preview.html:341`) проп `generationInfo` используется не по назначению — для вставки делегированного `Message`.
