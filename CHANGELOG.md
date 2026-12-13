# CHANGELOG

Перечень изменений дизайн системы и макетов Luminescence.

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

- **Контракт съёмки `Tabs`:** в `design-system/project/components/Tabs/preview.html` на `.tabs` задана явная ширина `width: 420px` (по `.col`), на `.tab` добавлено `display: inline-flex; align-items: center;` для точного вертикального центрирования текста, перегенерированы эталонные снимки `shots/components/Tabs/*.png`.

## 2026-11-29.2

- **Токены и единая боковая панель:** добавлены семантические токены `sidebar-w` (`280px`), `auto-surface`, `auto-border`, `ai-line`, `table-head`, `ink-body`, `tag`/`tag-tint`, `csv`/`csv-tint`, `amber`/`amber-tint`, `teal`/`teal-tint`, `rose`/`rose-tint`, `slate`/`slate-tint`, `duration-*` и `ease-*`. Ширина левой боковой панели унифицирована к `--sidebar-w: 280px` во всех разделах (`Папки и чаты`, `Мои агенты`, `Источники`).
- **Полная матрица состояний примитивов:** в `Button`, `IconButton`, `Checkbox`, `Switch`, `Radio`, `Field`, `SegmentedControl`, `Tabs` добавлены и снимаются (`data-shot`) все интерактивные состояния (`idle`, `hover`, `pressed`, `focus`, `disabled`, `on`/`selected`/`mixed`/`active`/`error`).
- **Новые и расширенные композиты DS:** добавлены компоненты `FileEdits` (`inline-edit`, `pending-edit`, `folder-changes`) и `FolderChatPanel`; расширены варианты `ReviewIsland`, `AccountMenu`, `TocPopover` и `Message` (включая `reasoning`, `tool-call`, `action-log`, `file-edits`).
- **Унификация артбордов (`project/*.dc.html`):**
  - `ChatPanel`, `Edits`, `Agents`, `AgentPublish` и `MyAgents` переведены на единую боковую панель `280px` (`var(--sidebar-w)`).
  - `Home.dc.html` выровнен с `Composer/preview.html` (`idle-home`: добавлены чип «Все источники», разделитель `1px` и кнопка голосового ввода); в панельных композерах `Edits`, `Agents`, `MyAgents`, `AgentPublish` устаревший розовый баннер записи `#FDF1F0` заменён на каноническое состояние `recording` компонента `Composer`.
  - В `ChatDS`, `Ask` и `Confirm` снято активное состояние `ib-on` с кнопки «Папки и чаты» на рельсе при закрытой левой панели; отступ шапки `.wh` унифицирован до `0 10px` (`--space-2.5`) в `ChatDS`, `Ask`, `Confirm` и `Sources`.
  - Иконки `arrow-right-left`, `panel-left`, `panel-right` и `mic` синхронизированы с `assets/Icons/*.svg`; подпись `esc` приведена к `Esc` в `CommandPalette` и на артбордах; raw hex-литералы заменены на CSS-переменные токенов.

## 2026-11-29

В `tokens.json` добавлены токены `ui-tooltip` (`12px/1.3`), `ui-xs` (`10.5px`), `body-sm` (`14px/1.5`), `hero-title` (`26px/1.25`, `letter-spacing: -0.015em`), `radius-xl` (`14px`) и `focus-ring` (`2px`), а в `type.fonts` зарегистрированы встроенные шрифты `Inter` (400/500/600) и `JetBrains Mono` (400/500) в формате `.woff2`.

Одноцветные иконки во всех `preview.html` переведены с CSS-маски `.glyph` на единую разметку inline `<svg class="icon" ...>` с путями из `assets/Icons/*.svg` и `stroke-width="var(--stroke-<size>)"`. Способ рендера зафиксирован в `README.md` и `Icon/README.md`.

Снимки в `shots/` переведены на детерминированную генерацию в контейнере `mcr.microsoft.com/playwright:v1.65.1-noble` (`make shots` / `make shots-ci` и GitHub Actions CI) с флагами Chromium `--font-render-hinting=none` и `--disable-lcd-text`, `reducedMotion: "reduce"`, `caret: "hide"` и офлайн-маршрутизацией шрифтов из `design-system/project/fonts/`.

Исправлены контракты съёмки компонентов:
- `Field`: подписи витрины вынесены за пределы `data-shot`, слот поля получил явную ширину `320px`.
- `Dialog`, `Menu` и `bundle.css`: добавлено `box-sizing: border-box` на корни компонентов.
- `Tabs` и `SegmentedControl`: сегментный переключатель `.seg` перенесён в `SegmentedControl`, а `Tabs` теперь описывает линейные вкладки `.tabs` / `.tab-on` с подчёркиванием `2px` `--accent`.
- `EditingIsland`: убрано `position: absolute` у `.isl` для корректного захвата `toolbar.png`.
- `Checkbox`, `Radio`, `Switch`: убраны английские заглушки `"Label"`, `data-shot` перенесён на чистые контролы.
- `Cover`: удалена устаревшая папка компонента-обложки.

