# Comment

> Каноническая спецификация компонента `Luminescence.Comment` и его якорного пина `Luminescence.Comment.Pin`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### 1. Назначение и инварианты
Карточка заметки к фрагменту документа, вызова `@агента` по фрагменту, ветки комментариев (`mode="thread"`) и свёрнутого якорного пина на правом поле документа (`Comment.Pin`).
- **Монохромный принцип:** весь хром карточки и пина строится на тёплой монохромной шкале (`--surface`, `--bg`, `--fill`, `--hover`, `--selected`, `--line`, `--line-strong`, `--ink`, `--muted`, `--subtle`, `--faint`). Цвет допускается **только** в канонических примитивах: `Tile` агента, `StatusIndicator` и `Chip[variant="mention"]`. Никаких фиолетовых/зелёных плашек и цветных полосок цитаты.
- **Разделение ответственности с `ReviewIsland`:** `Comment` — это **только ветка обсуждения**. Агент получает сообщение из ветки, обрабатывает его в чате и публикует ответ прямо в ветку; принятие/отклонение самих правок в тексте выполняется исключительно через `ReviewIsland` (`✓` / `×` над правкой), поэтому в карточке `Comment` нет дублирующих кнопок «Принять / Отклонить».
- **Ширина:** `min(100%, var(--comment-w))` (`400px`; внутри `.doc-margin-col` ограничивается шириной колонки `var(--panel-w)` `340px`), `role="dialog"`.
- **Поведение действий шапки (`.comment-head-acts`):**
  - `✓` (**Решить**): закрывает активную ветку (отмечает решённой, снимает подсветку и пин с поля; обратимо через `Toast`).
  - `⋯` (**Ещё**, открывает канонический `Menu`):
    - **Редактировать** — доступно для собственного сообщения пользователя, пока его не подхватил агент;
    - **Открыть в чате** — если в ветке участвовал агент (переход к соответствующему шагу в чате);
    - разделитель + **Удалить ветку** (`danger`).
- **Кнопка отправки `.comment-send`:** при пустом поле ввода отключена (`disabled`), при наличии текста — `--ink` (`--on-ink`).
- **Аватары участников:** `Tile` (`size="sm"`, `20px`) в ветке и `Tile` (`size="xs"`, `18px`) в `Comment.Pin`.

### 2. Анатомия (слоты)
- **Корень карточки:** `.pop.comment-card` (в ветке добавляется `.comment-thread`).
- **Режим ввода (по умолчанию):**
  - `.comment-field`: опционально `Chip` (`variant="mention"`) + `<textarea class="comment-input">` (`multiline`) или `<input class="comment-input">` с `aria-label`.
  - `.comment-foot`: `IconButton` `.comment-send` (иконка `send`, `disabled` при пустом значении без `mention`).
- **Режим ветки (`mode="thread"`):**
  - `.comment-quote` (опционально `quote`): `.comment-quote-bar` (`3px` `--gutter-w`, нейтральный `--line-strong`) + `.comment-quote-text` (clamp в 2 строки).
  - Список `.comment-msg`: `.comment-who` (`width: 100%`, `Tile` `sm` + `<strong>` автор + `<time>` + у первого сообщения `.comment-head-acts` справа с `IconButton[size="sm"]` `check` / `ellipsis`) + `<p>` тело реплики (`--text-sm`, опц. `Chip[mention]`).
  - Опциональная кнопка `.comment-more` («Показать N ответа») после первого сообщения.
  - Состояние работы агента (`status="working"` или `m.working`) рендерится **тем же `.comment-msg`**: в шапке `.comment-who` (`Tile` `sm` + `<strong>` имя агента) на месте `<time>` стоит компактный `StatusIndicator[working]`, а вместо текста ответа — приглушённый плейсхолдер меняющегося статуса (`<p class="is-status">`, `--subtle`). Без отдельной плашки и без крестика отмены; по завершении то же сообщение плавно заменяется готовым ответом агента.
  - Нижняя панель `.comment-reply` (`border-top: 1px solid var(--line)`): `<textarea class="comment-reply-input">` + `IconButton` `.comment-send` (`disabled` при пустом `replyValue`).
- **Якорный пин на полях (`Comment.Pin`, `.doc-comment-pin`):**
  - Одна неизменная монохромная пилюля для всех состояний (`height: var(--seg-h)` `26px`, `background: var(--surface)`, `border: 1px solid var(--line)`, `border-radius: var(--radius-pill)`).
  - Жёсткие слоты `[Leading] [Count] [Status?]`:
    1. `Leading` (`18×18px`): `Icon[comment]` (обычный тред) или `Tile[size="xs"]` (тред с агентом).
    2. `Count`: число реплик (`--text-xs`, `--weight-medium`, `tabular-nums`). Длинный текст статуса в пине запрещён.
    3. `Status` (опциональный `trailing`, строго `StatusIndicator`): `idle` (нет), `working` (`StatusIndicator[working]`), `unread` (`StatusIndicator[dot-unread]` — новый ответ агента в ветке).

### 3. Геометрия и токены
- **Карточка:** `width: min(100%, var(--comment-w))`, `background: var(--surface)`, `border: 1px solid var(--line-strong)`, `border-radius: var(--radius-lg)` (`12px`), `box-shadow: var(--shadow-pop)` (от `.pop`).
- **Цитата (`.comment-quote`):** `padding: var(--space-3) var(--space-4) var(--space-2)`, `gap: var(--space-2.5)`; `.comment-quote-bar`: `width: var(--gutter-w)` (`3px`), `background: var(--line-strong)`.
- **Реплики (`.comment-msg`):** `padding: 0 var(--space-4) var(--space-3)`, `gap: var(--space-1.5)`; текст `font-size: var(--text-sm)` (`14px`), `line-height: var(--leading-normal)` (`--ink`, для плейсхолдера статуса `.is-status` — `--subtle`).
- **Поле ответа (`.comment-reply`):** `padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4)`, `border-top: 1px solid var(--line)`, `background: var(--surface)`.
- **Пин (`Comment.Pin`):** `height: var(--seg-h)` (`26px`), `padding: 0 var(--space-2) 0 var(--space-1.5)`, `gap: var(--space-1.5)`, hover `--hover`/`--line-strong`/`--ink`, `.is-active` `--selected`/`--line-strong`/`--ink`.

### 4. Варианты и состояния
- Карточка: `note-empty`, `note-filled`, `agent-mention`, `thread`, `working`.
- Якорный пин (`Comment.Pin`): `pin-default`, `pin-working`, `pin-unread`.
