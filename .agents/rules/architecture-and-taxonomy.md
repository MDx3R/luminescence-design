---
trigger: glob
globs: design-system/project/components/**
description: Component taxonomy, canonical 37-component catalog, and forbidden private-case folders
---

# Architecture and Taxonomy

## 1 Concept / Interface = 1 Component Folder

Every UI concept or interface pattern has **exactly one** canonical folder under `design-system/project/components/<Name>/`. Private-case variants, context-specific wrappers, and screen-specific compositions MUST NOT be split into separate component folders.

## Strict Primitive Reuse (Zero Re-invention)

- Higher-layer components MUST mount canonical primitive HTML and classes (`.btn`, `.icon-btn`, `.row`, `.chip`, `.tile`, `.status`, `.field`, `.seg`, `.tabs`, `.divider`, `.divider-v`, `.msg`, `.composer`) rather than inventing private look-alikes (`.isl-ib`, `.picker-row`, `.side-zone`, `.panel-fld`, `.panel-user`, `.act`).

## Canonical 37-Component Catalog

The design system consists of the following 37 canonical components (plus consolidated `Picker`, `Menu`, `Island`, `Dialog`, `Panel`):

1. `Activity`
2. `AgentCard`
3. `Ask`
4. `Button`
5. `Chart`
6. `Checkbox`
7. `Chip`
8. `Citation`
9. `CommandPalette`
10. `Comment`
11. `Composer`
12. `Dialog` (consolidates `Dialog` and `FolderSettings`)
13. `Document`
14. `Field`
15. `FileEdits`
16. `Icon`
17. `IconButton`
18. `IconPicker` (or specialized picker variant when distinct from generic `Picker`)
19. `Island` (consolidates `Island`, `EditingIsland`, and `ReviewIsland`)
20. `Kbd`
21. `ListRow`
22. `Menu` (consolidates `Menu`, `AccountMenu`, and `TocPopover`)
23. `Message`
24. `ModelPicker` (or specialized picker variant when distinct from generic `Picker`)
25. `Panel` (consolidates `Panel` and `FolderChatPanel`)
26. `Permission`
27. `Picker` (consolidates `Popover`, `Picker`, `FolderPicker`, `AgentPicker`, and `Participants`)
28. `Radio`
29. `Rail`
30. `SegmentedControl`
31. `Sidebar`
32. `SourcePicker` (or specialized picker variant when distinct from generic `Picker`)
33. `StatusIndicator`
34. `Switch`
35. `Tabs`
36. `Tile`
37. `Toast`
38. `Tooltip`
39. `WorkspaceHeader`

*(Note: during consolidation, `IconPicker`, `ModelPicker`, and `SourcePicker` may remain or fold into `Picker` per the canonical 37-component target; no new picker folders may be introduced.)*

## Retired / Forbidden Folders

- **Retired private-case folders (MUST NOT exist after migration):** `AccountMenu`, `TocPopover`, `Popover`, `FolderPicker`, `AgentPicker`, `Participants`, `FolderSettings`, `FolderChatPanel`, `EditingIsland`, `ReviewIsland`.
- **Forbidden screen-specific folders (MUST NOT be created):** `AgentTabs`, `AgentPublishDialog`, `ProfilePlanDialog`, `HomeComposer`, `SourceViewer`, or any other single-screen composition.
- **Forbidden non-existent legend shots:** Documentation/legend grids such as `Message/step-icons` MUST NOT exist as `[data-shot]` items.