В `Tile` убрана лишняя высота строки за счёт `display: flex` у `.tile` и `.wrap`, `data-shot="*-unread"` перенесён на `.wrap` (в кадр попадает оранжевая точка `.dot`), а иконка `*-folder` получила размер шага плитки (`32-folder` — 32×32, 64×64 с отступами).

В `IconButton` состояние `.icon-button.foc` сохраняет фон и цвет наведения (`background: var(--hover); color: var(--ink)`).

В `StatusIndicator` спиннер `.spin` получил `display: inline-block`.

В `Menu` пунктам `.mi` задан `line-height: 1.4` по токену `ui-row`.

В `Popover` размер шрифта у `.tile` приведён к `10.5px` (как в `Tile`).

В `Tooltip` и на «Главной» (`Home.dc.html`) зазор до триггера (`sideOffset`) выровнен к `6px` (`--space-1.5`).

## 2026-11-26

В `Composer` строка «2 файла» стоит по центру кнопок «Отклонить все» и «Принять все»: ряд больше не прижимает подпись к верхнему краю. На «Чате» та же строка выровнена так же. На «Правках агента» ряд уже был по центру.

У `Comment` ветка «Комментарии к фрагменту» получила ту же рамку карточки, что и поле: `--line-strong`, `--radius-lg`, `--shadow-pop`. Рамка на кнопке «Ответить…» снята на «Агентах папки», «Правках агента», «Правой панели чата», «Моих агентах» и «Публикации агента»: у ответа осталась только линия сверху.

Подпись «· сейчас» у строки автора в ветке снова отстоит от имени на `--space-1`: после Prettier пробел перед точкой во flex не держался.

## 2026-11-25.7

Токен `spin-border` теперь 2px. Тот же обод у колец «работает» на «Чате», «Правой панели чата», «Агентах папки», «Правках агента», «Моих агентах», «Публикации агента» и «Главной».

## 2026-11-25.6

На «Агентах папки», «Правках агента» и «Главной» статус чата сидит в слоте 20px: вспышка, ожидание и ошибка заполняют слот, кольцо «работает» 14px стоит в нём по центру. Кнопка «…» занимает тот же слот, 8px от правого края строки и по вертикали по центру, на этих списках и ещё на «Профиле», «Вопросе агента», «Подтверждении действия», «Источниках» и «Правой панели чата». На «Профиле» подписи оси Oy стоят у левого края карточки, горизонтали графика проходят через центр цифр, тогл настроек обёрнут и отступает от правого края колонки на 8px. На «Библиотеке агентов» кнопка с местом добавления выровнена по центру ряда с «Начать чат». На «Правках агента» ряд копирования начинается от текста сообщения, отступ знака задаёт padding кнопки 6px. На «Правой панели чата» лента сообщений не прокручивается по горизонтали, длинное имя источника сокращается в чипе. Окна на «Публикации агента» стоят по центру экрана. Подписи секций списка на «Агентах папки» и «Правках агента» получили отступ 12px 8px 4px, цвет `#75726B` и зазор строки 8px. Обод 1.8px у колец «работает» стоит на «Чате», «Правой панели чата», «Агентах папки», «Правках агента», «Моих агентах», «Публикации агента» и «Главной». На плашках «Почему так» у всех артбордов шрифт Inter. На «Профиле» у строк «Общие» у выпадающего списка и тогла нет горизонтального padding: правый край контрола совпадает с правым краем колонки, как левый край подписи с левым.

## 2026-11-25.5

В шапке Ask между точкой и «Вопрос агента» зазор `--space-2.5`, как у Permission.

## 2026-11-25.4

Обод спиннера «работает» — токен `spin-border`, 1.8px. Раньше обод был 1.6px и токена не имел. Тот же обод у колец 11px и 12px.

## 2026-11-25.3

Шаг `--space-2.5`, 10px. В шапке Permission между точкой и подписью «Нужно разрешение» теперь он, вместо `--space-2`.

## 2026-11-25.2

Флажок: обводка покоя `line-check` `#C9C6BB`, толщина `check-border` `1.5px`, радиус `radius-check` `5px`, унаследованный фон `check-via` `#EEEEFB` и обводка `check-via-line` `#B9B9EE`. Тост: крестик удаления `toast-dismiss` `#E8928A`, горизонтальный отступ `toast-pad-x` `14px`. Меню: отступ окна `menu-pad` `5px`. Иконка-кнопка тулбара: `control-lg` `34px`. Ширина образца диалога `dialog-w` `360px`, ширина образца поповера `popover-w` `240px`.

## 2026-11-25

Заливка выделенной фразы — токен `selection`, `#D9E2FB`. Свечение точки-логотипа на рельсе — токен `shadow-logo`, `0 0 10px rgba(91,91,214,0.55)`.

## 2026-11-24.3

Свечение кляксы быстрых действий — токен `accent-glow`, `#8F8FEA`.

## 2026-11-24.2

У бокового списка оболочки документа зазор строк 2px. В этот день запись уже была, поэтому у зазора свой заголовок.

## 2026-11-24

Первая версия.
