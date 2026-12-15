# CHANGELOG

Changelog for the Luminescence design system and screen artboards.

## 2026-12-15

- **Panel, Island.Chip, FolderSettings & `ChatPanel` Canvas Comment Fixes (`bundle.css`, `bundle.js`, `ChatPanel.dc.html`):**
  - Expanded `.panel-chat-switch-text` (`flex: 1; text-align: left;`) so the chat switcher chevron fills available header space matching `.sidebar-folder-btn`, and added `position: relative;` on `.panel` so panel popovers position within the panel.
  - Added `.folder-settings-row.is-danger` alongside `.row-danger` so the `trash-2` icon in «Удалить папку» renders in `var(--danger)`.
  - Added `as="span"` / `static` (`.island-chip.is-static`) support to `Luminescence.Island.Chip` for non-interactive, non-selectable folder badges.
  - Fixed oversized gap between `.doc-tbl-cap` and `.tbl` (`.doc p.doc-tbl-cap` specificity + tightened `.tbl-grid` top padding to `var(--space-2)`).
  - Updated `project/ChatPanel.dc.html`: migrated folder switcher to canonical `Luminescence.FolderPicker`, fixed `.cp-panel-chat-pop` / `.cp-panel-who-pop` / `.cp-island-pop-right` positioning, made the `ML-курсовая` island badge static, wired island source & agent chips to open `Luminescence.SourcePicker` and `Luminescence.AgentPicker` above the island, and aligned `AgentPicker` props (`layout-grid` icon, `backdrop`, `onClose`) with `Home.dc.html`.

## 2026-12-14

- **`Composer` File Attachments (`bundle.css`, `bundle.js`, `Composer/preview.html`, `Composer/README.md`, `Home.dc.html`):**
  - Added canonical `attachments` prop to `Luminescence.Composer` rendering a single-row horizontal strip (`.composer-att-wrap` / `.composer-attachments`) above `.composer-field` with compact DeepSeek-inspired cards (`.composer-att`: `height: var(--control-md)` `36px`, `background: var(--surface)`, `1px solid var(--line)`, `--radius-md`, `Tile[size="sm", ext]` `20×20` + `--text-sm` filename + inline `×` remove button).
  - Added horizontal overflow carousel controls (`.composer-att-nav.is-prev` / `.is-next` with soft fade and exact edge snapping) so overflowing files scroll cleanly without clipping card borders.
  - Added `with-attachments` and `with-attachments-overflow` reference shots to `Composer/preview.html` and documented the new slot in `Composer/README.md`.
  - Updated `Home.dc.html` to attach files via `Composer` `attachments` (instead of bottom-bar scope chips) and expand `Composer` upward (`.home-col.has-att`) without shifting the input or sections below.

## 2026-12-13.5

- **Tokens (`design-system/project/tokens.json`):**
  - Updated `--icon-sm` from `12px` to `14px`.
  - Unified small-icon stroke tokens (`--stroke-14`: `2.25` → `1.95`, `--stroke-12`: `2.6` → `2`, `--stroke-10`: `3` → `2`) so identical icons keep consistent visual stroke weight across all sizes.
- **Design System Components (`bundle.css`, `bundle.js`, previews & specs):**
  - **`Menu`:** Added `variant="wide"` (`.menu-wide`) and inline item descriptions (`item.desc` / `.menu-item-desc`), added `Menu/attach` reference shot and updated `Menu/README.md`.
  - **`Panel` & `AgentPicker`:** Removed the right-hand `chat-settings` panel (`Panel/preview.html`, `Panel/README.md`, `shots/components/Panel/chat-settings.png`) and removed the `Настройки чата` footer action from `AgentPicker` (`AgentPicker/preview.html`, `AgentPicker/README.md`), keeping `Panel[variant="chat"]` (`folder-chat`) and `Panel.Knowledge`.
  - **`Icon`, `IconButton`, `Tile`, `Island`:** Upgraded `ICON_SIZE_PX.sm`, `IconButton[size="sm"]`, and `12px` icons (except the `12px` checkmark inside `16px` `Checkbox`) to `14px`; bumped `Tile` `xs`/`sm` icons to `12px`/`14px`; unified all `.island .icon-btn > svg` to `var(--icon-md)` (`16×16`) with `var(--stroke-16)`.
  - **`Message`:** Styled `.msg-quote` with a flush warm-stone `--line-control` left bar (`overflow: hidden`), moved the follow-up save/source icon inside `.msg-fu-label`, and unified `.cite-badge` + `.msg-source` concentric pill geometry (`box-sizing: border-box`, symmetric padding).
  - **`Composer` & `SourcePicker`:** Added `.composer-field textarea:focus::placeholder { color: transparent; }` (no box focus highlight, clean caret on click) and forwarded `active`/`onClick` in `SourcePicker[variant="mention"]`.
  - **`Dialog`:** Reset bottom margin on `<p class="dialog-sub">` (`margin: var(--space-0.5) 0 0`) to eliminate the doubled gap above visibility tabs in `AgentPublish` / `Dialog/agent-publish`.
  - **Fullscreen Chat Scroll (`.chat-scroll` / `.chat-dock`):** Made `.chat-dock` sticky inside `.chat-scroll` (`position: sticky; bottom: 0; margin-top: auto`) so fullscreen chat scrollbars reach the bottom of the viewport while keeping `Panel[variant="chat"]` side-panel scroll unchanged.
- **Screen Artboards (`project/*.dc.html`):**
  - **`Home.dc.html`:** Wired paperclip to `Menu[variant="wide"]` below `Composer`, upgraded Folder/Agent selectors to full `FolderPicker`/`AgentPicker`, unified `#` source mention autocomplete (`SourcePicker[variant="mention"]` with `book` icon inside `Tile[md]` for `Вся библиотека`), and removed `autoFocus: true` from `Composer`.
  - **`ChatDS.dc.html`, `Ask.dc.html`, `Confirm.dc.html`, `ChatPanel.dc.html`:** Removed chat-settings right panel from `ChatDS`/`ChatPanel`, moved `.chat-dock` inside `.chat-scroll` for fullscreen chats.
  - **`Agents.dc.html` & `MyAgents.dc.html`:** Widened agent permission `SegmentedControl` (`.ag-perm-seg`, `.ma-perm-seg`) to `var(--sidebar-w)` (`280px`), removed `папка + N док.` knowledge count meta, replaced bottom red `Очистить память` button with a header `trash-2` `IconButton`, centered row `×` buttons, added inline 2-line `Показать полностью` / `Свернуть` toggle with a long memory note case, and made the manual-memory `+` button interactive (`--ink` when active).

## 2026-12-13.4

- **`Message/preview.html` (`ready` shot):** Replaced nested `<button class="cite-badge">` (`L.Citation`) inside `<button class="chip msg-source">` with `<span class="cite-badge">` (matching all artboards) so HTML5 no longer auto-closes the outer source button and leaves empty white pills in `shots/components/Message/ready.png`.
- **`Home.dc.html` Composer vertical centering:** Centered the `Composer` vertically on the viewport (`padding-top: max(var(--space-12), calc(50vh - var(--space-14) * 3))`) without altering any internal layout.
- **`CHANGELOG.md`:** Translated historical changelog entries up to `2026-11-29.3` (inclusive) into English.

## 2026-12-13.3

