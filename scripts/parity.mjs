// DS Component <-> Artboard Parity Checker.
// Layer 1: Static source & CSS rule parity across bundle.css, 43 preview.html, and 12 project/*.dc.html.
// Layer 2: Live headless Playwright computed-style & structural parity at 1440x900.

import { chromium } from "playwright";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const systemRoot = path.join(root, "design-system", "project");
const fontsDir = path.join(systemRoot, "fonts");
const bundlePath = path.join(systemRoot, "components", "bundle.css");

const INLINE_FONTS_CSS = readFileSync(path.join(root, "scripts", "fonts.css"), "utf8").replace(
  /url\(\s*["']?\.\/([^)"']+)["']?\s*\)/g,
  (_, filename) => {
    const b64 = readFileSync(path.join(fontsDir, filename)).toString("base64");
    return `url("data:font/woff2;base64,${b64}")`;
  },
);

const COMPUTED_STYLE_PROPS = [
  "display",
  "flexDirection",
  "alignItems",
  "justifyContent",
  "rowGap",
  "columnGap",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderTopLeftRadius",
  "backgroundColor",
  "boxShadow",
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
];

const FORBIDDEN_ARTBOARD_PROPS = new Set([
  "padding",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "gap",
  "row-gap",
  "column-gap",
  "background",
  "background-color",
  "background-image",
  "border",
  "border-top",
  "border-right",
  "border-bottom",
  "border-left",
  "border-width",
  "border-style",
  "border-color",
  "border-radius",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius",
  "font",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "line-height",
  "color",
  "box-shadow",
  "height",
]);

const NON_COMPONENT_DS_CLASSES = new Set(["app-shell", "pop-anchor", "truncate", "more", "tip"]);

const SHELL_CONTAINER_CLASSES = new Set(["app-shell", "app-sidebar", "app-panel"]);

const PREVIEW_PSEUDO_STATES = new Set(["is-hover", "is-pressed", "is-focus"]);

const NON_TEXT_TYPO_SKIP_CLASSES = new Set([
  "ico-sm",
  "ico-md",
  "ico-lg",
  "spin",
  "status",
  "switch",
  "seg",
  "chart-stack",
]);

const NESTED_DS_ATOM_CLASSES = new Set([
  "btn",
  "icon-btn",
  "field",
  "check",
  "radio",
  "switch",
  "chip",
  "tile",
  "status",
  "kbd",
  "row",
  "tabs",
  "seg",
]);

function isModifierOrHelperClass(cls) {
  return (
    cls.startsWith("is-") ||
    cls.startsWith("has-") ||
    cls.startsWith("tone-") ||
    cls.startsWith("tip-") ||
    NON_COMPONENT_DS_CLASSES.has(cls)
  );
}

function parseCliFlag(name) {
  const idx = process.argv.indexOf(name);
  if (idx !== -1 && idx + 1 < process.argv.length) return process.argv[idx + 1];
  const eq = process.argv.find((arg) => arg.startsWith(`${name}=`));
  return eq ? eq.slice(name.length + 1) : null;
}

function serverUrl(file, portFlag) {
  const port = parseCliFlag(portFlag);
  if (port) return `http://127.0.0.1:${port}/`;
  const meta = JSON.parse(readFileSync(file, "utf8"));
  if (typeof meta.url !== "string")
    throw new Error(`Missing server URL in ${path.basename(file)}.`);
  return meta.url;
}

function componentNames() {
  return readdirSync(path.join(systemRoot, "components"))
    .filter((name) => existsSync(path.join(systemRoot, "components", name, "preview.html")))
    .sort();
}

function interactiveBoards() {
  const canvas = JSON.parse(readFileSync(path.join(root, "project", "canvas.json"), "utf8"));
  return Object.entries(canvas.boards)
    .filter(([, board]) => board.is_interactive !== false)
    .map(([file, board]) => ({ file, w: board.w, h: board.h }))
    .sort((a, b) => a.file.localeCompare(b.file));
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function stripHtmlComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "");
}

function stripBalancedBraces(str) {
  let out = "";
  let depth = 0;
  for (const ch of str) {
    if (ch === "{") depth += 1;
    else if (ch === "}") depth = Math.max(0, depth - 1);
    else if (depth === 0) out += ch;
  }
  return out;
}

function extractCssClasses(css) {
  const clean = stripCssComments(css);
  const classes = new Set();
  for (const m of clean.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_\\-]*)/g)) {
    classes.add(m[1].replace(/\\/g, ""));
  }
  return classes;
}

function extractTagBlocks(html, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "gi");
  return [...html.matchAll(re)].map((m) => m[1]);
}

