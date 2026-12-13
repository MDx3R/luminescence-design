# Document

> Каноническая спецификация компонента `Luminescence.Document`, его таблицы `Luminescence.Document.Table` и раскладки комментариев на полях `Luminescence.Document.MarginLayout`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Контейнер содержимого документа в редакторе в двух режимах: визуальном (`visual`, `<article class="doc">`) и исходного Markdown (`markdown`, `<pre class="doc-src">`).
- **Инварианты:**
  - Читабельная колонка документа ограничена `--doc-w` (`680px`), основной наборный текст — `16px / 1.6` (`--text-base` / `--leading-relaxed`), шрифт `Inter`.
  - Математические формулы используют шрифт `STIX Two Text` (`--font-math`) того же кегля `16px`: строчные `.doc-mx` без номера; выключные `.doc-eq` по центру колонки (`1fr auto 1fr`) с номером `(1)` строго справа.
  - Подпись таблицы `.doc-tbl-cap` (`14px / 500`) всегда стоит непосредственно над таблицей и выровнена по её левому краю.
  - Код в тексте (`.doc-inl`) и блоке (`.doc-block`), а также режим `markdown` (`.doc-src`) — строго `JetBrains Mono` `15px / 1.6` (`--text-mono` / `--leading-relaxed`).
  - Маркеры уровня заголовка `.doc-lv` (`H1`, `H2`) вынесены на левое поле (`right: 100%`).
  - Подсветка комментируемого фрагмента в тексте (`.doc-note`) строго спокойная и без инлайн-плашек или пульсаций: **2 состояния** — `default` (`--note-tint` + `--note-line`) и `hover`/`is-active` (`--highlight` + усиленная линия `--note-line`). Все пины и ветки комментариев живут исключительно на правом поле внутри `Document.MarginLayout`.

### 2. Анатомия (слоты)
- **`Document` (`mode="visual"`):** `<article class="doc">`, содержащий:
  - `Document.Heading` (`h1` / `h2` с маркером `.doc-lv` — `<span>` или `<button>` при `onLevelClick`).
  - `Document.Paragraph` (`p` с инлайн-форматированием `strong`, `em`, `u`, `s`, `a`, `code.doc-inl`, `Citation`, `.doc-mx`, а также редакторскими метками `.doc-note`, `.doc-selection`, `.chg`, `.gut`).
  - Списки `ul`, цитаты `blockquote`, разделитель `hr`, блоки кода `pre.doc-block`.
  - Таблицы: `.doc-tbl-cap` + `table.doc-tbl` либо интерактивная сетка `Document.Table` (`.tbl` с `.tbl-grid`, `.tbl-line`, `.tbl-grip`, `.tbl-handle`).
  - Выключные формулы: `.doc-eq` (`role="math"`) = `.doc-eq-body` (вкл. дроби `.doc-frac` = `.doc-frac-num` + `.doc-frac-den`) + `.doc-eq-n`.
  - Иллюстрации: `figure` = `.doc-img` (плейсхолдер или изображение) + `figcaption`.
- **`Document.MarginLayout`:** 2-колоночная сетка `.doc-margin-layout` (`minmax(0, 1fr) var(--panel-w)`): слева документ, справа `.doc-margin-col` для якорных `Comment.Pin` и открытой карточки `Comment`.
- **`Document` (`mode="markdown"`):** `<pre class="doc-src">` (опционально `.doc-page`).

### 3. Геометрия и токены
- **`.doc`:** `padding: var(--space-6) var(--space-6) var(--space-6) var(--space-10)` (`24px 24px 24px 40px`), `color: var(--ink)`, `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-relaxed)` (`1.6`). (`.doc-page`: `width: min(100%, var(--doc-w))` = `680px`, `padding: var(--space-10) var(--space-6) var(--space-12)` = `40px 24px 48px`).
- **`h1`:** `font-size: var(--text-2xl)` (`26px`), `line-height: var(--leading-tight)` (`1.25`), `font-weight: var(--weight-semibold)` (`600`), `letter-spacing: -0.01em`, `margin-bottom: var(--space-4)` (`16px`).
- **`h2`:** `font-size: var(--text-lg)` (`18px`), `line-height: var(--leading-snug)` (`1.35`), `font-weight: var(--weight-semibold)` (`600`), `margin: var(--space-6) 0 var(--space-2)` (`24px 0 8px`).
- **`.doc-lv`:** `height: var(--status)` (`20px`), `margin-right: var(--space-2)` (`8px`), `padding: 0 var(--space-1)` (`4px`), `color: var(--faint)`, `font-size: var(--text-xs)` (`12px`), `font-weight: var(--weight-semibold)` (`600`).
- **Таблицы (`.doc-tbl` и `.tbl`):** внешние углы скруглены `var(--radius-md)` (`8px`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-normal)` (`1.5`); `th`: `background: var(--table-head)`, `font-weight: var(--weight-semibold)`; уголок выделения `.tbl-handle`: `var(--space-2.5)` (`10px`) с обводкой `var(--border-accent)` (`2px`) `var(--surface)`.
- **Подсветка комментария (`.doc-note`):** `background: var(--note-tint)`, `border-bottom: var(--border-stroke) solid var(--note-line)`, `border-radius: var(--radius-2xs)`; `:hover` / `.is-active`: `background: var(--highlight)`, `box-shadow: inset 0 -1px 0 var(--note-line)`.
- **Раскладка полей (`.doc-margin-layout`):** `grid-template-columns: minmax(0, 1fr) var(--panel-w)`, `gap: var(--space-6)`.
- **Режим Markdown (`.doc-src`):** `padding: var(--space-6)` (`24px`), `font-family: var(--font-mono)`, `font-size: var(--text-mono)` (`15px`), `line-height: var(--leading-relaxed)` (`1.6`).

### 4. Варианты и состояния
- `visual` (полная типографика документа), `table` (`Document.Table`), `highlights` (изолированные состояния подсветки текста `.doc-note` / `.doc-note.is-active` для VRT; пины и карточки тестируются отдельно в `Comment`), `markdown` (сырой текст).
- Редакторские подсветки в документе: `.doc-note` (`--note-tint`/`--note-line`, `.is-active`: `--highlight`), `.doc-selection` (`--selection`), `.chg` (`--success-tint`/`--diff-add`), `.gut` (`--gutter-w` `3px`, `--accent`).