- **UI Bugfixes (`Message`, `Agents`, `Edits`, `Home`):**
  - **`Message` follow-up tree (`bundle.js`):** Moved the save/source icon (`.msg-fu-save`) to the left of the `.msg-fu-label` text (right after `.msg-elbow`) instead of after the trailing arrow.
  - **`Agents.dc.html` & `Edits.dc.html` Rail:** Migrated `railProps` to canonical `L.Rail` `brand`/`items`/`footer` props so the active `folder-open` icon is no longer overwritten by `rail-dot` children.
  - **`Edits.dc.html` Right Chat Panel:** Switched the message container to `L.Panel.Messages` with `compact: true` on `L.Message` to match `ChatPanel.dc.html` spacing and layout.
  - **`Home.dc.html` Attention Rows & News Pill:** Changed `.home-row-what` from `flex: 1 1 0` to `flex: 0 1 auto` so `?` and `!` `StatusIndicator` badges sit immediately after the text just like in `Недавнее`, removed hover `actions` (`Открыть`) so attention rows behave identically to recent rows, tightened `.home-col` gap from `--space-8` to `--space-5`, and positioned `.home-news-pill` out of flow inside `.home-head` so dismissing it causes zero layout shift.

## 2026-12-13.2

- **State Architecture Simplification (Knowledge Bases, Additive `#Вся библиотека`, Agent-Only `Composer`, Local vs Shared Agents & Canonical 6 Capabilities):**
  - **Knowledge Bases + Tags (removed «Области»):** Replaced «Области» (`areas`/`SCOPES`) with first-class **Базы знаний** (`database` icon, many-to-many collections) + flat `#теги` across `Sources.dc.html` (3 sidebar zones, header/island/upload/settings/`Ctrl+K`), `SourcePicker` (removed `allRow`), `Panel.Knowledge` (`isBase`), `Dialog/folder-settings` (kept row title `Источники`), `Sidebar/sources`, `Island`, `ChatPanel`, `Agents`, `ChatDS`, `Edits`, `MyAgents`, `AgentLibrary`, and `AgentPublish`.
  - **Agent-Only `Composer` & Explicit `#Вся библиотека` (`Composer/preview.html`, `Home`, `ChatDS`, `ChatPanel`, `Edits`, `Ask`, `Confirm`):**
    - Removed model selector and `SourcePicker` from `Composer` across all chats (leaving only the Agent picker on the right `[Агент ▾] [🎙] [↑]`; model settings stay in Chat Settings `Panel` / Agent page).
    - Unified `Composer` bar across all real states (`[📎]` left; `[📎] [Без папки ▾]` on `Home`; removable `Chip[variant="scope"]` `Вся библиотека ×` only when explicitly invoked via `#Вся библиотека`).
  - **Local Folder Agents vs Shared («Мои агенты») & Canonical 6 Capabilities (`MyAgents`, `AgentLibrary`, `AgentPublish`, `Agents`, `ChatPanel`, `Edits`, `Confirm`):**
    - Separated local folder agents from linked shared agents (`Общий` meta, read-only banner with `Редактировать глобально` / `Сделать локальную копию`, local `Память`) and renamed promotion actions to `Перенести в Мои агенты` / `Сохранить копию в Мои агенты`.
    - Unified permissions/tools to 6 canonical capabilities (`Поиск по источникам`, `Поиск в интернете`, `Правка документов` without pre-moderation `Спрашивать`, `Создание документов`, `Удаление документов` without `Всегда`, `Выполнение кода и расчётов`) and fixed `AgentLibrary` `Auto` templates to `depth: 'Гибкая'`.
  - **Consistency & Tech Debt Cleanup:**
    - Distinguished `ReviewIsland` (`Отклонить в файле` / `Принять в файле`) from `composer-band` (`Отклонить все` / `Принять все`, compact `Отклонить` / `Принять все` in 340px panels).
    - Aligned sidebar `PaneHead` `+` icon to `16px` (`h(L.Icon, { name: 'plus', size: 16 })`) across all artboards to match `funnel` and DS `Sidebar/preview.html`.
    - Fixed `FileEdits` / `Composer` file-row action gap (`gap: var(--space-2)` between diff stats and actions, `gap: 0` + `20×20px` `icon-btn-sm` inside `.fe-row-actions`/`.composer-row-actions` so `✓` and `×` sit tightly grouped).
    - Unified UI typography scale in `bundle.css`: moved `Composer` inputs/draft/mirror, `Message` trace header/steps/generation-info title (`7 шагов · 14,0 с` → `12px`), `AgentCard` role description, `Ask`/`Permission` options & inputs, `Field`/`TextInput`/`Textarea`, `Checkbox`/`Radio`/`Switch`, and `FolderSettings` title from `16px` (`--text-base`) to `14px` (`--text-sm`) / `12px` (`--text-xs`), and stripped rogue internal DS CSS overrides from artboard `<style>` blocks.
    - Made document `Island` status-only opening `Настройки папки` (removed duplicate `Автодополнение` toggle), switched fullscreen chat settings icon to `sliders-horizontal`, and removed legacy «Запуски графов» (`isGChat` / `chat-graph` / `kind: 'run'`) across `Home`, `Profile`, `ChatPanel`, `Agents`, `Edits`, `MyAgents`, and `AgentPublish`.
    - Synchronized `Dialog/agent-publish`, `Dialog/agent-update`, `AgentPublish.dc.html`, `MyAgents.dc.html`, and `AgentLibrary.dc.html`: unified `--surface` + `1px solid var(--line)` card surfaces (`.publish-preview` with `Tile[lg]` + Name + Description only, scrollable `.publish-klist`), added `SegmentedControl` visibility (`По ссылке` / `В библиотеку`), restored canonical rectangular `Button` (`--radius-sm`, `36px`) inside modals and update banners, simplified agent update to 3 flat summary rows (`Инструкция · Изменена`, `Права · Изменены`, `Источники · Обновлены`) without breakdown or per-item checkboxes, and replaced purple-tinted update banners with calm `.upd-callout` / `.publish-banner` quotes with a rounded `--accent` vertical bar.
    - Promoted `#теги` to lightweight source metadata (`#тег` without redundant `PDF · ` prefix) + DS-tinted pill-filter bars (`--tag-tint`/`--tag` in `SourcePicker` `tagFilters` and `.publish-tag-bar` in Publish) so tags publish with their sources and filter concrete Knowledge Bases & Sources without ever acting as standalone knowledge containers; added Knowledge Base duplication (`Дублировать` with undo toast) in `Sources.dc.html` context menu.

## 2026-12-13

