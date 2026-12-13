# Icon

> Каноническая спецификация компонента `Luminescence.Icon`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Единый примитив отображения монохромных векторных иконок из `assets/Icons/*.svg` (сетка `24×24`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `stroke="currentColor"`).
- **Инварианты:**
  - Цвет всегда наследуется через `currentColor` (в покое `--muted`, на hover/active у родителя — `--ink`). Исключения с цветной заливкой (`fill: true`): только `logo-dot` и `quick-actions` (`--accent` / `--accent-glow`).
  - Толщина штриха подбирается строго по размеру иконки, чтобы оптическая толщина линии на экране оставалась ~`1.3px`.
  - В паре с текстом иконка на `2px` крупнее кегля (`16px` ↔ `14px`, `18px` ↔ `16px`); для `12px` используется `12px` (иконки `14px` в системе нет).

### 2. Анатомия
- **Без обёртки (default):** `<svg class="icon" viewBox="0 0 24 24" width="<px>" height="<px>" aria-hidden="true">` (или `role="img" aria-label="…"`).
- **С обёрткой (`wrapped`):** `<span class="ico-{sm|md|lg}">` → `<svg class="icon">`.

### 3. Геометрия и токены
| Размер | Токен размера | Толщина штриха (`stroke-width`) | Контейнер (`wrapped`) | Цвет по умолчанию |
|---|---|---|---|---|
| `xs` | `--icon-xs` (`10px`, `[NEW]` новый токен к добавлению) | `--stroke-10` (`3`) | — | `currentColor` |
| `sm` | `--icon-sm` (`12px`) | `--stroke-12` (`2.6`) | `.ico-sm` (`12×12px`) | `--muted` (`#66645E`) |
| `md` | `--icon-md` (`16px`) | `--stroke-16` (`1.95`) | `.ico-md` (`16×16px`) | `--muted` (`#66645E`) |
| `lg` | `--icon-lg` (`18px`) | `--stroke-18` (`1.75`) | `.ico-lg` (`18×18px`) | `--muted` (`#66645E`) |
| `xl` | `--icon-xl` (`26px`) | `--stroke-24` (`1.55`) | — | `currentColor` |

### 4. Варианты и состояния
- **Варианты:** `size`: `xs | sm | md | lg | xl`; `wrapped`: `boolean`; опциональный тултип (`tip`, `tipPos`).
- **Состояния:** неинтерактивный примитив, состояния управляются родительским контролом.

### 5. Текущие расхождения с реализацией
- В `bundle.js` `ICON_SIZE_PX` не содержит `xl` (хотя `--icon-xl` 26px есть в `tokens.json`).
- `ICON_WRAP_CLASS` поддерживает только `sm`/`md`/`lg`: при `wrapped` + `size="xs"` или `size="xl"` молча применяется `.ico-md` (`16px`). Кроме того, `.ico-*` в `bundle.css:105` используют `display: flex` вместо `inline-flex`.
- Нет токена `--icon-xs` (`10px`) в `tokens.json` (хотя `--stroke-10` существует) — предлагается добавить `[NEW]`.
- При `wrapped={true}` `ariaLabel`/`ariaHidden` не передаются в `renderIconSvg`, оставаясь на `<span>`.
