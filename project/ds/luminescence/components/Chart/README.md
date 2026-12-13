# Chart

> Каноническая спецификация компонента `Luminescence.Chart`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Набор аналитических карточек и диаграмм для «Профиля» и статистики «Библиотеки агентов»: KPI-карточки со спарклайнами, линейные графики с несколькими сериями, горизонтальные полосы распределения (в т.ч. составные split-полосы для Auto), полоса исходов запусков агентов и таблица фактов.
- **Инварианты:**
  - Все карточки на поверхности `--surface` с рамкой `1px solid var(--line)` и скруглением `--radius-lg` (`12px`).
  - Цвета серий берутся **исключительно** из палитры `--chart-1`..`--chart-8`, `--chart-deep`, `--chart-tint`, `--chart-danger` (а «Другие» — нейтральный `--line-check`).
  - Все числовые значения используют `font-variant-numeric: tabular-nums`.
  - Переключатель периода в заголовке секции `.chart-hcap` — строго примитив `SegmentedControl` (`variant="text"`).

### 2. Анатомия (слоты)
- **`Chart` (`.chart-stack`):** вертикальный контейнер с раскладками `.chart-kpis`, `.chart-pair`, `.chart-two`.
- **`Chart.Kpi` (`.chart-card.chart-kpi`):** `.chart-kpi-label` + `.chart-kpi-val` (опц. `.chart-kpi-val-sm`: `<strong>` число + `<span>` дельта) + опц. SVG `.chart-spark`.
- **`Chart.Card` (`.chart-card`):** опц. `.chart-head` (`<strong>` заголовок + `<span>` подзаголовок/мета) + содержимое:
  - Линейный график: `.chart-legend` (`.chart-lg-item` = `.chart-swatch` + имя) + `.chart-fig` (опц. `.is-compact`) = `.chart-axis` (ось Y) + `.chart-plot` (`.chart-grid` со средней линией `.chart-grid-mid` и SVG-кривыми + `.chart-xs` ось X).
  - `Chart.Bars` (`.chart-bars`): элементы `.chart-bar-item` = `.chart-bar-row` (опц. `.chart-swatch` / `Icon` `quick-actions` + `.chart-bar-name` + `.chart-bar-val`) + `.chart-track` (`.chart-track-fill`) либо `Chart.Split` (`.chart-split`) + опц. `.chart-capline`.
  - Исходы запусков: `.chart-run` + `.chart-run-lg` + `.chart-rule` + строки `.chart-fact` (`<span>` ключ + `<b>` значение).

### 3. Геометрия и токены
- **`.chart-card`:** `padding: var(--space-3) var(--space-4)` (`12px 16px`), `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`), `background: var(--surface)`.
- **`.chart-stack` / сетки:** `gap: var(--space-2.5)` (`10px`).
- **KPI:** `.chart-kpi`: `max-width: var(--popover-w)` (`240px`, внутри `.chart-kpis` снят); `.chart-kpi-val strong`: `var(--text-kpi)` (`20px`, в `.chart-kpi-val-sm`: `var(--text-base)` `16px`), `var(--weight-semibold)` (`600`), `letter-spacing: -0.01em`; `.chart-spark`: `height: var(--tile-24)` (`24px`).
- **Линейный график:** `.chart-grid` / `.chart-axis`: `height: var(--chart-h)` (`140px`; `.is-compact`: `120px`), `border-top: 1px solid var(--fill)`, `border-bottom: 1px solid var(--line-control)`; подписи осей `var(--text-2xs)` (`10.5px`), `var(--subtle)`.
- **Полосы (`.chart-bars`):** `gap: var(--space-3)` (`12px`), `margin-top: var(--space-3)` (`12px`); `.chart-track` / `.chart-split`: `height: var(--space-1)` (`4px`), `background: var(--fill)`; `.chart-run`: `height: var(--space-1.5)` (`6px`), `gap: var(--space-0.5)` (`2px`).
- **Факты (`.chart-fact`):** `min-height: var(--seg-h)` (`26px`), `font-size: var(--text-sm)` (`14px`).

### 4. Варианты и состояния
- `kpis` (4 карточки со спарклайнами), `tokens` (`.chart-pair`: линейный график + бары по агентам), `models` (`.chart-two`: Auto split-бар + ручные модели; полоса запусков + факты), `library` (шапка с `SegmentedControl`, компактные KPI без спарклайнов, компактный area-график `is-compact`, бары по моделям и инструментам).

### 5. Текущие расхождения с реализацией
1. **Неполная компонентизация:** линейные графики (`.chart-fig`), полоса запусков (`.chart-run`) и факты (`.chart-fact`) не имеют subcomponents в `Chart` и собираются вручную в `preview.html` и `Profile.dc.html`.
2. **Вложенные `.chart-bars` в `Chart/preview.html:266, 291` и `464, 489`:** `Chart.Bars` вкладывается внутрь ручного `<div className="chart-bars">`, что добавляет лишний `margin-top: var(--space-3)` и дублирует контейнер, хотя `Chart.Bars` уже поддерживает `b.auto` и `b.split` (`bundle.js:4792-4809`)!
3. **Нецелевые токены в `bundle.css`:**
   - `width: var(--tile-52)` для `.chart-axis` (`4664`), `height: var(--tile-24)` для `.chart-spark` (`4617`), `height: var(--textarea-min-h)` для `.chart-hcols` (`6176`).
   - `border-radius: var(--space-0.5)` (`2px`) — spacing-токен используется как радиус скругления (`4652, 4735, 4742, 4787, 4806, 4840`), заменить на `--radius-2xs` (`2px`, `[NEW]`).
   - `.chart-run-lg .is-ok` (`bundle.css:4824–4829`) использует `var(--csv)` (цвет файловой плитки CSV вместо `--success` / `--chart-7`); `.chart-stop-item::before` (`bundle.css:4841`) использует `var(--faint)` вместо `--line-check`.
   - `Chart/preview.html:432, 438` (вариант `library`) использует `--teal`/`--teal-tint` вне канонической палитры `--chart-1`..`--chart-8` (заменить на `--chart-4` / палитру `chart-*`).
   - Составные `calc(...)` вместо явных сеточных значений: `calc(var(--space-10) * 4)`, `calc(var(--popover-w) + var(--space-3))`, `calc(var(--space-10) * 3)` (опционально `--chart-h-compact: 120px` `[NEW]`).
4. **Литеральные `strokeWidth`** (`1.5`, `1.75`, `2`) в SVG-графиках `Chart/preview.html`.