- **UI Kit Component Specifications, Universal `Picker`, `Tile.ext`, `Chip`, `Activity` & Artboard Migration:**
  - **Tokens & Documentation (`tokens.json`, `design-system/project/README.md`, 47 `components/*/README.md`):**
    - Added canonical tokens: `--icon-xs` (`10px`), `--text-4xs` (`7px`), `--palette-w` (`640px`), `--radius-2xs` (`2px`), `--border-accent` (`2px`), and `type.families.math` (`--font-math`).
    - Updated `ui-title` (`16px` -> `14px`) and `info` / `info-tint` descriptions to match canonical 14px headers and `StatusIndicator[new/unread]` blue 7px dot.
    - Added per-component `README.md` specifications across all 47 canonical component folders (including `components/Picker/README.md` + `preview.html`).
  - **Universal `Picker` + `PickerRow` + `Picker.Group` (`bundle.js`, `bundle.css`, `Picker/preview.html`):**
    - Implemented and exported `Luminescence.Picker`, `Luminescence.PickerRow` (`Picker.Row`), and `Picker.Group` with fixed compact layout, unified `padding: var(--space-1.5)` across `header`/`content`/`footer`, full-bleed `1px solid var(--line)` dividers, and content-edge `PickerRow` padding (`padding: var(--space-1.5) var(--space-2)`, `gap: var(--space-2.5)` for 2-line/`tile-md` rows).
    - Composed `FolderPicker`, `AgentPicker`, `SourcePicker`, `ModelPicker`, and `Participants` on top of `Picker` + `PickerRow` + `Picker.Group`; fixed `AgentPicker` row padding and `.row.is-on > .icon.picker-check` (`--accent`) specificity; unified `IconPicker` width (`280px`), `AgentPicker`/`Participants` (`340px`), `CommandPalette`/`Dialog wide` (`--palette-w` `640px`), and `.picker-group` contrast (`--subtle`, `--weight-medium`).
  - **Primitives, Shell & Composites (`bundle.js`, `bundle.css`, `Activity/preview.html`):**
    - Fixed `Tile.ext` sizing (`--text-4xs` `7px` in `xs`/`sm` and `.ext-4` in `md`, `--text-3xs` `8.5px` in `md`, `--text-tile-sm` `11px` in `lg`, `letter-spacing: -0.02em`) with automatic 2–4 character extension detection.
    - Unified `Chip` (`scope`/`mention`/`tag`) to `height: var(--tile-24)` (`24px`) and `padding: 0 var(--space-2)` with `.has-leading`/`.has-close` modifiers.
    - Fixed `ListRow` hover-hiding for `.status-done`/`.status-dot`, `Button`/`IconButton` `:not(:disabled)` and hover/active states, `Kbd` `inline-flex`, `Tooltip` `role="tooltip"`/`.tip-bl`, `SegmentedControl` `.seg.is-auto` cascade, `Sidebar` padding/group contrast, `WorkspaceHeader`/`Panel` `--line` borders and `Panel` scroll/width, `EditingIsland` `--weight-bold`/`--selected`/`--font-math`, `ReviewIsland` `26px` `Button[variant="fill"]` and `12px` icon, `Composer`/`Comment` send hover and `<label>` semantics, `Document` `.doc-lv` reset, `Ask`/`Permission` `12px` icon, and added full-bleed `1px solid var(--line)` header/footer dividers in `Dialog[variant="folder-settings"]`.
    - Fixed `Activity` month-column alignment via computed `--act-weeks` (`W = Math.ceil(cells.length / 7)`), normalized `months` array, tail-label overflow guard (`w > W - 3`), `role="img"`, and `--radius-2xs` cells (`Activity/preview.html` synced to 39 weeks).
  - **Artboard Cleanup (`Sources`, `Home`, `Edits`, `MyAgents`, `ChatPanel`, `Profile`, `AgentPublish`):**
    - Migrated `Sources.dc.html` area pill (`Теория`) to `Chip[variant="mention"]`, source rows to `ListRow` + `actions` + `Tile[ext]` + `trailing` `StatusIndicator`, and `Sources` `WorkspaceHeader` icon (`WorkspaceHeader/source` & `Sources.dc.html`) to `Tile[size="xs"]` with first-letter extension (`P`, `D`, `X`, etc.) + canonical `.wh-status.is-done` (`--success` green for saved, `--subtle` muted for unsaved, added `WorkspaceHeader/source-unsaved` shot); moved `Home.dc.html` `StatusIndicator` to `trailing`; aligned `Tile` sizes and `.ico-md` wrappers across `Edits`, `MyAgents`, `ChatPanel`, `Profile`, and `AgentPublish`.
    - Fixed `.gut` vertical margin bar alignment inside bullet lists (`Edits.dc.html` & `bundle.css` `.doc ul li > .gut`) so the purple gutter sits cleanly in the left margin aligned with paragraphs.
  - **Interactive Editor Table (`Document.Table`), Claude Docs Margin Comments (`Comment`, `Document`) & Message Follow-up Tree (`Message`):**
    - Promoted the interactive editor table (`.tbl`, `.tbl-grid`, `.tbl-grip`, `.tbl-handle`, active/selected cell states) into `Luminescence.Document.Table` with a canonical `Document/table` shot; unified outer table corners to rounded `var(--radius-md)` (`8px`) and enlarged `.tbl-handle` to `var(--space-2.5)` (`10px`) with a `var(--border-accent)` (`2px`) `--surface` ring.
    - Redesigned document comments on a calm monochrome architecture: `Document.MarginLayout`, unified `Comment.Pin` (`[Icon|Tile] [count] [StatusIndicator?]` with `idle`/`working`/`unread` states), calm 2-state `.doc-note` highlights (`--note-tint` / `--highlight`, removed inline `.doc-note-badge` and purple text pulse), and monochrome `Comment` thread cards (`--gutter-w` `3px` neutral quote bar, right-aligned `.comment-head-acts` resolve/more actions, native `.comment-msg` working state with `StatusIndicator[working]` in `.comment-who` and muted `.is-status` placeholder text, disabled `.comment-send` when empty; edit review stays exclusively in `ReviewIsland`; added `Comment/pin-*`, `Comment/working`, and `Document/highlights` shots).
    - Fixed `.msg-tree` / `.msg-fu` / `.msg-elbow` alignment and compact `fit-content` hover (subtle color + underline on `.msg-fu-label` with `cursor: pointer`, removing the full-width hover highlight bar).

## 2026-12-12

- **Sidebar, Header, Panel, StatusIndicator & Profile Activity polish (`bundle.css`, `bundle.js`, `ChatPanel.dc.html`, `Agents.dc.html`):**
  - Removed duplicate top padding on `.sidebar-scroll` (`padding-top: 0`, matching `.sidebar-list`) and tightened `.sidebar-group:first-child` (`padding-top: var(--space-1)`).
  - Unified header/navbar title font size to `var(--text-sm)` (`14px`) across `.wh-path`, `.sidebar-title`, `.sidebar-pane-head`, `.panel-title`, and `.panel-chat-switch`.
  - Increased top padding on `.panel-orchestrator-wrap` from `var(--space-1)` (`4px`) to `var(--space-3)` (`12px`) for balanced spacing below the `Настройки чата` header.
  - Unified `StatusIndicator` `status="new"` to render the blue dot (`.status-dot.is-unread`) centered inside `.status`, and moved `ChatPanel.dc.html` sidebar status indicators from `leading` to `trailing` so item icons are never replaced by status indicators.
  - Made `.act-card-full` stretch its grid and cells across the full card width in `Profile.dc.html` (`minmax(0, 1fr)` + `aspect-ratio: 1`), eliminating the right-side gap.

## 2026-12-06

