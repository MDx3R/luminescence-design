# ModelConfig

> Каноническая спецификация компонента `Luminescence.ModelConfig`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Блок настройки модели, глубины рассуждений, стратегии длинной истории и числовых параметров генерации (на листе агента — 2-колоночная раскладка, в правой боковой панели `340px` — 1-колоночная `.is-panel`).
- **Инварианты:**
  - Переключение режима Auto/вручную выполняется примитивом `Switch` внутри верхней карточки: при `auto: true` карточка оформлена AI-парой `--auto-surface` / `--auto-border`, при `auto: false` — нейтральной `--surface` / `--line` с кнопкой выбора модели.
  - Переключатели «Глубина рассуждений» и «Длинная история» — строго примитив `SegmentedControl` (`variant="text"`). При `auto: true` недоступные ручные опции переводятся в `disabled`.
  - Параметры генерации скрыты за раскрываемой кнопкой-дискложером `.model-config-disc` и рендерятся строго через примитив `Field` (`control="input"`, `type="number"`, `numeric: true`).
  - Кнопка «Сбросить по умолчанию» (`Button` `variant="quiet"`, `size="sm"`) отображается только при `paramsDirty: true`.

### 2. Анатомия (слоты)
- **Корень:** `.model-config` (опц. `.is-panel`).
- **Верхняя карточка:**
  - `auto: true` → `.model-auto-card`: `Tile` (`size="md"`, `tone="accent"`, `icon="quick-actions"`) + `.row-stack` (`.row-title.model-picker-auto` «Auto» + `.row-sub` `autoDesc`) + `Switch`.
  - `auto: false` → `.model-manual-card`: `button.model-select-btn` (`aria-haspopup="menu"`, `aria-expanded`) с `model.tile` + `.row-stack` (`model.name` + `Icon` `chevron-down` `12px`, `model.sub`) + `Switch`.
- **Сетка настроек (`.model-config-grid`, опц.):** две группы `.model-config-field` (`.model-config-label` + `SegmentedControl` `variant="text"`).
- **Параметры генерации (опц.):** `button.model-config-disc` (`aria-expanded`, `Icon` `chevron-right` `12px` + «Параметры генерации») → при `paramsOpen`: `.model-gen-grid` из `Field` (`number`) + опц. `.model-gen-actions` (`Button` `quiet`/`sm`).

### 3. Геометрия и токены
- **`.model-config`:** `width: 100%`, `max-width: var(--column-w)` (`720px`), `gap: var(--space-3)` (`12px`; в `.is-panel`: `var(--space-4)` = `16px`).
- **`.model-auto-card` / `.model-manual-card`:** `padding: var(--space-3)` (`12px`), `gap: var(--space-3)` (`12px`), `border-radius: var(--radius-lg)` (`12px`). Auto: `background: var(--auto-surface)`, `border: 1px solid var(--auto-border)`. Manual: `background: var(--surface)`, `border: 1px solid var(--line)`.
- **`.row-title` / `.row-sub`:** `var(--text-sm)` (`14px`) / `var(--weight-medium)` (`500`) / `var(--leading-ui)` (`1.4`) и `var(--text-xs)` (`12px`) / `var(--leading-snug)` (`1.35`) / `var(--subtle)`.
- **`.model-config-grid`:** `grid-template-columns: 1fr 1fr` (`.is-panel`: `1fr`), `gap: var(--space-4)` (`16px`). `.model-config-field`: `gap: var(--space-1.5)` (`6px`); `.model-config-label`: `var(--text-xs)` (`12px`), `var(--muted)`.
- **`.model-config-disc`:** `padding: 0 var(--space-1.5)` (`6px`), `gap: var(--space-1.5)` (`6px`), `border-radius: var(--radius-sm)` (`6px`), `font-size: var(--text-sm)` (`14px`), `color: var(--muted)`, hover `var(--hover)` / `var(--ink)`.
- **`.model-gen-grid`:** `grid-template-columns: repeat(3, minmax(0, 1fr))` (`.is-panel`: `1fr`), `gap: var(--space-3)` (`12px`).

### 4. Варианты и состояния
- `auto-on` (Auto включён, часть сегментов `disabled`), `manual` (выбрана конкретная модель), `params-open` (раскрыты 3 числовых поля параметров), `panel` (одноколоночная раскладка для правой панели `340px`).
- Дополнительно: `paramsDirty` (показ кнопки сброса), `model.expanded` (`aria-expanded` на селекторе модели).

### 5. Текущие расхождения с реализацией
1. **Нестандартная высота кнопки `.model-config-disc` (`bundle.css:1802`):** `height: calc(var(--tile-24) + var(--space-1))` (`28px`) — вне шкалы контролов (`--seg-h` `26px`, `--control-sm` `30px`).
2. **Разрыв стилей в `bundle.css`:** базовые стили `.model-config` лежат внутри секции `ModelPicker` (`1743-1865`), а `.model-gen-grid` и `.model-gen-actions` вынесены в конец файла (`5571-5582`).
3. **Обход примитива `Field` и доступность (`bundle.js:4980-5003`):** для сегмент-контролов используется `.model-config-field` с несвязанным `<span className="model-config-label">` (без `id` + `aria-labelledby` на `SegmentedControl`).
4. **Несогласованность иконки Auto с `ModelPicker` (`bundle.js:4924` vs `bundle.css:1634`):** в `ModelConfig` `quick-actions` сидит на плитке `tone="accent"` (`--accent-tint`), тогда как в `ModelPicker` (`.qa`) — на прозрачном фоне.
5. **Непокрытое состояние в `ModelConfig/preview.html`:** ветка `paramsDirty: true` + `onResetParams` («Сбросить по умолчанию») не представлена в шотах.
