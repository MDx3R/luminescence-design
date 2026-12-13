# Dialog

> Каноническая спецификация компонента `Luminescence.Dialog`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

- **Назначение и структура:** модальные окна подтверждений, форм, настроек и публикаций (`.pop.dialog`, опционально `.dialog-modal` внутри `.dialog-backdrop` `z-index: 90`, `background: var(--backdrop)`).
  - **Шапка (`.dialog-hd` / `.publish-hd`):** опционально `IconButton size="sm"` (`arrow-left` для шага назад), блок `.publish-hd-main` (`<h2 class="dialog-title">` `--text-base` 16px `--weight-semibold` `--leading-ui` + опциональный `<p class="dialog-sub">` `--text-caption` 13px `--subtle`), `headerExtra`, опционально `IconButton size="sm"` (`close`, тултип «Закрыть · Esc»).
  - **Тело:** произвольный контент (`dialog-body` `--text-sm` 14px `--leading-normal` `--muted`, формы `Field`, `.dialog-upd-list`, `.dialog-split`).
  - **Подвал (`.dialog-ft` / `.publish-ft`):** `display: flex; align-items: center; justify-content: flex-end; gap: var(--space-2)`, верхний разделитель `border-top: 1px solid var(--line)`; содержит **стандартные кнопки** `Button` (`height: var(--row-h)` 36px, `border-radius: var(--radius-sm)` 6px — `quiet`/`line` + `fill`/`danger-fill`).
- **Шкала ширин по вариантам (`tokens.json`):**
  - `default` / `confirm`: `var(--dialog-w)` (`360px`), `padding: var(--space-4)` (`16px`), `gap: var(--space-3)` (`12px`).
  - `folder-settings`: `var(--sidebar-w)` (`280px`), `padding: 0; gap: 0` (по сути компактный поповер настроек папки с `.folder-settings-top` + `.folder-settings-body`).
  - `publish` / `update` / `create-agent`: `var(--modal-md-w)` (`480px`).
  - `source`: `var(--modal-lg-w)` (`560px`).
  - `wide`: `calc(var(--dialog-w) + var(--sidebar-w))` (`640px`), внутри `.dialog-split` (`var(--popover-w) 1fr`, `gap: var(--space-4)`).
  - `plans`: `var(--modal-wide-w)` (`1040px`), `padding: 0; gap: 0`.
- **Оболочка:** `background: var(--surface)`, `border: 1px solid var(--line-strong)`, `border-radius: var(--radius-lg)` (`12px`), `box-shadow: var(--shadow-palette)`, `max-height: calc(100vh - var(--space-8))`, `overflow-y: auto`.
- **Варианты (`variant`) и ARIA:** проп `variant` принимает `default`, `wide`, `folder-settings`, `publish`, `update`, `create-agent`, `plans`, `source` (шоты в `Dialog/preview.html`: `confirm` с `role="alertdialog"`, `folder-settings`, `agent-publish`, `agent-update`, `create-agent`, `source`, `plans`, `wide`). В модальном режиме всегда `aria-modal="true"`.
- **Инварианты:**
  - **Прямоугольные кнопки в модалках:** в `Dialog` используются строго стандартные прямоугольные кнопки `Button` (`height: var(--row-h)` 36px, `border-radius: var(--radius-sm)` 6px), **никогда `pill: true`**.
  - **Единые поверхности карточек:** `.publish-preview`, `.publish-klist`, `.dialog-upd-list` всегда имеют `background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg)`.
  - **Структура `agent-publish` и `agent-update`:**
    - `agent-publish`: `SegmentedControl` видимости (`По ссылке` / `В библиотеку`), компактная `.publish-preview` (только `Tile[lg]` + имя + описание), секция «Базы знаний и источники» (переключатель `Приложить знания`, `.publish-tag-bar` с pill-фильтрами тегов `.publish-tag-pill` в фирменных цветах `--tag-tint`/`--tag` и нейтральным `.publish-tag-pill.is-all` для «Все», скроллящийся `.publish-klist` из БЗ и конкретных источников с реальными `Checkbox` и тегом `#тег` в метаданных), поле «Примечание к версии», футер с `.publish-ft-note` + `.publish-ft-acts`.
    - `agent-update`: `.publish-banner` (цитата релиза с закруглённой левой полосой `::before` цвета `--accent`; для баннеров на страницах используется `.upd-callout`), простой список `.dialog-upd-list` из 3 строк без чекбоксов и breakdown («Инструкция» `Изменена`, «Права» `Изменены`, «Источники» `Обновлены`), футер с `.publish-ft-note` + прямоугольными кнопками.
  - Клик по `.dialog-backdrop` и `Esc` закрывают диалог.
- **Текущие расхождения (drifts):**
  1. `bundle.css:2049` vs `2261`: разделитель футера в `.dialog-ft` — `1px solid var(--line)`, а в `.publish-ft` — `1px solid var(--hover)`.
  2. `bundle.css:2008`: `.dialog-wide` использует `calc(var(--dialog-w) + var(--sidebar-w))` (640px) вместо выделенного токена.
  3. `bundle.js:2354` и `Dialog/preview.html:65–166`: вариант `folder-settings` по геометрии (`280px`, `padding: 0`, строки `.folder-settings-row` с `chevron-right` и `Switch`) является поповером-меню, а не модальным диалогом, и использует сырые `<button class="row folder-settings-row">` с самодельным `.folder-settings-lead` вместо `ListRow` + `Tile`.
  4. `bundle.css:2198–2201`: опасная строка `.folder-settings-row.row-danger:hover` подсвечивается `var(--danger-tint)`, тогда как в `Menu` (`.menu .row.is-danger:hover`) остаётся стандартный `var(--hover)`.