- **DS Bundle Refactoring, Visual Bugfixes & Crutch Cleanup:**
  - **Tokens & Icons (`tokens.json`, `assets/Icons/minus.svg`, `bundle.js`):** Added `border-stroke` (`1.5px`), `duration-spin` (`900ms`), and `duration-pulse` (`1400ms`) tokens; added `assets/Icons/minus.svg` for `Checkbox/mixed*`; stripped 101 broken nested `<svg stroke-width="2">` prefixes in `bundle.js` `ICONS` so `stroke-width="var(--stroke-*)"` applies properly; replaced hardcoded `#hex` colors and duplicate `id="g"` gradients in `logo-dot` / `quick-actions`; added `14: "var(--stroke-14)"` to `STROKE_VAR`.
  - **6 Confirmed Visual Bugfixes (`bundle.js`, `bundle.css`, `preview.html`):**
    1. `AgentCard`: restored `pencil` icon for `toolsCount`, `copy` icon for `copiesCount`, and `.agent-verified` / `.agent-badge.is-fresh` classes.
    2. `AgentPicker`: added `.picker-foot.is-stack` so `footerActions` stack vertically (`Библиотека агентов` / `Настройки чата`) without affecting `FolderPicker`.
    3. `CommandPalette`: flattened `.palette-group` to a group-heading sibling inside `.palette-list` instead of a wrapping container, eliminating triple-stacked horizontal padding.
    4. `Message` & `ModelConfig`: mapped trace step tones (`route`, `think`, `book`, `web`, `answer`) to default 12px icons (`route`, `lightbulb`, `book`, `globe`, `align-left`) and fixed double-rotated chevrons.
    5. `Message/saving` & `Message/saved`: styled `.msg-fu-label` cleanly, added `status: "work" | "done"` `.msg-book` rendering in `Message`, and updated `Message/preview.html`.
    6. `Permission`: switched note `<textarea>` from hardcoded `rows: 2` to dynamic `1`-row default matching `Ask`, and restored `hover: true` on the first file row in `Permission/preview.html` (`dangerous`).
    7. `Composer` & `FileEdits`: restored `16px` `paperclip`/`mic` icon sizing in `Composer` (`IconButton` default `md` instead of `sm`) across `Composer/preview.html` and artboards; grouped `+-` diff stats (`.fe-stats`, `gap: var(--space-1\.5)`) and `✓ ×` row actions (`.fe-row-actions` / `.composer-row-actions`, `gap: var(--space-0\.5)`) into separate containers with dedicated gaps.
  - **DS & Bundle Cleanup (`bundle.js`, `bundle.css`, `index.d.ts`, `preview.html`):** Fixed `Field` duplicate `pickDom` + added `.field-error` styling, fixed `IconPicker` hues + `TextInput` reuse, fixed `Panel.Knowledge` `"neutral"` tone, `RailItem` duplicate `rail-nav-btn`, `Chart.Split` `--f`/`--c` tokens, `index.d.ts` `Document.Paragraph`, and subcomponent `class` fallback; replaced retired `.check` in `:has(...)` with `.cb`, removed 59 dead CSS rules from `bundle.css`, and replaced 7 off-token showcase widths in 6 `preview.html` files.
  - **Artboards & Snapshot Runner (`project/*.dc.html`, `canvas.json`, `scripts/shots.mjs`):** Added `"is_interactive": false` to `SourcesNotes.dc.html`; fixed `ChatDS.dc.html` `<sc-if value="{{settingsOpen}}">` wrapping `<main>`, `Edits.dc.html` malformed `--:` and unescaped `--space-0.5`, and `ChatPanel`/`Edits` nonexistent `--space-5\.5` -> `--space-14`; removed duplicated `armAskFoot()` hacks in `Ask`/`Confirm`, replaced inline Auto `<svg>` in `ChatDS`/`Confirm` with `L.Icon` (`quick-actions`), removed 228 dead CSS rules and 3 orphan classes (`.chat-empty-card`, `.ed-sel-hot`, `.doc-md`), and replaced off-token `1440px`/`900px`/`1.5px` literals; cleaned up `scripts/shots.mjs` (`tokens.json` caching, `tokenPx` profile constants, canonical `components/lib/` React UMD path, `<textarea>` preservation via `textContent`, removed duplicate `ModelConfig` check and `data-baoyu` hack).

## 2026-12-05

- **Native DS Component Architecture (`bundle.js` + `<x-import>`):**
  - **Design System React 18 Bundle (`design-system/project/components/bundle.js`, `components/lib/`, & `index.d.ts`):** Implemented `window.Luminescence` exporting all 46 canonical components + 105 embedded SVG icons from `assets/Icons/*.svg` on top of `bundle.css` and `tokens.json`; added local React 18 UMD bundles in `design-system/project/components/lib/` and updated `design-system/project/design-system.json` & `README.md`.
  - **Surgical `bundle.css` & `preview.html` Updates:** Added standalone `button.switch` interactive states, generalized `.row.is-danger`/`.is-locked`, added `.island-chip.is-on`/`:disabled`, `.island-btn.is-on`, and `.panel-chat-switch-text.is-placeholder`. Migrated all 46 `components/*/preview.html` files to mount via `window.Luminescence.*`, adding missing artboard-used shots (`StatusIndicator/dot-*`, `Button/danger-fill`, `IconButton/sm`, `IconPicker/photo`).
  - **12 Interactive Artboards Migrated In-Place:** Updated `Home`, `Ask`, `Confirm`, `ChatDS`, `Profile`, `AgentLibrary`, `Sources`, `Agents`, `MyAgents`, `AgentPublish`, `Edits`, and `ChatPanel` to link `bundle.js`, mount DS components via `<x-import component-from-global-scope="Luminescence.*" dc-props="{{...}}">`, and drop duplicated DS markup/CSS while preserving 100% of original mock data, `DCLogic` state, and layout parity.
  - **Rules & Snapshot Runner:** Updated `.agents/rules/*.md`, `AGENTS.md`, and `scripts/shots.mjs` (local React 18 + `bundle.js` injection in `shootComponents`, `"shared"` page exclusion in `shootArtboards`/`layoutSlots`).

## 2026-12-02

- **DS Components (`TextInput`, `Textarea`, `ModelConfig`), Right Panel Parity & Component Polish:**
  - **Tokens & New Components:** Added `textarea-max-h: 252px` to `design-system/project/tokens.json`; added canonical `TextInput` (`idle`, `hover`, `focus`, `disabled`, `error`, `inline`), `Textarea` (`idle`, `hover`, `focus`, `disabled`, `error`, `auto-grow`, `overflow-scroll` with `field-sizing: content` and `max-height: var(--textarea-max-h)`), and `ModelConfig` (`auto-on`, `manual`, `params-open`, `panel`) components in `design-system/project/components/`, `bundle.css`, `README.md`, and `.agents/rules/architecture-and-taxonomy.md`.
  - **Right Panel, Table, Diff & Gutter Parity (`Edits.dc.html` ↔ `ChatPanel.dc.html`):** Fixed `.ed-panel` width to `var(--chat-panel-w)` (`380px`), unified `.panel-lead-chip` and single-line `.composer-sum` (`"2 файла"`), fixed `.msg-user.msg-compact` width, and aligned `.ed-doc-ul > .ed-chg > .gut` to the editor's left border; restored `cls` diff line colors in `ChatPanel.dc.html` `editsOf`, fixed `workTone: workIc.tone` on the working-agent `.tile-xs`, and migrated both interactive tables to `.tbl` + `.tbl-scroll`.
  - **`Agents.dc.html` ↔ `MyAgents.dc.html` Parity:** Unified `.textarea.is-tall` (`field-sizing: content` + `max-height: var(--textarea-max-h)`), `.text-input.is-inline`, and centralized `.agent-meta-bar`, `.agent-hues`, `.agent-cat-btn` in `bundle.css`.
  - **DS Polish (`Composer`, `Message`, `Comment`, `SourcePicker`):** Set uniform `min-height: var(--control-sm)` (`30px`) on `.composer-band .row` and `.composer-rsum`, fixed `.composer-compact` single-line `.composer-bar`, enabled full-row hover including accept/reject buttons in `.composer-files .row`, made expanded agent rows clickable (`<button class="row">`), removed background from `.msg-book.is-work` in `Message/saving`, aligned `.msg-elbow` in `saving`/`saved`, split `"· <time>"` into separate elements in `Comment`/`Message`/`ChatDS`/`ChatPanel`/`Edits`, removed `.row.is-on` background on rows containing checkboxes/switches/radios, updated `Message/generation-info` to render the full `.msg-info` panel (`720px` column width) with baseline-aligned `.msg-info-head`, and regenerated all `shots/components/` and `shots/artboards/` snapshots in Docker.

## 2026-12-01.2

