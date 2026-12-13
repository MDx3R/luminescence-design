# StatusIndicator

> Каноническая спецификация компонента `Luminescence.StatusIndicator`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Единый индикатор состояния чатов, запусков графа и агентов.
- **Инварианты:**
  - Цвет никогда не единственный носитель смысла: каждому статусу соответствует уникальная форма и `aria-label` (если не `decorative`).
  - Анимация спиннера `working` отключается при `prefers-reduced-motion: reduce`.
  - В строках списков фиксированный слот `--status` (`20×20px`), чтобы кружки статусов не касались краёв.
  - **Жёсткое правило слота в строках списков:** `StatusIndicator` (`new`/`unread`, `working`, `waiting`, `error`, `paused`, `done`) **никогда** не заменяет `leading`-иконку сущности (чата, документа, папки, агента) — в `ListRow` он размещается строго в `trailing`-слоте. Для `new`/`unread` канонический вид — синяя точка `7px` (`--dot-size`) цвета `--info` внутри слота `--status` (`20×20px`), без подложки `--info-tint`.

### 2. Анатомия
- `working`: `<span class="spin" role="status" aria-label="Работает">` (или обёрнут в `<span class="status">` при `wrapped`).
- `done`: `<svg class="icon status-done">` (`check`, `16px`).
- `new` / `unread`: `<span class="status" role="status">` → `<span class="status-dot is-unread">`.
- `waiting` / `error` / `paused`: `<svg class="status" viewBox="0 0 30 30">` (круг `r="13"` + знак внутри).
- `time`: `<span class="time">` → текст времени.
- `dot-{wait|unread|accent|wait-ring}`: `<span class="status-dot is-{mod}">`.

### 3. Геометрия и токены
| Статус | Габариты | Фон / обводка | Цвет знака / текста |
|---|---|---|---|
| `working` (`.spin`) | `--spin-size` (`14×14px`) | `border: var(--spin-border)` (`2px`) `solid var(--line-control)` (`#DAD8CE`) | `border-top-color: var(--accent)` (`#5B5BD6`), `animation: spin var(--duration-spin)` (`900ms`) |
| `done` (`.status-done`) | `--icon-md` (`16×16px`) | — | `--success` (`#256D47`) |
| `waiting` | `--status` (`20×20px`) | круг `--wait-tint` (`#FCEFD6`) | `--wait-ink` (`#8A5A0B`), `--stroke-16` (`1.95`) |
| `error` | `--status` (`20×20px`) | круг `--danger-tint` (`#FBE4E1`) | `--danger` (`#C2410C`), `--stroke-16` (`1.95`) |
| `paused` | `--status` (`20×20px`) | круг `--fill` (`#F0EEE7`) | `--muted` (`#66645E`), `--stroke-16` (`1.95`) |
| `new` / `unread` | `--status` (`20×20px`) → dot `--dot-size` (`7px`) | — | `--info` (`#2563EB`) |
| `time` | auto | — | `--text-xs` (`12px`), `--leading-none` (`1`), `--faint` (`#A8A59B`), `tabular-nums` |
| `dot-*` | `--dot-size` (`7×7px`), `--radius-pill` | `is-wait` (`--wait`), `is-unread` (`--info`), `is-accent` (`--accent`), `is-wait-ring` (`--wait` + `0 0 0 var(--focus-ring) var(--rail)`) | — |

### 4. Варианты и состояния
- **Варианты:** `status`: `new | unread | working | waiting | paused | error | done | time | dot-wait | dot-unread | dot-accent | dot-wait-ring`; `wrapped` (для `working`); `decorative`.
- **Состояния:** статический индикатор (анимация вращения для `working`).

### 5. Текущие расхождения с реализацией
- В `README.md:96` и `tokens.json:110, 115` «новое» описано как «вспышка на круге `--info-tint`», тогда как канонический вид (и текущая реализация в `bundle.js`) — синяя точка `7px` (`--info`) без подложки `--info-tint`; требуется синхронизировать `README.md` и `tokens.json`.
- Для `waiting`/`error`/`paused` в `bundle.js` захардкожены inline SVG-пути `viewBox="0 0 30 30"` без `role="status"`/`role="img"` (хотя `aria-label` выставлен).
- Класс `.st` (обёртка статус + текстовая подпись) есть в `bundle.css`, но `StatusIndicator` в `bundle.js` его не использует (`label` идёт только в `aria-label`).
