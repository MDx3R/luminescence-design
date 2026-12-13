# Permission

> Каноническая спецификация компонента `Luminescence.Permission`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
HILT-карточка подтверждения действия агента (безопасного — поиск в интернете, или опасного — удаление файлов) с опциональным списком затрагиваемых файлов и полем уточнения.
- **Инварианты:**
  - Разделяет с `Ask` единую оболочку `.dialog.ask-card`, шапку с точкой ожидания `--wait` и пагинацией, а также поведение подвала `.perm-foot` (`.is-filled`).
  - Опасные действия (`danger: true`) обязаны использовать `Button` `variant="danger-fill"` (`--danger` / `--on-ink`) и предупреждающую плитку `Tile` (`size="md"`, `tone="danger"`).
  - Список файлов строится строго на примитиве `ListRow` (`leading`: `Icon` `document` `16px`, `title`, `meta`).
  - Кнопки действий в подвале — стандартные `Button` (`36px`), с тултипами горячих клавиш (`Esc`, `Enter`).

### 2. Анатомия (слоты)
- **Корень:** `.dialog.ask-card` (`role="group"`).
- **Шапка (`.ask-head`):** `.ask-lead` (точка `.ask-wait` + `.ask-meta` «Нужно разрешение» / «Подтверждение») + опц. `.ask-pager`.
- **Тело (`.perm-body`):** опционально `Tile` (`size="md"`, `24px`) + `.perm-copy` (`h2.perm-title` + опц. `.perm-sub`).
- **Список файлов (`.perm-files`, опц.):** строки `ListRow` (`leading`, `title`, `meta`, `hover`, `onClick`).
- **Подвал (`.perm-foot`, опц. `.is-filled`):** `<label class="perm-note">` (иконка `pencil` в `.perm-pen` + `<textarea class="perm-input">`) + `.perm-actions` (`Button` `quiet` «Отклонить», `Button` `fill` «Разрешить» или `danger-fill` «Удалить»).

### 3. Геометрия и токены
- **Оболочка, шапка, подвал:** полностью идентичны `Ask` (`.dialog.ask-card`, `.ask-head`, `.perm-foot` / `.perm-note` / `.perm-input`).
- **`.perm-body`:** `gap: var(--space-2)` (`8px`); `.perm-copy`: `gap: var(--space-0.5)` (`2px`), `padding-top: var(--space-0.5)` (`2px`).
- **`.perm-title`:** `font-size: var(--text-base)` (`16px`), `line-height: var(--leading-ui)` (`1.4`), `font-weight: var(--weight-semibold)` (`600`).
- **`.perm-sub`:** `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-ui)` (`1.4`), `color: var(--subtle)`.
- **`.perm-files .row`:** `padding-inline: var(--space-1.5) var(--space-2)` (`6px 8px`).

### 4. Варианты и состояния
- `safe` (информационная плитка `tone="info"`, `subtitle`, заполненное примечание `is-filled`, кнопка `fill` «Разрешить»).
- `dangerous` (`danger: true`, красная плитка, список файлов `.perm-files`, пустое примечание, кнопка `danger-fill` «Удалить»).
- Пагинация `1 из N` / `2 из N` с disabled-границами.

### 5. Текущие расхождения с реализацией
1. **Запрещённый размер иконки `14px` (`bundle.js:4394`):** `renderIconSvg("pencil", 14)` (как в `Ask`).
2. **Переопределение радиуса `Button` (`bundle.css:3352`):** `--radius-md` (`8px`) вместо канонического `--radius-sm` (`6px`).
3. **Нестандартная точка ожидания `.ask-wait` (`6px`)** вместо `StatusIndicator` (`dot-wait`, `7px`).
4. **Семантика тона в `Permission/preview.html:77`:** для опасного удаления передаётся `tone: "pdf"` вместо `tone: "danger"` (визуально совпадают, но семантически неверно).