function removeTagBlocks(html, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>[\\s\\S]*?<\\/${tagName}>`, "gi");
  return html.replace(re, "");
}

function findColorLiterals(text, isHtml = false) {
  const hits = [];
  const cleaned = isHtml
    ? text
        .replace(/\b(?:xlink:)?href\s*=\s*["']#[^"']*["']/gi, "")
        .replace(/\burl\(\s*#[^)]*\)/gi, "")
        .replace(/&#x[0-9a-fA-F]+;/gi, "")
    : text.replace(/\burl\(\s*#[^)]*\)/gi, "");
  for (const m of cleaned.matchAll(/(?:^|[^&a-zA-Z0-9_-])(#[0-9a-fA-F]{3,8})\b/g)) {
    hits.push(m[1]);
  }
  for (const m of cleaned.matchAll(/\brgba?\s*\(/gi)) {
    hits.push(m[0]);
  }
  return hits;
}

function findLiteralTypographyOrGutter(text) {
  const hits = [];
  for (const m of text.matchAll(/\bfont-size\s*:\s*\d+(?:\.\d+)?px\b/gi)) hits.push(m[0]);
  for (const m of text.matchAll(/\bfont-weight\s*:\s*\d+\b/gi)) hits.push(m[0]);
  for (const m of text.matchAll(/\bline-height\s*:\s*\d+(?:\.\d+)?(?:px)?\b/gi)) hits.push(m[0]);
  for (const m of text.matchAll(/\bscrollbar-gutter\s*:\s*stable\b/gi)) hits.push(m[0]);
  return hits;
}

function expectedStrokeForSize(sizeStr) {
  const n = Number(sizeStr);
  if (n >= 24 && n <= 28) return "24";
  if (n >= 18 && n <= 20) return "18";
  if (n === 16) return "16";
  if (n === 14) return "14";
  if (n === 12) return "12";
  if (n === 10) return "10";
  return sizeStr;
}

function checkSvgIcons(fileLabel, html, errors) {
  for (const m of html.matchAll(/<svg\b([^>]*)>/gi)) {
    const attrs = m[1];
    const cls = attrs.match(/\bclass="([^"]*)"/)?.[1] || "";
    if (!cls.split(/\s+/).includes("icon")) continue;
    const fill = attrs.match(/\bfill="([^"]*)"/)?.[1];
    const stroke = attrs.match(/\bstroke="([^"]*)"/)?.[1];
    if (fill === "currentColor" && stroke === "none") continue;
    const w = attrs.match(/\bwidth="([^"]*)"/)?.[1];
    const h = attrs.match(/\bheight="([^"]*)"/)?.[1];
    const sw = attrs.match(/\bstroke-width="([^"]*)"/)?.[1];
    if (!w || !h) {
      errors.push(
        `${fileLabel}: <svg class="icon"> missing explicit width/height (${attrs.trim()})`,
      );
      continue;
    }
    if (w !== h) {
      errors.push(`${fileLabel}: <svg class="icon"> non-square width="${w}" height="${h}"`);
      continue;
    }
    const expected = `var(--stroke-${expectedStrokeForSize(w)})`;
    if (sw !== expected) {
      errors.push(
        `${fileLabel}: <svg class="icon" width="${w}"> has stroke-width="${sw ?? "(missing)"}" (expected "${expected}")`,
      );
    }
  }

  const htmlNoCharts = html.replace(
    /<svg\b(?![^>]*viewBox="0 0 24 24")[^>]*>[\s\S]*?<\/svg>/gi,
    "",
  );
  for (const m of htmlNoCharts.matchAll(
    /<(svg|g|path|circle|rect|line|polyline|polygon)\b([^>]*)>/gi,
  )) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const sw = attrs.match(/\bstroke-width="([^"]*)"/)?.[1];
    if (!sw) continue;
    if (/^\d+(?:\.\d+)?$/.test(sw) && Number(sw) !== 0) {
      if (tag === "svg") {
        const cls = attrs.match(/\bclass="([^"]*)"/)?.[1] || "";
        const fill = attrs.match(/\bfill="([^"]*)"/)?.[1];
        const stroke = attrs.match(/\bstroke="([^"]*)"/)?.[1];
        if (cls.split(/\s+/).includes("icon") && !(fill === "currentColor" && stroke === "none")) {
          continue;
        }
      }
      errors.push(
        `${fileLabel}: <${tag}> uses hardcoded numeric stroke-width="${sw}" (use var(--stroke-*))`,
      );
    }
  }
}

function checkInlineStyles(fileLabel, markupHtml, errors) {
  for (const m of markupHtml.matchAll(/\bstyle="([^"]*)"/gi)) {
    const raw = m[1].trim();
    if (!raw) {
      errors.push(`${fileLabel}: empty inline style="" attribute`);
      continue;
    }
    const decls = raw
      .split(";")
      .map((d) => d.trim())
      .filter(Boolean);
    const bad = decls.filter((d) => !d.startsWith("--"));
    if (bad.length > 0) {
      errors.push(`${fileLabel}: non---* inline style="${raw}"`);
    }
  }
}

function runLayer1() {
  const errors = [];
  const bundleRaw = readFileSync(bundlePath, "utf8");
  const bundleNoComments = stripCssComments(bundleRaw);
  const bundleNoRoot = bundleNoComments.replace(/:root\s*\{[^}]*\}/g, "");
  const bundleClasses = extractCssClasses(bundleRaw);

  // Check bundle.css
  const bundleColors = findColorLiterals(bundleNoRoot, false);
  if (bundleColors.length) {
    errors.push(`bundle.css: raw color literal(s): ${[...new Set(bundleColors)].join(", ")}`);
  }
  const bundleTypo = findLiteralTypographyOrGutter(bundleNoComments);
  if (bundleTypo.length) {
    errors.push(
      `bundle.css: literal typography/scrollbar-gutter: ${[...new Set(bundleTypo)].join(", ")}`,
    );
  }

  // Check all 43 component preview.html files
  const comps = componentNames();
  for (const name of comps) {
    const fileLabel = `design-system/project/components/${name}/preview.html`;
    const raw = readFileSync(path.join(systemRoot, "components", name, "preview.html"), "utf8");
    const html = stripHtmlComments(raw);
    const styleBlocks = extractTagBlocks(html, "style");
    const scriptBlocks = extractTagBlocks(html, "script");
    const bodyBlocks = extractTagBlocks(html, "body");
    const bodyMarkup = removeTagBlocks(removeTagBlocks(bodyBlocks.join("\n"), "style"), "script");

    for (const css of styleBlocks) {
      const clean = stripCssComments(css);
      const colors = findColorLiterals(clean, false);
      if (colors.length) {
        errors.push(
          `${fileLabel} <style>: raw color literal(s): ${[...new Set(colors)].join(", ")}`,
        );
      }
      const typo = findLiteralTypographyOrGutter(clean);
      if (typo.length) {
        errors.push(
          `${fileLabel} <style>: literal typography/scrollbar-gutter: ${[...new Set(typo)].join(", ")}`,
        );
      }
    }

    for (const js of scriptBlocks) {
      const colors = findColorLiterals(js, false);
      if (colors.length) {
        errors.push(
          `${fileLabel} <script>: raw color literal(s): ${[...new Set(colors)].join(", ")}`,
        );
      }
      const typo = findLiteralTypographyOrGutter(js);
      if (typo.length) {
        errors.push(
          `${fileLabel} <script>: literal typography/scrollbar-gutter: ${[...new Set(typo)].join(", ")}`,
        );
      }
    }

    const bodyColors = findColorLiterals(bodyMarkup, true);
    if (bodyColors.length) {
      errors.push(
        `${fileLabel} markup: raw color literal(s): ${[...new Set(bodyColors)].join(", ")}`,
      );
    }
    const bodyTypo = findLiteralTypographyOrGutter(bodyMarkup);
    if (bodyTypo.length) {
      errors.push(
        `${fileLabel} markup: literal typography/scrollbar-gutter: ${[...new Set(bodyTypo)].join(", ")}`,
      );
    }

    checkInlineStyles(fileLabel, bodyMarkup, errors);
    checkSvgIcons(fileLabel, bodyMarkup, errors);
  }

  // Check all 12 interactive project/*.dc.html artboards
  const boards = interactiveBoards();
  for (const { file } of boards) {
    const fileLabel = `project/${file}`;
    const raw = readFileSync(path.join(root, "project", file), "utf8");
    const html = stripHtmlComments(raw);
    const styleBlocks = extractTagBlocks(html, "style");
    const scriptBlocks = extractTagBlocks(html, "script");
    const xdcBlocks = extractTagBlocks(html, "x-dc");
    const xdcContent = xdcBlocks.join("\n");
    const xdcMarkup = removeTagBlocks(
      removeTagBlocks(removeTagBlocks(xdcContent, "helmet"), "style"),
      "script",
    );

    const boardClasses = new Set();
    for (const css of styleBlocks) {
      const clean = stripCssComments(css);
      for (const c of extractCssClasses(clean)) boardClasses.add(c);

      const colors = findColorLiterals(clean, false);
      if (colors.length) {
        errors.push(
          `${fileLabel} <style>: raw color literal(s): ${[...new Set(colors)].join(", ")}`,
        );
      }
      const typo = findLiteralTypographyOrGutter(clean);
      if (typo.length) {
        errors.push(
          `${fileLabel} <style>: literal typography/scrollbar-gutter: ${[...new Set(typo)].join(", ")}`,
        );
      }
    }

    for (const js of scriptBlocks) {
      const colors = findColorLiterals(js, false);
      if (colors.length) {
        errors.push(
          `${fileLabel} <script>: raw color literal(s): ${[...new Set(colors)].join(", ")}`,
        );
      }
      const typo = findLiteralTypographyOrGutter(js);
      if (typo.length) {
        errors.push(
          `${fileLabel} <script>: literal typography/scrollbar-gutter: ${[...new Set(typo)].join(", ")}`,
        );
      }
    }

    const xdcColors = findColorLiterals(xdcMarkup, true);
    if (xdcColors.length) {
      errors.push(
        `${fileLabel} <x-dc>: raw color literal(s): ${[...new Set(xdcColors)].join(", ")}`,
      );
    }
    const xdcTypo = findLiteralTypographyOrGutter(xdcMarkup);
    if (xdcTypo.length) {
      errors.push(
        `${fileLabel} <x-dc>: literal typography/scrollbar-gutter: ${[...new Set(xdcTypo)].join(", ")}`,
      );
    }

    checkInlineStyles(fileLabel, xdcMarkup, errors);
    checkSvgIcons(fileLabel, xdcMarkup, errors);

    // Check undefined CSS classes & collect co-applied board classes on bundle.css component elements
    const coAppliedBoardClasses = new Set();
    const shellCoAppliedBoardClasses = new Set();
    const unknownClasses = new Set();
    for (const m of xdcMarkup.matchAll(/\bclass="([^"]*)"/gi)) {
      const staticOnly = stripBalancedBraces(m[1]);
      const tokens = staticOnly.split(/\s+/).filter(Boolean);
      const hasDsComponent = tokens.some(
        (t) => bundleClasses.has(t) && !isModifierOrHelperClass(t),
      );
      const hasShellContainer = tokens.some((t) => SHELL_CONTAINER_CLASSES.has(t));
      for (const t of tokens) {
        if (hasDsComponent && !bundleClasses.has(t) && boardClasses.has(t)) {
          coAppliedBoardClasses.add(t);
        }
        if (hasShellContainer && !bundleClasses.has(t) && boardClasses.has(t)) {
          shellCoAppliedBoardClasses.add(t);
        }
        if (
          !bundleClasses.has(t) &&
          !boardClasses.has(t) &&
          !t.startsWith("sc-") &&
          !t.startsWith("is-")
        ) {
          unknownClasses.add(t);
        }
      }
    }
    if (unknownClasses.size > 0) {
      errors.push(`${fileLabel} <x-dc>: undefined class(es): ${[...unknownClasses].join(", ")}`);
    }

    // Check artboard <style> rules targeting bundle.css component classes or co-applied classes
    for (const css of styleBlocks) {
      const clean = stripCssComments(css);
      for (const rule of clean.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) {
        const sel = rule[1].trim();
        const body = rule[2].trim();
        const selClasses = [...sel.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_\\-]*)/g)].map((m) =>
          m[1].replace(/\\/g, ""),
        );
        const targetsBundle = selClasses.some(
          (c) => bundleClasses.has(c) && !isModifierOrHelperClass(c),
        );
        const targetsCoApplied = selClasses.some((c) => coAppliedBoardClasses.has(c));
        if (!targetsBundle && !targetsCoApplied) continue;

        const isShellRule = selClasses.some(
          (c) => SHELL_CONTAINER_CLASSES.has(c) || shellCoAppliedBoardClasses.has(c),
        );
        const decls = body
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => {
            const colon = d.indexOf(":");
            if (colon === -1) return null;
            return {
              prop: d.slice(0, colon).trim().toLowerCase(),
              val: d
                .slice(colon + 1)
                .trim()
                .toLowerCase(),
            };
          })
          .filter(Boolean);
        const badProps = decls
          .filter(({ prop, val }) => {
            if (!FORBIDDEN_ARTBOARD_PROPS.has(prop)) return false;
            if (isShellRule && prop === "height" && (val === "100%" || val === "100vh")) {
              return false;
            }
            return true;
          })
          .map(({ prop }) => prop);
        if (badProps.length > 0) {
          errors.push(
            `${fileLabel} <style>: rule "${sel.replace(/\s+/g, " ")}" overrides forbidden DS properties [${[...new Set(badProps)].join(", ")}]`,
          );
        }
      }
    }
  }

  return {
    componentCount: comps.length,
    boardCount: boards.length,
    bundleClasses,
    errors,
  };
}

async function routeOfflineFonts(page) {
  await page.route("https://fonts.googleapis.com/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/css; charset=utf-8",
      body: INLINE_FONTS_CSS,
    }),
  );
  await page.route("https://fonts.gstatic.com/**", (route) => route.abort());
}

async function ensureDesignFonts() {
  const hasInter =
    Boolean(
      document.getElementById("__shots_fonts") || document.getElementById("__shots_freeze"),
    ) ||
    [...document.querySelectorAll('link[rel="stylesheet"]')].some((link) =>
      link.href.includes("family=Inter"),
    );
  if (!hasInter) {
    await new Promise((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=STIX+Two+Text:ital,wght@0,400;1,400&display=swap";
      link.onload = () => resolve();
      link.onerror = () => reject(new Error("Failed to load local Inter CSS"));
      document.head.appendChild(link);
    });
  }
  await document.fonts.ready;
  const sample = "Сохранить Ctrl + K [1]";
  const requiredFaces = [
    "400 14px Inter",
    "500 14px Inter",
    "600 16px Inter",
    '400 14px "JetBrains Mono"',
    '500 12px "JetBrains Mono"',
    '400 16px "STIX Two Text"',
    'italic 400 16px "STIX Two Text"',
  ];
  await Promise.all(requiredFaces.map((face) => document.fonts.load(face, sample)));
  await document.fonts.ready;
}

async function systemCss(browser) {
  const page = await browser.newPage({
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  try {
    const dsUrl = serverUrl(path.join(root, "design-system", ".artifact-server.json"), "--ds-port");
    await page.goto(dsUrl, { waitUntil: "domcontentloaded" });
    await page.getByTestId("ds-jump-components").click();
    await page.getByTestId("ds-comp-Activity").scrollIntoViewIfNeeded();
    const frame = page.frameLocator('iframe[title="Activity preview"]');
    await frame.locator("body").waitFor({ timeout: 20000 });
    const css = await frame.locator("style").evaluateAll((nodes) =>
      nodes
        .map((node) => node.textContent || "")
        .filter((text) => text.includes("--bg:") || text.includes("scrollbar-width"))
        .join("\n"),
    );
    if (!css.includes("--bg:")) throw new Error("Design system page did not return token CSS.");
    return css;
  } finally {
    await page.close();
  }
}

const SHELL_PROBE_HTML = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <title>Shell Probe</title>
    <style>
      body {
        margin: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: var(--font-sans);
        font-size: var(--text-base);
        line-height: var(--leading-normal);
      }
    </style>
  </head>
  <body>
    <div class="app-shell">
      <nav class="rail app-rail" data-shot="app-rail">
        <div class="rail-brand"><button class="icon-btn icon-btn-toolbar"><span class="rail-logo"></span></button></div>
        <div class="rail-nav"><button class="icon-btn icon-btn-toolbar is-on"><svg class="icon" width="18" height="18"></svg></button></div>
        <button class="icon-btn icon-btn-toolbar"></button>
        <button class="icon-btn icon-btn-toolbar is-on"></button>
        <button class="icon-btn icon-btn-toolbar is-on rail-nav-btn"><svg class="icon" width="18" height="18"></svg></button>
        <div class="rail-foot"><button class="icon-btn icon-btn-toolbar"><span class="tile tile-sm rail-avatar">Д</span></button></div>
      </nav>
      <aside class="sidebar app-sidebar" data-shot="app-sidebar">
        <div class="sidebar-head"></div>
        <button class="sidebar-banner"></button>
        <div class="sidebar-seg-wrap"></div>
        <div class="sidebar-zones"></div>
        <div class="sidebar-pane-head"></div>
        <div class="sidebar-scroll sidebar-list"></div>
        <div class="sidebar-scroll"></div>
        <div class="sidebar-foot"></div>
      </aside>
      <aside class="panel app-panel is-settings" data-shot="app-panel-settings">
        <div class="panel-head"></div>
        <div class="panel-orchestrator-wrap"></div>
        <div class="tabs"></div>
        <div class="panel-body"></div>
      </aside>
      <aside class="panel panel-chat app-panel" data-shot="app-panel-chat">
        <div class="panel-head"><div class="wh-avatars"><span class="tile tile-sm tone-accent"><svg class="icon" width="12" height="12"></svg></span><span class="tile tile-sm tone-teal"><svg class="icon" width="12" height="12"></svg></span></div></div>
        <div class="panel-messages"></div>
        <div class="composer"></div>
      </aside>
      <div class="seg is-auto" data-shot="seg-auto">
        <button class="seg-item is-on">30 дней</button>
        <button class="seg-item">12 месяцев</button>
      </div>
    </div>
  </body>
</html>`;

async function collectComponentContracts(browser, bundleClasses) {
  const css = await systemCss(browser);
  const bundleCss = existsSync(bundlePath) ? readFileSync(bundlePath, "utf8") : "";
  const bundleClassList = [...bundleClasses];
  const variantsByKey = new Map();
  let totalShots = 0;

  const page = await browser.newPage({
    deviceScaleFactor: 1,
    locale: "ru-RU",
    reducedMotion: "reduce",
    timezoneId: "Europe/Moscow",
    viewport: { width: 1440, height: 900 },
  });

  try {
    await routeOfflineFonts(page);
    await page.route("http://shots.local/**", (route) => {
      const urlObj = new URL(route.request().url());
      if (urlObj.pathname === "/__shell_probe__") {
        return route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: SHELL_PROBE_HTML,
        });
      }
      const rel = decodeURIComponent(urlObj.pathname).replace(/^\/+/, "");
      const file = path.resolve(systemRoot, rel);
      if (file !== systemRoot && !file.startsWith(systemRoot + path.sep)) return route.abort();
      if (!existsSync(file)) return route.abort();
      return route.fulfill({ path: file });
    });

    const contractTargets = [
      ...componentNames().map((name) => ({
        name,
        url: `http://shots.local/components/${name}/preview.html`,
      })),
      { name: "__shell_probe__", url: "http://shots.local/__shell_probe__" },
    ];

    for (const { name, url } of contractTargets) {
      await page.goto(url, {
        waitUntil: "load",
      });
      await page.addStyleTag({ content: css });
      if (bundleCss) await page.addStyleTag({ content: bundleCss });
      await page.evaluate((fontsCss) => {
        for (const el of document.querySelectorAll(
          'link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]',
        )) {
          el.remove();
        }
        if (!document.getElementById("__shots_fonts")) {
          const st = document.createElement("style");
          st.id = "__shots_fonts";
          st.textContent = fontsCss;
          document.head.appendChild(st);
        }
        document.documentElement.dataset.theme = "light";
      }, INLINE_FONTS_CSS);
      await page.evaluate(ensureDesignFonts);

      const records = await page.evaluate(
        ({ bundleList, styleProps, pseudoStates, nonTextClasses, nestedAtomClasses }) => {
          const bundleSet = new Set(bundleList);
          const pseudoSet = new Set(pseudoStates);
          const nonTextSet = new Set(nonTextClasses);
          const nestedAtomSet = new Set(nestedAtomClasses);
          const skipTags = new Set([
            "script",
            "style",
            "template",
            "path",
            "circle",
            "rect",
            "line",
            "polyline",
            "polygon",
            "g",
            "defs",
            "clippath",
            "use",
          ]);

          const canonicalClassesOf = (el) => {
            const set = new Set();
            for (const c of el.classList) {
              if (!bundleSet.has(c)) continue;
              if (c.startsWith("sc-") || c === "tip" || c.startsWith("tip-")) continue;
              if (pseudoSet.has(c)) continue;
              if (c.startsWith("tone-")) {
                set.add("tone-*");
              } else {
                set.add(c);
              }
            }
            const arr = [...set].sort();
            const hasComponentClass = arr.some(
              (c) => !c.startsWith("is-") && !c.startsWith("has-") && !c.startsWith("tone-"),
            );
            return hasComponentClass ? arr : [];
          };

          const directChildrenNormalized = (el) => {
            if (el.tagName.toLowerCase() === "svg") return [];
            const isWhHeader = el.tagName.toLowerCase() === "header" && el.classList.contains("wh");
            const out = [];
            const visit = (node) => {
              for (const child of node.children) {
                const tag = child.tagName.toLowerCase();
                if (tag === "script" || tag === "style" || tag === "template") continue;
                const isIcoBox =
                  tag === "span" &&
                  (child.classList.contains("ico-sm") ||
                    child.classList.contains("ico-md") ||
                    child.classList.contains("ico-lg"));
                const isTransparent =
                  child.classList.contains("sc-interp") ||
                  child.classList.contains("pop-anchor") ||
                  isIcoBox ||
                  ((tag === "span" || tag === "div") && canonicalClassesOf(child).length === 0);
                if (isTransparent) {
                  visit(child);
                } else {
                  out.push(child);
                }
              }
            };
            visit(el);
            const sigs = new Set();
            for (const child of out) {
              let cls = canonicalClassesOf(child);
              const tag = child.tagName.toLowerCase();
              if (isWhHeader && tag === "button" && cls.includes("icon-btn")) {
                cls = cls.filter((c) => c !== "is-on");
              }
              sigs.add(cls.length ? `${tag}.${cls.join(".")}` : tag);
            }
            return [...sigs].sort();
          };

          const hasDynamicToneOrColor = (el) => {
            if (
              [...el.classList].some(
                (c) =>
                  c.startsWith("tone-") || c.includes("-d-background") || c.includes("-d-color"),
              )
            ) {
              return true;
            }
            const styleAttr = el.getAttribute("style") || "";
            return /--[a-zA-Z0-9_-]*-d-(?:background|color)\b/.test(styleAttr);
          };

          const isNonTextGraphicOrContainer = (el) => {
            const tag = el.tagName.toLowerCase();
            if (tag === "svg" && el.classList.contains("icon")) return true;
            return [...el.classList].some((c) => nonTextSet.has(c));
          };

          const isInteractiveRow = (el) => {
            const tag = el.tagName.toLowerCase();
            const role = el.getAttribute("role");
            return tag === "button" || tag === "a" || role === "menuitem" || role === "option";
          };

          const isNestedDsAtom = (el, isRoot) => {
            if (el.classList.contains("row") && !isInteractiveRow(el)) return false;
            if (isRoot) return true;
            const tag = el.tagName.toLowerCase();
            if (tag === "svg" && el.classList.contains("icon")) return true;
            return [...el.classList].some((c) => nestedAtomSet.has(c));
          };

          const rootOf = (el) =>
            el.tagName === "DIV" && el.attributes.length === 1 && el.children.length === 1
              ? el.firstElementChild
              : el;

          const out = [];
          const shots = [...document.querySelectorAll("[data-shot]")];
          for (const shotEl of shots) {
            const shotId = shotEl.getAttribute("data-shot");
            const root = rootOf(shotEl);
            const nodes = [root, ...root.querySelectorAll("*")];
            for (const target of nodes) {
              const tag = target.tagName.toLowerCase();
              if (skipTags.has(tag)) continue;
              if (!isNestedDsAtom(target, target === root)) continue;
              const canonicalClasses = canonicalClassesOf(target);
              if (canonicalClasses.length === 0) continue;
              const cs = getComputedStyle(target);
              const styles = {};
              for (const p of styleProps) styles[p] = cs[p];
              out.push({
                shotId,
                key: `${tag}.${canonicalClasses.join(".")}`,
                childSigs: directChildrenNormalized(target),
                styles,
                skipBgColor: hasDynamicToneOrColor(target),
                skipTypo: isNonTextGraphicOrContainer(target),
                isSvgIcon: tag === "svg" && target.classList.contains("icon"),
                isDisabled: Boolean(
                  target.disabled || target.getAttribute("aria-disabled") === "true",
                ),
              });
            }
          }
          return out;
        },
        {
          bundleList: bundleClassList,
          styleProps: COMPUTED_STYLE_PROPS,
          pseudoStates: [...PREVIEW_PSEUDO_STATES],
          nonTextClasses: [...NON_TEXT_TYPO_SKIP_CLASSES],
          nestedAtomClasses: [...NESTED_DS_ATOM_CLASSES],
        },
      );

      for (const rec of records) {
        totalShots += 1;
        if (!variantsByKey.has(rec.key)) variantsByKey.set(rec.key, []);
        variantsByKey.get(rec.key).push({ component: name, ...rec });
      }
    }
  } finally {
    await page.close();
  }

  const allowedChildSigsByKey = new Map();
  for (const [key, list] of variantsByKey.entries()) {
    const union = new Set();
    for (const v of list) {
      for (const s of v.childSigs) union.add(s);
    }
    const clsTokens = key.split(".").slice(1);
    if (clsTokens.includes("icon-btn") && clsTokens.includes("icon-btn-toolbar")) {
      union.add("span.rail-logo");
    }
    if (clsTokens.includes("btn") || clsTokens.includes("tile")) {
      union.add("svg.icon");
    }
    if (key === "div.chart-stack") {
      union.add("div.chart-pair");
    }
    if ((key.startsWith("button.") || key.startsWith("a.")) && clsTokens.includes("row")) {
      for (const slot of [
        "span.row-actions",
        "svg.status",
        "span.status",
        "span.spin",
        "span.status-dot",
        "span.is-accent.status-dot",
        "span.ico-sm.row-meta",
        "span.is-unread.row-title",
        "span.row-meta.status",
      ]) {
        union.add(slot);
      }
    }
    allowedChildSigsByKey.set(key, union);
  }

  return { variantsByKey, allowedChildSigsByKey, totalShots };
}

