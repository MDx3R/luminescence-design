# Tile

> Каноническая спецификация компонента `Luminescence.Tile`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
- Квадратная цветная плитка сущности: агента, папки, файла/источника, пользователя.
- **Инварианты:**
  - Всегда квадрат (`width === height`), `flex: 0 0 auto`, `overflow: hidden`.
  - Контент строго одного типа: буква/инициалы, короткое расширение (`ext`), иконка (`icon`), эмодзи (`emoji`) или изображение (`src` с `object-fit: cover`).
  - Индикатор непрочитанного/ожидания (`unread`) — точка `--dot-size` (`7px`) `--wait` с кольцом `--focus-ring` (`2px`) `--bg` в правом верхнем углу.

### 2. Анатомия
- **Базовая:** `<span|button class="tile tile-{xs|sm|md|lg|xl} tone-{tone} [ext]">` → `children | <img> | <span class="tile-emoji"> | <svg class="icon">`.
- **С бейджем (`unread`):** `<span class="tile-wrap">` → `[tile]` + `<span class="tile-dot">`.

### 3. Геометрия и токены
| Размер | Габариты | `border-radius` | Буква (`font-size`) | `ext` (`font-size`, `letter-spacing: -0.02em`) | `emoji` (`font-size`) | `svg` (иконка) |
|---|---|---|---|---|---|---|
| `xs` | `--tile-18` (`18px`) | `--radius-check` (`5px`) | `--text-tile-sm` (`11px`) | `--text-4xs` (`7px`) | `--text-tile-sm` (`11px`) | `--icon-sm` (`12px`) |
| `sm` | `--status` (`20px`) | `--radius-sm` (`6px`) | `--text-tile-sm` (`11px`) | `--text-4xs` (`7px`) | `--text-tile-sm` (`11px`) | `--icon-sm` (`12px`) |
| `md` | `--tile-24` (`24px`) | `--radius-sm` (`6px`) | `--text-tile-sm` (`11px`) | `--text-3xs` (`8.5px`; `.ext-4` 4 буквы → `--text-4xs` `7px`) | `--text-sm` (`14px`) | `--icon-md` (`16px`) |
| `lg` | `--row-h` (`36px`) | `--radius-card` (`10px`) | `--text-mono` (`15px`) | `--text-tile-sm` (`11px`) | `--text-lg` (`18px`) | `--icon-lg` (`18px`) |
| `xl` | `--tile-52` (`52px`) | `--radius-xl` (`14px`) | `--text-xl` (`22px`) | `--text-xl` (`22px`) | `--text-2xl` (`26px`) | `--icon-xl` (`26px`) |

- **Автоопределение `ext`:** если `p.ext === undefined`, нет `icon`/`emoji`, и текстовый контент — строка длиной `2–4` символа (`PDF`, `DOC`, `DOCX`, `CSV`, `PPT`, `XLS`, `MD`), `Tile` автоматически включает `.ext` (и `.ext-4` при длине `4`), `letter-spacing: -0.02em`, `text-transform: uppercase`. Явное `ext: false` отключает автоопределение.

- Общее: `font-weight: var(--weight-semibold)` (`600`), `line-height: var(--leading-none)` (`1`).
- `.tile-dot`: `width/height: var(--dot-size)` (`7px`), `top/right: calc(var(--dot-offset) * -1)` (`-3px`), `background: var(--wait)` (`#D97706`), `box-shadow: 0 0 0 var(--focus-ring) var(--bg)` (`2px #FAF9F5`).
- Тона (`background` / `color`): `accent` (`--accent-tint`/`--accent-ink`), `success` (`--success-tint`/`--success`), `info`/`doc` (`--info-tint`/`--info`), `cite` (`--cite-tint`/`--cite`), `wait` (`--wait-tint`/`--wait-ink`), `danger`/`pdf` (`--danger-tint`/`--danger`), `xls`/`csv` (`--csv-tint`/`--csv`), `folder`/`neutral` (`--fill`/`--muted`), `rail` (`--rail`/`--muted`), `tag` (`--tag-tint`/`--tag`), `amber` (`--amber-tint`/`--amber`), `teal` (`--teal-tint`/`--teal`), `rose` (`--rose-tint`/`--rose`), `slate` (`--slate-tint`/`--slate`).

### 4. Варианты и состояния
- **Варианты:** `size`: `xs | sm | md | lg | xl`; `tone`; `ext` (`boolean`); `unread` (`boolean`); `as`: `span | button`.
- **Состояния:** для `as="button"` должны поддерживаться `:hover`, `:active`, `:focus-visible` (`--focus-ring solid --accent`), `:disabled`.

### 5. Текущие расхождения с реализацией
- `README.md` декларирует 7-ступенчатую шкалу (`18, 20, 22, 24, 32, 36, 52`), но в `tokens.json` и `bundle.css` размеров `22` и `32` нет (реально 5 шагов).
- В `bundle.js` `tile-xs` рендерит SVG `10px` (`--stroke-10`), а `bundle.css` `.tile-xs svg` растягивает его до `12px` (`--icon-sm`); аналогично `tile-xl` рендерит `18px` (`--stroke-18`), а CSS растягивает до `26px` (`--icon-xl`), искажая толщину штриха.
- `.tile-xs` использует `--text-tile-sm` (`11px`), хотя в `tokens.json` для букв в плитках 18px выделен `--text-2xs` (`10.5px`).
- `button.tile` не имеет стилей `:hover`, `:active`, `:focus-visible`, `:disabled` в `bundle.css`.
- Стили `.tile` разбросаны по двум секциям `bundle.css` (строки 135–280 и 5212–5253), с дублирующимися алиасами тонов (`xls`/`csv`, `folder`/`neutral`, `pdf`/`danger`, `doc`/`info`).
- Семантический конфликт: проп называется `unread` (`bundle.js:685`), но `.tile-dot` (`bundle.css:278–279`) окрашен в `--wait` (`#D97706`, «ждёт вас»), а не `--info` («непрочитанное`), и жёстко задаёт кольцо `var(--bg)` (на `--rail` по `tokens.json:130` требуется кольцо `var(--rail)`).
