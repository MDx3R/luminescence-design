# Textarea

> Каноническая спецификация компонента `Luminescence.Textarea`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Многострочное текстовое поле ввода с авторостом до потолка и вертикальной прокруткой.
- **Инварианты:**
  - Наследует все цветовые, шрифтовые и интерактивные токены `TextInput`.
  - Всегда ограничено `min-height` и `max-height`, `overflow-y: auto`, `resize: vertical`.

### 2. Анатомия
- `<textarea class="textarea [is-tall|is-hover|is-focus|is-error]">`.

### 3. Геометрия и токены
- **Базовый (`.textarea`):** `width: 100%`, `height: auto`, `min-height: var(--textarea-min-h)` (`84px`), `max-height: var(--textarea-max-h)` (`252px`), `padding: var(--space-2) var(--space-3)` (`8px 12px`), `field-sizing: content`, `overflow-y: auto`, `resize: vertical`. Остальные токены (рамка, радиус, шрифт, состояния) — идентичны `TextInput`.
- **Высокий (`.textarea.is-tall`):** `min-height: calc(var(--textarea-min-h) * 2)` (`168px`), `max-height: var(--textarea-max-h)` (`252px`).

### 4. Варианты и состояния
- **Варианты:** `default` и `tall` (`.is-tall`).
- **Состояния:** `hover`, `focus`, `error`, `disabled`.

### 5. Текущие расхождения с реализацией
- Та же несогласованность кегля с `tokens.json` (`--text-base` `16px` вместо `--text-sm` `14px`).
- Проп `error` не добавляет `aria-invalid="true"`.
- `field-sizing: content` не имеет JS-фолбэка для браузеров без его поддержки.
