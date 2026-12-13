# FileEdits

> Каноническая спецификация компонента `Luminescence.FileEdits`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Карточка предложенных или применённых агентом правок файлов в чате: одиночный diff (встроенный или ожидающий решения) и пакетная сводка изменений по нескольким файлам папки.
- **Инварианты:**
  - Карточка на поверхности `--surface` с рамкой `1px solid var(--line)` и скруглением `--radius-lg` (`12px`), `overflow: hidden`.
  - Пакетные действия в шапке («Отклонить все» / «Принять все») и действия по правке («Перейти» / «Вернуть» / «Отклонить» / «Принять») — компактные `Button` (`size="sm"` / `pill`, высота `--seg-h` = `26px`).
  - Строковые действия на файле (открыть, принять, отклонить, вернуть) — `IconButton` (`size="sm"`, `26×26px`).
  - Diff всегда рендерится моноширинным шрифтом `--font-mono` на фоне `--bg` с семантической подсветкой удалений (`--diff-del-tint`/`--diff-del`, знак `−`) и добавлений (`--success-tint`/`--diff-add`, знак `+`).

### 2. Анатомия (слоты)
- **Корень:** `.fe-card`.
- **Шапка (`.fe-head`):** индикатор (`status="wait"` — точка ожидания, иначе `Icon` `file-text` `16px`) + `.fe-head-title` (усекаемый) + опц. `.fe-stat.is-muted` (`statusLabel`) + счётчики `.fe-stat.is-add` / `.is-del` + `.fe-actions` (`Button` `size="sm"`: `onGo`, `onRevert`, `onRejectAll`, `onAcceptAll`).
- **Одиночный diff (опц.):** `.fe-diff.is-standalone` со строками `.fe-line` (`.is-del` / `.is-add` / `.is-ctx`) = `.fe-sign` + `.fe-text`.
- **Список файлов (`.fe-files`, опц.):** обёртки `.fe-row-wrap` (разделитель `1px solid var(--fill)`):
  - Строка `.row`: кнопка раскрытия `.fe-toggle` (`.fe-chev` `12px` + `.fe-file`, опц. `.is-reverted`) + `.fe-stats` (`+N`/`−N`) + опц. `.fe-badge.is-applied` («Принято») + `.fe-row-actions` (`IconButton` `size="sm"`).
  - При `open`: вложенный `.fe-diff`.
- **Подвал (`.fe-foot`, опц.):** выровненные вправо `Button` `size="sm"` (`onReject` quiet, `onAccept` fill).

### 3. Геометрия и токены
- **`.fe-card`:** `width: 100%`, `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`), `background: var(--surface)`.
- **`.fe-head`:** `min-height: var(--row-h)` (`36px`), `padding: var(--space-1.5) var(--space-3)` (`6px 12px`), `gap: var(--space-2)` (`8px`), `border-bottom: 1px solid var(--fill)`, `font-size: var(--text-sm)` (`14px`), `font-weight: var(--weight-medium)` (`500`), `line-height: var(--leading-ui)` (`1.4`).
- **`.fe-file` / `.fe-stat`:** `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`); `.fe-file` — `var(--font-mono)`; `.fe-stat` — `tabular-nums`, `.is-add` (`--success`), `.is-del` (`--danger`), `.is-muted` (`--subtle`).
- **`.fe-badge.is-applied`:** `height: var(--space-5)` (`20px`), `padding: 0 var(--space-2)` (`8px`), `border-radius: var(--radius-pill)`, `background: var(--success-tint)`, `color: var(--success)`, `font-size: var(--text-xs)` (`12px`).
- **`.fe-diff`:** `margin: 0 var(--space-1.5) var(--space-2)` (`0 6px 8px`; `.is-standalone`: `var(--space-2) var(--space-3)` = `8px 12px`), `padding: var(--space-1.5) 0` (`6px 0`), `border-radius: var(--radius-md)` (`8px`), `background: var(--bg)`, `font-family: var(--font-mono)`, `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-relaxed)` (`1.6`).
- **`.fe-line`:** `gap: var(--space-1.5)` (`6px`), `padding: 0 var(--space-2.5) 0 var(--space-2)` (`0 10px 0 8px`); `.fe-sign`: `flex: 0 0 var(--space-2)` (`8px`).
- **`.fe-foot`:** `gap: var(--space-1.5)` (`6px`), `padding: 0 var(--space-3) var(--space-2.5)` (`0 12px 10px`).

### 4. Варианты и состояния
- `inline-edit` (применённая одиночная правка: `+N`/`−N`, «Перейти», «Вернуть»).
- `pending-edit` (ожидает решения: `status="wait"`, `statusLabel`, кнопки в `.fe-foot`).
- `folder-changes` (многофайловая карточка: раскрытый файл с diff, `state="applied"`, `state="reverted"` с зачёркнутым именем).

### 5. Текущие расхождения с реализацией
1. **Мёртвые CSS-классы (`bundle.js:4100, 4111`):** на `IconButton` передаются `className: "is-accept"` и `"is-reject"`, для которых нет правил в `bundle.css`.
2. **Нестандартная точка ожидания (`bundle.css:3116-3122`):** `.fe-wait-dot` (`6px`, `--space-1.5`) вместо `StatusIndicator` (`status="dot-wait"`, `7px`, `--dot-size`).
3. **Сырая строка вместо `ListRow` (`bundle.js:4045`):** используется `<div className="row">` с локальными сбросами в `bundle.css:3025-3033`.
4. **Свой бейдж `.fe-badge` вместо `Chip`** (`bundle.css:3100-3115`).
5. **Цветовой рассинхрон `+N`/`−N` с `Composer`** (`--success`/`--danger` против `--diff-add`/`--diff-del`).