- **Full DS ↔ Artboard Parity Gate (`scripts/parity.mjs` / `npm run parity:ci`), 47 New Tokens, & 12-Artboard Refactor:**
  - **Tokens (`design-system/project/tokens.json`):** Added 47 tokens — `color.backdrop`; `spacing.space-12`, `spacing.space-14`; `size.dot-size`, `size.avatar-lg`, `size.comment-w`, `size.modal-md-w`, `size.modal-lg-w`, `size.modal-wide-w`, `size.catalog-w`, `size.profile-w`, `size.profile-side-w`, `size.scrollbar-w`, `size.header-h`, `size.icon-xl`, `size.radio-border`, `size.act-cell`, `size.chart-h`, `size.gutter-w`, `size.dot-offset`; `font-size` (`text-3xs`..`text-2xl`, `text-sub`); `font-weight` (`weight-regular`..`weight-bold`); `line-height` (`leading-zero`..`leading-relaxed`) — eliminating all literal `font-size`, `font-weight`, `line-height`, and off-token `px` values across DS and all 12 artboards.
  - **DS Visual & Layout Fixes (`bundle.css` & `components/*/preview.html`):** Restored white `.app-panel` (`var(--surface)`), thin arrowless scrollbars (`width: var(--scrollbar-w)`, `*::-webkit-scrollbar-button { display: none; }`, zero `scrollbar-gutter: stable`), frameless `36×36` (`tile-lg`) orchestrator switcher in `Panel/preview.html` (`chat-settings`), single-line `.seg.is-auto`, `tile-sm` (`24px`) agent icons in `Sidebar/my-agents`, borderless `.tile`, and `assets/Avatars/sample-user.svg` replacing inline base64 PNGs.
  - **12-Artboard Zero-Crutch Refactor:** Eliminated sibling `margin` crutches, double spacing, empty flex spacers, and local `bundle.css` overrides across all 12 interactive artboards (`Home`, `Ask`, `Confirm`, `ChatDS`, `Profile`, `AgentLibrary`, `Sources`, `Agents`, `MyAgents`, `AgentPublish`, `Edits`, `ChatPanel`), restoring `MyAgents` centered `.agent-sheet`, `Agents` `.sidebar-list` `2px` gap, `AgentPublish` background, `Profile`/`AgentLibrary` single-line `"12 месяцев"`, and `Edits` / `ChatPanel` 1:1 visual & DS parity.
  - **Blocking CI Parity Gate (`scripts/parity.mjs`):** Documented in `.agents/rules/artboards.md` and `.agents/rules/styles-and-tokens.md`, wired into `package.json` (`parity`, `parity:ci`) and `.github/workflows/ci.yml`; enforces Layer 1 (static tokens/rules/CSS overrides/SVG stroke-width) and Layer 2 (live Playwright 1440×900 computed styles + normalized DOM signatures across all 43 components + `.app-rail`/`.app-sidebar`/`.app-panel`/`.seg.is-auto` and all 12 artboards).

## 2026-12-01

