# EditingIsland

> Каноническая спецификация компонента `Luminescence.EditingIsland`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

#### Назначение и инварианты
- Плавающая панель форматирования выделенного текста в редакторе, построенная строго поверх `Island`.
- Порядок групп слева направо (разделены `Island.Divider`):
  1. ИИ и обсуждение: «Быстрые действия ИИ» (`quick-actions` `18px`), «Комментарий» (`comment` `16px`).
  2. Блоки и стиль: «Вставить» (`plus`), «Стиль текста» (`Тт` + `chevron-down`).
  3. Инлайн-форматирование: `B` (bold), `I` (italic), `U` (underline), `S` (strike), `{}` (code).
  4. Списки: иконка `list` + `chevron-down`.
  5. Ссылки: `link`, `[1]` (ссылка на источник).
- Поддерживает опциональный слот `popover` для выпадающего меню стиля/списка/ИИ-действий.

#### Анатомия (слоты / DOM-структура)
```html
<div class="island" role="toolbar" aria-label="Форматирование выделенного текста">
  <!-- EditingIsland.Button -> button.island-btn[.is-bold|.is-italic|.is-underline|.is-strike|.is-code|.is-cite][.is-on] -->
  <!-- Island.Divider -->
  <!-- popover (опционально) -->
</div>
```

#### Геометрия и токены
- Оболочка: наследует `.island` (`padding: var(--space-1)` `4px`, `gap: var(--space-0.5)` `2px`, `border-radius: var(--radius-pill)`, `--surface`, `1px solid var(--line-strong)`, `--shadow-pop`).
- `EditingIsland.Button` (`.island-btn`): `height: var(--control-sm)` (`30px`), `min-width: var(--control-sm)` (`30px`), `padding: 0 var(--space-1.5)` (`0 6px`), `gap: var(--space-1)` (`4px`), `border-radius: var(--radius-pill)`, `--text-sm` (`14px`), `--ink`.
- Модификаторы форматов:
  - `.is-bold`: `--weight-bold` (`700`; сейчас в `bundle.css:2861` ошибочно `--weight-semibold` `600`).
  - `.is-italic`: `font-style: italic`.
  - `.is-underline`: `text-decoration: underline`.
  - `.is-strike`: `text-decoration: line-through`.
  - `.is-code`: `font-family: var(--font-mono)`, `--text-xs` (`12px`).
  - `.is-cite`: `color: var(--cite)` (`#1D4ED8`), `font-family: var(--font-mono)`, `--text-xs` (`12px`), `--weight-medium` (`500`).

#### Варианты и состояния
- Состояния `EditingIsland.Button`: `default`, `hover` (`--hover`), `active` (`.is-on`, `--hover`), `disabled`.
- Поддерживает тултипы (`tip`, `tipPos`, по умолчанию `"t"`).

#### Текущие расхождения с реализацией
1. **Несуществующий в `tokens.json` токен `--font-serif` (`bundle.css:4, 2865`):** `.island-btn.is-italic` ссылается на `var(--font-serif)`, который захардкожен в `bundle.css:4` (`--font-serif: Georgia, serif;`, рядом с `--font-math` на строке `5`) в обход `tokens.json` (в `type.families` объявлены только `sans` и `mono`). Требуется либо добавить `[NEW] type.families.serif` в `tokens.json`, либо убрать `var(--font-serif)` и использовать `Inter` italic / `STIX Two Text`.
2. **Неиспользованный токен `--weight-bold` (`bundle.css:2861`):** в `tokens.json` специально заведён токен `--weight-bold: 700` с описанием «Жирное начертание кнопки B (Bold) в панели форматирования», но `.island-btn.is-bold` использует `var(--weight-semibold)` (`600`).
3. **Различие `hover` и `active` (`.is-on`):** в `bundle.css:2856–2859` активный формат (`.is-on`) использует `var(--hover)`, а не `var(--selected)`, из-за чего включённый формат визуально неотличим от наведения.
