# Ask

> Каноническая спецификация компонента `Luminescence.Ask`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
HILT-карточка вопроса агента в чате (одиночный или множественный выбор + поле собственного ответа + пагинация при серии вопросов).
- **Инварианты:**
  - Помечена янтарной точкой ожидания `--wait` в шапке, чтобы запрос к человеку не терялся в потоке.
  - Кнопки действий в подвале — стандартные `Button` (`height: var(--row-h)` = `36px`, `variant="quiet"` «Пропустить», `variant="fill"` «Ответить»), а **не** компактные pill-кнопки (правило `README.md`).
  - При вводе своего ответа (`is-filled`) поле `.ask-mine` занимает всю ширину (`flex-basis: 100%`), а блок кнопок `.ask-acts` переносится на новую строку справа.
  - В режиме `multi` для чекбоксов внутри `<button role="option">` используется декоративный `Checkbox` (`decorative: true`), чтобы не создавать вложенные интерактивные элементы.

### 2. Анатомия (слоты)
- **Корень:** `.dialog.ask-card` (`role="group"`).
- **Шапка (`.ask-head`):** `.ask-lead` (точка `.ask-wait` + `.ask-meta` «Вопрос агента») + опционально `.ask-pager` (`IconButton` `size="sm"` `chevron-left`, `.ask-meta` «N из M», `IconButton` `size="sm"` `chevron-right`).
- **Тело (`.ask-body`):** `.ask-q` (текст вопроса) + `.ask-opts` (`role="listbox"`, `aria-multiselectable` при `multi`):
  - Кнопки `.ask-opt` (`role="option"`, `.is-on`): слева в `single` — номер `.ask-num` (`1, 2, ...`), в `multi` — `Checkbox` (`decorative: true`); справа `.ask-opt-body` (заголовок + опц. бейдж «рекомендую» `.chip.chip-mention.ask-rec` + опц. `.ask-opt-sub`).
- **Подвал (`.ask-foot`, опц. `.is-filled`):** `<label class="ask-mine">` (иконка `pencil` в `.ask-pen` + `<textarea class="ask-input">`) + `.ask-acts` (`Button` `quiet` «Пропустить», `Button` `fill` «Ответить»).

### 3. Геометрия и токены
- **Карточка (`.dialog.ask-card`):** `width: 100%`, `padding: var(--space-4)` (`16px`), `background: var(--surface)`, `border: 1px solid var(--line-control)`, `border-radius: var(--radius-xl)` (`14px`), `box-shadow: var(--shadow-hairline)`.
- **Шапка:** `.ask-lead`: `gap: var(--space-2.5)` (`10px`); `.ask-meta`: `var(--text-xs)` (`12px`), `var(--leading-snug)` (`1.35`), `var(--weight-medium)` (`500`), `var(--subtle)`.
- **Вопрос (`.ask-q`):** `padding-bottom: var(--space-2)` (`8px`), `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-normal)` (`1.5`), `font-weight: var(--weight-medium)` (`500`).
- **Опции (`.ask-opts` / `.ask-opt`):** отрицательный горизонтальный отступ `margin: 0 calc(var(--space-2) * -1)` (`-8px`); `.ask-opt`: `padding: var(--space-2)` (`8px`), `gap: var(--space-2)` (`8px`), `border-radius: var(--radius-md)` (`8px`), hover `var(--hover)`.
- **Номер (`.ask-num`):** `width/height: var(--space-5)` (`20px`), `border-radius: var(--radius-pill)`, `background: var(--hover)`, `color: var(--muted)`, `font-size: var(--text-xs)` (`12px`); `.is-on`: `background: var(--accent)`, `color: var(--on-ink)`.
- **Рекомендация (`.ask-rec`):** `height: var(--icon-lg)` (`18px`), `padding: 0 var(--space-2)` (`8px`), `font-size: var(--text-xs)` (`12px`), `background: var(--accent-tint)`, `color: var(--accent-ink)`.
- **Поле ответа (`.ask-input`):** `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-normal)` (`1.5`), `color: var(--ink)`, placeholder `var(--faint)`.

### 4. Варианты и состояния
- `single-choice` (нумерованные варианты, 1 выбран, бейдж «рекомендую», пагинация `1 из 2`).
- `multi-choice` (чекбоксы, несколько выбрано, заполненный свой ответ `is-filled`, активная кнопка «Ответить»).
- Состояния: `canSubmit === false` (disabled «Ответить»), `step <= 1` / `step >= total` (disabled стрелки пагинации), hover опций.

### 5. Текущие расхождения с реализацией
1. **Запрещённый размер иконки `14px` (`bundle.js:4264`):** `renderIconSvg("pencil", 14)` — в `README.md` явно зафиксировано: «иконки 14px в системе нет» (канон: `12px`, `16px`, `18px`).
2. **Переопределение радиуса `Button` (`bundle.css:3352-3354`):** `.ask-card .btn { border-radius: var(--radius-md); }` (`8px`) конфликтует с каноническим `Button` (`--radius-sm` = `6px`, `README.md`).
3. **Нестандартная точка ожидания (`bundle.css:3187-3194`):** `.ask-wait` `6px` (`--space-1.5`) вместо `StatusIndicator` (`dot-wait`, `7px`).
4. **Сырой `span.chip.chip-mention.ask-rec` (`bundle.js:4249`, `bundle.css:3273`):** не использует примитив `Chip`, использует токен размера иконки `height: var(--icon-lg)` (`18px`) для высоты текстового бейджа и литерал `vertical-align: 1px`.
5. **Мёртвое правило `.ask-opt .radio` (`bundle.css:3239`):** в `single`-режиме используются кружки `.ask-num`, а не примитив `Radio`.