- **DS & Artboards Final Polish (13 Review Remarks & Popover Synchronization):**
  - **`.tile`↔Text Gap Normalization & Sidebar Rhythm:** Documented and enforced the 4-tier `.tile`-to-text gap scale (`--space-1.5` 6px, `--space-2` 8px, `--space-2.5` 10px, `--space-3` 12px) across `bundle.css` and `design-system/project/README.md` (including `.chip` gap). Unified `Sidebar` horizontal padding rhythm (`8px` box edge / `16px` icon+title edge via `.sidebar`, `.sidebar-head`, `.sidebar-folder-btn`, `.sidebar-banner`, `.sidebar-zones`, `.sidebar-list`, `.sidebar-seg-wrap`).
  - **KPI Typography & Panel Controls:** Changed `.chart-kpi-val span` / `.chart-head span` to direct-child `> span` with explicit `color: var(--ink)` on `strong` so `@design-canvas` runtime `<span>` wrappers never override `20px` KPI numbers. Added `.panel > .tabs { padding: 0 var(--space-4); }` and canonical flush-left `.model-gen-toggle`.
  - **`FileEdits`, `FolderPicker`, & `Composer`:** Replaced `"Применить"` word button on cancelled `FileEdits` rows with compact `↩` (`undo-2.svg`) reset button; moved `.picker-foot-hint` (`↑↓ ↵`) inside `.picker-foot-add` for full-width hover and wrapped `.picker-empty` inside `.picker-body`; added `.composer-band` / `.row` L/R padding in `edits-open` and right-side agent selector before `Auto` across DS chat `Composer` previews.
  - **Simplified `Dialog/agent-publish` & `Dialog/agent-update`:** Replaced the overloaded two-column publish dialog and checkbox-heavy update dialog with focused `480px` single-column modals (`Комментарий к версии` optional textarea on publish, author's release comment banner + 3 concise read-only change rows on update).
  - **All 12 Artboards & Hidden Popovers Synced:** Migrated `FolderSettings` (`sb.fsOpen`) and `FolderPicker` (`sb.swOpen`) onto canonical `.pop.dialog.folder-settings` and `.pop.picker` across `Agents`, `MyAgents`, `AgentPublish`, `ChatPanel`, and `Edits`; fixed `Agents` `.model-gen-toggle`, `MyAgents` `20px` banner-to-tabs gap and simplified modals, `AgentPublish` simplified modal, `ChatDS` right-side agent selector + editable `Параметры генерации` + `.qa` `Auto` sparkle, and `ChatPanel`/`Edits` `↩` reset-to-pending `FileEdits` behavior.

## 2026-11-30.2

- **DS & Artboards Visual Fidelity, Centering, & Interactive Restoration (38 Review Fixes):**
  - **Tokens & Fonts:** Self-hosted `STIXTwoText-Regular.woff2` and `STIXTwoText-Italic.woff2` in `design-system/project/fonts/`, registered them in `design-system/project/tokens.json` (`type.fonts`), `scripts/fonts.css`, and `scripts/shots.mjs`, and restored `STIX Two Text` formula rendering in `Document`. Added `.gitattributes` and `"endOfLine": "lf"` in `.prettierrc.json` for deterministic LF hygiene.
  - **Button Pill Paradigm & Primitives:** Documented `.btn` (`36px`, `--radius-sm`) vs `.btn.btn-pill` (`26px`, `--radius-pill`, `pill-fill`/`pill-line`/`pill-quiet`) in `Button/README.md` and `design-system/project/README.md`; removed `padding-top: 1px` on `.tile-xs`/`.tile-sm`; fixed `.showcase-names` grid-row alignment in `Checkbox`, `IconButton`, `Radio`, and `Switch` and removed `background: var(--hover)` from `.icon-btn.is-focus`; set `.seg button` default to `12px`, `.tabs` flush-left (`padding: 0`) with sibling spacing, and vertically centered `StatusIndicator`.
  - **Native Flexbox Messages & Universal Shot Centering:** Refactored `.msg-user` onto native CSS Flexbox (`align-self: flex-end; width: fit-content; margin: 0`), removed `.msg-bubble`, centered `.msg-tree`, `.cite-badge`, and `.row-more`, and enforced a strict 4-side `PAD = 16px` bounding-box centering assertion in `scripts/shots.mjs` across all 43 components.
  - **Component Restorations:** Restored `AgentCard` `320px` width + `Auto` sparkle; `Chart` adaptive `.chart-kpis`, 30-day token curves, `12px` `.seg`, and `"Курсовая работа"` (removed `"· граф"`); `IconPicker` (`Буква`, `Знак`, `Эмодзи` with 24 emojis + 8 color swatches); `Island/source` `.divider-v`; `AgentPicker/orchestrator-select` (`.row` + `.tile-xs` + check) and `ModelPicker` subtle selection + `24px` `.qa` `Auto` sparkle; `Dialog` (`confirm` rectangular `.btn`, `folder-settings`, `agent-publish`, `agent-update`); `Sidebar` (`48px` `16px` header, `--bg` surface, calm `--rail` banner, `20px` tiles, `18px` header icons); `Ask` (`1, 2, 3` `.ask-num` badges) & `Permission` (borderless inline `.perm-foot` + `24px` optical pencil alignment); `FileEdits/folder-changes` (removed `"ждёт"` and `↗`, added `+N −M` and Pending / Applied / Cancelled per-file actions); `Comment` & `Composer` (mention wrapping, `recording` waveform, `.qa` `Auto` sparkle, consistent `--cite` book icon, rounded-square `.tile-xs`, unified `.composer-bar` on band variants).
  - **12-Artboard Sync & Restoration:** Restored `project/Edits.dc.html` interactive tables (`.tbl*` CSS on DS tokens + live row/col insertion), `project/AgentPublish.dc.html` dimmed `MyAgents` workspace backdrop, `project/Confirm.dc.html` inline borderless `.perm-foot` + `armAskFoot()`, `project/Sources.dc.html` `.sidebar-zones` inset, `Agents.dc.html`/`MyAgents.dc.html` flush-left `.tabs` (`sc-for { display: none; }`), and synced `Home`, `Ask`, `ChatDS`, `ChatPanel`, `Profile`, and `AgentLibrary`.

## 2026-11-30

- **DS-4 (Full `shootArtboards` + `shootComponents` restoration, metadata sync, and release):**
  - Removed `--components-only` from `shots:ci` in `package.json` so CI and local `shots:ci` regenerate both all 43 component shot folders (`shots/components/*/*.png`) and all 12 `1440×900` artboard PNGs (`shots/artboards/*.png`).
  - Tightened `.github/workflows/ci.yml` deterministic shot verification to `[ -z "$(git status -s shots/)" ] && git diff --exit-code shots/`.
  - Updated `design-system/project/README.md` component catalog to match the 43 canonical components in `design-system/project/components/`.
  - Ran `ds-sync` (`project/ds/luminescence/`), verified `artifact.mjs check .`, `artifact.mjs check design-system`, and `ds-sync --check`, regenerated all component and 12 artboard PNGs (`Home`, `ChatDS`, `Ask`, `Confirm`, `ChatPanel`, `Edits`, `Sources`, `Agents`, `MyAgents`, `AgentPublish`, `AgentLibrary`, `Profile`), and visually inspected all 12 artboards.

- **DS-3C (Migrate `MyAgents`, `AgentPublish`, `ChatPanel`, and `Edits` onto canonical `bundle.css` components):**
  - Linked `ds/luminescence/components/bundle.css` right after `./support.js` in `project/MyAgents.dc.html`, `project/AgentPublish.dc.html`, `project/ChatPanel.dc.html`, and `project/Edits.dc.html`.
  - Replaced monolithic copy-pasted `<style>` blocks (1,136–1,268 lines per board) with minimal 210-line page-level layout/positioning CSS using `var(--*)` tokens from `design-system/project/tokens.json` only (`0` `#hex`/`rgb(`/`rgba(` literals in `<style>`, `0` undefined tokens, `0` hardcoded numeric `stroke-width` attributes).
  - Mounted canonical `bundle.css` classes (`.rail`, `.sidebar` at `var(--sidebar-w)` with `.sidebar-seg` in `MyAgents`, `.panel.panel-chat`, `.dialog.dialog-wide.dialog-publish` in `AgentPublish`, `.dialog-upd-list`/`.dialog-upd-row`/`.dialog-diff` in `MyAgents`, `.agent-card`, `.tabs`, `.seg`, `.field`, `.row`, `.btn`/`.btn-fill`/`.btn-line`, `.icon-btn`/`.icon-btn-toolbar`, `.chip`, `.cite-badge`, `.checkbox`, `.switch`, `.pop.menu`/`.pop.picker`/`.pop.icon-picker`, `.palette`, `.toast`, `.msg-caret`, `.tip`) and unified interactive state classes onto `.is-on` / `.is-mixed` / `.is-disabled` / `.is-danger`.
  - Added `type="button"` to all `<button>` elements and `aria-label` to all `<input>`/`<textarea>` elements, and replaced `"откачено"` with `"отменено"`.

- **DS-3B (Migrate `ChatDS`, `Ask`, `Confirm`, and `Agents` onto canonical `bundle.css` components):**
  - Linked `ds/luminescence/components/bundle.css` right after `./support.js` in `project/ChatDS.dc.html`, `project/Ask.dc.html`, `project/Confirm.dc.html`, and `project/Agents.dc.html`.
  - Replaced monolithic copy-pasted `<style>` blocks (800–1,350 lines per board) with minimal page-level layout/positioning CSS using `var(--*)` tokens from `design-system/project/tokens.json` only (`0` `#hex`/`rgb(`/`rgba(` literals, `0` undefined tokens, `0` hardcoded `stroke-width` attributes).
  - Upgraded `ChatDS`, `Ask`, and `Confirm` onto the unified `280px` `.sidebar` (`var(--sidebar-w)`) and `.wh` workspace header structure, and mounted canonical `bundle.css` classes (`.rail`, `.sidebar`, `.wh`, `.msg` / `.msg-user` / `.msg-assistant` / `.msg-trace` / `.msg-body` / `.msg-sources` / `.msg-actions` / `.msg-code`, `.composer`, `.dialog.ask-card` / `.perm-body`, `.tabs`, `.seg`, `.field`, `.row`, `.btn`, `.icon-btn`, `.chip`, `.tile`, `.status-done`, `.spin`, `.divider`, `.divider-v`, `.tip`, `.pop`, `.menu`, `.picker`, `.source-picker`, `.model-picker`, `.icon-picker`, `.toast`).
  - Migrated all interactive state classes to `.is-on` / `.is-mixed` / `.is-filled` and updated `armAskFoot()` in `Ask` and `Confirm` to target `.ask-card .ask-foot` and `.is-filled`.

- **DS-3A-Fix (Genuine `bundle.css` component composition across `Home`, `AgentLibrary`, `Profile`, `Sources`):**
  - Centralized `[data-tip]` hover/focus tooltip rules (`.tip`, `.tip-r`, `.tip-b`, `.tip-bl`, `.tip-br`, `.tip-t`, `.tip-tl`, `.tip-l`) once in `design-system/project/components/bundle.css` and synced to `project/ds/luminescence/components/bundle.css`.
  - Stripped all private component re-inventions and duplicated `.tip` rules from `<helmet><style>` in `project/Home.dc.html`, `project/AgentLibrary.dc.html`, `project/Profile.dc.html`, and `project/Sources.dc.html` (reducing `<style>` to 94–175 lines of page-level layout slots only).
  - Replaced private classes (`.home-composer*`, `.home-chip`, `.home-send`, `.wrow`, `.rrow`, `.home-avatar`, `.fchip`, `.lcard`, `.atabs`, `.apcard`, `.ipk*`, `.hm*`, `.card`, `.fld`/`.lbl`/`.inp`, `.froot`/`.flyin`/`.spop`/`.fmi`/`.mrow`/`.li`/`.qrow`, `.area`/`.tag`/`.sug`/`.addc`, `.bar`, `.btn-primary`/`.btn-secondary`) with canonical `bundle.css` classes (`.composer`, `.chip`, `.tile`, `.row`, `.btn-fill`/`.btn-line`/`.btn-quiet`, `.icon-btn`, `.seg`, `.field`, `.checkbox`, `.switch-row`, `.dialog`, `.pop`, `.menu`, `.picker`, `.icon-picker`, `.agent-card`, `.chart-card`, `.act-card`, `.act-grid`, `.toast`, `.divider`, `.divider-v`).
  - Eliminated all `#hex`/`rgba(` literals (outside `IC_PHOTO` SVG data URI) and undefined CSS variables (`--tile-32`, `--icon-xs`, `--space-3.5`, `--space-4.5`, `--space-7`, `--space-12`), verifying 100% of `var(--*)` against `design-system/project/tokens.json`.
  - Added `type="button"` to action/row `<button>` elements.

- **DS-2R-Clean (Deep HTML & CSS cleanup across `bundle.css` & all 39 components):**
  - Added Mandatory Line-by-Line Diff & File Review rules to `.agents/rules/ci-and-shots.md`.
  - Restored all 11 Layer 5 CSS sections (`Citation`, `FileEdits`, `Ask`, `Permission`, `Message` with full-width `.msg-code`, `Composer`, `Document`, `Comment`, `AgentCard`, `Chart`, `Activity`) plus `.btn-sm`, `.btn-danger-fill`, and `.sr-only` in `design-system/project/components/bundle.css`; replaced hardcoded `2px`/`4px` rings with `var(--focus-ring)` / `var(--space-1)`, unified `.palette-input`/`.picker-search`, `.palette-group`/`.picker-group`/`.sidebar-section`, `.menu-account-head`/`.panel-who`, removed no-op duplicate rules, and added native `:hover`/`:active`/`:focus-visible`/`:has(:focus-visible)` state rules.
  - Fixed Layers 1–2 (`Checkbox` mixed minus SVG, real `<input>` inside `Checkbox`/`Radio`/`Switch`, Russian showcase labels, removed empty `<span>`/`.showcase-ghost` fillers and `aria-pressed` on transient `is-pressed`, `IconButton` icon sizing, `StatusIndicator` `role="status"`, `Toast` button, `Tabs` `role="tablist"`, `SegmentedControl` redundant `aria-disabled`, `ListRow` `<button>` and non-duplicated `.row-actions`/`.status`).
  - Fixed Layers 3–4 (`Picker` & `ModelPicker` `role="dialog"`/`role="listbox"`/`role="group"`/`role="menuitem"`/`role="menuitemcheckbox"`, `var(--stroke-16)`, `.icon.picker-check`, `SourcePicker` `<button>` & `<input type="checkbox">`, `IconPicker` `role="radio"` + `aria-checked`, `CommandPalette` real `<input class="picker-search-input">`, `Panel` `<button role="switch">` & removed `.panel-composer` wrapper).
  - Fixed Layer 5 (`Comment` real `<textarea>`, `AgentCard` `<button class="agent-go">`, `Document` native `<table>`, `Ask` trimmed `<textarea>`, and `Composer`/`Message`/`FileEdits` reusing `.row` and `.btn`).
  - Synced `project/ds/luminescence/` and regenerated component reference PNGs via Docker (`shots:ci`).

- **DS-3A (Migrate first 4 interactive `.dc.html` artboards onto `bundle.css`):**
  - Linked `ds/luminescence/components/bundle.css` right after `./support.js` in `project/Home.dc.html`, `project/AgentLibrary.dc.html`, `project/Profile.dc.html`, and `project/Sources.dc.html`.
  - Replaced monolithic copy-pasted `<style>` blocks (1,150–1,500 lines per board) with `bundle.css` primitives/shell classes (`.rail`, `.sidebar`, `.pop`, `.menu`, `.row`, `.btn`, `.icon-btn`, `.chip`, `.tile`, `.seg`, `.checkbox`, `.switch`, `.spin`, `.toast`, `.truncate`) and minimal token-only board layout CSS (`0` `#hex` or `rgb(` literals in `<style>`), unifying `--sidebar-w: 280px` on `Sources`.
  - Migrated all interactive state classes to the unified convention (`.is-on`, `.is-checked`, `.is-danger`).

- **DS-2R-3 (Clean Layer 3 & 4 overlays/shell + strict `[data-shot]` invariant):**
  - Archived 10 retired duplicate folders (`AccountMenu`, `TocPopover`, `Popover`, `FolderPicker`, `AgentPicker`, `Participants`, `FolderSettings`, `FolderChatPanel`, `EditingIsland`, `ReviewIsland`) into `design-system/project/archived/components/` and removed their `project/ds/luminescence/components/` and `shots/components/` copies.
  - Centralized all 12 Layer 3 & Layer 4 components (`Menu`, `Picker`, `SourcePicker`, `ModelPicker`, `IconPicker`, `Dialog`, `CommandPalette`, `Rail`, `Sidebar`, `WorkspaceHeader`, `Panel`, `Island`) into `design-system/project/components/bundle.css` and refactored their `preview.html` files onto minimal flat HTML strictly reusing primitives and content composites (`.row`, `.btn`, `.icon-btn`, `.chip`, `.tile`, `.field`, `.seg`, `.tabs`, `.divider`, `.divider-v`, `.status`/`.spin`, `.msg`, `.composer`, `.agent-card`).
  - Enabled the strict `<div data-shot="<id>">` DOM invariant in `scripts/shots.mjs` (`shootComponents`) across all 37 canonical components and updated `fitWidth` for `Sidebar` and `WorkspaceHeader`.

- **DS-2R-1 (Clean Layers 1–2 primitives & flat semantic HTML):**
  - Strengthened `.agents/rules/styles-and-tokens.md` and `.agents/rules/architecture-and-taxonomy.md` with Minimal Flat Semantic HTML, Strict Primitive Reuse, and Unified State Modifier Convention (`.is-hover`, `.is-pressed`, `.is-focus`, `.is-on`).
  - Removed magic-number tokens (`radius-tile-24`, `radius-tile-32`, `tile-22`) from `design-system/project/tokens.json` and standardized `Tile` to 5 sizes (`xs`/`sm`/`md`/`lg`/`xl`).
  - Rewrote Layers 1 & 2 in `design-system/project/components/bundle.css` and all affected `preview.html` files (`.btn`, `.icon-btn`, `.checkbox`, `.radio`, `.switch-row` with CSS `::after` thumb, `.field-control`, `.seg`, `.tabs`, `.row`, `.chip`, `.tile`, `.divider`, `.divider-v`, `.truncate`).
- **DS-2A (Layers 1–2 centralization & `[data-shot]` contract):**
  - Updated `scripts/shots.mjs` (`shootComponents` `rootOf(el)` for bare `<div data-shot="<id>">` wrappers, and `WorkspaceHeader` `id === "agent"` -> `slots.agents`).
  - Added missing tokens to `design-system/project/tokens.json`: `tooltip-kbd-bg`, `radius-tile-24`, `radius-tile-32`, `tile-18`, `tile-22`, `tile-24`, `tile-52`, `spin-size`, `textarea-min-h`.
  - Centralized all Layer 1 (`Icon`, `Tile`, `Chip`, `Kbd`, `StatusIndicator`, `Toast`, `Tooltip`) and Layer 2 (`Button`, `IconButton`, `Checkbox`, `Radio`, `Switch`, `Field`, `SegmentedControl`, `Tabs`, `ListRow`) component CSS into `design-system/project/components/bundle.css` using `var(--*)` tokens only.
  - Cleaned all 16 `preview.html` files to link `../bundle.css`, keep only `.showcase-*` layout styles, and wrap every shot in a bare `<div data-shot="<id>">` with a single root element (`Field` mounts `.field` with label + control, `Checkbox`/`Radio`/`Switch` use unified `.checkbox`/`.radio`/`.switch-row` roots, non-cartesian `Icon`/`Tile` matrices).
- **English governance & DS-1 rules:** Translated `AGENTS.md` to English and replaced `.agents/rules/*.md` with 5 strict English rule files (`architecture-and-taxonomy.md`, `component-shots.md`, `styles-and-tokens.md`, `artboards.md`, `ci-and-shots.md`), enforced by Author + Independent Reviewer subagents.
- **Snapshot pipeline (`scripts/shots.mjs`):** Preserved `shootArtboards(browser)` for clean artboards (`DS-3`/`DS-4` and Artboard VRT in `luminescence-web`) while adding `--components-only` (temporarily enabled in `shots:ci` during `DS-1`–`DS-2`, with legacy `shots/artboards/` removed until `DS-4`). Updated `shootComponents` to inject `design-system/project/components/bundle.css` if present alongside `systemCss` tokens.

## 2026-11-29.3

- **`Tabs` snapshot contract:** Set explicit `width: 420px` on `.tabs` (matching `.col`) and added `display: inline-flex; align-items: center;` on `.tab` in `design-system/project/components/Tabs/preview.html` for exact vertical text centering; regenerated reference snapshots in `shots/components/Tabs/*.png`.

## 2026-11-29.2

- **Tokens and unified sidebar:** Added semantic tokens `sidebar-w` (`280px`), `auto-surface`, `auto-border`, `ai-line`, `table-head`, `ink-body`, `tag`/`tag-tint`, `csv`/`csv-tint`, `amber`/`amber-tint`, `teal`/`teal-tint`, `rose`/`rose-tint`, `slate`/`slate-tint`, `duration-*`, and `ease-*`. Unified left sidebar width to `--sidebar-w: 280px` across all sections (`Папки и чаты`, `Мои агенты`, `Источники`).
- **Full primitive state matrix:** Added and captured (`data-shot`) all interactive states (`idle`, `hover`, `pressed`, `focus`, `disabled`, `on`/`selected`/`mixed`/`active`/`error`) across `Button`, `IconButton`, `Checkbox`, `Switch`, `Radio`, `Field`, `SegmentedControl`, and `Tabs`.
- **New and expanded DS composites:** Added `FileEdits` (`inline-edit`, `pending-edit`, `folder-changes`) and `FolderChatPanel` components; expanded `ReviewIsland`, `AccountMenu`, `TocPopover`, and `Message` variants (including `reasoning`, `tool-call`, `action-log`, and `file-edits`).
- **Artboard unification (`project/*.dc.html`):**
  - Migrated `ChatPanel`, `Edits`, `Agents`, `AgentPublish`, and `MyAgents` to the unified `280px` sidebar (`var(--sidebar-w)`).
  - Aligned `Home.dc.html` with `Composer/preview.html` (`idle-home`: added the «Все источники» chip, `1px` divider, and voice input button); replaced the legacy pink recording banner `#FDF1F0` in `Edits`, `Agents`, `MyAgents`, and `AgentPublish` panel composers with the canonical `recording` state of `Composer`.
  - Cleared the active `ib-on` state from the «Папки и чаты» rail button in `ChatDS`, `Ask`, and `Confirm` when the left sidebar is closed; unified `.wh` header padding to `0 10px` (`--space-2.5`) across `ChatDS`, `Ask`, `Confirm`, and `Sources`.
  - Synced `arrow-right-left`, `panel-left`, `panel-right`, and `mic` icons with `assets/Icons/*.svg`; normalized `esc` label to `Esc` in `CommandPalette` and artboards; replaced raw hex literals with CSS token variables.

## 2026-11-29

Added tokens `ui-tooltip` (`12px/1.3`), `ui-xs` (`10.5px`), `body-sm` (`14px/1.5`), `hero-title` (`26px/1.25`, `letter-spacing: -0.015em`), `radius-xl` (`14px`), and `focus-ring` (`2px`) to `tokens.json`, and registered bundled `Inter` (400/500/600) and `JetBrains Mono` (400/500) `.woff2` fonts in `type.fonts`.

Migrated monochrome icons across all `preview.html` files from CSS mask `.glyph` to unified inline `<svg class="icon" ...>` markup with paths from `assets/Icons/*.svg` and `stroke-width="var(--stroke-<size>)"`. Documented the rendering approach in `README.md` and `Icon/README.md`.

Moved `shots/` generation to deterministic Docker runs in `mcr.microsoft.com/playwright:v1.65.1-noble` (`make shots` / `make shots-ci` and GitHub Actions CI) with Chromium flags `--font-render-hinting=none` and `--disable-lcd-text`, `reducedMotion: "reduce"`, `caret: "hide"`, and offline font routing from `design-system/project/fonts/`.

Fixed component snapshot contracts:
- `Field`: moved showcase captions outside `data-shot` and gave the field slot an explicit `320px` width.
- `Dialog`, `Menu`, and `bundle.css`: added `box-sizing: border-box` to component roots.
- `Tabs` and `SegmentedControl`: moved the `.seg` segmented switcher into `SegmentedControl`; `Tabs` now represents linear `.tabs` / `.tab-on` tabs with a `2px` `--accent` underline.
- `EditingIsland`: removed `position: absolute` from `.isl` for accurate `toolbar.png` capture.
- `Checkbox`, `Radio`, `Switch`: removed English `"Label"` placeholders and moved `data-shot` onto bare controls.
- `Cover`: removed the obsolete cover component folder.

In `Tile`, eliminated extra line height via `display: flex` on `.tile` and `.wrap`, moved `data-shot="*-unread"` onto `.wrap` (so the orange `.dot` is included in the shot), and sized the `*-folder` icon to the tile step (`32-folder` — 32×32, 64×64 with padding).

In `IconButton`, `.icon-button.foc` preserves hover background and color (`background: var(--hover); color: var(--ink)`).

In `StatusIndicator`, set `display: inline-block` on `.spin`.

In `Menu`, set `line-height: 1.4` on `.mi` items per the `ui-row` token.

In `Popover`, aligned `.tile` font size to `10.5px` (matching `Tile`).

In `Tooltip` and `Home.dc.html`, aligned trigger offset (`sideOffset`) to `6px` (`--space-1.5`).

## 2026-11-26

In `Composer`, vertically centered the «2 файла» row with the «Отклонить все» and «Принять все» buttons so the label is no longer pinned to the top edge; aligned the same row on `ChatDS` (`Edits` was already centered).

In `Comment`, gave the «Комментарии к фрагменту» thread card the same border and elevation as the input (`--line-strong`, `--radius-lg`, `--shadow-pop`). Removed the outer border on the «Ответить…» button across `Agents`, `Edits`, `ChatPanel`, `MyAgents`, and `AgentPublish`, leaving only the top divider line.

Restored `--space-1` spacing between the author name and «· сейчас» in comment threads after Prettier collapsed whitespace before the middot inside flex.

## 2026-11-25.7

Set `spin-border` token to `2px` and applied the same stroke width to working spinners across `ChatDS`, `ChatPanel`, `Agents`, `Edits`, `MyAgents`, `AgentPublish`, and `Home`.

## 2026-11-25.6

Standardized chat status indicators into a `20px` slot on `Agents`, `Edits`, and `Home` (new/waiting/error fill the slot; the `14px` working ring is centered inside). Placed the `…` action button in the same slot (`8px` from the right edge, vertically centered) across those lists as well as `Profile`, `Ask`, `Confirm`, `Sources`, and `ChatPanel`. On `Profile`, aligned Y-axis labels to the left edge of the card, ran horizontal gridlines through tick label centers, wrapped the settings toggle with `8px` right margin, and removed horizontal padding from dropdowns and toggles in «Общие» so right edges align with the column. On `AgentLibrary`, vertically centered the «add destination» button with «Начать чат». On `Edits`, aligned the copy row with message text using `6px` button padding. On `ChatPanel`, prevented horizontal scrolling in the message feed and truncated long source names inside chips. Centered modals on `AgentPublish`. Styled list section headers on `Agents` and `Edits` (`padding: 12px 8px 4px`, `#75726B`, `8px` row gap). Applied `1.8px` spinner border across `ChatDS`, `ChatPanel`, `Agents`, `Edits`, `MyAgents`, `AgentPublish`, and `Home`, and set `Inter` on «Почему так» callout cards across all artboards.

## 2026-11-25.5

Set `--space-2.5` gap between the status dot and «Вопрос агента» in the `Ask` header to match `Permission`.

## 2026-11-25.4

Introduced `spin-border` token (`1.8px`, replacing untokenized `1.6px`) and applied it to `11px` and `12px` spinner rings.

## 2026-11-25.3

Added `--space-2.5` (`10px`) token and used it between the status dot and «Нужно разрешение» in the `Permission` header instead of `--space-2`.

## 2026-11-25.2

Added tokens: checkbox idle border `line-check` (`#C9C6BB`), border width `check-border` (`1.5px`), radius `radius-check` (`5px`), inherited fill `check-via` (`#EEEEFB`) and border `check-via-line` (`#B9B9EE`); toast dismiss button `toast-dismiss` (`#E8928A`) and horizontal padding `toast-pad-x` (`14px`); menu padding `menu-pad` (`5px`); toolbar icon button size `control-lg` (`34px`); dialog sample width `dialog-w` (`360px`); popover sample width `popover-w` (`240px`).

## 2026-11-25

Added `selection` (`#D9E2FB`) highlight fill token and `shadow-logo` (`0 0 10px rgba(91,91,214,0.55)`) rail logo glow token.

## 2026-11-24.3

Added `accent-glow` (`#8F8FEA`) quick-actions sparkle glow token.

## 2026-11-24.2

Set `2px` row gap on the document shell sidebar list (added as a separate entry for the same date).

## 2026-11-24

Initial release.
