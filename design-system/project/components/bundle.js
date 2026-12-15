/* @ds-bundle: {"format":4,"namespace":"Luminescence","components":[{"name":"Activity"},{"name":"AgentCard"},{"name":"AgentPicker"},{"name":"Ask"},{"name":"Button"},{"name":"Chart"},{"name":"Checkbox"},{"name":"Chip"},{"name":"Citation"},{"name":"CommandPalette"},{"name":"Comment"},{"name":"Composer"},{"name":"Dialog"},{"name":"Document"},{"name":"EditingIsland"},{"name":"Field"},{"name":"FileEdits"},{"name":"FolderPicker"},{"name":"Icon"},{"name":"IconButton"},{"name":"IconPicker"},{"name":"Island"},{"name":"Kbd"},{"name":"ListRow"},{"name":"Menu"},{"name":"Message"},{"name":"ModelConfig"},{"name":"ModelPicker"},{"name":"Panel"},{"name":"Participants"},{"name":"Permission"},{"name":"Radio"},{"name":"Rail"},{"name":"ReviewIsland"},{"name":"SegmentedControl"},{"name":"Sidebar"},{"name":"SourcePicker"},{"name":"StatusIndicator"},{"name":"Switch"},{"name":"Tabs"},{"name":"Textarea"},{"name":"TextInput"},{"name":"Tile"},{"name":"Toast"},{"name":"Tooltip"},{"name":"WorkspaceHeader"}]} */
(function (global) {
  "use strict";

  const React = global.React;
  const h = React.createElement;
  const Frag = React.Fragment;

  function cx() {
    const out = [];
    for (let i = 0; i < arguments.length; i++) {
      const arg = arguments[i];
      if (!arg) continue;
      if (Array.isArray(arg)) {
        const inner = cx.apply(null, arg);
        if (inner) out.push(inner);
      } else if (typeof arg === "object") {
        for (const k in arg) {
          if (Object.prototype.hasOwnProperty.call(arg, k) && arg[k]) out.push(k);
        }
      } else {
        out.push(String(arg));
      }
    }
    return out.join(" ");
  }

  function bool(v) {
    return v === true || v === "" || v === "true";
  }

  function tipProps(tip, tipPos, baseClass) {
    if (!tip) return baseClass ? { className: baseClass } : {};
    return {
      className: cx(baseClass, "tip", "tip-" + (tipPos || "t")),
      "data-tip": tip,
    };
  }

  const CAMEL_DOM_ATTRS = {
    ariaLabel: "aria-label",
    ariaLabelledby: "aria-labelledby",
    ariaDescribedby: "aria-describedby",
    ariaPressed: "aria-pressed",
    ariaExpanded: "aria-expanded",
    ariaHaspopup: "aria-haspopup",
    ariaHasPopup: "aria-haspopup",
    ariaSelected: "aria-selected",
    ariaChecked: "aria-checked",
    ariaCurrent: "aria-current",
    ariaHidden: "aria-hidden",
    ariaModal: "aria-modal",
    ariaMultiselectable: "aria-multiselectable",
    ariaOrientation: "aria-orientation",
    ariaDisabled: "aria-disabled",
    dataTip: "data-tip",
  };

  function pickDom(props, excludeKeys) {
    const out = {};
    if (!props) return out;
    const skip = excludeKeys || {};
    for (const k in props) {
      if (!Object.prototype.hasOwnProperty.call(props, k) || skip[k]) continue;
      if (k === "children" || k === "className" || k === "class" || k === "tip" || k === "tipPos")
        continue;
      const v = props[k];
      if (v === undefined) continue;
      if (CAMEL_DOM_ATTRS[k]) {
        out[CAMEL_DOM_ATTRS[k]] = v;
      } else if (
        k === "id" ||
        k === "role" ||
        k === "title" ||
        k === "tabIndex" ||
        k === "style" ||
        k === "name" ||
        k === "type" ||
        k === "value" ||
        k === "defaultValue" ||
        k === "placeholder" ||
        k === "rows" ||
        k === "min" ||
        k === "max" ||
        k === "step" ||
        k === "maxLength" ||
        k === "readOnly" ||
        k === "autoFocus" ||
        k === "href" ||
        k === "target" ||
        k === "rel" ||
        k === "htmlFor" ||
        k.startsWith("aria-") ||
        k.startsWith("data-") ||
        k.startsWith("on")
      ) {
        out[k] = v;
      }
    }
    return out;
  }

  const ICONS = {
    agents: {
      vb: "0 0 24 24",
      inner:
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />',
    },
    "align-left": {
      vb: "0 0 24 24",
      inner: '<path d="M21 5H3" /> <path d="M15 12H3" /> <path d="M17 19H3" />',
    },
    "arrow-down-1-0": {
      vb: "0 0 24 24",
      inner:
        '<path d="m3 16 4 4 4-4" /><path d="M7 20V4" /><rect x="15" y="14" width="4" height="6" ry="2" /><path d="M17 10V4h-2" /><path d="M15 10h4" />',
    },
    "arrow-down-a-z": {
      vb: "0 0 24 24",
      inner:
        '<path d="m3 16 4 4 4-4" /><path d="M7 20V4" /><path d="M20 8h-5" /><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" /><path d="M15 14h5l-5 6h5" />',
    },
    "arrow-down-up": {
      vb: "0 0 24 24",
      inner:
        '<path d="m3 16 4 4 4-4" /> <path d="M7 20V4" /> <path d="m21 8-4-4-4 4" /> <path d="M17 4v16" />',
    },
    "arrow-left": { vb: "0 0 24 24", inner: '<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />' },
    "arrow-right-left": {
      vb: "0 0 24 24",
      inner:
        '<path d="m16 3 4 4-4 4" /> <path d="M20 7H4" /> <path d="m8 21-4-4 4-4" /> <path d="M4 17h16" />',
    },
    "arrow-right": { vb: "0 0 24 24", inner: '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />' },
    "arrow-up-down": {
      vb: "0 0 24 24",
      inner:
        '<path d="m21 16-4 4-4-4" /> <path d="M17 20V4" /> <path d="m3 8 4-4 4 4" /> <path d="M7 4v16" />',
    },
    "arrow-up-right": { vb: "0 0 24 24", inner: '<path d="M7 7h10v10" /> <path d="M7 17 17 7" />' },
    asterisk: {
      vb: "0 0 24 24",
      inner: '<path d="M12 6v12" /> <path d="M17.196 9 6.804 15" /> <path d="m6.804 9 10.392 6" />',
    },
    bell: {
      vb: "0 0 24 24",
      inner:
        '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
    },
    book: {
      vb: "0 0 24 24",
      inner:
        '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />',
    },
    bookmark: {
      vb: "0 0 24 24",
      inner: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />',
    },
    calendar: {
      vb: "0 0 24 24",
      inner:
        '<path d="M8 2v4" /> <path d="M16 2v4" /> <rect width="18" height="18" x="3" y="4" rx="2" /> <path d="M3 10h18" />',
    },
    "chart-column": {
      vb: "0 0 24 24",
      inner:
        '<path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M18 17V9" /> <path d="M13 17V5" /> <path d="M8 17v-3" />',
    },
    "chat-graph": {
      vb: "0 0 24 24",
      inner:
        '<path d="M19.95 10.05a7 7 0 011.412 7.872 1 1 0 00-.058.787l.675 2.089a1 1 0 01-1.236 1.168l-2.155-.631a1 1 0 00-.745.06 7 7 0 01-7.793-1.445"/><path d="M2.696 12.708a1 1 0 00-.058-.785 7 7 0 113.518 3.473 1 1 0 00-.744-.061l-2.155.63a1 1 0 01-1.236-1.167z"/>',
    },
    chat: {
      vb: "0 0 24 24",
      inner:
        '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
    },
    check: { vb: "0 0 24 24", inner: '<path d="M20 6 9 17l-5-5" />' },
    "chevron-down": { vb: "0 0 24 24", inner: '<path d="m6 9 6 6 6-6" />' },
    "chevron-left": { vb: "0 0 24 24", inner: '<path d="m15 18-6-6 6-6" />' },
    "chevron-right": { vb: "0 0 24 24", inner: '<path d="m9 18 6-6-6-6" />' },
    "circle-alert": {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="10" /> <line x1="12" x2="12" y1="8" y2="12" /> <line x1="12" x2="12.01" y1="16" y2="16" />',
    },
    "circle-question-mark": {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="10" /> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /> <path d="M12 17h.01" />',
    },
    "circle-user": {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="10" r="3" /> <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />',
    },
    "circle-x": {
      vb: "0 0 24 24",
      inner: '<circle cx="12" cy="12" r="10" /> <path d="m15 9-6 6" /> <path d="m9 9 6 6" />',
    },
    clock: { vb: "0 0 24 24", inner: '<path d="M12 6v6l4 2" /> <circle cx="12" cy="12" r="10" />' },
    close: { vb: "0 0 24 24", inner: '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />' },
    cloud: {
      vb: "0 0 24 24",
      inner: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />',
    },
    code: { vb: "0 0 24 24", inner: '<path d="m16 18 6-6-6-6" /> <path d="m8 6-6 6 6 6" />' },
    comment: {
      vb: "0 0 24 24",
      inner:
        '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
    },
    compass: {
      vb: "0 0 24 24",
      inner:
        '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> <circle cx="12" cy="12" r="10" />',
    },
    compose: {
      vb: "0 0 24 24",
      inner:
        '<path d="M13 21h8" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />',
    },
    copy: {
      vb: "0 0 24 24",
      inner:
        '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
    },
    database: {
      vb: "0 0 24 24",
      inner:
        '<ellipse cx="12" cy="5" rx="9" ry="3" /> <path d="M3 5V19A9 3 0 0 0 21 19V5" /> <path d="M3 12A9 3 0 0 0 21 12" />',
    },
    document: {
      vb: "0 0 24 24",
      inner:
        '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" />',
    },
    download: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />',
    },
    "ellipsis-vertical": {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="1" /> <circle cx="12" cy="5" r="1" /> <circle cx="12" cy="19" r="1" />',
    },
    ellipsis: {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" />',
    },
    "eye-off": {
      vb: "0 0 24 24",
      inner:
        '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" />',
    },
    eye: {
      vb: "0 0 24 24",
      inner:
        '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
    },
    "file-text": {
      vb: "0 0 24 24",
      inner:
        '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
    },
    files: {
      vb: "0 0 24 24",
      inner:
        '<path d="M20 7h-3a2 2 0 0 1-2-2V2" /><path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" /><path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" />',
    },
    "flask-conical": {
      vb: "0 0 24 24",
      inner:
        '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /> <path d="M6.453 15h11.094" /> <path d="M8.5 2h7" />',
    },
    "folder-open": {
      vb: "0 0 24 24",
      inner:
        '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />',
    },
    folder: {
      vb: "0 0 24 24",
      inner:
        '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />',
    },
    funnel: {
      vb: "0 0 24 24",
      inner:
        '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />',
    },
    globe: {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
    },
    "graduation-cap": {
      vb: "0 0 24 24",
      inner:
        '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
    },
    hash: {
      vb: "0 0 24 24",
      inner:
        '<line x1="4" x2="20" y1="9" y2="9" /> <line x1="4" x2="20" y1="15" y2="15" /> <line x1="10" x2="8" y1="3" y2="21" /> <line x1="16" x2="14" y1="3" y2="21" />',
    },
    heart: {
      vb: "0 0 24 24",
      inner:
        '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
    },
    image: {
      vb: "0 0 24 24",
      inner:
        '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
    },
    info: {
      vb: "0 0 24 24",
      inner: '<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />',
    },
    languages: {
      vb: "0 0 24 24",
      inner:
        '<path d="m5 8 6 6" /> <path d="m4 14 6-6 2-3" /> <path d="M2 5h12" /> <path d="M7 2h1" /> <path d="m22 22-5-10-5 10" /> <path d="M14 18h6" />',
    },
    layers: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
    },
    "layout-grid": {
      vb: "0 0 24 24",
      inner:
        '<rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" />',
    },
    leaf: {
      vb: "0 0 24 24",
      inner:
        '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />',
    },
    library: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" /> <path d="M16 19h6" /> <path d="M19 22v-6" />',
    },
    lightbulb: {
      vb: "0 0 24 24",
      inner:
        '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" />',
    },
    link: {
      vb: "0 0 24 24",
      inner:
        '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /> <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />',
    },
    list: {
      vb: "0 0 24 24",
      inner:
        '<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />',
    },
    "loader-circle": { vb: "0 0 24 24", inner: '<path d="M21 12a9 9 0 1 1-6.219-8.56" />' },
    lock: {
      vb: "0 0 24 24",
      inner:
        '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />',
    },
    "log-out": {
      vb: "0 0 24 24",
      inner:
        '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
    },
    "logo-dot": {
      vb: "0 0 24 24",
      inner:
        '<defs><radialGradient id="lum-logo-dot-g" cx="50%" cy="50%" r="50%"><stop offset="0.45" stop-color="var(--accent)" stop-opacity="0.55"></stop><stop offset="1" stop-color="var(--accent)" stop-opacity="0"></stop></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#lum-logo-dot-g)"></circle><circle cx="12" cy="12" r="6" fill="var(--accent)"></circle>',
      fill: true,
    },
    markdown: {
      vb: "0 0 24 24",
      inner:
        '<rect x="2.5" y="5" width="19" height="14" rx="3" /> <path d="M6 15V9l2.5 3L11 9v6" /> <path d="M15.5 9v6" /> <path d="m13.5 13 2 2 2-2" />',
    },
    "maximize-2": {
      vb: "0 0 24 24",
      inner:
        '<path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" />',
    },
    "message-circle-dashed": {
      vb: "0 0 24 24",
      inner:
        '<path d="M10.1 2.182a10 10 0 0 1 3.8 0" /> <path d="M13.9 21.818a10 10 0 0 1-3.8 0" /> <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" /> <path d="M2.182 13.9a10 10 0 0 1 0-3.8" /> <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" /> <path d="M21.818 10.1a10 10 0 0 1 0 3.8" /> <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /> <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />',
    },
    mic: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" />',
    },
    "minimize-2": {
      vb: "0 0 24 24",
      inner:
        '<path d="m14 10 7-7" /> <path d="M20 10h-6V4" /> <path d="m3 21 7-7" /> <path d="M4 14h6v6" />',
    },
    minus: { vb: "0 0 24 24", inner: '<path d="M5 12h14" />' },
    music: {
      vb: "0 0 24 24",
      inner:
        '<path d="M9 18V5l12-2v13" /> <circle cx="6" cy="18" r="3" /> <circle cx="18" cy="16" r="3" />',
    },
    "panel-left": {
      vb: "0 0 24 24",
      inner: '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M9 3v18" />',
    },
    "panel-right": {
      vb: "0 0 24 24",
      inner: '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M15 3v18" />',
    },
    paperclip: {
      vb: "0 0 24 24",
      inner:
        '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />',
    },
    pause: {
      vb: "0 0 24 24",
      inner:
        '<rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" />',
    },
    pencil: {
      vb: "0 0 24 24",
      inner:
        '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
    },
    "pin-off": {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 17v5" /> <path d="M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" /> <path d="m2 2 20 20" /> <path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" />',
    },
    pin: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 17v5" /> <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />',
    },
    plus: { vb: "0 0 24 24", inner: '<path d="M5 12h14" /> <path d="M12 5v14" />' },
    presets: {
      vb: "0 0 24 24",
      inner:
        '<rect width="18" height="18" x="3" y="3" rx="2" /> <circle cx="12" cy="10" r="3" /> <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />',
    },
    "quick-actions": {
      vb: "0 0 24 24",
      inner:
        '<defs><radialGradient id="lum-quick-actions-g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="var(--accent-glow)" stop-opacity="0.55"></stop><stop offset="1" stop-color="var(--accent)" stop-opacity="0"></stop></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#lum-quick-actions-g)"></circle><path d="M14.2 2.7Q13.9 10.7 20.2 12.9Q13.4 13.7 8.9 20.1Q10.2 12.8 5.4 9.8Q11.0 9.6 14.2 2.7Z" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.6" stroke-linejoin="round"></path><circle cx="12.3" cy="11.8" r="3.2" fill="var(--accent)"></circle>',
      fill: true,
    },
    quote: {
      vb: "0 0 24 24",
      inner:
        '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /> <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />',
    },
    "refresh-cw": {
      vb: "0 0 24 24",
      inner:
        '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />',
    },
    rocket: {
      vb: "0 0 24 24",
      inner:
        '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /> <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /> <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /> <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />',
    },
    "rotate-cw": {
      vb: "0 0 24 24",
      inner:
        '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" />',
    },
    route: {
      vb: "0 0 24 24",
      inner:
        '<path d="M16 3h5v5" /> <path d="M8 3H3v5" /> <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" /> <path d="m15 9 6-6" />',
    },
    save: {
      vb: "0 0 24 24",
      inner:
        '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /> <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /> <path d="M7 3v4a1 1 0 0 0 1 1h7" />',
    },
    scale: {
      vb: "0 0 24 24",
      inner:
        '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /> <path d="M7 21h10" /> <path d="M12 3v18" /> <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />',
    },
    search: {
      vb: "0 0 24 24",
      inner: '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />',
    },
    send: { vb: "0 0 24 24", inner: '<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />' },
    settings: {
      vb: "0 0 24 24",
      inner:
        '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />',
    },
    "shield-check": {
      vb: "0 0 24 24",
      inner:
        '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />',
    },
    sigma: {
      vb: "0 0 24 24",
      inner:
        '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />',
    },
    "sliders-horizontal": {
      vb: "0 0 24 24",
      inner:
        '<path d="M10 5H3" /> <path d="M12 19H3" /> <path d="M14 3v4" /> <path d="M16 17v4" /> <path d="M21 12h-9" /> <path d="M21 19h-5" /> <path d="M21 5h-7" /> <path d="M8 10v4" /> <path d="M8 12H3" />',
    },
    sources: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 7v14" /> <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />',
    },
    "sparkles-dashed": {
      vb: "0 0 24 24",
      inner:
        '<path d="M4 7h11" /><path d="M4 12h7" /><path d="M15 12h5" stroke-dasharray="1.5 3" /><path d="M4 17h5" stroke-dasharray="1.5 3" />',
    },
    sparkles: {
      vb: "0 0 24 24",
      inner:
        '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />',
    },
    star: {
      vb: "0 0 24 24",
      inner:
        '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />',
    },
    tag: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /> <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />',
    },
    target: {
      vb: "0 0 24 24",
      inner:
        '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" />',
    },
    "trash-2": {
      vb: "0 0 24 24",
      inner:
        '<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
    },
    "triangle-alert": {
      vb: "0 0 24 24",
      inner:
        '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" />',
    },
    type: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 4v16" /> <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /> <path d="M9 20h6" />',
    },
    "undo-2": {
      vb: "0 0 24 24",
      inner:
        '<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />',
    },
    upload: {
      vb: "0 0 24 24",
      inner:
        '<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',
    },
  };

  const ICON_SIZE_PX = { xs: 10, sm: 14, md: 16, lg: 18 };
  const ICON_WRAP_CLASS = { sm: "ico-sm", md: "ico-md", lg: "ico-lg" };
  const STROKE_VAR = {
    10: "var(--stroke-10)",
    12: "var(--stroke-12)",
    14: "var(--stroke-14)",
    16: "var(--stroke-16)",
    18: "var(--stroke-18)",
    20: "var(--stroke-18)",
    24: "var(--stroke-24)",
    26: "var(--stroke-24)",
  };

  function renderIconSvg(name, px, opts) {
    const o = opts || {};
    const entry = ICONS[name];
    const strokeVar = o.strokeWidth || STROKE_VAR[px] || "var(--stroke-16)";
    const svgProps = {
      className: cx("icon", o.className),
      width: px,
      height: px,
      viewBox: entry ? entry.vb : "0 0 24 24",
      fill: entry && entry.fill ? "currentColor" : "none",
      stroke: entry && entry.fill ? "none" : "currentColor",
      strokeWidth: entry && entry.fill ? undefined : strokeVar,
      strokeLinecap: entry && entry.fill ? undefined : "round",
      strokeLinejoin: entry && entry.fill ? undefined : "round",
      "aria-hidden": o.ariaHidden !== undefined ? o.ariaHidden : o.ariaLabel ? undefined : "true",
      "aria-label": o.ariaLabel || undefined,
      role: o.ariaLabel ? "img" : undefined,
    };
    if (o.extra) Object.assign(svgProps, o.extra);
    if (entry && entry.inner) {
      svgProps.dangerouslySetInnerHTML = { __html: entry.inner };
      return h("svg", svgProps);
    }
    return h("svg", svgProps, o.children || null);
  }

  function Icon(props) {
    const p = props || {};
    const sizeKey = p.size || "md";
    const px =
      typeof sizeKey === "number" ? sizeKey : ICON_SIZE_PX[sizeKey] || Number(sizeKey) || 16;
    const wrapped = bool(p.wrapped);
    const tip = p.tip || p.dataTip;
    const dom = pickDom(p, { size: 1, name: 1, wrapped: 1, strokeWidth: 1 });
    if (wrapped) {
      const wrapCls = cx(
        ICON_WRAP_CLASS[sizeKey] || "ico-md",
        p.className || p["class"],
        tip && "tip",
        tip && "tip-" + (p.tipPos || "t"),
      );
      return h(
        "span",
        Object.assign({ className: wrapCls, "data-tip": tip || undefined }, dom),
        renderIconSvg(p.name, px, { strokeWidth: p.strokeWidth, children: p.children }),
      );
    }
    const svgCls = cx(p.className || p["class"], tip && "tip", tip && "tip-" + (p.tipPos || "t"));
    return renderIconSvg(p.name, px, {
      className: svgCls,
      strokeWidth: p.strokeWidth,
      ariaHidden: p.ariaHidden !== undefined ? p.ariaHidden : p["aria-hidden"],
      ariaLabel: p.ariaLabel || p["aria-label"],
      extra: Object.assign({ "data-tip": tip || undefined }, dom),
      children: p.children,
    });
  }

  function Tile(props) {
    const p = props || {};
    const size = p.size || "md";
    const tone = p.tone ? (String(p.tone).startsWith("tone-") ? p.tone : "tone-" + p.tone) : "";
    const isBtn = p.as === "button";
    const tip = p.tip || p.dataTip;
    let content = p.children;
    if (content === undefined || content === null) {
      if (p.src) {
        content = h("img", { src: p.src, alt: p.alt || "" });
      } else if (p.emoji) {
        content = h("span", { className: "tile-emoji" }, p.emoji);
      } else if (p.icon) {
        const iconPx =
          size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" || size === "xl" ? 18 : 16;
        content = renderIconSvg(p.icon, iconPx);
      }
    }
    const rawText = typeof content === "string" ? content.trim() : "";
    const autoExt =
      p.ext === undefined &&
      !p.icon &&
      !p.emoji &&
      !p.src &&
      rawText.length >= 2 &&
      rawText.length <= 4;
    const isExt = p.ext === undefined ? autoExt : bool(p.ext);
    const isExt4 = isExt && rawText.length >= 4;
    const cls = cx(
      "tile",
      "tile-" + size,
      isExt && "ext",
      isExt4 && "ext-4",
      tone,
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      size: 1,
      tone: 1,
      ext: 1,
      emoji: 1,
      icon: 1,
      src: 1,
      alt: 1,
      unread: 1,
      as: 1,
    });
    if (isBtn && !dom.type) dom.type = "button";
    if (tip) dom["data-tip"] = tip;
    const tileEl = h(isBtn ? "button" : "span", Object.assign({ className: cls }, dom), content);
    if (bool(p.unread)) {
      return h("span", { className: "tile-wrap" }, tileEl, h("span", { className: "tile-dot" }));
    }
    return tileEl;
  }

  function Chip(props) {
    const p = props || {};
    const variant = p.variant || "scope";
    const isPlan = variant === "plan";
    const tip = p.tip || p.dataTip;
    const cls = cx(
      isPlan ? "chip-plan" : "chip",
      !isPlan && "chip-" + variant,
      !isPlan && p.leading && "has-leading",
      !isPlan && p.onClose && "has-close",
      isPlan && bool(p.paid) && "is-paid",
      p.tone && (String(p.tone).startsWith("tone-") ? p.tone : "tone-" + p.tone),
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      variant: 1,
      paid: 1,
      tone: 1,
      leading: 1,
      onClose: 1,
      closeLabel: 1,
      closeTip: 1,
      closeTipPos: 1,
    });
    if (tip) dom["data-tip"] = tip;
    const closeEl = p.onClose
      ? h(
          "button",
          Object.assign(
            {
              type: "button",
              onClick: p.onClose,
              "aria-label": p.closeLabel || "Удалить",
            },
            tipProps(p.closeTip, p.closeTipPos || "b", "chip-close"),
          ),
          renderIconSvg("close", 10),
        )
      : null;
    return h(
      "span",
      Object.assign({ className: cls }, dom),
      p.leading || null,
      p.children,
      closeEl,
    );
  }

  function Kbd(props) {
    const p = props || {};
    const cls = cx("kbd", p.className || p["class"]);
    const dom = pickDom(p);
    return h("kbd", Object.assign({ className: cls }, dom), p.children);
  }

  function StatusIndicator(props) {
    const p = props || {};
    const status = p.status || "new";
    const tip = p.tip || p.dataTip;
    const decorative = bool(p.decorative);
    const dom = pickDom(p, { status: 1, label: 1, time: 1, decorative: 1 });
    const baseTip = tip
      ? { className: cx("tip", "tip-" + (p.tipPos || "t")), "data-tip": tip }
      : {};

    if (
      status === "dot-wait" ||
      status === "dot-unread" ||
      status === "dot-accent" ||
      status === "dot-wait-ring"
    ) {
      const mod = "is-" + status.slice(4);
      return h(
        "span",
        Object.assign(
          {
            className: cx("status-dot", mod, p.className || p["class"], baseTip.className),
            "data-tip": baseTip["data-tip"],
            "aria-hidden": decorative ? "true" : undefined,
            "aria-label": !decorative ? p.label || undefined : undefined,
            role: !decorative && p.label ? "status" : undefined,
          },
          dom,
        ),
      );
    }

    if (status === "time") {
      return h(
        "span",
        Object.assign(
          {
            className: cx("time", p.className || p["class"], baseTip.className),
            "data-tip": baseTip["data-tip"],
          },
          dom,
        ),
        p.time !== undefined ? p.time : p.children,
      );
    }

    if (status === "working") {
      const spin = h("span", {
        className: "spin",
        role: decorative ? undefined : "status",
        "aria-label": decorative ? undefined : p.label || "Работает",
        "aria-hidden": decorative ? "true" : undefined,
      });
      if (bool(p.wrapped)) {
        return h(
          "span",
          Object.assign(
            {
              className: cx("status", p.className || p["class"], baseTip.className),
              "data-tip": baseTip["data-tip"],
            },
            dom,
          ),
          spin,
        );
      }
      return h(
        "span",
        Object.assign(
          {
            className: cx("spin", p.className || p["class"], baseTip.className),
            "data-tip": baseTip["data-tip"],
            role: decorative ? undefined : "status",
            "aria-label": decorative ? undefined : p.label || "Работает",
            "aria-hidden": decorative ? "true" : undefined,
          },
          dom,
        ),
      );
    }

    if (status === "done") {
      return renderIconSvg("check", 16, {
        className: cx("status-done", p.className || p["class"], baseTip.className),
        ariaHidden: decorative ? "true" : undefined,
        ariaLabel: decorative ? undefined : p.label || "Готово",
        extra: Object.assign({ "data-tip": baseTip["data-tip"] }, dom),
      });
    }

    if (status === "new" || status === "unread") {
      return h(
        "span",
        Object.assign(
          {
            className: cx("status", p.className || p["class"], baseTip.className),
            "data-tip": baseTip["data-tip"],
            role: decorative ? undefined : "status",
            "aria-label": decorative ? undefined : p.label || "Новое",
            "aria-hidden": decorative ? "true" : undefined,
          },
          dom,
        ),
        h("span", { className: "status-dot is-unread", "aria-hidden": "true" }),
      );
    }

    const svgMap = {
      waiting: {
        label: "Ждёт вас",
        body: '<circle cx="15" cy="15" r="13" fill="var(--wait-tint)"></circle><path d="M9 9.2a3 3 0 1 1 4.4 2.6c-.8.5-1.4 1-1.4 2M12 17.4v.5" transform="translate(3 3)" fill="none" stroke="var(--wait-ink)" stroke-width="var(--stroke-16)" stroke-linecap="round"></path>',
      },
      error: {
        label: "Ошибка",
        body: '<circle cx="15" cy="15" r="13" fill="var(--danger-tint)"></circle><path d="M12 7.5v6.2M12 17.2v.6" transform="translate(3 3)" fill="none" stroke="var(--danger)" stroke-width="var(--stroke-16)" stroke-linecap="round"></path>',
      },
      paused: {
        label: "Пауза",
        body: '<circle cx="15" cy="15" r="13" fill="var(--fill)"></circle><path d="M9 6v12M15 6v12" transform="translate(3 3)" fill="none" stroke="var(--muted)" stroke-width="var(--stroke-16)" stroke-linecap="round"></path>',
      },
    };
    const cfg = svgMap[status] || svgMap.waiting;
    return h(
      "svg",
      Object.assign(
        {
          className: cx("status", p.className || p["class"], baseTip.className),
          viewBox: "0 0 30 30",
          "data-tip": baseTip["data-tip"],
          "aria-label": decorative ? undefined : p.label || cfg.label,
          "aria-hidden": decorative ? "true" : undefined,
          dangerouslySetInnerHTML: { __html: cfg.body },
        },
        dom,
      ),
    );
  }

  function Toast(props) {
    const p = props || {};
    const tone = p.tone || "none";
    const cls = cx("toast", p.className || p["class"]);
    const dom = pickDom(p, { tone: 1, actionLabel: 1, onAction: 1 });
    const iconEl =
      tone === "ok"
        ? h("span", { className: "ok" }, renderIconSvg("check", 16))
        : tone === "no"
          ? h("span", { className: "no" }, renderIconSvg("close", 16))
          : null;
    const actEl = p.actionLabel
      ? h(
          "button",
          { type: "button", className: "toast-action", onClick: p.onAction },
          p.actionLabel,
        )
      : null;
    return h(
      "div",
      Object.assign({ className: cls, role: dom.role || "status" }, dom),
      iconEl,
      p.children,
      actEl,
    );
  }

  function Tooltip(props) {
    const p = props || {};
    const cls = cx("tooltip", p.className || p["class"]);
    const dom = pickDom(p, { text: 1, shortcut: 1 });
    return h(
      "span",
      Object.assign({ className: cls, role: dom.role || "tooltip" }, dom),
      p.children !== undefined ? p.children : p.text,
      p.shortcut ? h("kbd", null, p.shortcut) : null,
    );
  }

  function Button(props) {
    const p = props || {};
    const variant = p.variant || "line";
    const size = p.size || "md";
    const pill = bool(p.pill);
    const tip = p.tip || p.dataTip;
    const cls = cx(
      "btn",
      "btn-" + variant,
      size === "sm" && "btn-sm",
      pill && "btn-pill",
      bool(p.hover) && "is-hover",
      bool(p.pressed) && "is-pressed",
      bool(p.focus) && "is-focus",
      bool(p.active) && "is-on",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      variant: 1,
      size: 1,
      pill: 1,
      hover: 1,
      pressed: 1,
      focus: 1,
      active: 1,
      icon: 1,
      disabled: 1,
    });
    if (!dom.type) dom.type = "button";
    if (bool(p.disabled)) dom.disabled = true;
    if (tip) dom["data-tip"] = tip;
    const iconEl =
      typeof p.icon === "string"
        ? renderIconSvg(p.icon, size === "sm" || pill ? 12 : 16)
        : p.icon || null;
    return h("button", Object.assign({ className: cls }, dom), iconEl, p.children);
  }

  function IconButton(props) {
    const p = props || {};
    const size = p.size || "md";
    const tip = p.tip || p.dataTip;
    const active = bool(p.active);
    const cls = cx(
      "icon-btn",
      size === "toolbar" && "icon-btn-toolbar",
      size === "sm" && "icon-btn-sm",
      bool(p.hover) && "is-hover",
      bool(p.pressed) && "is-pressed",
      bool(p.focus) && "is-focus",
      active && "is-on",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      size: 1,
      active: 1,
      hover: 1,
      pressed: 1,
      focus: 1,
      label: 1,
      icon: 1,
      disabled: 1,
    });
    if (!dom.type) dom.type = "button";
    if (bool(p.disabled)) dom.disabled = true;
    if (p.active !== undefined && dom["aria-pressed"] === undefined) {
      dom["aria-pressed"] = String(active);
    }
    if (p.label && !dom["aria-label"]) dom["aria-label"] = p.label;
    if (tip) dom["data-tip"] = tip;
    const iconPx = size === "toolbar" ? 18 : size === "sm" ? 14 : 16;
    const content =
      p.children !== undefined
        ? p.children
        : p.icon
          ? typeof p.icon === "string"
            ? renderIconSvg(p.icon, iconPx)
            : p.icon
          : null;
    return h("button", Object.assign({ className: cls }, dom), content);
  }

  function TextInput(props) {
    const p = props || {};
    const cls = cx(
      "text-input",
      bool(p.inline) && "is-inline",
      bool(p.hover) && "is-hover",
      bool(p.focus) && "is-focus",
      bool(p.error) && "is-error",
      p.className || p["class"],
    );
    const dom = pickDom(p, { inline: 1, hover: 1, focus: 1, error: 1, disabled: 1 });
    if (bool(p.disabled)) dom.disabled = true;
    if (bool(p.error) && dom["aria-invalid"] === undefined) dom["aria-invalid"] = "true";
    return h("input", Object.assign({ className: cls }, dom));
  }

  function Textarea(props) {
    const p = props || {};
    const cls = cx(
      "textarea",
      bool(p.tall) && "is-tall",
      bool(p.hover) && "is-hover",
      bool(p.focus) && "is-focus",
      bool(p.error) && "is-error",
      p.className || p["class"],
    );
    const dom = pickDom(p, { tall: 1, hover: 1, focus: 1, error: 1, disabled: 1 });
    if (bool(p.disabled)) dom.disabled = true;
    if (bool(p.error) && dom["aria-invalid"] === undefined) dom["aria-invalid"] = "true";
    return h("textarea", Object.assign({ className: cls }, dom), p.children);
  }

  /* === Form & List Controls (7) === */

  function Checkbox(props) {
    const p = props || {};
    const checked = bool(p.checked);
    const mixed = bool(p.mixed);
    const disabled = bool(p.disabled);
    const decorative = bool(p.decorative) || p.as === "span";
    const tip = p.tip || p.dataTip;
    const cls = cx(
      "checkbox",
      checked && !mixed && "is-on",
      mixed && "is-mixed",
      bool(p.hover) && "is-hover",
      bool(p.pressed) && "is-pressed",
      bool(p.focus) && "is-focus",
      disabled && "is-disabled",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "bl"),
    );
    const iconEl = mixed ? renderIconSvg("minus", 12) : checked ? renderIconSvg("check", 12) : null;
    const box = h("span", { className: "cb" }, iconEl);
    if (decorative) {
      const dom = pickDom(p, {
        checked: 1,
        mixed: 1,
        disabled: 1,
        decorative: 1,
        as: 1,
        label: 1,
        hover: 1,
        pressed: 1,
        focus: 1,
      });
      if (tip) dom["data-tip"] = tip;
      if (dom["aria-hidden"] === undefined && p.ariaHidden === undefined)
        dom["aria-hidden"] = "true";
      return h("span", Object.assign({ className: cls }, dom), box, p.label || p.children || null);
    }
    const dom = pickDom(p, {
      checked: 1,
      mixed: 1,
      disabled: 1,
      decorative: 1,
      as: 1,
      label: 1,
      hover: 1,
      pressed: 1,
      focus: 1,
      onChange: 1,
    });
    if (tip) dom["data-tip"] = tip;
    return h(
      "label",
      Object.assign({ className: cls }, dom),
      h("input", {
        type: "checkbox",
        className: "sr-only",
        checked: checked,
        disabled: disabled,
        onChange: p.onChange
          ? function (e) {
              p.onChange(e.target.checked, e);
            }
          : undefined,
      }),
      box,
      p.label !== undefined ? p.label : p.children,
    );
  }

  function Radio(props) {
    const p = props || {};
    const checked = bool(p.checked);
    const disabled = bool(p.disabled);
    const cls = cx(
      "radio",
      checked && "is-on",
      bool(p.hover) && "is-hover",
      bool(p.pressed) && "is-pressed",
      bool(p.focus) && "is-focus",
      disabled && "is-disabled",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      checked: 1,
      disabled: 1,
      name: 1,
      value: 1,
      label: 1,
      hover: 1,
      pressed: 1,
      focus: 1,
      onChange: 1,
    });
    return h(
      "label",
      Object.assign({ className: cls }, dom),
      h("input", {
        type: "radio",
        name: p.name,
        value: p.value,
        className: "sr-only",
        checked: checked,
        disabled: disabled,
        onChange: p.onChange,
      }),
      h("span", { className: "dot" }),
      p.label !== undefined ? p.label : p.children,
    );
  }

  function Switch(props) {
    const p = props || {};
    const checked = bool(p.checked);
    const disabled = bool(p.disabled);
    const hasLabel = p.label !== undefined || p.children !== undefined;
    const tip = p.tip || p.dataTip;
    if (!hasLabel) {
      const cls = cx(
        "switch",
        checked && "is-on",
        bool(p.hover) && "is-hover",
        bool(p.pressed) && "is-pressed",
        bool(p.focus) && "is-focus",
        p.className || p["class"],
        tip && "tip",
        tip && "tip-" + (p.tipPos || "t"),
      );
      const dom = pickDom(p, {
        checked: 1,
        disabled: 1,
        label: 1,
        hover: 1,
        pressed: 1,
        focus: 1,
        onChange: 1,
      });
      if (!dom.type) dom.type = "button";
      if (!dom.role) dom.role = "switch";
      dom["aria-checked"] = String(checked);
      if (disabled) dom.disabled = true;
      if (tip) dom["data-tip"] = tip;
      if (!dom.onClick && p.onChange)
        dom.onClick = function (e) {
          p.onChange(!checked, e);
        };
      return h("button", Object.assign({ className: cls }, dom));
    }
    const cls = cx(
      "switch-row",
      checked && "is-on",
      bool(p.hover) && "is-hover",
      bool(p.pressed) && "is-pressed",
      bool(p.focus) && "is-focus",
      disabled && "is-disabled",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      checked: 1,
      disabled: 1,
      label: 1,
      hover: 1,
      pressed: 1,
      focus: 1,
      onChange: 1,
    });
    if (tip) dom["data-tip"] = tip;
    return h(
      "label",
      Object.assign({ className: cls }, dom),
      h("input", {
        type: "checkbox",
        className: "sr-only",
        checked: checked,
        disabled: disabled,
        onChange: p.onChange
          ? function (e) {
              p.onChange(e.target.checked, e);
            }
          : undefined,
      }),
      h("span", { className: "switch" }),
      p.label !== undefined ? p.label : p.children,
    );
  }

  function Field(props) {
    const p = props || {};
    const Tag = p.as === "label" ? "label" : "div";
    const cls = cx("field", p.className || p["class"]);
    const dom = p.control
      ? pickDom(p, {
          as: 1,
          label: 1,
          htmlFor: 1,
          hint: 1,
          error: 1,
          control: 1,
          numeric: 1,
          controlClass: 1,
          disabled: 1,
          hover: 1,
          focus: 1,
          options: 1,
          id: 1,
          name: 1,
          type: 1,
          value: 1,
          defaultValue: 1,
          placeholder: 1,
          rows: 1,
          min: 1,
          max: 1,
          step: 1,
          maxLength: 1,
          readOnly: 1,
          autoFocus: 1,
          onChange: 1,
          onFocus: 1,
          onBlur: 1,
          onKeyDown: 1,
          onInput: 1,
        })
      : pickDom(p, {
          as: 1,
          label: 1,
          htmlFor: 1,
          hint: 1,
          error: 1,
          control: 1,
          numeric: 1,
          controlClass: 1,
          disabled: 1,
          hover: 1,
          focus: 1,
          options: 1,
        });
    const labelEl = p.label
      ? Tag === "label"
        ? h("span", { className: "field-label" }, p.label)
        : h("label", { className: "field-label", htmlFor: p.htmlFor }, p.label)
      : null;
    let body = p.children;
    if (body === undefined && p.control) {
      const ctrlCls = cx(
        "field-control",
        bool(p.numeric) && "num",
        bool(p.hover) && "is-hover",
        bool(p.focus) && "is-focus",
        bool(p.error) && "is-error",
        p.controlClass,
      );
      const ctrlProps = pickDom(p, {
        as: 1,
        label: 1,
        hint: 1,
        error: 1,
        control: 1,
        numeric: 1,
        controlClass: 1,
        className: 1,
        class: 1,
      });
      ctrlProps.className = ctrlCls;
      if (p.htmlFor) ctrlProps.id = p.htmlFor;
      if (bool(p.disabled)) ctrlProps.disabled = true;
      if (p.control === "select") {
        const opts = (p.options || []).map(function (o, i) {
          return typeof o === "string"
            ? h("option", { key: i, value: o }, o)
            : h("option", { key: o.value || i, value: o.value }, o.label);
        });
        body = h("select", ctrlProps, opts);
      } else {
        body = h(p.control, ctrlProps);
      }
    }
    const hintEl = p.hint ? h("span", { className: "field-hint" }, p.hint) : null;
    const errEl =
      typeof p.error === "string" ? h("span", { className: "field-error" }, p.error) : null;
    return h(Tag, Object.assign({ className: cls }, dom), labelEl, body, hintEl, errEl);
  }

  function SegmentedControl(props) {
    const p = props || {};
    const role = p.role || "tablist";
    const isRadio = role === "radiogroup";
    const cls = cx(
      "seg",
      p.variant === "text" && "text",
      bool(p.autoWidth) && "is-auto",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      options: 1,
      value: 1,
      onChange: 1,
      variant: 1,
      autoWidth: 1,
      role: 1,
    });
    const opts = p.options || [];
    return h(
      "div",
      Object.assign(
        { className: cls, role: role, "aria-label": p.ariaLabel || p["aria-label"] },
        dom,
      ),
      opts.map(function (opt, i) {
        const active = opt.value === p.value || bool(opt.active);
        const btnCls = cx(
          active && "is-on",
          bool(opt.hover) && "is-hover",
          bool(opt.focus) && "is-focus",
          opt.className,
          opt.tip && "tip",
          opt.tip && "tip-" + (opt.tipPos || "b"),
        );
        const btnProps = {
          key: opt.value !== undefined ? opt.value : i,
          type: "button",
          className: btnCls || undefined,
          role: isRadio ? "radio" : role === "tablist" ? "tab" : undefined,
          "aria-selected": role === "tablist" ? String(active) : undefined,
          "aria-checked": isRadio ? String(active) : undefined,
          "aria-label": opt.ariaLabel || undefined,
          "data-tip": opt.tip || undefined,
          title: opt.title || undefined,
          disabled: bool(opt.disabled) || undefined,
          onClick:
            opt.onClick ||
            (p.onChange
              ? function () {
                  p.onChange(opt.value, opt);
                }
              : undefined),
        };
        const iconEl =
          typeof opt.icon === "string"
            ? renderIconSvg(opt.icon, opt.iconSize || 16)
            : opt.icon || null;
        const countEl =
          opt.count !== undefined ? h("span", { className: "num lib-tab-count" }, opt.count) : null;
        return h("button", btnProps, iconEl, opt.label, countEl);
      }),
    );
  }

  function Tabs(props) {
    const p = props || {};
    const cls = cx("tabs", p.className || p["class"]);
    const dom = pickDom(p, { items: 1, value: 1, onChange: 1 });
    const items = p.items || [];
    return h(
      "div",
      Object.assign(
        { className: cls, role: "tablist", "aria-label": p.ariaLabel || p["aria-label"] },
        dom,
      ),
      items.map(function (item, i) {
        const active = item.id === p.value || bool(item.active);
        return h(
          "button",
          {
            key: item.id !== undefined ? item.id : i,
            type: "button",
            className: cx(
              "tab",
              active && "is-on",
              bool(item.hover) && "is-hover",
              bool(item.focus) && "is-focus",
              item.className,
            ),
            role: "tab",
            "aria-selected": String(active),
            disabled: bool(item.disabled) || undefined,
            onClick:
              item.onClick ||
              (p.onChange
                ? function () {
                    p.onChange(item.id, item);
                  }
                : undefined),
          },
          item.label,
        );
      }),
    );
  }

  function ListRow(props) {
    const p = props || {};
    const isDiv = p.as === "div" || (!!p.actions && p.as !== "button");
    const Tag = p.as === "a" ? "a" : isDiv ? "div" : "button";
    const tip = p.tip || p.dataTip;
    const cls = cx(
      "row",
      bool(p.active) && "is-on",
      bool(p.hover) && "is-hover",
      bool(p.danger) && "is-danger",
      bool(p.locked) && "is-locked",
      bool(p.more) && "row-more",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      as: 1,
      active: 1,
      hover: 1,
      danger: 1,
      locked: 1,
      more: 1,
      leading: 1,
      title: 1,
      subtitle: 1,
      titleClass: 1,
      meta: 1,
      trailing: 1,
      actions: 1,
      disabled: 1,
    });
    if (Tag === "button" && !dom.type) dom.type = "button";
    if (Tag === "button" && bool(p.disabled)) dom.disabled = true;
    if (tip) dom["data-tip"] = tip;
    if (p.children !== undefined) {
      return h(Tag, Object.assign({ className: cls }, dom), p.children);
    }
    const titleEl =
      p.title !== undefined
        ? p.subtitle !== undefined
          ? h(
              "span",
              { className: "row-stack" },
              h("span", { className: cx("row-title", p.titleClass) }, p.title),
              h("span", { className: "row-sub" }, p.subtitle),
            )
          : h("span", { className: cx("row-title", p.titleClass) }, p.title)
        : null;
    const metaEl =
      p.meta !== undefined
        ? typeof p.meta === "string" || typeof p.meta === "number"
          ? h("span", { className: "row-meta" }, p.meta)
          : p.meta
        : null;
    const actsEl = p.actions ? h("span", { className: "row-actions" }, p.actions) : null;
    return h(
      Tag,
      Object.assign({ className: cls }, dom),
      p.leading || null,
      titleEl,
      metaEl,
      p.trailing || null,
      actsEl,
    );
  }

  /* === Overlays & Pickers (9) === */

  function renderBackdrop(onClose, cls) {
    return h("div", { className: cls || "pop-backdrop", onClick: onClose });
  }

  function Menu(props) {
    const p = props || {};
    const role = p.role || "menu";
    const isListbox = role === "listbox";
    const cls = cx("pop", "menu", p.variant === "wide" && "menu-wide", p.className || p["class"]);
    const dom = pickDom(p, {
      role: 1,
      variant: 1,
      items: 1,
      header: 1,
      account: 1,
      backdrop: 1,
      onClose: 1,
    });

    let acctEl = p.header || null;
    if (!acctEl && p.account) {
      const a = p.account;
      acctEl = h(
        "div",
        { className: "menu-account-head" },
        a.avatar || h(Tile, { size: "lg", tone: a.tone || "accent" }, a.initials || "Д"),
        h(
          "span",
          { className: "row-stack" },
          h("span", { className: "row-title" }, a.name),
          a.email ? h("span", { className: "row-sub" }, a.email) : null,
        ),
        a.plan ? h(Chip, { variant: "plan", paid: a.paid }, a.plan) : null,
      );
    }

    function renderMenuItem(item, idx) {
      if (!item) return null;
      if (item.type === "divider") return h("hr", { key: "d-" + idx, className: "divider" });
      if (item.type === "group")
        return h("div", { key: "g-" + idx, className: "sidebar-section" }, item.label);
      const itemRole = item.role || (isListbox ? "option" : "menuitem");
      const titleCls = cx(
        item.tocLevel === 2 && "menu-toc-h2",
        item.tocLevel === 3 && "menu-toc-h3",
        item.tocLevel === 1 && "is-medium",
        item.titleClass,
      );
      const leading =
        item.tile ||
        (typeof item.icon === "string" ? renderIconSvg(item.icon, 16) : item.icon || null);
      const trailing = item.kbd
        ? h(Kbd, null, item.kbd)
        : item.checked || item.selected
          ? renderIconSvg("check", 14, { className: "picker-check" })
          : item.children
            ? renderIconSvg("chevron-right", 14, { className: "row-meta" })
            : null;
      const row = h(ListRow, {
        key: item.id !== undefined ? item.id : idx,
        role: itemRole,
        "aria-selected":
          itemRole === "option" ? String(!!(item.selected || item.active)) : undefined,
        "aria-current": item.current ? "true" : undefined,
        active: item.active || item.current,
        hover: item.hover,
        danger: item.danger,
        disabled: item.disabled,
        leading: leading,
        title: item.desc
          ? [
              h("span", { key: "t" }, item.title || item.label),
              h("span", { key: "d", className: "menu-item-desc" }, item.desc),
            ]
          : item.title || item.label,
        subtitle: item.sub,
        titleClass: titleCls || undefined,
        meta: item.meta,
        trailing: trailing,
        onClick: item.onClick,
      });
      if (item.children) {
        return h(
          "div",
          { key: "sub-" + idx, className: "menu-sub" },
          row,
          h(
            "div",
            { className: "pop menu menu-flyout", role: "menu" },
            item.children.map(renderMenuItem),
          ),
        );
      }
      return row;
    }

    const menuEl = h(
      "div",
      Object.assign(
        { className: cls, role: role, "aria-label": p.ariaLabel || p["aria-label"] },
        dom,
      ),
      acctEl,
      p.children !== undefined ? p.children : (p.items || []).map(renderMenuItem),
    );
    if (bool(p.backdrop) && p.onClose) {
      return h(Frag, null, renderBackdrop(p.onClose), menuEl);
    }
    return menuEl;
  }

  function PickerGroup(props) {
    const p = props || {};
    return h(
      Frag,
      null,
      p.title ? h("div", { className: cx("picker-group", p.titleClassName) }, p.title) : null,
      p.children,
    );
  }

  function PickerRow(props) {
    const p = props || {};
    const selection = p.selection || "none";
    const isMulti = selection === "multi";
    const isSingle = selection === "single";
    const isLocked = selection === "locked" || bool(p.locked);
    const role =
      p.role ||
      (isLocked
        ? undefined
        : isMulti
          ? "menuitemcheckbox"
          : isSingle
            ? p.listbox
              ? "option"
              : "menuitemradio"
            : undefined);
    const trailing =
      p.trailing !== undefined
        ? p.trailing
        : isMulti
          ? h(Checkbox, {
              decorative: true,
              checked: p.checked,
              mixed: p.mixed,
              tip: p.mixed ? p.mixedTip : undefined,
              tipPos: "bl",
            })
          : isSingle && bool(p.selected)
            ? renderIconSvg("check", 14, { className: "picker-check" })
            : null;
    return h(ListRow, {
      as: isLocked ? "div" : p.as,
      className: p.className,
      role: role,
      "aria-selected": role === "option" ? String(!!p.selected) : p["aria-selected"],
      "aria-checked":
        role === "menuitemradio"
          ? String(!!p.selected)
          : role === "menuitemcheckbox"
            ? String(p.mixed ? "mixed" : !!p.checked)
            : p["aria-checked"],
      "aria-current": p["aria-current"],
      active: p.active !== undefined ? p.active : isSingle ? p.selected : false,
      locked: isLocked,
      leading: p.leading,
      title: p.title,
      subtitle: p.subtitle,
      titleClass: p.titleClass,
      meta: p.meta,
      trailing: trailing,
      actions: p.actions,
      tip: p.tip,
      tipPos: p.tipPos,
      onClick: p.onClick || p.onSelect,
      onMouseEnter: p.onMouseEnter,
    });
  }

  function Picker(props) {
    const p = props || {};
    const variant = p.variant || "picker";
    const isPalette = variant === "palette";
    const isMention = variant === "mention";
    const isCustom = variant === "custom";
    const cls = cx(
      !isPalette && "pop",
      isPalette ? "palette" : isMention ? "mention-list" : isCustom ? null : "picker",
      variant === "wide" && "picker-wide",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      variant: 1,
      role: 1,
      ariaLabel: 1,
      search: 1,
      header: 1,
      bodyClassName: 1,
      bodyRole: 1,
      scrollable: 1,
      empty: 1,
      emptyText: 1,
      footer: 1,
      footerClassName: 1,
      footerStack: 1,
      kbdHint: 1,
      kbdHints: 1,
      backdrop: 1,
      backdropClassName: 1,
      onClose: 1,
    });
    const searchHasButton =
      bool(p.search && p.search.asDiv) || !!(p.search && p.search.onClear && p.search.value);
    const searchEl = p.search
      ? h(
          searchHasButton ? "div" : "label",
          { className: "picker-search" },
          p.search.leading !== undefined ? p.search.leading : renderIconSvg("search", 16),
          p.search.prefix || null,
          h("input", {
            type: "text",
            className: "picker-search-input",
            value: p.search.value !== undefined ? p.search.value : undefined,
            placeholder: p.search.placeholder || "Найти…",
            autoFocus: p.search.autoFocus,
            onChange: p.search.onChange
              ? function (e) {
                  p.search.onChange(e.target.value, e);
                }
              : undefined,
            onKeyDown: p.search.onKeyDown,
          }),
          p.search.onClear && p.search.value
            ? h(IconButton, {
                size: "sm",
                icon: "close",
                label: "Очистить",
                onClick: p.search.onClear,
              })
            : null,
        )
      : null;
    const headerEl = p.header ? h("div", { className: "picker-header" }, p.header) : null;
    const bodyEl = isCustom
      ? p.children
      : h(
          "div",
          {
            className: cx(p.bodyClassName || "picker-body", bool(p.scrollable) && "is-scroll"),
            role: p.bodyRole,
          },
          bool(p.empty)
            ? h("div", { className: "picker-empty" }, p.emptyText || "Ничего не нашлось")
            : p.children,
        );
    const footerEl = p.footer
      ? h(
          "div",
          {
            className: cx(p.footerClassName || "picker-foot", bool(p.footerStack) && "is-stack"),
          },
          p.footer,
        )
      : null;
    const kbdEl = p.kbdHints
      ? h(
          "div",
          { className: "picker-kbd-foot" },
          p.kbdHints.map(function (kh, i) {
            return h(
              "span",
              { key: i, className: "picker-kbd-item" },
              kh.key ? h(Kbd, null, kh.key) : null,
              kh.label,
            );
          }),
        )
      : p.kbdHint
        ? h("div", { className: "picker-kbd-foot" }, p.kbdHint)
        : null;
    const el = h(
      "div",
      Object.assign(
        {
          className: cls,
          role: p.role || "dialog",
          "aria-label": p.ariaLabel || p["aria-label"],
        },
        dom,
      ),
      searchEl,
      headerEl,
      bodyEl,
      footerEl,
      kbdEl,
    );
    if (bool(p.backdrop) && p.onClose) {
      if (p.backdropClassName === "dialog-backdrop") {
        return h("div", { className: "dialog-backdrop", onClick: p.onClose }, el);
      }
      return h(Frag, null, renderBackdrop(p.onClose), el);
    }
    return el;
  }
  Picker.Row = PickerRow;
  Picker.Group = PickerGroup;

  function FolderPicker(props) {
    const p = props || {};
    function renderStatus(item) {
      if (item.status === "running")
        return h(StatusIndicator, { status: "working", wrapped: true });
      if (item.status === "unread" || item.status === "new")
        return h(StatusIndicator, { status: "new" });
      if (item.status === "wait") {
        return h(
          "span",
          Object.assign({ className: "ag-wait-badge" }, tipProps(item.waitTip, "bl")),
          h(StatusIndicator, { status: "dot-wait", decorative: true }),
          item.waitCount ? h("span", { className: "row-meta" }, item.waitCount) : null,
        );
      }
      if (item.status === "error") return h(StatusIndicator, { status: "error" });
      return null;
    }

    const groups = p.groups || [];
    const hasItems = groups.some(function (g) {
      return g.items && g.items.length > 0;
    });

    return h(
      Picker,
      {
        className: p.className || p["class"],
        style: p.style,
        role: "dialog",
        ariaLabel: p.ariaLabel || "Выбор папки",
        search: {
          value: p.query,
          onChange: p.onQueryChange,
          onKeyDown: p.onKeyDown,
          placeholder: p.searchPlaceholder || "Найти папку…",
        },
        empty: !hasItems,
        emptyText: p.emptyText || "Ничего не нашлось",
        footer: p.footerAction
          ? h(ListRow, {
              leading: renderIconSvg("plus", 16),
              title: p.footerAction.label,
              trailing: p.footerAction.hint
                ? h("span", { className: "picker-foot-hint" }, p.footerAction.hint)
                : null,
              onClick: p.footerAction.onClick,
            })
          : null,
        footerStack: true,
        backdrop: p.backdrop,
        onClose: p.onClose,
      },
      groups.map(function (g, gi) {
        return h(
          PickerGroup,
          { key: gi, title: g.title },
          (g.items || []).map(function (item, ii) {
            const lead = item.loose
              ? h("span", { className: "picker-loose" }, renderIconSvg("chat", 16))
              : item.tile ||
                h(
                  Tile,
                  { size: "md", tone: item.tone || "folder" },
                  item.initials || (item.name || "")[0],
                );
            const actions =
              item.canPin || item.onMenu
                ? h(
                    Frag,
                    null,
                    item.canPin
                      ? h(IconButton, {
                          size: "sm",
                          icon: item.pinned ? "pin-off" : "pin",
                          active: item.pinned,
                          label: item.pinned ? "Открепить" : "Закрепить",
                          tip: item.pinned ? "Открепить" : "Закрепить",
                          tipPos: "bl",
                          onClick: item.onPin,
                        })
                      : null,
                    item.onMenu
                      ? h(IconButton, {
                          size: "sm",
                          icon: "ellipsis",
                          label: "Действия",
                          onClick: item.onMenu,
                        })
                      : null,
                  )
                : null;
            return h(PickerRow, {
              key: item.id !== undefined ? item.id : ii,
              active: item.active,
              "aria-current": item.active ? "true" : undefined,
              leading: lead,
              title: item.name,
              trailing: renderStatus(item),
              actions: actions,
              onClick: item.onSelect,
            });
          }),
        );
      }),
    );
  }

  function AgentPicker(props) {
    const p = props || {};
    const variant = p.variant || "picker";
    const isSelect = variant === "select";
    const isMention = variant === "mention";
    const groups = p.groups || [];
    const hasItems = groups.some(function (g) {
      return g.items && g.items.length > 0;
    });

    return h(
      Picker,
      {
        variant: isMention ? "mention" : bool(p.wide) ? "wide" : "picker",
        className: p.className || p["class"],
        style: p.style,
        role: isSelect || isMention ? "listbox" : "menu",
        ariaLabel: p.ariaLabel || "Выбор агента",
        search:
          !isSelect && !isMention && p.onQueryChange !== undefined
            ? {
                value: p.query || "",
                onChange: p.onQueryChange,
                placeholder: p.searchPlaceholder || "Найти агента…",
              }
            : null,
        scrollable: p.scrollable,
        empty: !hasItems,
        emptyText: p.emptyText || "Ничего не нашлось",
        footer:
          p.footerActions && p.footerActions.length
            ? p.footerActions.map(function (act, i) {
                return h(ListRow, {
                  key: i,
                  leading: act.icon ? renderIconSvg(act.icon, 16) : null,
                  title: act.label,
                  meta: act.meta,
                  onClick: act.onClick,
                });
              })
            : null,
        footerStack: true,
        kbdHint: p.kbdHint,
        backdrop: p.backdrop,
        onClose: p.onClose,
      },
      groups.map(function (g, gi) {
        return h(
          PickerGroup,
          { key: gi, title: g.title },
          (g.items || []).map(function (item, ii) {
            return h(PickerRow, {
              key: item.id !== undefined ? item.id : ii,
              selection: "single",
              listbox: isSelect || isMention,
              selected: item.selected,
              leading: item.tile,
              title: item.name,
              subtitle: item.sub,
              titleClass: item.titleClass,
              meta: item.meta,
              onSelect: item.onSelect,
            });
          }),
        );
      }),
    );
  }

  function SourcePicker(props) {
    const p = props || {};
    const isMention = p.variant === "mention";
    const sections = p.sections || [];
    const hasItems = sections.some(function (s) {
      return s.items && s.items.length > 0;
    });
    const tagBarEl =
      !isMention && p.tagFilters && p.tagFilters.length
        ? h(
            "div",
            { className: "source-picker-tags" },
            h(
              "div",
              { className: "publish-tag-bar", role: "group", "aria-label": "Фильтр по тегам" },
              h(
                "button",
                {
                  type: "button",
                  className: cx("publish-tag-pill is-all", !p.activeTag && "is-on"),
                  "aria-pressed": String(!p.activeTag),
                  onClick: p.onTagFilter
                    ? function () {
                        p.onTagFilter(null);
                      }
                    : undefined,
                },
                "Все",
              ),
              p.tagFilters.map(function (tag) {
                const on = p.activeTag === tag;
                return h(
                  "button",
                  {
                    key: tag,
                    type: "button",
                    className: cx("publish-tag-pill", on && "is-on"),
                    "aria-pressed": String(on),
                    onClick: p.onTagFilter
                      ? function () {
                          p.onTagFilter(on ? null : tag);
                        }
                      : undefined,
                  },
                  tag,
                );
              }),
            ),
          )
        : null;
    const headerEl =
      !isMention && (p.modeTabs || tagBarEl) ? h(Frag, null, p.modeTabs || null, tagBarEl) : null;

    return h(
      Picker,
      {
        variant: isMention ? "mention" : "picker",
        className: cx(!isMention && "source-picker", p.className || p["class"]),
        style: p.style,
        role: isMention ? "listbox" : "dialog",
        ariaLabel: p.ariaLabel || "Источники",
        bodyClassName: isMention ? undefined : "picker-body source-picker-body",
        bodyRole: isMention ? undefined : "menu",
        search:
          !isMention && p.onQueryChange !== undefined
            ? {
                value: p.query || "",
                onChange: p.onQueryChange,
                placeholder: p.searchPlaceholder || "Найти источник…",
              }
            : null,
        header: headerEl,
        footer:
          !isMention && (p.footerNote || p.onClear || p.onDone)
            ? h(
                Frag,
                null,
                p.footerNote
                  ? h("span", { className: "source-picker-foot-note" }, p.footerNote)
                  : null,
                p.onClear
                  ? h(Button, { variant: "quiet", size: "sm", onClick: p.onClear }, "Сбросить")
                  : null,
                p.onDone
                  ? h(Button, { variant: "fill", size: "sm", onClick: p.onDone }, "Готово")
                  : null,
              )
            : null,
        kbdHints: isMention ? p.kbdHints : null,
        backdrop: p.backdrop,
        onClose: p.onClose,
      },
      (!p.activeTag ? p.lockedRows || [] : []).map(function (lr, i) {
        return h(PickerRow, {
          key: "l-" + i,
          selection: "locked",
          tip: lr.tip,
          tipPos: "t",
          leading: lr.tile || renderIconSvg(lr.icon || "lock", 16),
          title: lr.title,
          subtitle: lr.sub,
        });
      }),
      hasItems
        ? sections.map(function (sec, si) {
            return h(
              PickerGroup,
              { key: si, title: sec.title },
              (sec.items || []).map(function (item, ii) {
                const lead = item.lead
                  ? h(Tile, {
                      size: "md",
                      tone: item.leadTone === "web" ? "info" : item.leadTone || "neutral",
                      icon: item.lead,
                    })
                  : item.tile;
                return h(PickerRow, {
                  key: item.id !== undefined ? item.id : ii,
                  selection: isMention ? "none" : "multi",
                  role: isMention ? "option" : "menuitemcheckbox",
                  active: item.active,
                  checked: item.checked,
                  mixed: item.implied,
                  mixedTip: item.impliedTip,
                  leading: lead,
                  title: item.name,
                  titleClass: item.titleCls,
                  subtitle: item.sub,
                  meta: item.meta,
                  onClick: item.onToggle || item.onSelect || item.onClick,
                });
              }),
            );
          })
        : !(p.lockedRows && p.lockedRows.length)
          ? h("div", { className: "picker-empty" }, p.emptyText || "Ничего не нашлось")
          : null,
    );
  }

  function ModelPicker(props) {
    const p = props || {};
    const isCatalog = p.mode === "catalog";
    const groups = p.groups || (p.models ? [{ items: p.models }] : []);

    const headerNode =
      !isCatalog && p.autoOption
        ? h(PickerRow, {
            selection: "single",
            selected: p.autoOption.selected,
            leading:
              p.autoOption.tile || h(Tile, { size: "md", tone: "accent", icon: "quick-actions" }),
            title: p.autoOption.name || "Auto",
            titleClass: "model-picker-auto",
            subtitle: p.autoOption.sub,
            onSelect: p.autoOption.onSelect,
          })
        : isCatalog && p.filters
          ? h(
              "div",
              { className: "model-picker-chips" },
              p.filters.map(function (f) {
                return h(
                  "button",
                  {
                    key: f.id,
                    type: "button",
                    className: cx("model-filter-chip", f.active && "is-on"),
                    onClick: f.onSelect,
                  },
                  f.label,
                );
              }),
            )
          : null;

    const footerNode =
      p.thinkingToggle || p.configureAction
        ? h(
            Frag,
            null,
            p.thinkingToggle
              ? h(ListRow, {
                  className: "row-foot",
                  active: !!p.thinkingToggle.checked,
                  role: "menuitemcheckbox",
                  "aria-checked": String(!!p.thinkingToggle.checked),
                  title: p.thinkingToggle.label,
                  trailing: h("span", { className: "switch", "aria-hidden": "true" }),
                  onClick: p.thinkingToggle.onChange,
                })
              : null,
            p.configureAction
              ? h(ListRow, {
                  className: "row-foot",
                  leading: renderIconSvg("sliders-horizontal", 16),
                  title: p.configureAction.label || "Настроить модель",
                  onClick: p.configureAction.onClick,
                })
              : null,
          )
        : null;

    return h(
      Picker,
      {
        variant: "custom",
        className: cx("pop", "model-picker", isCatalog && "is-catalog", p.className || p["class"]),
        style: p.style,
        role: isCatalog ? "listbox" : "menu",
        ariaLabel: p.ariaLabel || "Выбор модели",
        search: isCatalog
          ? {
              asDiv: !!p.onBack,
              leading: p.onBack
                ? h(IconButton, {
                    size: "sm",
                    icon: "arrow-left",
                    label: "Назад",
                    onClick: p.onBack,
                  })
                : renderIconSvg("search", 16),
              value: p.query || "",
              onChange: p.onQueryChange,
              placeholder: "Найти модель…",
            }
          : null,
        header: headerNode,
        footer: footerNode,
        footerStack: true,
        backdrop: p.backdrop,
        onClose: p.onClose,
      },
      h(
        "div",
        { className: "model-picker-list" },
        groups.map(function (g, gi) {
          return h(
            PickerGroup,
            { key: gi, title: g.title },
            (g.items || []).map(function (m, mi) {
              const tagEl = m.tag
                ? h(
                    "span",
                    { className: cx("model-tag", m.tag.tone && "is-" + m.tag.tone) },
                    m.tag.label,
                  )
                : null;
              return h(PickerRow, {
                key: m.id !== undefined ? m.id : mi,
                selection: "single",
                listbox: isCatalog,
                selected: m.selected,
                leading: m.tile || null,
                title: m.name,
                subtitle: m.sub,
                meta: tagEl,
                onSelect: m.onSelect,
              });
            }),
          );
        }),
        p.moreAction
          ? h(
              "button",
              { type: "button", className: "row model-more", onClick: p.moreAction.onClick },
              p.moreAction.label || "Показать больше",
            )
          : null,
        p.allModelsAction
          ? h(ListRow, {
              title: p.allModelsAction.label || "Все модели",
              trailing: renderIconSvg("chevron-right", 14, { className: "row-meta" }),
              onClick: p.allModelsAction.onClick,
            })
          : null,
      ),
    );
  }

  function IconPicker(props) {
    const p = props || {};
    const mode = p.mode || "letter";
    const showHues = p.showHues !== undefined ? bool(p.showHues) : mode !== "photo";
    const cls = cx("pop", "icon-picker", p.className || p["class"]);
    const dom = pickDom(p, {
      mode: 1,
      modes: 1,
      onModeChange: 1,
      letter: 1,
      onLetterChange: 1,
      showPreviewTile: 1,
      glyphs: 1,
      selectedGlyph: 1,
      onGlyphSelect: 1,
      emojis: 1,
      selectedEmoji: 1,
      onEmojiSelect: 1,
      photoSrc: 1,
      onPhotoUpload: 1,
      onPhotoRemove: 1,
      hues: 1,
      selectedHue: 1,
      onHueSelect: 1,
      showHues: 1,
      backdrop: 1,
      onClose: 1,
    });
    const modes = p.modes || [
      { value: "letter", label: "Буква" },
      { value: "glyph", label: "Знак" },
      { value: "emoji", label: "Эмодзи" },
      { value: "photo", label: "Фото" },
    ];
    const hues = p.hues || ["accent", "teal", "csv", "amber", "danger", "rose", "tag", "slate"];

    let body = null;
    if (mode === "letter") {
      const inp = h(TextInput, {
        type: "text",
        className: "field-control",
        maxLength: 2,
        value: p.letter || "",
        onChange: p.onLetterChange
          ? function (e) {
              p.onLetterChange(e.target.value, e);
            }
          : undefined,
      });
      body = bool(p.showPreviewTile)
        ? h(
            "div",
            { className: "icon-picker-head" },
            h(Tile, { size: "lg", tone: p.selectedHue || "accent" }, p.letter || "А"),
            inp,
          )
        : inp;
    } else if (mode === "glyph") {
      body = h(
        "div",
        { className: "icon-picker-grid", role: "radiogroup", "aria-label": "Знак" },
        (p.glyphs || []).map(function (g, i) {
          const name = typeof g === "string" ? g : g.name;
          const tip = typeof g === "string" ? undefined : g.tip;
          const sel = name === p.selectedGlyph;
          return h(
            "button",
            Object.assign(
              {
                key: name || i,
                type: "button",
                role: "radio",
                "aria-checked": String(sel),
                "aria-label": (typeof g === "object" && g.label) || name,
                onClick: p.onGlyphSelect
                  ? function () {
                      p.onGlyphSelect(name);
                    }
                  : undefined,
              },
              tipProps(tip, "t", cx("ipk-gl", sel && "is-on")),
            ),
            renderIconSvg(name, 16),
          );
        }),
      );
    } else if (mode === "emoji") {
      body = h(
        "div",
        { className: "icon-picker-grid", role: "radiogroup", "aria-label": "Эмодзи" },
        (p.emojis || []).map(function (em, i) {
          const sel = em === p.selectedEmoji;
          return h(
            "button",
            {
              key: em || i,
              type: "button",
              className: cx("ipk-gl", sel && "is-on"),
              role: "radio",
              "aria-checked": String(sel),
              onClick: p.onEmojiSelect
                ? function () {
                    p.onEmojiSelect(em);
                  }
                : undefined,
            },
            em,
          );
        }),
      );
    } else if (mode === "photo") {
      body = p.photoSrc
        ? h(
            "div",
            { className: "ipk-photo-row" },
            h("img", { className: "ipk-photo-thumb", src: p.photoSrc, alt: "" }),
            h(Button, { variant: "line", size: "sm", onClick: p.onPhotoUpload }, "Заменить"),
            h(Button, { variant: "quiet", size: "sm", onClick: p.onPhotoRemove }, "Убрать"),
          )
        : h(
            "button",
            { type: "button", className: "ipk-drop", onClick: p.onPhotoUpload },
            renderIconSvg("image", 18),
            h(
              "span",
              { className: "ipk-drop-stack" },
              h("span", { className: "ipk-drop-title" }, "Загрузить фото"),
              h("span", { className: "ipk-drop-sub" }, "JPG, PNG"),
            ),
          );
    }

    const el = h(
      "div",
      Object.assign(
        { className: cls, role: "dialog", "aria-label": p.ariaLabel || "Выбор иконки" },
        dom,
      ),
      h(SegmentedControl, {
        variant: "text",
        options: modes,
        value: mode,
        onChange: p.onModeChange,
      }),
      body,
      showHues
        ? h(
            Frag,
            null,
            h("hr", { className: "divider" }),
            h(
              "div",
              { className: "icon-picker-hues", role: "radiogroup", "aria-label": "Цвет" },
              hues.map(function (hue) {
                const sel = hue === p.selectedHue;
                return h("button", {
                  key: hue,
                  type: "button",
                  className: cx("icon-picker-hue", "tone-" + hue, sel && "is-on"),
                  role: "radio",
                  "aria-checked": String(sel),
                  "aria-label": hue,
                  onClick: p.onHueSelect
                    ? function () {
                        p.onHueSelect(hue);
                      }
                    : undefined,
                });
              }),
            ),
          )
        : null,
    );
    return bool(p.backdrop) && p.onClose ? h(Frag, null, renderBackdrop(p.onClose), el) : el;
  }

  function Dialog(props) {
    const p = props || {};
    if (p.open === false) return null;
    const isModal = p.modal !== false;
    const variant = p.variant || "default";
    const cls = cx(
      "pop",
      "dialog",
      isModal && "dialog-modal",
      variant === "wide" && "dialog-wide",
      variant === "folder-settings" && "folder-settings",
      variant === "publish" && "publish-modal",
      variant === "update" && "publish-update",
      variant === "create-agent" && "dialog-create-agent",
      variant === "plans" && "plans-modal",
      variant === "source" && "source-modal",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      open: 1,
      onClose: 1,
      modal: 1,
      variant: 1,
      title: 1,
      subtitle: 1,
      headerExtra: 1,
      onBack: 1,
      closable: 1,
      footer: 1,
    });
    const hasHd = p.title || p.onBack || p.headerExtra || bool(p.closable);
    const hdEl = hasHd
      ? h(
          "div",
          { className: variant === "publish" || variant === "update" ? "publish-hd" : "dialog-hd" },
          p.onBack
            ? h(IconButton, { size: "sm", icon: "arrow-left", label: "Назад", onClick: p.onBack })
            : null,
          h(
            "div",
            { className: "publish-hd-main" },
            p.title ? h("h2", { className: "dialog-title" }, p.title) : null,
            p.subtitle ? h("p", { className: "dialog-sub" }, p.subtitle) : null,
          ),
          p.headerExtra || null,
          bool(p.closable)
            ? h(IconButton, {
                size: "sm",
                icon: "close",
                label: "Закрыть",
                tip: "Закрыть · Esc",
                tipPos: "bl",
                onClick: p.onClose,
              })
            : null,
        )
      : null;

    const dlgEl = h(
      "div",
      Object.assign(
        {
          className: cls,
          role: p.role || "dialog",
          "aria-modal": isModal ? "true" : undefined,
          "aria-label":
            p.ariaLabel || p["aria-label"] || (typeof p.title === "string" ? p.title : undefined),
          onClick: isModal
            ? function (e) {
                e.stopPropagation();
              }
            : undefined,
        },
        dom,
      ),
      hdEl,
      p.children,
      p.footer
        ? h(
            "div",
            {
              className: variant === "publish" || variant === "update" ? "publish-ft" : "dialog-ft",
            },
            p.footer,
          )
        : null,
    );

    if (isModal) {
      return h("div", { className: "dialog-backdrop", onClick: p.onClose }, dlgEl);
    }
    return dlgEl;
  }

  function CommandPalette(props) {
    const p = props || {};
    if (p.open === false) return null;
    const cls = cx("palette", p.className || p["class"]);
    const dom = pickDom(p, {
      open: 1,
      onClose: 1,
      backdrop: 1,
      query: 1,
      onQueryChange: 1,
      onKeyDown: 1,
      placeholder: 1,
      scope: 1,
      onClear: 1,
      groups: 1,
      emptyText: 1,
      footerHints: 1,
    });
    const groups = p.groups || [];
    const hasItems = groups.some(function (g) {
      return g.items && g.items.length > 0;
    });

    const palEl = h(
      "div",
      Object.assign(
        {
          className: cls,
          role: "dialog",
          "aria-label": p.ariaLabel || "Поиск и команды",
          onClick: function (e) {
            e.stopPropagation();
          },
        },
        dom,
      ),
      h(
        "div",
        { className: "picker-search" },
        renderIconSvg("search", 18),
        p.scope
          ? h(
              Chip,
              {
                variant: "scope",
                leading: p.scope.tile || null,
                onClose: p.scope.onRemove,
                closeTip: p.scope.removeTip || "Убрать фильтр",
              },
              p.scope.label,
            )
          : null,
        h("input", {
          type: "text",
          className: "picker-search-input",
          value: p.query || "",
          placeholder: p.placeholder || "Поиск и команды…",
          autoFocus: true,
          onChange: p.onQueryChange
            ? function (e) {
                p.onQueryChange(e.target.value, e);
              }
            : undefined,
          onKeyDown: p.onKeyDown,
        }),
        p.query && p.onClear
          ? h(IconButton, {
              size: "sm",
              icon: "close",
              label: "Очистить",
              tip: "Очистить",
              tipPos: "bl",
              onClick: p.onClear,
            })
          : null,
      ),
      h(
        "div",
        { className: "palette-list" },
        hasItems
          ? groups.map(function (g, gi) {
              return h(
                Frag,
                { key: gi },
                g.title ? h("div", { className: "palette-group" }, g.title) : null,
                (g.items || []).map(function (item, ii) {
                  return h(ListRow, {
                    key: item.id !== undefined ? item.id : ii,
                    role: "option",
                    "aria-selected": String(!!item.active),
                    active: item.active,
                    leading:
                      typeof item.icon === "string"
                        ? renderIconSvg(item.icon, 16)
                        : item.icon || null,
                    title: item.title,
                    meta: item.meta,
                    trailing: item.kbd ? h(Kbd, null, item.kbd) : null,
                    onClick: item.onSelect,
                    onMouseEnter: item.onHover,
                  });
                }),
              );
            })
          : h("div", { className: "picker-empty" }, p.emptyText || "Ничего не нашлось"),
      ),
      h(
        "div",
        { className: "palette-foot" },
        p.footerHints ||
          h(
            Frag,
            null,
            h("span", null, h("b", null, "↑↓"), " навигация"),
            h("span", null, h("b", null, "↵"), " открыть"),
            h("span", null, h("b", null, "Esc"), " отмена"),
            p.scope ? h("span", null, h("b", null, "Backspace"), " искать везде") : null,
          ),
      ),
    );

    if (p.backdrop !== false && p.onClose) {
      return h("div", { className: "dialog-backdrop", onClick: p.onClose }, palEl);
    }
    return palEl;
  }

  function Participants(props) {
    const p = props || {};
    const members = p.members || [];
    const showMembers = members.length > 0 || !!p.emptyMembersText;

    return h(
      Picker,
      {
        variant: "wide",
        className: cx("participants", p.className || p["class"]),
        style: p.style,
        role: "dialog",
        ariaLabel: p.ariaLabel || "В этом чате",
        footer: h(ListRow, {
          leading: renderIconSvg("plus", 16),
          title: p.inviteLabel || "Позвать агента",
          trailing: h(Kbd, null, p.inviteKbd || "@"),
          onClick: p.onInvite,
        }),
        footerStack: true,
        backdrop: p.backdrop,
        onClose: p.onClose,
      },
      p.orchestrator
        ? h(
            PickerGroup,
            { title: "Оркестратор" },
            h(ListRow, {
              as: "div",
              leading: p.orchestrator.tile,
              title: p.orchestrator.name,
              titleClass: "is-medium",
              subtitle: p.orchestrator.meta,
              trailing: p.orchestrator.onChange
                ? h(IconButton, {
                    size: "sm",
                    icon: "arrow-down-up",
                    label: "Сменить оркестратора",
                    tip: p.orchestrator.changeTip || "Сменить оркестратора",
                    tipPos: "bl",
                    onClick: p.orchestrator.onChange,
                  })
                : null,
            }),
          )
        : null,
      showMembers
        ? h(
            Frag,
            null,
            h("hr", { className: "divider" }),
            h(
              PickerGroup,
              { title: "Участники" },
              members.length > 0
                ? members.map(function (m, i) {
                    return h(ListRow, {
                      key: m.id !== undefined ? m.id : i,
                      as: "div",
                      leading: m.tile,
                      title: m.name,
                      titleClass: "is-medium",
                      subtitle: m.via,
                      trailing: m.onRemove
                        ? h(IconButton, {
                            size: "sm",
                            icon: "close",
                            label: "Убрать участника",
                            tip: m.removeTip || "Убрать из чата",
                            tipPos: "bl",
                            onClick: m.onRemove,
                          })
                        : null,
                    });
                  })
                : h("div", { className: "picker-empty" }, p.emptyMembersText),
            ),
          )
        : null,
    );
  }

  /* === Shell & Floating Islands (7) === */

  function RailItem(props) {
    const p = props || {};
    const active = bool(p.active);
    const btn = h(
      IconButton,
      {
        size: "toolbar",
        active: active,
        hover: p.hover,
        focus: p.focus,
        disabled: p.disabled,
        icon: p.icon,
        label: p.label || p.tip,
        tip: p.tip || p.label,
        tipPos: p.tipPos || "r",
        "aria-pressed":
          p.ariaPressed !== undefined ? String(p.ariaPressed) : active ? "true" : "false",
        "aria-haspopup": p.ariaHasPopup || p["aria-haspopup"],
        "aria-expanded": p.ariaExpanded !== undefined ? String(p.ariaExpanded) : undefined,
        className: cx(!bool(p.dot) && (p.className || p["class"])),
        onClick: p.onClick,
      },
      p.children,
    );
    if (bool(p.dot)) {
      return h(
        "span",
        { className: cx("rail-nav-btn", p.className || p["class"]) },
        btn,
        h("span", { className: "rail-dot" }),
      );
    }
    return btn;
  }

  function Rail(props) {
    const p = props || {};
    const cls = cx("rail", bool(p.shell) && "app-rail", p.className || p["class"]);
    const dom = pickDom(p, { shell: 1, brand: 1, items: 1, footer: 1 });
    if (p.brand || p.items || p.footer) {
      return h(
        "nav",
        Object.assign({ className: cls, "aria-label": p.ariaLabel || "Основные разделы" }, dom),
        p.brand ? h("div", { className: "rail-brand" }, p.brand) : null,
        p.items
          ? h(
              "div",
              { className: "rail-nav" },
              p.items.map(function (it, i) {
                return h(RailItem, Object.assign({ key: it.id || i }, it));
              }),
            )
          : p.children
            ? h("div", { className: "rail-nav" }, p.children)
            : null,
        p.footer ? h("div", { className: "rail-foot" }, p.footer) : null,
      );
    }
    return h(
      "nav",
      Object.assign({ className: cls, "aria-label": p.ariaLabel || "Основные разделы" }, dom),
      p.children,
    );
  }
  Rail.Item = RailItem;

  function Sidebar(props) {
    const p = props || {};
    const cls = cx("sidebar", bool(p.shell) && "app-sidebar", p.className || p["class"]);
    const dom = pickDom(p, {
      shell: 1,
      head: 1,
      banner: 1,
      zones: 1,
      segmented: 1,
      paneHead: 1,
      footer: 1,
      popovers: 1,
      scrollable: 1,
    });
    return h(
      "aside",
      Object.assign({ className: cls, "aria-label": p.ariaLabel || "Боковая панель" }, dom),
      p.head || null,
      p.banner || null,
      p.zones || null,
      p.zones && p.paneHead ? h("hr", { className: "divider" }) : null,
      p.segmented || null,
      p.paneHead || null,
      p.children !== undefined
        ? bool(p.scrollable)
          ? h("div", { className: "sidebar-scroll sidebar-list" }, p.children)
          : p.children
        : null,
      p.footer ? h("div", { className: "sidebar-foot" }, p.footer) : null,
      p.popovers || null,
    );
  }
  Sidebar.Head = function SidebarHead(p) {
    return h("div", { className: cx("sidebar-head", p && p.className) }, p && p.children);
  };
  Sidebar.FolderButton = function SidebarFolderButton(p) {
    const d = p || {};
    return h(
      "button",
      Object.assign(
        {
          type: "button",
          className: cx("sidebar-folder-btn", d.className || d["class"]),
          "aria-haspopup": d.ariaHasPopup || "dialog",
          "aria-expanded": d.expanded !== undefined ? String(!!d.expanded) : undefined,
          onClick: d.onClick,
        },
        pickDom(d, { expanded: 1, tile: 1, title: 1, status: 1 }),
      ),
      d.tile || null,
      d.title ? h("span", { className: "sidebar-title" }, d.title) : null,
      d.status || null,
      renderIconSvg("chevron-down", 14),
      d.children,
    );
  };
  Sidebar.Banner = function SidebarBanner(p) {
    const d = p || {};
    const Tag = d.onClick ? "button" : "div";
    return h(
      Tag,
      Object.assign(
        {
          type: Tag === "button" ? "button" : undefined,
          className: cx("sidebar-banner", d.className || d["class"]),
          onClick: d.onClick,
        },
        pickDom(d, { text: 1, icon: 1 }),
      ),
      d.icon || null,
      d.text ? h("span", { className: "sidebar-banner-text" }, d.text) : null,
      d.children,
    );
  };
  Sidebar.Zones = function SidebarZones(p) {
    return h(
      "div",
      { className: cx("sidebar-zones", p && p.className), role: p && p.role },
      p && p.children,
    );
  };
  Sidebar.PaneHead = function SidebarPaneHead(p) {
    return h("div", { className: cx("sidebar-pane-head", p && p.className) }, p && p.children);
  };
  Sidebar.Group = function SidebarGroup(p) {
    const d = p || {};
    const hd = d.onToggle
      ? h(
          "button",
          {
            type: "button",
            className: "sidebar-sec-btn",
            "aria-expanded": String(d.expanded !== false),
            onClick: d.onToggle,
          },
          renderIconSvg(d.expanded !== false ? "chevron-down" : "chevron-right", 14),
          d.title,
        )
      : d.title
        ? h("div", { className: cx("sidebar-group", d.className || d["class"]) }, d.title)
        : null;
    return h(Frag, null, hd, d.expanded !== false ? d.children : null);
  };
  Sidebar.Empty = function SidebarEmpty(p) {
    return h("div", { className: cx("sidebar-empty", p && p.className) }, p && p.children);
  };
  Sidebar.More = function SidebarMore(p) {
    const d = p || {};
    return h(
      "button",
      {
        type: "button",
        className: cx("row", "sidebar-more", d.className || d["class"]),
        onClick: d.onClick,
      },
      d.children || d.label,
    );
  };

  function WorkspaceHeader(props) {
    const p = props || {};
    const cls = cx("wh", p.className || p["class"]);
    const dom = pickDom(p, {
      leading: 1,
      path: 1,
      scope: 1,
      icon: 1,
      title: 1,
      pathTip: 1,
      status: 1,
      avatars: 1,
      actions: 1,
    });

    let pathEl = p.path || null;
    if (!pathEl && (p.scope || p.title || p.icon || p.status)) {
      const statusEl = p.status
        ? React.isValidElement(p.status)
          ? p.status
          : h(
              "span",
              Object.assign(
                {
                  "aria-label": p.status.label || undefined,
                },
                tipProps(
                  p.status.tip,
                  "b",
                  cx("wh-status", p.status.done && "is-done", p.status.wait && "wh-wait"),
                ),
              ),
              p.status.children || (p.status.done ? renderIconSvg("check", 16) : null),
            )
        : null;
      pathEl = h(
        "div",
        tipProps(p.pathTip, "b", "wh-path"),
        p.scope ? h("span", { className: "wh-scope" }, p.scope) : null,
        p.scope && (p.title || p.icon)
          ? h("span", { className: "wh-sep", "aria-hidden": "true" }, "/")
          : null,
        p.title || p.icon
          ? h(
              "span",
              { className: "wh-name" },
              p.icon || null,
              p.title ? h("span", { className: "wh-name-text" }, p.title) : null,
            )
          : null,
        statusEl,
      );
    }

    return h(
      "header",
      Object.assign({ className: cls, "aria-label": p.ariaLabel || p["aria-label"] }, dom),
      p.leading || null,
      pathEl,
      p.avatars || null,
      p.actions || null,
      p.children,
    );
  }

  function Panel(props) {
    const p = props || {};
    const isChat = p.variant === "chat";
    const shell = bool(p.shell);
    const cls = cx(
      "panel",
      isChat && "panel-chat",
      shell && "app-panel",
      shell && !isChat && "is-settings",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      variant: 1,
      shell: 1,
      width: 1,
      resizeHandle: 1,
      head: 1,
      title: 1,
      headActions: 1,
      onClose: 1,
      subhead: 1,
      footer: 1,
      popovers: 1,
    });
    if (p.width !== undefined) {
      const wProp = isChat ? "--chat-panel-w" : "--panel-w";
      const wStyle = {};
      wStyle[wProp] = typeof p.width === "number" ? p.width + "px" : p.width;
      dom.style = Object.assign(wStyle, dom.style);
    }
    const hdEl =
      p.head ||
      (p.title || p.headActions || p.onClose
        ? h(
            "div",
            { className: "panel-head" },
            p.title ? h("span", { className: "panel-title" }, p.title) : null,
            p.headActions || null,
            p.onClose
              ? h(IconButton, {
                  size: "sm",
                  icon: "close",
                  label: "Закрыть панель",
                  onClick: p.onClose,
                })
              : null,
          )
        : null);

    return h(
      "aside",
      Object.assign({ className: cls, "aria-label": p.ariaLabel || p["aria-label"] }, dom),
      p.resizeHandle || null,
      hdEl,
      p.subhead || null,
      p.children,
      p.footer || null,
      p.popovers || null,
    );
  }
  Panel.Head = function PanelHead(p) {
    return h("div", { className: cx("panel-head", p && p.className) }, p && p.children);
  };
  Panel.Body = function PanelBody(p) {
    return h("div", { className: cx("panel-body", p && p.className) }, p && p.children);
  };
  Panel.Messages = function PanelMessages(p) {
    return h(
      "div",
      Object.assign({ className: cx("panel-messages", p && p.className) }, pickDom(p)),
      p && p.children,
    );
  };
  Panel.ChatSwitch = function PanelChatSwitch(p) {
    const d = p || {};
    return h(
      "button",
      Object.assign(
        {
          type: "button",
          className: cx("panel-chat-switch", d.className || d["class"]),
          "aria-haspopup": d.ariaHasPopup || "listbox",
          "aria-expanded": d.expanded !== undefined ? String(!!d.expanded) : undefined,
          onClick: d.onClick,
        },
        pickDom(d, { expanded: 1, title: 1, placeholder: 1, icon: 1 }),
      ),
      d.icon ? renderIconSvg(d.icon, 16) : null,
      h(
        "span",
        { className: cx("panel-chat-switch-text", bool(d.placeholder) && "is-placeholder") },
        d.title || d.children,
      ),
      renderIconSvg("chevron-down", 14),
    );
  };
  Panel.Orchestrator = function PanelOrchestrator(p) {
    const d = p || {};
    return h(
      "div",
      { className: cx("panel-orchestrator-wrap", d.className || d["class"]) },
      h(
        "div",
        { className: "panel-orchestrator-row" },
        d.tile || null,
        h(
          "div",
          { className: "panel-orchestrator-info" },
          h(
            "button",
            {
              type: "button",
              className: "panel-orchestrator-btn",
              "aria-haspopup": "listbox",
              "aria-expanded": d.expanded !== undefined ? String(!!d.expanded) : "false",
              onClick: d.onClick,
            },
            h("span", { className: "truncate" }, d.name),
            renderIconSvg("chevron-down", 14),
          ),
          h("span", { className: "panel-orchestrator-role" }, d.role || "Оркестратор"),
        ),
      ),
      d.modifiedText
        ? h(
            "div",
            { className: "panel-mod" },
            h(StatusIndicator, { status: "dot-wait", decorative: true }),
            h("span", { className: "panel-mod-text" }, d.modifiedText),
            d.onReset
              ? h(Button, { variant: "quiet", size: "sm", onClick: d.onReset }, "Вернуть")
              : null,
          )
        : null,
    );
  };
  Panel.Knowledge = function PanelKnowledge(p) {
    const d = p || {};
    const srcs = d.sources || [];
    const attached = d.attached || [];
    const hasToggle = !!d.allLibToggle;
    const hasMainCard = hasToggle || bool(d.folderDocs) || srcs.length > 0 || !!d.emptyText;
    return h(
      Frag,
      null,
      h(
        "section",
        { className: cx("agent-section", d.className || d["class"]) },
        d.title || d.meta
          ? h(
              "div",
              { className: "agent-section-head" },
              d.title ? h("span", { className: "agent-section-title" }, d.title) : null,
              d.meta ? h("span", { className: "num row-meta" }, d.meta) : null,
            )
          : null,
        hasMainCard
          ? h(
              "div",
              { className: "know-card" },
              hasToggle
                ? h(
                    "div",
                    { className: "know-row" },
                    h(Switch, {
                      checked: !!d.allLibToggle.checked,
                      onChange: d.allLibToggle.onChange,
                      label: d.allLibToggle.label || "Вся библиотека",
                      sub: d.allLibToggle.sub,
                    }),
                  )
                : null,
              bool(d.folderDocs)
                ? h(
                    "div",
                    { className: "know-row" },
                    h(Tile, { size: "md", tone: "accent", icon: "folder" }),
                    h("span", { className: "row-title" }, "Документы папки"),
                    h(
                      "span",
                      Object.assign(
                        { className: "row-meta ico-sm" },
                        tipProps("Документы своей папки знает всегда", "bl"),
                      ),
                      renderIconSvg("lock", 14),
                    ),
                  )
                : null,
              srcs.map(function (sx, i) {
                const isBase = !!(sx.isBase || sx.isArea);
                return h(
                  "div",
                  { key: i, className: "know-row" },
                  sx.ext
                    ? h(Tile, { size: "md", ext: true, tone: sx.tone || "pdf" }, sx.ext)
                    : h(Tile, {
                        size: "md",
                        tone: sx.tone || (isBase ? "cite" : "folder"),
                        icon: sx.icon || (isBase ? "database" : "document"),
                      }),
                  h("span", { className: "row-title" }, sx.label),
                  sx.meta ? h("span", { className: "num row-meta" }, sx.meta) : null,
                  sx.onRemove
                    ? h(IconButton, {
                        size: "sm",
                        className: "know-row-x",
                        icon: "close",
                        label: "Убрать " + sx.label,
                        tip: "Убрать",
                        tipPos: "bl",
                        onClick: sx.onRemove,
                      })
                    : null,
                );
              }),
              !bool(d.folderDocs) && srcs.length === 0 && d.emptyText
                ? h("div", { className: "know-empty" }, d.emptyText)
                : null,
              d.onAdd
                ? h(
                    "button",
                    { type: "button", className: "know-row know-add-row", onClick: d.onAdd },
                    renderIconSvg("plus", 16),
                    h("span", null, d.addLabel || "Добавить источник"),
                  )
                : null,
            )
          : null,
      ),
      attached.length > 0
        ? h(
            "section",
            { className: "agent-section" },
            h(
              "div",
              { className: "agent-section-head" },
              h(
                "span",
                { className: "agent-section-title" },
                d.attachedTitle || "Прикреплено в чат",
              ),
            ),
            h(
              "div",
              { className: "know-card" },
              attached.map(function (at, i) {
                return h(
                  "div",
                  { key: at.name || i, className: "know-row" },
                  h(Tile, { size: "md", ext: true, tone: at.tone || "neutral" }, at.ext),
                  h(
                    "span",
                    { className: "row-stack" },
                    h("span", { className: "row-title" }, at.name),
                    at.meta ? h("span", { className: "row-sub" }, at.meta) : null,
                  ),
                  at.onRemove
                    ? h(IconButton, {
                        size: "sm",
                        className: "know-row-x",
                        icon: "close",
                        label: "Убрать файл",
                        tip: "Убрать",
                        tipPos: "bl",
                        onClick: at.onRemove,
                      })
                    : null,
                );
              }),
            ),
          )
        : null,
    );
  };

  function IslandChip(props) {
    const p = props || {};
    const isStatic = p.as === "span" || bool(p.static);
    const tip = p.tip || p.dataTip;
    const cls = cx(
      "island-chip",
      bool(p.tile) && "is-tile",
      bool(p.strong) && "is-strong",
      bool(p.ink) && "is-ink",
      bool(p.active) && "is-on",
      isStatic && "is-static",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, {
      as: 1,
      static: 1,
      tile: 1,
      strong: 1,
      ink: 1,
      active: 1,
      disabled: 1,
    });
    if (!isStatic) {
      if (!dom.type) dom.type = "button";
      if (bool(p.disabled)) dom.disabled = true;
    }
    if (tip) dom["data-tip"] = tip;
    return h(isStatic ? "span" : "button", Object.assign({ className: cls }, dom), p.children);
  }

  function IslandDivider() {
    return h("span", { className: "divider-v", "aria-hidden": "true" });
  }

  function IslandScope(props) {
    const p = props || {};
    return h("span", { className: cx("island-scope", p.className) }, p.children);
  }

  function IslandTag(props) {
    const p = props || {};
    return h("span", { className: cx("island-tag", p.className) }, p.children);
  }

  function Island(props) {
    const p = props || {};
    const Tag = p.as === "span" ? "span" : "div";
    const cls = cx("island", p.className || p["class"]);
    const dom = pickDom(p, { as: 1 });
    return h(
      Tag,
      Object.assign(
        {
          className: cls,
          role: dom.role || "toolbar",
          "aria-label": p.ariaLabel || p["aria-label"],
        },
        dom,
      ),
      p.children,
    );
  }
  Island.Chip = IslandChip;
  Island.Divider = IslandDivider;
  Island.Scope = IslandScope;
  Island.Tag = IslandTag;

  function EditingIslandButton(props) {
    const p = props || {};
    const fmt = p.format;
    const tip = p.tip || p.dataTip;
    const cls = cx(
      "island-btn",
      fmt && "is-" + fmt,
      bool(p.active) && "is-on",
      p.className || p["class"],
      tip && "tip",
      tip && "tip-" + (p.tipPos || "t"),
    );
    const dom = pickDom(p, { format: 1, active: 1, icon: 1, disabled: 1 });
    if (!dom.type) dom.type = "button";
    if (bool(p.disabled)) dom.disabled = true;
    if (tip) dom["data-tip"] = tip;
    const content =
      p.children !== undefined
        ? p.children
        : p.icon
          ? typeof p.icon === "string"
            ? renderIconSvg(p.icon, 16)
            : p.icon
          : null;
    return h("button", Object.assign({ className: cls }, dom), content);
  }

  function EditingIsland(props) {
    const p = props || {};
    const dom = pickDom(p, { popover: 1 });
    return h(
      Island,
      Object.assign({ ariaLabel: p.ariaLabel || "Форматирование выделенного текста" }, dom),
      p.children,
      p.popover || null,
    );
  }
  EditingIsland.Button = EditingIslandButton;

  function ReviewIsland(props) {
    const p = props || {};
    const mode = p.mode || "reviewing";
    const Tag = p.as === "span" ? "span" : "div";
    const dom = pickDom(p, {
      mode: 1,
      as: 1,
      agent: 1,
      count: 1,
      onPrev: 1,
      onNext: 1,
      cleanView: 1,
      onToggleCleanView: 1,
      onRejectAll: 1,
      onAcceptAll: 1,
      rejectAllLabel: 1,
      acceptAllLabel: 1,
      doneLabel: 1,
      nextFileLabel: 1,
      onNextFile: 1,
      onRetry: 1,
      onAccept: 1,
      onReject: 1,
    });

    if (mode === "above-edit") {
      return h(
        Island,
        Object.assign({ as: Tag, ariaLabel: p.ariaLabel || "Действия с правкой" }, dom),
        h(IconButton, {
          size: "sm",
          className: "is-accept",
          icon: "check",
          label: "Принять",
          tip: "Принять",
          tipPos: "t",
          onClick: p.onAccept,
        }),
        h(IconButton, {
          size: "sm",
          className: "is-reject",
          icon: "close",
          label: "Отклонить",
          tip: "Отклонить",
          tipPos: "t",
          onClick: p.onReject,
        }),
      );
    }

    if (mode === "suggested-edit") {
      return h(
        Island,
        Object.assign({ as: Tag, ariaLabel: p.ariaLabel || "Предложенная правка" }, dom),
        p.agent
          ? h(
              IslandChip,
              { tile: !!p.agent.tile, strong: true, onClick: p.agent.onClick },
              p.agent.tile,
              p.agent.name,
            )
          : null,
        p.agent ? h(IslandDivider) : null,
        p.onRetry
          ? h(IconButton, {
              size: "sm",
              icon: "refresh-cw",
              label: "Повторить",
              tip: "Повторить",
              tipPos: "t",
              onClick: p.onRetry,
            })
          : null,
        h(IconButton, {
          size: "sm",
          className: "is-accept",
          icon: "check",
          label: "Принять",
          tip: "Принять",
          tipPos: "t",
          onClick: p.onAccept,
        }),
        h(IconButton, {
          size: "sm",
          className: "is-reject",
          icon: "close",
          label: "Отклонить",
          tip: "Отклонить",
          tipPos: "t",
          onClick: p.onReject,
        }),
      );
    }

    if (mode === "file-checked") {
      return h(
        Island,
        Object.assign({ as: Tag, ariaLabel: p.ariaLabel || "Файл проверен" }, dom),
        p.agent
          ? h(
              IslandChip,
              { tile: !!p.agent.tile, strong: true, onClick: p.agent.onClick },
              p.agent.tile,
              p.agent.name,
              p.agent.showChevron !== false ? renderIconSvg("chevron-down", 14) : null,
            )
          : null,
        p.agent ? h(IslandDivider) : null,
        h(
          "span",
          { className: "island-done" },
          renderIconSvg("check", 16),
          p.doneLabel || "Файл проверен",
        ),
        h(IslandDivider),
        h(
          Button,
          { variant: "fill", size: "sm", pill: true, onClick: p.onNextFile },
          p.nextFileLabel || "Следующий файл",
          renderIconSvg("arrow-right", 14),
        ),
      );
    }

    return h(
      Island,
      Object.assign({ as: Tag, ariaLabel: p.ariaLabel || "Разбор правок" }, dom),
      p.agent
        ? h(
            IslandChip,
            { tile: !!p.agent.tile, strong: true, onClick: p.agent.onClick },
            p.agent.tile,
            p.agent.name,
            p.agent.showChevron !== false ? renderIconSvg("chevron-down", 14) : null,
          )
        : null,
      p.agent ? h(IslandDivider) : null,
      h(IconButton, {
        size: "sm",
        icon: "chevron-left",
        label: "Предыдущая правка",
        tip: "Предыдущая правка",
        tipPos: "t",
        onClick: p.onPrev,
      }),
      h("span", { className: "island-count" }, p.count || "1 из 1"),
      h(IconButton, {
        size: "sm",
        icon: "chevron-right",
        label: "Следующая правка",
        tip: "Следующая правка",
        tipPos: "t",
        onClick: p.onNext,
      }),
      h(IconButton, {
        size: "sm",
        icon: bool(p.cleanView) ? "eye-off" : "eye",
        active: bool(p.cleanView),
        "aria-pressed": String(bool(p.cleanView)),
        label: bool(p.cleanView) ? "Показать с пометками" : "Показать без пометок",
        tip: bool(p.cleanView) ? "Показать с пометками" : "Показать без пометок",
        tipPos: "t",
        onClick: p.onToggleCleanView,
      }),
      h(IslandDivider),
      h(
        Button,
        { variant: "quiet", size: "sm", pill: true, onClick: p.onRejectAll },
        p.rejectAllLabel || "Отклонить в файле",
      ),
      h(
        Button,
        { variant: "fill", size: "sm", pill: true, onClick: p.onAcceptAll },
        p.acceptAllLabel || "Принять в файле",
      ),
    );
  }

  /* === Content Composites (12) === */

  function Composer(props) {
    const p = props || {};
    const compact = bool(p.compact);
    const cls = cx("composer", compact && "composer-compact", p.className || p["class"]);
    const dom = pickDom(p, {
      compact: 1,
      bands: 1,
      attachments: 1,
      recording: 1,
      value: 1,
      defaultValue: 1,
      onChange: 1,
      onKeyDown: 1,
      placeholder: 1,
      rows: 1,
      autoFocus: 1,
      mirrorSegments: 1,
      draft: 1,
      leftActions: 1,
      rightActions: 1,
      onSend: 1,
      sendLabel: 1,
      sendTip: 1,
      sendDisabled: 1,
      inputAriaLabel: 1,
    });

    let fieldBody = null;
    if (p.recording) {
      const r = p.recording;
      fieldBody = h(
        "div",
        { className: "composer-rec" },
        h(IconButton, { size: "sm", icon: "close", label: "Отменить запись", onClick: r.onCancel }),
        h("div", { className: "composer-wave", "aria-hidden": "true" }, r.bars || null),
        h("span", { className: "composer-time" }, r.duration || "0:00"),
        r.onDone
          ? h(IconButton, {
              size: "sm",
              className: "composer-rec-yes",
              icon: "check",
              label: "Готово",
              onClick: r.onDone,
            })
          : null,
        h(IconButton, {
          size: "sm",
          className: "composer-send is-auto-ml",
          icon: "send",
          label: "Отправить",
          onClick: r.onSend,
        }),
      );
    } else if (p.draft) {
      fieldBody = h("div", { className: "composer-draft" }, p.draft);
    } else if (p.mirrorSegments) {
      fieldBody = h(
        "div",
        { className: "composer-mirror-wrap" },
        h(
          "div",
          { className: "composer-mirror", "aria-hidden": "true" },
          p.mirrorSegments.map(function (seg, i) {
            return seg.type
              ? h("span", { key: i, className: cx("composer-tok", "is-" + seg.type) }, seg.text)
              : seg.text;
          }),
        ),
        h("textarea", {
          className: "composer-mirror-ta",
          rows: p.rows || (compact ? 1 : 2),
          value: p.value !== undefined ? p.value : undefined,
          defaultValue: p.defaultValue,
          placeholder: p.placeholder || "Спросите или дайте задание…",
          autoFocus: p.autoFocus,
          "aria-label": p.inputAriaLabel || "Сообщение",
          onChange: p.onChange
            ? function (e) {
                p.onChange(e.target.value, e);
              }
            : undefined,
          onKeyDown: p.onKeyDown,
        }),
      );
    } else {
      fieldBody = h("textarea", {
        rows: p.rows || (compact ? 1 : 2),
        value: p.value !== undefined ? p.value : undefined,
        defaultValue: p.defaultValue,
        placeholder: p.placeholder || "Спросите или дайте задание…",
        autoFocus: p.autoFocus,
        "aria-label": p.inputAriaLabel || "Сообщение",
        onChange: p.onChange
          ? function (e) {
              p.onChange(e.target.value, e);
            }
          : undefined,
        onKeyDown: p.onKeyDown,
      });
    }

    function attMeta(att) {
      const rawName = String((att && att.name) || "");
      const m = rawName.match(/\.([a-z0-9]{1,5})$/i);
      const rawExt = (att && att.ext) || (m ? m[1].toUpperCase() : "FILE");
      const low = rawExt.toLowerCase();
      const tone =
        (att && att.tone) ||
        (low === "pdf"
          ? "pdf"
          : low === "doc" || low === "docx"
            ? "doc"
            : low === "csv" || low === "xls" || low === "xlsx"
              ? "csv"
              : "folder");
      const extLabel = rawExt.length > 3 ? rawExt.slice(0, 3) : rawExt;
      return { extLabel, tone };
    }

    const attRef = React.useRef(null);
    const attScrollState = React.useState({ prev: false, next: false });
    const attNav = attScrollState[0];
    const setAttNav = attScrollState[1];
    const hasAtts = !p.recording && Array.isArray(p.attachments) && p.attachments.length > 0;

    function syncAttNav() {
      const el = attRef.current;
      if (!el) return;
      const prev = Math.round(el.scrollLeft) > 0;
      const next = Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth;
      setAttNav(function (cur) {
        return cur.prev === prev && cur.next === next ? cur : { prev: prev, next: next };
      });
    }

    React.useEffect(
      function () {
        if (!hasAtts) return;
        syncAttNav();
      },
      [hasAtts, hasAtts ? p.attachments.length : 0],
    );

    const attList = hasAtts
      ? h(
          "div",
          { className: "composer-att-wrap" },
          attNav.prev
            ? h(
                "button",
                {
                  type: "button",
                  className: "composer-att-nav is-prev",
                  "aria-label": "Прокрутить файлы влево",
                  onClick: function () {
                    const el = attRef.current;
                    if (!el) return;
                    if (el.scrollLeft <= 220) {
                      el.scrollTo({ left: 0, behavior: "smooth" });
                    } else {
                      el.scrollBy({ left: -200, behavior: "smooth" });
                    }
                  },
                },
                renderIconSvg("chevron-left", 14),
              )
            : null,
          h(
            "div",
            {
              ref: attRef,
              className: "composer-attachments",
              role: "list",
              "aria-label": "Прикреплённые файлы",
              onScroll: syncAttNav,
            },
            p.attachments.map(function (att, i) {
              const meta = attMeta(att);
              return h(
                "div",
                { key: att.id || att.name || i, className: "composer-att", role: "listitem" },
                h(
                  Tile,
                  { size: "sm", tone: meta.tone, ext: true, "aria-hidden": "true" },
                  meta.extLabel,
                ),
                h("span", { className: "composer-att-name", title: att.name }, att.name),
                att.onRemove
                  ? h(
                      "button",
                      {
                        type: "button",
                        className: "composer-att-x tip tip-t",
                        "data-tip": "Убрать файл",
                        "aria-label": att.removeLabel || "Убрать файл " + (att.name || ""),
                        onClick: att.onRemove,
                      },
                      renderIconSvg("close", 14),
                    )
                  : null,
              );
            }),
          ),
          attNav.next
            ? h(
                "button",
                {
                  type: "button",
                  className: "composer-att-nav is-next",
                  "aria-label": "Прокрутить файлы вправо",
                  onClick: function () {
                    const el = attRef.current;
                    if (!el) return;
                    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 220) {
                      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
                    } else {
                      el.scrollBy({ left: 200, behavior: "smooth" });
                    }
                  },
                },
                renderIconSvg("chevron-right", 14),
              )
            : null,
        )
      : null;

    return h(
      "div",
      Object.assign({ className: cls }, dom),
      p.bands || null,
      attList,
      p.recording
        ? fieldBody
        : h(p.draft ? "div" : "label", { className: "composer-field" }, fieldBody),
      !p.recording
        ? h(
            "div",
            { className: "composer-bar" },
            p.leftActions || null,
            h(
              "div",
              { className: "composer-right" },
              p.rightActions || null,
              p.onSend !== undefined
                ? h(IconButton, {
                    size: "sm",
                    className: "composer-send",
                    icon: "send",
                    label: p.sendLabel || "Отправить",
                    tip: p.sendTip || "Отправить · Enter",
                    tipPos: "tl",
                    disabled: p.sendDisabled,
                    onClick: p.onSend,
                  })
                : null,
            ),
          )
        : null,
    );
  }

  function Message(props) {
    const p = props || {};
    const role = p.role || "assistant";
    const cls = cx(
      "msg",
      role === "user" ? "msg-user" : "msg-assistant",
      bool(p.compact) && "msg-compact",
      bool(p.delegated) && "msg-delegated",
      p.answers && "msg-answers",
      p.className || p["class"],
    );
    const dom = pickDom(p, {
      role: 1,
      compact: 1,
      delegated: 1,
      head: 1,
      quote: 1,
      trace: 1,
      handoff: 1,
      edits: 1,
      sources: 1,
      actions: 1,
      generationInfo: 1,
      decisionLines: 1,
      followUps: 1,
      answers: 1,
      error: 1,
    });

    const headEl = p.head
      ? React.isValidElement(p.head)
        ? p.head
        : h(
            "div",
            { className: "msg-head" },
            p.head.tile || null,
            p.head.name ? h("strong", null, p.head.name) : null,
            p.head.meta
              ? h(
                  "span",
                  Object.assign({ className: "msg-when" }, tipProps(p.head.metaTip, "t")),
                  p.head.meta,
                )
              : null,
          )
      : null;

    const quoteEl = p.quote
      ? React.isValidElement(p.quote)
        ? p.quote
        : h(role === "user" ? "div" : "blockquote", { className: "msg-quote" }, p.quote)
      : null;

    const traceEl = p.trace
      ? React.isValidElement(p.trace)
        ? p.trace
        : h(
            "div",
            { className: "msg-trace" },
            p.trace.interactive === false
              ? h(
                  "span",
                  { className: "msg-trace-btn" },
                  h("span", { className: "spin", "aria-hidden": "true" }),
                  h("span", { className: "msg-trace-label" }, p.trace.label),
                )
              : h(
                  "button",
                  {
                    type: "button",
                    className: "msg-trace-btn",
                    "aria-expanded": String(!!p.trace.open),
                    onClick: p.trace.onToggle,
                  },
                  p.trace.working ? h("span", { className: "spin", "aria-hidden": "true" }) : null,
                  h(
                    "span",
                    { className: "msg-chev", "aria-hidden": "true" },
                    renderIconSvg("chevron-right", 14),
                  ),
                  h("span", { className: "msg-trace-label" }, p.trace.label),
                  p.trace.meta ? h("span", { className: "msg-trace-meta" }, p.trace.meta) : null,
                  p.trace.dots ? h("span", { className: "msg-dots" }, p.trace.dots) : null,
                ),
            p.trace.open && p.trace.steps
              ? h(
                  "ol",
                  { className: "msg-steps" },
                  p.trace.steps.map(function (st, i) {
                    const stepToneIcon = {
                      route: "route",
                      think: "lightbulb",
                      book: "book",
                      web: "globe",
                      answer: "align-left",
                    };
                    const stepIcon =
                      typeof st.icon === "string"
                        ? renderIconSvg(st.icon, 14)
                        : st.icon ||
                          (stepToneIcon[st.tone] ? renderIconSvg(stepToneIcon[st.tone], 14) : null);
                    return h(
                      "li",
                      { key: i, className: "msg-step" },
                      h(
                        "span",
                        {
                          className: cx("msg-kdot", st.tone && "tone-" + st.tone),
                          "aria-hidden": "true",
                        },
                        stepIcon,
                      ),
                      h(
                        "div",
                        { className: "msg-step-txt" },
                        st.onToggle
                          ? h(
                              "button",
                              Object.assign(
                                {
                                  type: "button",
                                  onClick: st.onToggle,
                                  "aria-expanded": String(!!st.detail),
                                },
                                tipProps(st.tip, "r", "msg-step-btn"),
                              ),
                              h("span", { className: "msg-step-lab" }, st.label),
                            )
                          : h("span", { className: "msg-step-lab" }, st.label),
                        st.sub ? h("span", { className: "msg-step-sub" }, st.sub) : null,
                        st.detail ? h("pre", { className: "msg-step-detail" }, st.detail) : null,
                      ),
                      st.dur ? h("span", { className: "msg-step-dur" }, st.dur) : null,
                    );
                  }),
                )
              : null,
          )
      : null;

    const handoffEl = p.handoff
      ? React.isValidElement(p.handoff)
        ? p.handoff
        : h(
            "div",
            { className: "msg-handoff" },
            p.handoff.tile || null,
            h(
              "div",
              { className: "msg-handoff-txt" },
              h("span", { className: "msg-handoff-name" }, p.handoff.name),
              p.handoff.task ? h("span", { className: "msg-handoff-task" }, p.handoff.task) : null,
            ),
            p.handoff.status
              ? h(
                  "span",
                  { className: cx("msg-handoff-st", "is-" + p.handoff.status) },
                  p.handoff.statusLabel,
                )
              : null,
          )
      : null;

    const bodyEl =
      p.children !== undefined
        ? role === "user"
          ? p.children
          : h("div", { className: "msg-body" }, p.children)
        : null;

    const answersEl = p.answers
      ? p.answers.map(function (a, i) {
          return h(
            "div",
            { key: i, className: cx("msg-ans", bool(a.hover) && "is-hover") },
            h("span", { className: "msg-ans-q" }, a.q),
            h("span", { className: cx("msg-ans-a", a.skip && "is-skip") }, a.a),
            a.onEdit
              ? h(IconButton, {
                  size: "sm",
                  className: "msg-ans-edit",
                  icon: "pencil",
                  label: "Изменить ответ",
                  onClick: a.onEdit,
                })
              : null,
          );
        })
      : null;

    const dlinesEl = p.decisionLines
      ? p.decisionLines.map(function (dl, i) {
          return h(
            "div",
            { key: i, className: "msg-dline" },
            renderIconSvg(dl.rejected ? "close" : "check", 16, {
              className: dl.rejected ? "is-no" : "is-ok",
            }),
            h("span", null, dl.text),
            dl.onUndo
              ? h(Button, { variant: "quiet", size: "sm", onClick: dl.onUndo }, "Вернуть")
              : null,
          );
        })
      : null;

    const errEl = p.error
      ? h(
          "div",
          { className: "msg-error-row" },
          h("span", null, p.error.text),
          p.error.onRetry
            ? h(
                Button,
                {
                  variant: "quiet",
                  size: "sm",
                  className: "msg-error-retry",
                  onClick: p.error.onRetry,
                },
                p.error.retryLabel || "Повторить",
              )
            : null,
        )
      : null;

    const sourcesEl =
      p.sources && p.sources.length
        ? h(
            "div",
            { className: "msg-sources" },
            p.sources.map(function (s, i) {
              return h(
                "button",
                { key: i, type: "button", className: "chip msg-source", onClick: s.onClick },
                s.tile || null,
                h("span", { className: "msg-source-name" }, s.name),
                s.where ? h("span", { className: "msg-source-where" }, s.where) : null,
              );
            }),
          )
        : null;

    const fuEl =
      p.followUps && p.followUps.length
        ? h(
            "div",
            {
              className: "msg-tree",
              role: p.followUpsAriaLabel ? "list" : undefined,
              "aria-label": p.followUpsAriaLabel || undefined,
            },
            p.followUps.map(function (fu, i) {
              if (fu.status === "work") {
                return h(
                  "div",
                  {
                    key: i,
                    className: "msg-fu",
                    role: p.followUpsAriaLabel ? "listitem" : undefined,
                  },
                  h("span", { className: "msg-elbow", "aria-hidden": "true" }),
                  h(
                    "span",
                    { className: "msg-book is-work", "aria-hidden": "true" },
                    h("span", { className: "spin" }),
                  ),
                  h("span", null, fu.label),
                );
              }
              if (fu.status === "done") {
                return h(
                  "button",
                  {
                    key: i,
                    type: "button",
                    className: "msg-fu",
                    role: p.followUpsAriaLabel ? "listitem" : undefined,
                    onClick: fu.onClick,
                  },
                  h("span", { className: "msg-elbow", "aria-hidden": "true" }),
                  h(
                    "span",
                    { className: "msg-book is-done", "aria-hidden": "true" },
                    renderIconSvg("check", 14),
                  ),
                  h("span", null, fu.label),
                );
              }
              return h(
                "div",
                { key: i, className: "msg-fu" },
                h("span", { className: "msg-elbow", "aria-hidden": "true" }),
                h(
                  "button",
                  {
                    type: "button",
                    className: "msg-fu-label",
                    onClick: fu.onClick || fu.onSave,
                  },
                  fu.onSave
                    ? renderIconSvg(fu.saved ? "check" : "book", 16, {
                        className: cx("msg-fu-save", fu.saved && "msg-fu-saved"),
                      })
                    : null,
                  fu.label,
                  renderIconSvg("arrow-right", 14),
                ),
              );
            }),
          )
        : null;

    const actsEl = p.actions ? h("div", { className: "msg-actions" }, p.actions) : null;

    return h(
      "div",
      Object.assign({ className: cls }, dom),
      headEl,
      role === "user" ? quoteEl : null,
      traceEl,
      handoffEl,
      role !== "user" ? quoteEl : null,
      bodyEl,
      answersEl,
      dlinesEl,
      p.edits || null,
      errEl,
      sourcesEl,
      actsEl,
      p.generationInfo || null,
      fuEl,
    );
  }

  function Citation(props) {
    const p = props || {};
    const mode = p.mode || "badge";
    const CardTag = mode === "card" ? "div" : "span";
    const TopTag = mode === "card" ? "div" : "span";
    const QuoteTag = mode === "card" ? "p" : "span";
    const cardEl = h(
      CardTag,
      { className: "pop cite-card" },
      h(
        TopTag,
        { className: "cite-top" },
        p.index !== undefined ? h("span", { className: "cite-badge" }, p.index) : null,
        h(
          "button",
          { type: "button", className: "cite-link", onClick: p.onClick },
          h("span", { className: "cite-title" }, p.title),
          h(
            Tile,
            { size: "sm", tone: p.tone || "info", className: "cite-logo" },
            renderIconSvg(p.sourceType === "web" ? "globe" : "book", 14, {
              className: "cite-mark",
            }),
            renderIconSvg("arrow-up-right", 14, { className: "cite-go" }),
          ),
        ),
      ),
      p.quote ? h(QuoteTag, { className: "cite-quote" }, p.quote) : null,
    );
    if (mode === "card") return cardEl;
    const badgeEl = h(
      "button",
      Object.assign(
        {
          type: "button",
          "aria-label": p.ariaLabel || "Источник " + (p.index || 1),
          onClick: p.onClick,
        },
        tipProps(p.tip, "t", cx("cite-badge", p.className)),
      ),
      p.index !== undefined ? p.index : p.children,
    );
    if (mode === "anchor") {
      return h("span", { className: "cite-anchor" }, badgeEl, cardEl);
    }
    return badgeEl;
  }

  function FileEdits(props) {
    const p = props || {};
    const variant = p.variant || "pending";
    const cls = cx("fe-card", p.className || p["class"]);
    const dom = pickDom(p, {
      variant: 1,
      title: 1,
      status: 1,
      statusLabel: 1,
      add: 1,
      del: 1,
      lines: 1,
      files: 1,
      onAcceptAll: 1,
      onRejectAll: 1,
      onAccept: 1,
      onReject: 1,
      onGo: 1,
      onRevert: 1,
    });

    function renderDiff(lines) {
      return h(
        "div",
        { className: cx("fe-diff", variant === "inline" && "is-standalone") },
        (lines || []).map(function (ln, i) {
          return h(
            "div",
            { key: i, className: cx("fe-line", ln.type && "is-" + ln.type) },
            h(
              "span",
              { className: "fe-sign" },
              ln.type === "add" ? "+" : ln.type === "del" ? "−" : " ",
            ),
            h("span", { className: "fe-text" }, ln.text),
          );
        }),
      );
    }

    return h(
      "div",
      Object.assign({ className: cls }, dom),
      h(
        "div",
        { className: "fe-head" },
        p.status === "wait"
          ? h("span", { className: "fe-wait-dot" })
          : renderIconSvg("file-text", 16, { className: "fe-head-ico" }),
        h("span", { className: "fe-head-title" }, p.title),
        p.statusLabel ? h("span", { className: "fe-stat is-muted" }, p.statusLabel) : null,
        p.add > 0 ? h("span", { className: "fe-stat is-add" }, "+" + p.add) : null,
        p.del > 0 ? h("span", { className: "fe-stat is-del" }, "−" + p.del) : null,
        p.onRejectAll || p.onAcceptAll || p.onGo || p.onRevert
          ? h(
              "span",
              { className: "fe-actions" },
              p.onGo
                ? h(Button, { variant: "quiet", size: "sm", onClick: p.onGo }, "Перейти")
                : null,
              p.onRevert
                ? h(
                    Button,
                    { variant: "line", size: "sm", icon: "refresh-cw", onClick: p.onRevert },
                    "Вернуть",
                  )
                : null,
              p.onRejectAll
                ? h(
                    Button,
                    { variant: "quiet", size: "sm", pill: true, onClick: p.onRejectAll },
                    "Отклонить все",
                  )
                : null,
              p.onAcceptAll
                ? h(
                    Button,
                    { variant: "fill", size: "sm", pill: true, onClick: p.onAcceptAll },
                    "Принять все",
                  )
                : null,
            )
          : null,
      ),
      p.lines ? renderDiff(p.lines) : null,
      p.files && p.files.length
        ? h(
            "div",
            { className: "fe-files" },
            p.files.map(function (f, i) {
              return h(
                "div",
                { key: i, className: "fe-row-wrap" },
                h(
                  "div",
                  { className: "row" },
                  f.onToggle
                    ? h(
                        "button",
                        {
                          type: "button",
                          className: "fe-toggle",
                          "aria-expanded": String(!!f.open),
                          onClick: f.onToggle,
                        },
                        h(
                          "span",
                          { className: "fe-chev", "aria-hidden": "true" },
                          renderIconSvg("chevron-right", 14),
                        ),
                        h(
                          "span",
                          { className: cx("fe-file", f.state === "reverted" && "is-reverted") },
                          f.path,
                        ),
                      )
                    : h(
                        "span",
                        { className: cx("fe-file", f.state === "reverted" && "is-reverted") },
                        f.path,
                      ),
                  f.add > 0 || f.del > 0
                    ? h(
                        "span",
                        { className: "fe-stats" },
                        f.add > 0 ? h("span", { className: "fe-stat is-add" }, "+" + f.add) : null,
                        f.del > 0 ? h("span", { className: "fe-stat is-del" }, "−" + f.del) : null,
                      )
                    : null,
                  f.state === "applied"
                    ? h("span", { className: "fe-badge is-applied" }, "Принято")
                    : null,
                  f.onOpen || f.onAccept || f.onReject || f.onRevert
                    ? h(
                        "span",
                        { className: "fe-row-actions" },
                        f.onOpen
                          ? h(IconButton, {
                              size: "sm",
                              icon: "arrow-up-right",
                              label: "Открыть файл",
                              tip: "Открыть файл",
                              tipPos: "bl",
                              onClick: f.onOpen,
                            })
                          : null,
                        f.onAccept
                          ? h(IconButton, {
                              size: "sm",
                              className: "is-accept",
                              icon: "check",
                              label: "Принять",
                              tip: "Принять",
                              tipPos: "bl",
                              onClick: f.onAccept,
                            })
                          : null,
                        f.onReject
                          ? h(IconButton, {
                              size: "sm",
                              className: "is-reject",
                              icon: "close",
                              label: "Отклонить",
                              tip: "Отклонить",
                              tipPos: "bl",
                              onClick: f.onReject,
                            })
                          : null,
                        f.onRevert
                          ? h(IconButton, {
                              size: "sm",
                              icon: "refresh-cw",
                              label: "Вернуть",
                              tip: "Вернуть",
                              tipPos: "bl",
                              onClick: f.onRevert,
                            })
                          : null,
                      )
                    : null,
                ),
                f.open && f.lines ? renderDiff(f.lines) : null,
              );
            }),
          )
        : null,
      p.onReject || p.onAccept
        ? h(
            "div",
            { className: "fe-foot" },
            p.onReject
              ? h(Button, { variant: "quiet", size: "sm", onClick: p.onReject }, "Отклонить")
              : null,
            p.onAccept
              ? h(Button, { variant: "fill", size: "sm", onClick: p.onAccept }, "Принять")
              : null,
          )
        : null,
    );
  }

  function Ask(props) {
    const p = props || {};
    const cls = cx("dialog", "ask-card", p.className || p["class"]);
    const dom = pickDom(p, {
      label: 1,
      step: 1,
      total: 1,
      onPrev: 1,
      onNext: 1,
      question: 1,
      multi: 1,
      options: 1,
      customValue: 1,
      onCustomChange: 1,
      onCustomKeyDown: 1,
      customPlaceholder: 1,
      onSkip: 1,
      onSubmit: 1,
      canSubmit: 1,
    });
    const hasPager = p.total > 1;
    const filled = !!(p.customValue && p.customValue.trim());

    return h(
      "div",
      Object.assign(
        { className: cls, role: "group", "aria-label": p.label || "Вопрос агента" },
        dom,
      ),
      h(
        "div",
        { className: "ask-head" },
        h(
          "span",
          { className: "ask-lead" },
          h("span", { className: "ask-wait", "aria-hidden": "true" }),
          h("span", { className: "ask-meta" }, p.label || "Вопрос агента"),
        ),
        hasPager
          ? h(
              "div",
              { className: "ask-pager" },
              h(IconButton, {
                size: "sm",
                icon: "chevron-left",
                label: "Предыдущий вопрос",
                tip: "Предыдущий вопрос",
                tipPos: "t",
                disabled: p.step <= 1,
                onClick: p.onPrev,
              }),
              h("span", { className: "ask-meta" }, (p.step || 1) + " из " + p.total),
              h(IconButton, {
                size: "sm",
                icon: "chevron-right",
                label: "Следующий вопрос",
                tip: "Следующий вопрос",
                tipPos: "t",
                disabled: p.step >= p.total,
                onClick: p.onNext,
              }),
            )
          : null,
      ),
      h(
        "div",
        { className: "ask-body" },
        h("div", { className: "ask-q" }, p.question),
        h(
          "div",
          {
            className: "ask-opts",
            role: "listbox",
            "aria-multiselectable": p.multi ? "true" : undefined,
          },
          (p.options || []).map(function (opt, i) {
            return h(
              "button",
              {
                key: i,
                type: "button",
                className: cx("ask-opt", opt.selected && "is-on"),
                role: "option",
                "aria-selected": String(!!opt.selected),
                onClick: opt.onSelect,
              },
              p.multi
                ? h(Checkbox, { decorative: true, checked: opt.selected })
                : h("span", { className: "ask-num" }, i + 1),
              h(
                "span",
                { className: "ask-opt-body" },
                h(
                  "span",
                  null,
                  opt.label,
                  opt.recommended
                    ? h("span", { className: "chip chip-mention ask-rec" }, "рекомендую")
                    : null,
                ),
                opt.sub ? h("span", { className: "ask-opt-sub" }, opt.sub) : null,
              ),
            );
          }),
        ),
      ),
      h(
        "div",
        { className: cx("ask-foot", filled && "is-filled") },
        h(
          "label",
          { className: "ask-mine" },
          renderIconSvg("pencil", 14, { className: "ask-pen" }),
          h("textarea", {
            className: "ask-input",
            rows: p.customRows || (p.customValue && p.customValue.length > 60 ? 2 : 1),
            value: p.customValue || "",
            placeholder: p.customPlaceholder || "Свой ответ…",
            onChange: p.onCustomChange
              ? function (e) {
                  p.onCustomChange(e.target.value, e);
                }
              : undefined,
            onKeyDown: p.onCustomKeyDown,
          }),
        ),
        h(
          "div",
          { className: "ask-acts" },
          p.onSkip ? h(Button, { variant: "quiet", onClick: p.onSkip }, "Пропустить") : null,
          p.onSubmit
            ? h(
                Button,
                { variant: "fill", disabled: p.canSubmit === false, onClick: p.onSubmit },
                "Ответить",
              )
            : null,
        ),
      ),
    );
  }

  function Permission(props) {
    const p = props || {};
    const cls = cx("dialog", "ask-card", p.className || p["class"]);
    const dom = pickDom(p, {
      label: 1,
      step: 1,
      total: 1,
      onPrev: 1,
      onNext: 1,
      icon: 1,
      title: 1,
      subtitle: 1,
      files: 1,
      danger: 1,
      noteValue: 1,
      onNoteChange: 1,
      onNoteKeyDown: 1,
      notePlaceholder: 1,
      rejectLabel: 1,
      allowLabel: 1,
      onReject: 1,
      onAllow: 1,
    });
    const hasPager = p.total > 1;
    const filled = !!(p.noteValue && p.noteValue.trim());

    return h(
      "div",
      Object.assign(
        { className: cls, role: "group", "aria-label": p.label || "Подтверждение действия" },
        dom,
      ),
      h(
        "div",
        { className: "ask-head" },
        h(
          "span",
          { className: "ask-lead" },
          h("span", { className: "ask-wait", "aria-hidden": "true" }),
          h("span", { className: "ask-meta" }, p.label || "Подтверждение"),
        ),
        hasPager
          ? h(
              "div",
              { className: "ask-pager" },
              h(IconButton, {
                size: "sm",
                icon: "chevron-left",
                label: "Предыдущий",
                tip: "Предыдущий",
                tipPos: "t",
                disabled: p.step <= 1,
                onClick: p.onPrev,
              }),
              h("span", { className: "ask-meta" }, (p.step || 1) + " из " + p.total),
              h(IconButton, {
                size: "sm",
                icon: "chevron-right",
                label: "Следующий",
                tip: "Следующий",
                tipPos: "t",
                disabled: p.step >= p.total,
                onClick: p.onNext,
              }),
            )
          : null,
      ),
      h(
        "div",
        { className: "perm-body" },
        p.icon || null,
        h(
          "div",
          { className: "perm-copy" },
          h("h2", { className: "perm-title" }, p.title),
          p.subtitle ? h("div", { className: "perm-sub" }, p.subtitle) : null,
        ),
      ),
      p.files && p.files.length
        ? h(
            "div",
            { className: "perm-files" },
            p.files.map(function (f, i) {
              return h(ListRow, {
                key: i,
                hover: f.hover,
                leading: renderIconSvg("document", 16),
                title: f.name,
                meta: f.meta,
                onClick: f.onClick,
              });
            }),
          )
        : null,
      h(
        "div",
        { className: cx("perm-foot", filled && "is-filled") },
        h(
          "label",
          { className: "perm-note" },
          renderIconSvg("pencil", 14, { className: "perm-pen" }),
          h("textarea", {
            className: "perm-input",
            rows: p.noteRows || (p.noteValue && p.noteValue.length > 60 ? 2 : 1),
            value: p.noteValue || "",
            placeholder: p.notePlaceholder || "Уточнить или предложить другой путь…",
            onChange: p.onNoteChange
              ? function (e) {
                  p.onNoteChange(e.target.value, e);
                }
              : undefined,
            onKeyDown: p.onNoteKeyDown,
          }),
        ),
        h(
          "div",
          { className: "perm-actions" },
          h(
            Button,
            { variant: "quiet", tip: "Esc", tipPos: "t", onClick: p.onReject },
            p.rejectLabel || "Отклонить",
          ),
          h(
            Button,
            {
              variant: bool(p.danger) ? "danger-fill" : "fill",
              tip: "Enter",
              tipPos: "t",
              onClick: p.onAllow,
            },
            p.allowLabel || (bool(p.danger) ? "Удалить" : "Разрешить"),
          ),
        ),
      ),
    );
  }

  function Document(props) {
    const p = props || {};
    if (p.mode === "markdown") {
      return h(
        "pre",
        Object.assign(
          { className: cx(bool(p.page) && "doc-page", "doc-src", p.className || p["class"]) },
          pickDom(p, { mode: 1, page: 1, source: 1 }),
        ),
        p.source !== undefined ? p.source : p.children,
      );
    }
    return h(
      "article",
      Object.assign(
        { className: cx("doc", p.className || p["class"]) },
        pickDom(p, { mode: 1, page: 1 }),
      ),
      p.children,
    );
  }
  Document.Heading = function DocumentHeading(p) {
    const d = p || {};
    const Tag = "h" + (d.level || 2);
    return h(
      Tag,
      { id: d.id, className: cx(bool(d.active) && "is-cur", d.className || d["class"]) },
      d.onLevelClick
        ? h(
            "button",
            Object.assign(
              { type: "button", onClick: d.onLevelClick },
              tipProps(d.tip || "Уровень заголовка", "t", "doc-lv"),
            ),
            "H" + (d.level || 2),
          )
        : h("span", { className: "doc-lv" }, "H" + (d.level || 2)),
      d.children,
    );
  };
  Document.Paragraph = function DocumentParagraph(p) {
    const d = p || {};
    const Tag = d.as || "p";
    return h(
      Tag,
      Object.assign({ className: d.className || d["class"] }, pickDom(d, { as: 1 })),
      d.children,
    );
  };
  Document.Table = function DocumentTable(p) {
    const d = p || {};
    const cols = d.columns || [];
    const rows = d.rows || [];
    const interactive = d.interactive !== false;
    const track =
      d.track ||
      (cols.length
        ? cols
            .map(function (c) {
              return c.width || "minmax(0, 1fr)";
            })
            .join(" ")
        : undefined);
    const gridStyle = d.minWidth ? { "--tbl-min-w": d.minWidth } : undefined;
    const lineStyle = track ? { "--tbl-cols": track } : undefined;
    return h(
      "div",
      { className: cx("doc-tbl-wrap", d.className || d["class"]) },
      d.caption ? h("p", { className: "doc-tbl-cap" }, d.caption) : null,
      h(
        "div",
        { className: "tbl" },
        h(
          "div",
          { className: "tbl-scroll" },
          h(
            "div",
            { className: "tbl-grid", role: "table", style: gridStyle },
            cols.length
              ? h(
                  "div",
                  { className: "tbl-line", role: "row", style: lineStyle },
                  cols.map(function (c, ci) {
                    return h(
                      "div",
                      {
                        key: ci,
                        className: cx(
                          "tbl-h",
                          bool(c.active) && "is-active",
                          bool(c.selected) && "is-selected",
                        ),
                        role: "columnheader",
                      },
                      interactive
                        ? h("span", {
                            className: cx(
                              "tbl-grip",
                              "tbl-cgrip",
                              bool(c.gripActive) && "tbl-grip-on",
                            ),
                            "aria-hidden": "true",
                          })
                        : null,
                      c.label,
                      bool(c.hasHandle)
                        ? h("span", { className: "tbl-handle", "aria-hidden": "true" })
                        : null,
                    );
                  }),
                )
              : null,
            rows.map(function (r, ri) {
              return h(
                "div",
                { key: ri, className: "tbl-line", role: "row", style: lineStyle },
                (r.cells || []).map(function (cell, ci) {
                  const isObj = cell && typeof cell === "object" && !React.isValidElement(cell);
                  const content = isObj ? cell.content : cell;
                  const active = isObj && bool(cell.active);
                  const selected = isObj && bool(cell.selected);
                  const hasHandle = isObj && (bool(cell.hasHandle) || active);
                  return h(
                    "div",
                    {
                      key: ci,
                      className: cx("tbl-c", active && "is-active", selected && "is-selected"),
                      role: "cell",
                    },
                    interactive && ci === 0
                      ? h("span", {
                          className: cx(
                            "tbl-grip",
                            "tbl-rgrip",
                            bool(r.gripActive) && "tbl-grip-on",
                          ),
                          "aria-hidden": "true",
                        })
                      : null,
                    content,
                    hasHandle
                      ? h("span", { className: "tbl-handle", "aria-hidden": "true" })
                      : null,
                  );
                }),
              );
            }),
          ),
        ),
      ),
    );
  };

  Document.MarginLayout = function DocumentMarginLayout(props) {
    const p = props || {};
    const dom = pickDom(p, { margin: 1 });
    return h(
      "div",
      Object.assign({ className: cx("doc-margin-layout", p.className || p["class"]) }, dom),
      p.children,
      h("div", { className: "doc-margin-col" }, p.margin),
    );
  };

  function Comment(props) {
    const p = props || {};
    const status = p.status || "idle";
    const cls = cx("pop", "comment-card", p.className || p["class"]);
    const dom = pickDom(p, {
      mode: 1,
      ariaLabel: 1,
      quote: 1,
      status: 1,
      agent: 1,
      statusText: 1,
      statusActions: 1,
      onResolve: 1,
      onMore: 1,
      moreRepliesLabel: 1,
      onShowMoreReplies: 1,
      mention: 1,
      value: 1,
      onChange: 1,
      onKeyDown: 1,
      placeholder: 1,
      multiline: 1,
      isNote: 1,
      sendTip: 1,
      onSend: 1,
      messages: 1,
      replyValue: 1,
      onReplyChange: 1,
      onReplySubmit: 1,
      onReplyClick: 1,
    });

    const quoteEl = p.quote
      ? h(
          "div",
          { className: "comment-quote" },
          h("span", { className: "comment-quote-bar", "aria-hidden": "true" }),
          h("span", { className: "comment-quote-text" }, p.quote),
        )
      : null;

    const workingMsgEl =
      status === "working"
        ? h(
            "div",
            { className: "comment-msg", role: "status" },
            h(
              "div",
              { className: "comment-who" },
              p.agent && p.agent.tile ? p.agent.tile : null,
              h("strong", null, (p.agent && p.agent.name) || "Агент"),
              h(StatusIndicator, { status: "working", decorative: true }),
            ),
            h(
              "p",
              { className: "is-status" },
              p.statusText || (p.agent && p.agent.task) || "Работает…",
            ),
          )
        : null;

    if (p.mode === "thread") {
      const hasReply = !!(p.replyValue && String(p.replyValue).trim());
      return h(
        "div",
        Object.assign(
          {
            className: cx(cls, "comment-thread"),
            role: "dialog",
            "aria-label": p.ariaLabel || "Комментарий",
          },
          dom,
        ),
        quoteEl,
        (p.messages || []).map(function (m, i) {
          const headActs =
            i === 0 && (p.onResolve || p.onMore)
              ? h(
                  "span",
                  { className: "comment-head-acts" },
                  p.onResolve
                    ? h(IconButton, {
                        size: "sm",
                        icon: "check",
                        label: "Отметить решённым",
                        tip: "Решить",
                        onClick: p.onResolve,
                      })
                    : null,
                  p.onMore
                    ? h(IconButton, {
                        size: "sm",
                        icon: "ellipsis",
                        label: "Ещё",
                        tip: "Ещё",
                        onClick: p.onMore,
                      })
                    : null,
                )
              : null;
          return h(
            Frag,
            { key: i },
            h(
              "div",
              { className: "comment-msg", role: m.working ? "status" : undefined },
              h(
                "div",
                { className: "comment-who" },
                m.avatar || null,
                h("strong", null, m.author),
                m.working
                  ? h(StatusIndicator, { status: "working", decorative: true })
                  : m.time
                    ? h("time", null, m.time)
                    : null,
                headActs,
              ),
              h(
                "p",
                { className: cx(m.working && "is-status") },
                m.mention ? h(Chip, { variant: "mention" }, m.mention) : null,
                m.mention ? " " : null,
                m.text,
              ),
            ),
            i === 0 && p.moreRepliesLabel
              ? h(
                  "button",
                  { type: "button", className: "comment-more", onClick: p.onShowMoreReplies },
                  p.moreRepliesLabel,
                )
              : null,
          );
        }),
        workingMsgEl,
        p.onReplyClick
          ? h(
              "button",
              { type: "button", className: "row comment-reply", onClick: p.onReplyClick },
              "Ответить…",
            )
          : h(
              "div",
              { className: "comment-reply" },
              h("textarea", {
                className: "comment-reply-input",
                rows: 1,
                value: p.replyValue || "",
                placeholder: "Ответить…",
                "aria-label": "Ответить",
                onChange: p.onReplyChange
                  ? function (e) {
                      p.onReplyChange(e.target.value, e);
                    }
                  : undefined,
                onKeyDown: function (e) {
                  if (e.key === "Enter" && !e.shiftKey && p.onReplySubmit) {
                    e.preventDefault();
                    p.onReplySubmit();
                  }
                },
              }),
              h(IconButton, {
                className: "comment-send",
                icon: "send",
                label: "Ответить · Enter",
                tip: p.sendTip || "Ответить · Enter",
                tipPos: "bl",
                disabled: !hasReply,
                onClick: p.onReplySubmit,
              }),
            ),
      );
    }

    const hasInput = !!(p.mention || (p.value && String(p.value).trim()));
    const inputEl =
      p.mention && !p.onChange
        ? h(
            "div",
            { className: "comment-input" },
            h(Chip, { variant: "mention" }, p.mention),
            " ",
            p.value || "",
          )
        : p.multiline
          ? h("textarea", {
              className: "comment-input",
              rows: 2,
              value: p.value || "",
              placeholder: p.placeholder || "Комментарий или @агент…",
              "aria-label": p.ariaLabel || "Текст комментария",
              onChange: p.onChange
                ? function (e) {
                    p.onChange(e.target.value, e);
                  }
                : undefined,
              onKeyDown: p.onKeyDown,
            })
          : h("input", {
              type: "text",
              className: "comment-input",
              value: p.value || "",
              placeholder: p.placeholder || "Комментарий или @агент…",
              "aria-label": p.ariaLabel || "Текст комментария",
              onChange: p.onChange
                ? function (e) {
                    p.onChange(e.target.value, e);
                  }
                : undefined,
              onKeyDown: p.onKeyDown,
            });

    return h(
      "div",
      Object.assign(
        { className: cls, role: "dialog", "aria-label": p.ariaLabel || "Новый комментарий" },
        dom,
      ),
      h(
        "div",
        { className: "comment-field" },
        p.mention && p.onChange ? h(Chip, { variant: "mention" }, p.mention) : null,
        inputEl,
      ),
      h(
        "div",
        { className: "comment-foot" },
        h(IconButton, {
          className: "comment-send",
          icon: "send",
          label: "Отправить",
          tip: p.sendTip || "Отправить",
          tipPos: "bl",
          disabled: !hasInput,
          onClick: p.onSend,
        }),
      ),
    );
  }

  Comment.Pin = function CommentPin(props) {
    const p = props || {};
    const status = p.status || "idle";
    const dom = pickDom(p, {
      count: 1,
      tile: 1,
      status: 1,
      active: 1,
      ariaLabel: 1,
    });
    const statusNode =
      status === "working"
        ? h(StatusIndicator, { status: "working", decorative: true })
        : status === "unread"
          ? h(StatusIndicator, { status: "dot-unread", decorative: true })
          : null;
    return h(
      "button",
      Object.assign(
        {
          type: "button",
          className: cx(
            "doc-comment-pin",
            bool(p.active) && "is-active",
            p.className || p["class"],
          ),
          "aria-label": p.ariaLabel || p["aria-label"] || "Комментарии",
          "aria-pressed": bool(p.active) ? "true" : undefined,
        },
        dom,
      ),
      h(
        "span",
        { className: "doc-comment-pin-lead" },
        p.tile ? p.tile : renderIconSvg("comment", 16),
      ),
      p.count !== undefined && p.count !== null ? h("span", null, p.count) : null,
      statusNode,
    );
  };

  function AgentCard(props) {
    const p = props || {};
    const isBtn = p.as === "button" || (!!p.onClick && p.as !== "article");
    const cls = cx("agent-card", p.className || p["class"]);
    const dom = pickDom(p, {
      as: 1,
      name: 1,
      author: 1,
      official: 1,
      avatar: 1,
      badge: 1,
      role: 1,
      model: 1,
      isAuto: 1,
      toolsCount: 1,
      toolsTip: 1,
      copiesCount: 1,
      freshBadge: 1,
      actionLabel: 1,
      onAction: 1,
    });
    if (isBtn && !dom.type) dom.type = "button";

    const badgeEl = p.badge
      ? typeof p.badge === "string"
        ? h("span", { className: "chip agent-badge" }, p.badge)
        : h(
            "span",
            Object.assign({ className: "chip agent-badge" }, tipProps(p.badge.tip, "bl")),
            p.badge.icon || null,
            p.badge.label,
          )
      : null;

    const goEl =
      p.actionLabel !== false
        ? isBtn
          ? h(
              "span",
              { className: "agent-go" },
              p.actionLabel || "Открыть",
              renderIconSvg("arrow-right", 14),
            )
          : h(
              "button",
              { type: "button", className: "agent-go", onClick: p.onAction },
              p.actionLabel || "Открыть",
              renderIconSvg("arrow-right", 14),
            )
        : null;

    return h(
      isBtn ? "button" : "article",
      Object.assign({ className: cls }, dom),
      h(
        "div",
        { className: "agent-top" },
        p.avatar || null,
        h(
          "div",
          { className: "agent-id" },
          h("div", { className: "agent-name" }, p.name),
          p.author
            ? h(
                "div",
                { className: "agent-by" },
                p.author,
                bool(p.official)
                  ? h(
                      "span",
                      Object.assign(
                        { className: "agent-verified lib-official-badge" },
                        tipProps("Официальный агент", "b"),
                      ),
                      renderIconSvg("shield-check", 14),
                    )
                  : null,
              )
            : null,
        ),
        badgeEl,
      ),
      p.role ? h("p", { className: "agent-role" }, p.role) : null,
      h(
        "div",
        { className: "agent-meta" },
        p.model
          ? h("span", { className: cx("agent-meta-item", bool(p.isAuto) && "is-auto") }, p.model)
          : null,
        p.toolsCount !== undefined
          ? h(
              "span",
              Object.assign({ className: "agent-meta-item" }, tipProps(p.toolsTip, "t")),
              renderIconSvg("pencil", 14),
              p.toolsCount,
            )
          : null,
        p.copiesCount !== undefined
          ? h("span", { className: "agent-meta-item" }, renderIconSvg("copy", 14), p.copiesCount)
          : null,
        p.freshBadge
          ? h("span", { className: "agent-badge is-fresh lib-fresh-badge" }, p.freshBadge)
          : null,
        goEl,
      ),
    );
  }

  function Chart(props) {
    const p = props || {};
    return h(
      "div",
      Object.assign({ className: cx("chart-stack", p.className || p["class"]) }, pickDom(p)),
      p.children,
    );
  }
  Chart.Card = function ChartCard(p) {
    const d = p || {};
    return h(
      "div",
      { className: cx("chart-card", d.className || d["class"]) },
      d.title || d.headerRight
        ? h(
            "div",
            { className: "chart-head" },
            d.title ? h("strong", null, d.title) : null,
            typeof d.headerRight === "string"
              ? h("span", null, d.headerRight)
              : d.headerRight || null,
          )
        : null,
      d.children,
    );
  };
  Chart.Kpi = function ChartKpi(p) {
    const d = p || {};
    return h(
      "div",
      { className: cx("chart-card", "chart-kpi", d.className || d["class"]) },
      h("div", { className: "chart-kpi-label" }, d.label),
      h("div", { className: cx("chart-kpi-val", bool(d.small) && "chart-kpi-val-sm") }, d.value),
      d.sparkline || null,
    );
  };
  Chart.Bars = function ChartBars(p) {
    const d = p || {};
    return h(
      "div",
      { className: cx("chart-bars", d.className || d["class"]) },
      (d.items || []).map(function (b, i) {
        var pctVal = typeof b.pct === "string" ? b.pct : b.pct !== undefined ? b.pct + "%" : "0%";
        return h(
          "div",
          { key: i, className: "chart-bar-item" },
          h(
            "div",
            { className: "chart-bar-row" },
            b.swatch ? h("span", { className: "chart-swatch", style: { "--c": b.swatch } }) : null,
            b.auto ? h(Icon, { name: "quick-actions", size: 16 }) : null,
            h("span", { className: cx("chart-bar-name", b.auto && "is-auto") }, b.name),
            h("span", { className: "chart-bar-val" }, b.value),
          ),
          b.split
            ? h(
                "div",
                { className: "chart-split", style: { "--w": pctVal } },
                b.split.map(function (s, j) {
                  return h(
                    "span",
                    Object.assign(
                      { key: j, style: { "--f": s.flex, "--c": s.color || s.c } },
                      tipProps(s.tip, "t"),
                    ),
                  );
                }),
              )
            : h(
                "div",
                { className: "chart-track" },
                h("div", {
                  className: "chart-track-fill",
                  style: { "--w": pctVal, "--c": b.color || "var(--chart-2)" },
                }),
              ),
          b.cap ? h("div", { className: "chart-capline" }, b.cap) : null,
        );
      }),
    );
  };
  Chart.Split = function ChartSplit(p) {
    const d = p || {};
    return h(
      "div",
      { className: cx("chart-split", d.className || d["class"]) },
      (d.segments || []).map(function (s, i) {
        return h(
          "span",
          Object.assign({ key: i, style: { "--f": s.pct, "--c": s.color } }, tipProps(s.tip, "t")),
        );
      }),
    );
  };

  function Activity(props) {
    const p = props || {};
    const cls = cx("act-card", bool(p.full) && "act-card-full", p.className || p["class"]);
    const dom = pickDom(p, { full: 1, days: 1, months: 1, cells: 1, lessLabel: 1, moreLabel: 1 });
    const cells = p.cells || [];
    const weeks = Math.max(1, Math.ceil(cells.length / 7));
    dom.style = Object.assign({ "--act-weeks": String(weeks) }, dom.style);
    let normMonths = null;
    if (p.months) {
      normMonths = [];
      let lastIdx = -3;
      for (let i = 0; i < weeks; i++) {
        const raw = i < p.months.length ? p.months[i] || "" : "";
        if (raw && i <= weeks - 3 && i - lastIdx >= 3) {
          normMonths.push(raw);
          lastIdx = i;
        } else {
          normMonths.push("");
        }
      }
    }
    return h(
      "div",
      Object.assign({ className: cls }, dom),
      h(
        "div",
        { className: "act-body" },
        p.days
          ? h(
              "div",
              { className: "act-days" },
              p.days.map(function (d, i) {
                return h("span", { key: i }, d);
              }),
            )
          : null,
        h(
          "div",
          null,
          normMonths
            ? h(
                "div",
                { className: "act-months" },
                normMonths.map(function (m, i) {
                  return h("span", { key: i }, m);
                }),
              )
            : null,
          h(
            "div",
            { className: "act-grid", role: "img", "aria-label": p.ariaLabel || "Активность" },
            cells.map(function (c, i) {
              var lv = c.level !== undefined ? c.level : c.lv || 0;
              return h(
                "span",
                Object.assign({ key: i }, tipProps(c.tip, "t", cx("act-cell", "is-l" + lv))),
              );
            }),
          ),
        ),
      ),
      h(
        "div",
        { className: "act-legend" },
        h("span", { className: "act-legend-label" }, p.lessLabel || "Меньше"),
        [0, 1, 2, 3, 4].map(function (lv) {
          return h("span", { key: lv, className: cx("act-cell", "is-l" + lv) });
        }),
        h("span", { className: "act-legend-label" }, p.moreLabel || "Больше"),
      ),
    );
  }

  function ModelConfig(props) {
    const p = props || {};
    const cls = cx("model-config", bool(p.panel) && "is-panel", p.className || p["class"]);
    const dom = pickDom(p, {
      panel: 1,
      auto: 1,
      onToggleAuto: 1,
      autoDesc: 1,
      autoTip: 1,
      model: 1,
      depthOptions: 1,
      depthValue: 1,
      onDepthChange: 1,
      historyOptions: 1,
      historyValue: 1,
      onHistoryChange: 1,
      paramsOpen: 1,
      onToggleParams: 1,
      params: 1,
      paramsDirty: 1,
      onResetParams: 1,
    });
    const auto = bool(p.auto);

    return h(
      "div",
      Object.assign({ className: cls }, dom),
      auto || !p.model
        ? h(
            "div",
            { className: "model-auto-card" },
            h(Tile, { size: "md", tone: "accent", icon: "quick-actions" }),
            h(
              "span",
              { className: "row-stack" },
              h("span", { className: "row-title model-picker-auto" }, "Auto"),
              p.autoDesc ? h("span", { className: "row-sub" }, p.autoDesc) : null,
            ),
            h(Switch, {
              checked: auto,
              tip: p.autoTip,
              tipPos: "bl",
              ariaLabel: "Auto выбор модели",
              onChange: p.onToggleAuto,
            }),
          )
        : h(
            "div",
            { className: "model-manual-card" },
            h(
              "button",
              {
                type: "button",
                className: "model-select-btn",
                "aria-haspopup": "menu",
                "aria-expanded":
                  p.model.expanded !== undefined ? String(!!p.model.expanded) : undefined,
                onClick: p.model.onSelect,
              },
              p.model.tile || null,
              h(
                "span",
                { className: "row-stack" },
                h(
                  "span",
                  { className: "row-title" },
                  p.model.name,
                  " ",
                  renderIconSvg("chevron-down", 14),
                ),
                p.model.sub ? h("span", { className: "row-sub" }, p.model.sub) : null,
              ),
            ),
            h(Switch, {
              checked: false,
              tip: p.autoTip,
              tipPos: "bl",
              ariaLabel: "Auto выбор модели",
              onChange: p.onToggleAuto,
            }),
          ),
      p.depthOptions || p.historyOptions
        ? h(
            "div",
            { className: "model-config-grid" },
            p.depthOptions
              ? h(
                  "div",
                  { className: "model-config-field" },
                  h("span", { className: "model-config-label" }, "Глубина рассуждений"),
                  h(SegmentedControl, {
                    variant: "text",
                    options: p.depthOptions,
                    value: p.depthValue,
                    onChange: p.onDepthChange,
                  }),
                )
              : null,
            p.historyOptions
              ? h(
                  "div",
                  { className: "model-config-field" },
                  h("span", { className: "model-config-label" }, "Длинная история"),
                  h(SegmentedControl, {
                    variant: "text",
                    options: p.historyOptions,
                    value: p.historyValue,
                    onChange: p.onHistoryChange,
                  }),
                )
              : null,
          )
        : null,
      p.params
        ? h(
            Frag,
            null,
            h(
              "button",
              {
                type: "button",
                className: "model-config-disc",
                "aria-expanded": String(!!p.paramsOpen),
                onClick: p.onToggleParams,
              },
              renderIconSvg("chevron-right", 14),
              "Параметры генерации",
            ),
            p.paramsOpen
              ? h(
                  "div",
                  { className: "model-gen-grid" },
                  p.params.map(function (prm, i) {
                    return h(Field, {
                      key: i,
                      label: prm.label,
                      control: "input",
                      type: "number",
                      numeric: true,
                      value: prm.value,
                      min: prm.min,
                      max: prm.max,
                      step: prm.step,
                      onChange: prm.onChange
                        ? function (e) {
                            prm.onChange(e.target.value, e);
                          }
                        : undefined,
                    });
                  }),
                  p.paramsDirty && p.onResetParams
                    ? h(
                        "div",
                        { className: "model-gen-actions" },
                        h(
                          Button,
                          { variant: "quiet", size: "sm", onClick: p.onResetParams },
                          "Сбросить по умолчанию",
                        ),
                      )
                    : null,
                )
              : null,
          )
        : null,
    );
  }

  global.Luminescence = {
    Activity: Activity,
    AgentCard: AgentCard,
    AgentPicker: AgentPicker,
    Ask: Ask,
    Button: Button,
    Chart: Chart,
    Checkbox: Checkbox,
    Chip: Chip,
    Citation: Citation,
    CommandPalette: CommandPalette,
    Comment: Comment,
    Composer: Composer,
    Dialog: Dialog,
    Document: Document,
    EditingIsland: EditingIsland,
    Field: Field,
    FileEdits: FileEdits,
    FolderPicker: FolderPicker,
    Icon: Icon,
    IconButton: IconButton,
    IconPicker: IconPicker,
    Island: Island,
    Kbd: Kbd,
    ListRow: ListRow,
    Menu: Menu,
    Message: Message,
    ModelConfig: ModelConfig,
    ModelPicker: ModelPicker,
    Panel: Panel,
    Participants: Participants,
    Permission: Permission,
    Picker: Picker,
    PickerRow: PickerRow,
    Radio: Radio,
    Rail: Rail,
    ReviewIsland: ReviewIsland,
    SegmentedControl: SegmentedControl,
    Sidebar: Sidebar,
    SourcePicker: SourcePicker,
    StatusIndicator: StatusIndicator,
    Switch: Switch,
    Tabs: Tabs,
    Textarea: Textarea,
    TextInput: TextInput,
    Tile: Tile,
    Toast: Toast,
    Tooltip: Tooltip,
    WorkspaceHeader: WorkspaceHeader,
    tipProps: tipProps,
    cx: cx,
  };
})(window);
