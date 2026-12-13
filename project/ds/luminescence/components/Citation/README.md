# Citation

> Каноническая спецификация компонента `Luminescence.Citation`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Инлайн-индекс ссылки на источник `[1]` в тексте ответа или документа и всплывающая карточка-превью источника с цитатой.
- **Инварианты:**
  - Индекс всегда моноширинный, в квадратных скобках `[N]`, оформлен парой `--cite-tint` / `--cite` (контраст `5.9:1`).
  - Карточка источника всегда использует поверхность `.pop` (`--surface`, `1px solid var(--line-strong)`, `--radius-lg`, `--shadow-pop`).
  - При наведении на заголовок источника `.cite-link` иконка типа источника (`book`/`globe`) внутри `Tile` (`sm`) подменяется на стрелку перехода `arrow-up-right`, а цвет текста меняется с `--ink` на `--cite`.
  - В режиме `anchor` карточка строится из phrasing-элементов (`<span>`), чтобы компонент был валиден внутри `<p>`.

### 2. Анатомия (слоты)
- **Режим `badge`:** `<button class="cite-badge">` с номером `index`.
- **Режим `card`:** `.pop.cite-card` → `.cite-top` (опционально `span.cite-badge` + `button.cite-link` (`span.cite-title` + `Tile size="sm" class="cite-logo"` с двумя иконками `12px`: `.cite-mark` и `.cite-go`)) + опционально `.cite-quote` (текст с `<mark>`).
- **Режим `anchor`:** `<span class="cite-anchor">` = `badge` + скрытая `.pop.cite-card`, показываемая по `:hover` / `:focus-within`.

### 3. Геометрия и токены
- **`.cite-badge`:** `height: var(--status)` (`20px`), `padding: 0 var(--space-1.5)` (`6px`), `border-radius: var(--radius-sm)` (`6px`), `background: var(--cite-tint)`, `color: var(--cite)`, `font-family: var(--font-mono)`, `font-size: var(--text-2xs)` (`10.5px`), `font-weight: var(--weight-medium)` (`500`), `line-height: var(--leading-none)` (`1`). Внутри `p`: `margin: 0 var(--space-0.5)` (`2px`).
- **`.cite-card`:** `padding: var(--space-3)` (`12px`); standalone: `width: max-content; max-width: 100%`; внутри `.cite-anchor`: `width: var(--panel-w)` (`340px`), смещение `bottom: calc(100% + var(--space-1.5))`.
- **`.cite-top` / `.cite-link`:** `gap: var(--space-2)` (`8px`); `.cite-link`: `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`), `font-weight: var(--weight-medium)` (`500`), `color: var(--ink)`, hover `var(--cite)`.
- **`.cite-quote`:** `margin-top: var(--space-2)` (`8px`), `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-normal)` (`1.5`); `<mark>`: `background: var(--highlight)`.

### 4. Варианты и состояния
- Режимы: `badge`, `card`, `anchor`.
- Типы источника: `book` (по умолчанию) и `web` (`globe`).
- Состояния: hover/focus на `.cite-link` (`.is-hover`), hover/focus-within на `.cite-anchor`.

### 5. Текущие расхождения с реализацией
1. **Литерал `vertical-align: 1px` (`bundle.css:2911`):** на `p .cite-badge` (допустимая оптическая правка, но не токенизирована).
2. **Непокрытые состояния в `Citation/preview.html`:** отсутствует шот для режима `anchor` и hover-состояния `.cite-link.is-hover`; в шоте `card` не передан `index`, поэтому связка `cite-badge + cite-link` в `.cite-top` не проверяется визуально.
