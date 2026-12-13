# Participants

> Каноническая спецификация компонента `Luminescence.Participants`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

> Базируется на универсальном контракте [`Picker`](../Picker/README.md) (`Luminescence.Picker` + `PickerRow` + `Picker.Group`).

- **Маппинг на Universal `Picker`:** поповер состава чата (`.pop.participants`, `role="dialog"`, `aria-label="В этом чате"`).
  - `header`: отсутствует (либо секция «Оркестратор» выступает закреплённым верхним блоком).
  - `content`:
    - Секция «Оркестратор»: заголовок `.participants-label` + `ListRow as="div"` (`Tile size="md"`, `name` с `is-medium`, `subtitle: meta`, `trailing`: `IconButton size="sm" icon="arrow-down-up"` «Сменить оркестратора»).
    - Секция «Участники» (при `members.length > 0` или `emptyMembersText`): `.divider` + `.participants-label` + список `ListRow as="div"` (`Tile size="md"`, `name` с `is-medium`, `subtitle: via`, `trailing`: `IconButton size="sm" icon="close"` «Убрать из чата») или `.picker-empty`.
  - `footer`: `.divider` + кнопка действия `.participants-invite` (`plus` 16px + «Позвать агента» + `Kbd` `@`).
- **Токенная геометрия:**
  - Текущая ширина: `calc(var(--sidebar-w) + var(--space-10))` (`320px`), целевая унификация — `var(--panel-w)` (`340px`).
  - Контейнер: `padding: var(--space-2)` (`8px`), `gap: var(--space-0.5)` (`2px`).
  - Строки `.participants .row`: `padding: var(--space-1.5) var(--space-2)` (`6px 8px`), `gap: var(--space-2.5)` (`10px`).
- **Варианты:** `with-members` (оркестратор + участники), `orchestrator-only` (только оркестратор + пригласить).
- **Инварианты:** строки участников не являются кнопками (`as="div"`), интерактивны только явные `IconButton` в `trailing` (сменить / убрать), чтобы избежать вложенных `<button>`.
- **Текущие расхождения (drifts):**
  1. `bundle.css:1479`: составная ширина `calc(var(--sidebar-w) + var(--space-10))` (320px) вместо токенной `var(--panel-w)`.
  2. `bundle.js:2642–2648` и `bundle.css:1499–1520`: кнопка «Позвать агента» свёрстана отдельным классом `.participants-invite` вместо `ListRow` внутри `.picker-foot.is-stack`.
  3. `bundle.css:1485–1491`: `.participants-label` дублирует `.picker-group`, но с другими паддингами (`6px 8px 2px` вместо `8px 8px 4px`) и добавленным `font-weight: var(--weight-medium)`.
  4. `bundle.css:1496–1498`: разделитель `.participants .divider` имеет горизонтальные поля `margin: var(--space-1.5) var(--space-1)`, ломая единый full-bleed ритм слота `footer`.