function normalizeDisplay(val, isSvgIcon = false) {
  if (val === "inline-flex") return "flex";
  if (val === "inline-grid") return "grid";
  if (isSvgIcon && val === "block") return "inline-block";
  return val;
}

function normalizeBoxShadow(val) {
  if (!val || val === "none") return "none";
  return val.replace(/\s+/g, " ").trim();
}

function normalizeStyleValue(prop, val, isSvgIcon = false) {
  if (prop === "display") return normalizeDisplay(val, isSvgIcon);
  if (prop === "boxShadow") return normalizeBoxShadow(val);
  return val;
}

const TYPO_PROPS = new Set(["fontFamily", "fontSize", "fontWeight", "lineHeight"]);

function diffStyles(mounted, variant) {
  const styleDiffs = [];
  const skipBg =
    mounted.skipBgColor || variant.skipBgColor || mounted.isDisabled || variant.isDisabled;
  const skipTypo = mounted.skipTypo || variant.skipTypo;
  const isSvgIcon = mounted.isSvgIcon || variant.isSvgIcon;
  for (const prop of COMPUTED_STYLE_PROPS) {
    if (skipBg && prop === "backgroundColor") continue;
    if (skipTypo && TYPO_PROPS.has(prop)) continue;
    const expected = normalizeStyleValue(prop, variant.styles[prop], isSvgIcon);
    const actual = normalizeStyleValue(prop, mounted.styles[prop], isSvgIcon);
    if (actual !== expected) {
      styleDiffs.push({
        prop,
        expected,
        actual,
      });
    }
  }
  return styleDiffs;
}

