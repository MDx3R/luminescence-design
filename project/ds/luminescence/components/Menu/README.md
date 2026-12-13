# Menu

> Каноническая спецификация компонента `Luminescence.Menu`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

- **Назначение и структура:** контекстные меню действий (ПКМ / «⋯»), меню аккаунта, оглавление документа (`TOC`) и вложенные подменю (`.menu-flyout`). Базируется на `.pop.menu` (`role="menu"` или `role="listbox"`).
  - Опциональная шапка: `header` или `account` (`.menu-account-head`: `Tile size="lg"` 36px + `.row-stack` имя/email + `Chip variant="plan"`, `padding: var(--space-2) var(--space-2) var(--space-2.5)`, `border-bottom: 1px solid var(--line)`, `margin-bottom: var(--space-1)`).
  - Список пунктов: `ListRow` (`role="menuitem"` или `role="option"`), `leading`: иконка 16px или `Tile`, `title` + опционально `sub`, `trailing`: `Kbd`, `check` 12px (`.picker-check`) или `chevron-right` 12px (для `.menu-sub`).
  - Разделители (`type: "divider"`): `.divider` (`margin: var(--space-1) 0`).
  - Группы (`type: "group"`): `.sidebar-section`.
  - Вложенное меню (`.menu-sub` → `.menu-flyout`): `position: absolute; top: 0; left: calc(100% + var(--space-1)); z-index: 60`.
- **Токенная геометрия:**
  - Ширина: `var(--sidebar-w)` (`280px`).
  - Внешний отступ: `padding: var(--menu-pad)` (`5px`), `gap: var(--space-0.5)` (`2px`).
  - Уровни оглавления: `tocLevel: 1` (`is-medium`), `tocLevel: 2` (`.menu-toc-h2`, `padding-left: var(--space-5)` 20px), `tocLevel: 3` (`.menu-toc-h3`, `padding-left: var(--space-8)` 32px).
  - Опасный пункт (`danger: true`): `.row.is-danger` — текст и иконка `var(--danger)` (`#C2410C`).
  - Активный пункт (`.menu .row.is-on`): фон `var(--selected)`, `.row-title` `font-weight: var(--weight-medium)`.
- **Варианты:** `commands`, `account`, `toc`, `attach` (`variant="wide"`, полная ширина композера `max-width: var(--column-w)`, однострочное пояснение `item.desc` + шорткат `item.kbd`; открывается **под** `Composer` на Главной и **над** `Composer` на экранах чата) (+ вложенные flyout-меню фильтра/сортировки).
- **Инварианты:** в одном меню не смешиваются чекбоксы и команды навигации; опасное действие («Удалить») всегда отделено сверху `.divider` и стоит последним.
- **Текущие расхождения (drifts):**
  1. `bundle.js:1530–1531`: заголовок группы в `Menu` использует `.sidebar-section` вместо `.picker-group`, хотя стили у них общие (`bundle.css:1251–1258`).
  2. `bundle.js:1544–1545`: `check` на выбранном пункте использует `.picker-check`, на который влияет баг специфичности `.row.is-on > .icon { color: var(--ink) }` (`bundle.css:1133`).
  3. `bundle.css:1196`: `Menu` использует `var(--menu-pad)` (`5px`), тогда как пикеры — `var(--space-1.5)` (`6px`); при этом в `AgentPicker variant="select"` оба класса `.menu` и `.picker-body` накладываются друг на друга.
