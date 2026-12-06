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

## Parametric vs Structural Variants Rule

- **Parametric primitives** with uniform DOM structure (`Tile` 13 base shots, `Icon` 3 sizes, `Kbd` 2 variants, `Button`, `IconButton`, `Checkbox`, `Radio`, `Switch`, `StatusIndicator`, `Chip`, `Citation`, `Tooltip`) keep minimal non-cartesian base cases. Documentation/legend grids such as `Message/step-icons` remain forbidden.
- **Structurally distinct components** (`FolderPicker`, `AgentPicker`, `Participants`, `SourcePicker`, `ModelPicker`, `IconPicker`, `Island`, `EditingIsland`, `ReviewIsland`, plus structural `[data-shot]` modes of `Sidebar`, `WorkspaceHeader`, `Panel`, `Dialog`, `Menu`, `Composer`, `Comment`, `Message`, `Chart`) MUST all exist in `design-system/project/components/` with **100% real product content** from Luminescence artboards and zero invented mockups.

## Canonical Component Catalog

The design system consists of the canonical components below (with `FolderPicker`, `AgentPicker`, `Participants`, `EditingIsland`, and `ReviewIsland` explicitly allowed as canonical structural components alongside `Picker` and `Island`):

1. `Activity`
2. `AgentCard`
3. `AgentPicker`
4. `Ask`
5. `Button`
6. `Chart`
7. `Checkbox`
8. `Chip`
9. `Citation`
10. `CommandPalette`
11. `Comment`
12. `Composer`
13. `Dialog` (consolidates `Dialog` and `FolderSettings`)
14. `Document`
15. `EditingIsland`
16. `Field`
17. `FileEdits`
18. `FolderPicker`
19. `Icon`
20. `IconButton`
21. `IconPicker`
22. `Island`
23. `Kbd`
24. `ListRow`
25. `Menu` (consolidates `Menu`, `AccountMenu`, and `TocPopover`)
26. `Message`
27. `ModelPicker`
28. `Panel` (consolidates `Panel` and `FolderChatPanel`)
29. `Participants`
30. `Permission`
31. `Picker` (consolidates generic `Popover` / `Picker`)
32. `Radio`
33. `Rail`
34. `ReviewIsland`
35. `SegmentedControl`
36. `Sidebar`
37. `SourcePicker`
38. `StatusIndicator`
39. `Switch`
40. `Tabs`
41. `Textarea`
42. `TextInput`
43. `Tile`
44. `Toast`
45. `Tooltip`
46. `WorkspaceHeader`

## Retired / Forbidden Folders

- **Retired private-case folders (MUST NOT exist):** `AccountMenu`, `TocPopover`, `Popover`, `FolderSettings`, `FolderChatPanel`.

## Boundary (DS vs Screens)

- **DS (`design-system/project/components/`):** All 46 canonical DS components, exported on `window.Luminescence` (`bundle.js`) + `bundle.css` and covered by `shots/components/`.
- **Screens (`project/<Screen>.dc.html`, `"page": "screens"`):** 12 target 1440×900 screens mounting DS components via `<x-import component-from-global-scope="Luminescence.*" dc-props="{{...}}">` and covered by `shots/artboards/`.
- **Forbidden screen-specific folders (MUST NOT be created):** `AgentTabs`, `AgentPublishDialog`, `ProfilePlanDialog`, `HomeComposer`, `SourceViewer`, or any other single-screen composition.
- **Forbidden non-existent legend shots:** Documentation/legend grids such as `Message/step-icons` MUST NOT exist as `[data-shot]` items.