async function checkArtboardsParity(browser, bundleClasses, variantsByKey, allowedChildSigsByKey) {
  const url = serverUrl(path.join(root, ".artifact-server.json"), "--design-port");
  const boards = interactiveBoards();
  const bundleClassList = [...bundleClasses];
  const canonicalKeys = [...variantsByKey.keys()];
  const boardSummaries = [];
  const errors = [];

  for (const { file, w, h } of boards) {
    const page = await browser.newPage({
      deviceScaleFactor: 1,
      locale: "ru-RU",
      reducedMotion: "reduce",
      timezoneId: "Europe/Moscow",
      viewport: { width: Math.max(1680, w + 80), height: Math.max(1100, h + 80) },
    });
    const shotPage = await browser.newPage({
      deviceScaleFactor: 1,
      locale: "ru-RU",
      reducedMotion: "reduce",
      timezoneId: "Europe/Moscow",
      viewport: { width: w, height: h },
    });

    try {
      const pageErrors = [];
      page.on("pageerror", (err) => pageErrors.push(err.message));
      await routeOfflineFonts(page);
      await page.goto(url, { waitUntil: "load" });
      const iframe = page.locator(`iframe[title="${file}"]`);
      await iframe.waitFor({ state: "attached", timeout: 20000 });
      await iframe.scrollIntoViewIfNeeded();
      const frame = page.frameLocator(`iframe[title="${file}"]`);
      await frame.locator("body").waitFor();
      await frame.locator("body").evaluate(
        () =>
          new Promise((resolve) => {
            const done = () =>
              Promise.all([...document.images].map((img) => img.decode().catch(() => {}))).then(
                () =>
                  setTimeout(
                    () => requestAnimationFrame(() => requestAnimationFrame(resolve)),
                    150,
                  ),
              );
            if (document.readyState === "complete") done();
            else window.addEventListener("load", done, { once: true });
          }),
      );

      const { snapshotHtml, runtimeErrors } = await frame
        .locator("html")
        .evaluate((_el, fontsCss) => {
          const errs = [];
          const bodyTxt = (document.body?.innerText || "").trim();
          if (
            /\b(?:renderVals\(\)|is not defined|Unexpected token|SyntaxError|ReferenceError|TypeError)\b/.test(
              bodyTxt,
            )
          ) {
            errs.push(bodyTxt.split(/\r?\n/)[0].slice(0, 160));
          }
          for (const el of document.querySelectorAll("*")) {
            if ([...el.attributes].some((attr) => attr.name.startsWith("data-baoyu"))) {
              const txt = (el.textContent || "").trim();
              if (
                /renderVals|is not defined|SyntaxError|ReferenceError|TypeError|Unexpected/i.test(
                  txt,
                )
              ) {
                errs.push(txt);
              }
              el.style.setProperty("display", "none", "important");
            }
          }
          const clone = document.documentElement.cloneNode(true);
          for (const s of clone.querySelectorAll(
            'script, link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]',
          )) {
            s.remove();
          }
          const st = document.createElement("style");
          st.id = "__shots_freeze";
          st.textContent = `${fontsCss}\n*, *::before, *::after { animation: none !important; transition: none !important; }`;
          const head = clone.querySelector("head") || clone;
          head.prepend(st);
          return { snapshotHtml: "<!doctype html>\n" + clone.outerHTML, runtimeErrors: errs };
        }, INLINE_FONTS_CSS);

      for (const err of [...pageErrors, ...runtimeErrors]) {
        errors.push(`project/${file}: runtime error: ${err}`);
      }

      await routeOfflineFonts(shotPage);
      const boardUrl = new URL(`project/${file}`, url).href;
      await shotPage.route(boardUrl, (route) =>
        route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: snapshotHtml,
        }),
      );
      await shotPage.goto(boardUrl, { waitUntil: "load" });
      await shotPage.evaluate(ensureDesignFonts);
      await shotPage.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      );

      const mountedList = await shotPage.evaluate(
        ({ bundleList, keysList, styleProps, pseudoStates, nonTextClasses }) => {
          const bundleSet = new Set(bundleList);
          const knownKeys = new Set(keysList);
          const pseudoSet = new Set(pseudoStates);
          const nonTextSet = new Set(nonTextClasses);

          const canonicalClassesOf = (el) => {
            const set = new Set();
            for (const c of el.classList) {
              if (!bundleSet.has(c)) continue;
              if (c.startsWith("sc-") || c === "tip" || c.startsWith("tip-")) continue;
              if (pseudoSet.has(c)) continue;
              if (c.startsWith("tone-")) {
                set.add("tone-*");
              } else {
                set.add(c);
              }
            }
            const arr = [...set].sort();
            const hasComponentClass = arr.some(
              (c) => !c.startsWith("is-") && !c.startsWith("has-") && !c.startsWith("tone-"),
            );
            return hasComponentClass ? arr : [];
          };

          const directChildrenNormalized = (el) => {
            if (el.tagName.toLowerCase() === "svg") return [];
            const isWhHeader = el.tagName.toLowerCase() === "header" && el.classList.contains("wh");
            const out = [];
            const visit = (node) => {
              for (const child of node.children) {
                const tag = child.tagName.toLowerCase();
                if (tag === "script" || tag === "style" || tag === "template") continue;
                const isIcoBox =
                  tag === "span" &&
                  (child.classList.contains("ico-sm") ||
                    child.classList.contains("ico-md") ||
                    child.classList.contains("ico-lg"));
                const isTransparent =
                  child.classList.contains("sc-interp") ||
                  child.classList.contains("pop-anchor") ||
                  isIcoBox ||
                  ((tag === "span" || tag === "div") && canonicalClassesOf(child).length === 0);
                if (isTransparent) {
                  visit(child);
                } else {
                  out.push(child);
                }
              }
            };
            visit(el);
            const sigs = new Set();
            for (const child of out) {
              let cls = canonicalClassesOf(child);
              const tag = child.tagName.toLowerCase();
              if (isWhHeader && tag === "button" && cls.includes("icon-btn")) {
                cls = cls.filter((c) => c !== "is-on");
              }
              sigs.add(cls.length ? `${tag}.${cls.join(".")}` : tag);
            }
            return [...sigs].sort();
          };

          const hasDynamicToneOrColor = (el) => {
            if (
              [...el.classList].some(
                (c) =>
                  c.startsWith("tone-") || c.includes("-d-background") || c.includes("-d-color"),
              )
            ) {
              return true;
            }
            const styleAttr = el.getAttribute("style") || "";
            return /--[a-zA-Z0-9_-]*-d-(?:background|color)\b/.test(styleAttr);
          };

          const isNonTextGraphicOrContainer = (el) => {
            const tag = el.tagName.toLowerCase();
            if (tag === "svg" && el.classList.contains("icon")) return true;
            return [...el.classList].some((c) => nonTextSet.has(c));
          };

          const isVisible = (el) => {
            let cur = el;
            while (cur && cur.nodeType === 1) {
              if ([...cur.attributes].some((a) => a.name.startsWith("data-baoyu"))) return false;
              if (getComputedStyle(cur).display === "none") return false;
              cur = cur.parentElement;
            }
            return true;
          };

          const describeEl = (el) => {
            const cls = [...el.classList].filter((c) => !c.startsWith("sc-")).join(".");
            return cls ? `${el.tagName.toLowerCase()}.${cls}` : el.tagName.toLowerCase();
          };

          const results = [];
          for (const el of document.querySelectorAll("*")) {
            const tag = el.tagName.toLowerCase();
            if (tag === "script" || tag === "style" || tag === "template") continue;
            const canonicalClasses = canonicalClassesOf(el);
            if (canonicalClasses.length === 0) continue;
            const key = `${tag}.${canonicalClasses.join(".")}`;
            if (!knownKeys.has(key)) continue;
            if (!isVisible(el)) continue;

            const cs = getComputedStyle(el);
            const styles = {};
            for (const p of styleProps) styles[p] = cs[p];
            results.push({
              key,
              selector: describeEl(el),
              childSigs: directChildrenNormalized(el),
              styles,
              skipBgColor: hasDynamicToneOrColor(el),
              skipTypo: isNonTextGraphicOrContainer(el),
              isSvgIcon: tag === "svg" && el.classList.contains("icon"),
              isDisabled: Boolean(el.disabled || el.getAttribute("aria-disabled") === "true"),
            });
          }
          return results;
        },
        {
          bundleList: bundleClassList,
          keysList: canonicalKeys,
          styleProps: COMPUTED_STYLE_PROPS,
          pseudoStates: [...PREVIEW_PSEUDO_STATES],
          nonTextClasses: [...NON_TEXT_TYPO_SKIP_CLASSES],
        },
      );

      let matchedCount = 0;
      let boardFailures = 0;
      const seenFailures = new Set();
      for (const mounted of mountedList) {
        const candidates = variantsByKey.get(mounted.key) || [];
        const allowedUnion = allowedChildSigsByKey.get(mounted.key) || new Set();
        const childExtra = mounted.childSigs.filter((s) => !allowedUnion.has(s));

        let best = null;
        let bestStyleDiffs = null;
        for (const variant of candidates) {
          const sd = diffStyles(mounted, variant);
          if (!bestStyleDiffs || sd.length < bestStyleDiffs.length) {
            best = variant;
            bestStyleDiffs = sd;
          }
          if (sd.length === 0) break;
        }

        if (childExtra.length === 0 && bestStyleDiffs && bestStyleDiffs.length === 0) {
          matchedCount += 1;
        } else if (best && bestStyleDiffs) {
          boardFailures += 1;
          const sigKey = `${mounted.selector}|${best.component}/${best.shotId}|${bestStyleDiffs.map((x) => x.prop).join(",")}|${childExtra.join(",")}`;
          if (!seenFailures.has(sigKey)) {
            seenFailures.add(sigKey);
            const parts = [];
            if (childExtra.length) {
              parts.push(`extra child sigs [${childExtra.join(", ")}]`);
            }
            if (bestStyleDiffs.length) {
              const s = bestStyleDiffs
                .map((d) => `${d.prop}: expected=${d.expected} actual=${d.actual}`)
                .join("; ");
              parts.push(`style diffs (${s})`);
            }
            errors.push(
              `project/${file} -> ${mounted.selector} (closest DS ${best.component}/${best.shotId}): ${parts.join(" | ")}`,
            );
          }
        }
      }

      boardSummaries.push({
        file,
        mounted: mountedList.length,
        matched: matchedCount,
        failures: boardFailures + pageErrors.length + runtimeErrors.length,
      });
    } finally {
      await shotPage.close();
      await page.close();
    }
  }

  return { boardSummaries, errors };
}

async function main() {
  const staticOnly = process.argv.includes("--static-only");
  console.log("=== Layer 1: Static Source & CSS Rule Parity ===");
  const l1 = runLayer1();
  console.log(
    `Checked bundle.css, ${l1.componentCount} DS component previews, and ${l1.boardCount} interactive artboards.`,
  );
  if (l1.errors.length > 0) {
    console.error(`\nLayer 1 failed with ${l1.errors.length} error(s):`);
    for (const err of l1.errors) console.error(`  - ${err}`);
  } else {
    console.log("Layer 1 passed (0 errors).");
  }

  let l2Errors = [];
  if (!staticOnly) {
    console.log("\n=== Layer 2: Live Playwright Computed-Style & Structural Parity ===");
    const browser = await chromium.launch({
      args: ["--font-render-hinting=none", "--disable-lcd-text"],
    });
    try {
      const { variantsByKey, allowedChildSigsByKey, totalShots } = await collectComponentContracts(
        browser,
        l1.bundleClasses,
      );
      console.log(
        `Collected ${totalShots} canonical element contracts across ${variantsByKey.size} root signatures.`,
      );
      const l2 = await checkArtboardsParity(
        browser,
        l1.bundleClasses,
        variantsByKey,
        allowedChildSigsByKey,
      );
      for (const s of l2.boardSummaries) {
        const status = s.failures === 0 ? "PASS" : "FAIL";
        console.log(
          `  [${status}] ${s.file}: ${s.matched}/${s.mounted} mounted DS roots matched (${s.failures} mismatch(es))`,
        );
      }
      l2Errors = l2.errors;
      if (l2Errors.length > 0) {
        console.error(`\nLayer 2 failed with ${l2Errors.length} unique mismatch(es):`);
        for (const err of l2Errors) console.error(`  - ${err}`);
      } else {
        console.log("Layer 2 passed (0 mismatches).");
      }
    } finally {
      await browser.close();
    }
  }

  if (l1.errors.length > 0 || l2Errors.length > 0) {
    process.exit(1);
  }
}

await main();
