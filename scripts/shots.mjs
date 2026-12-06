// Reference snapshot generator.
// shootComponents reads design-system/project/components/*/preview.html and writes shots/components/<Name>/<id>.png.
// shootArtboards reads project/*.dc.html and writes shots/artboards/<Screen>.png (skipped when --components-only is passed).

import { chromium } from "playwright";
import {
  readFileSync,
  readdirSync,
  mkdirSync,
  rmSync,
  existsSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const systemRoot = path.join(root, "design-system", "project");
const fontsDir = path.join(systemRoot, "fonts");
const shotsRoot = path.join(root, "shots");
const PAD = 16;
const SHOT_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PROBE = 1680;
// Сетка профиля: max-width 1200, поля 40, бок 272, зазор 56. Токенов у этих величин нет.
const PROFILE_MAX = 1200;
const PROFILE_PAD = 40;
const PROFILE_SIDE = 272;
const PROFILE_GAP = 56;
const INLINE_FONTS_CSS = readFileSync(path.join(root, "scripts", "fonts.css"), "utf8").replace(
  /url\(\s*["']?\.\/([^)"']+)["']?\s*\)/g,
  (_, filename) => {
    const b64 = readFileSync(path.join(fontsDir, filename)).toString("base64");
    return `url("data:font/woff2;base64,${b64}")`;
  },
);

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

// Выполняется в контексте страницы или фрейма артборда.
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
      link.onerror = () => reject(new Error("Не загрузился локальный CSS шрифтов Inter"));
      document.head.appendChild(link);
    });
  }
  await document.fonts.ready;
  if (document.fonts.size === 0) {
    throw new Error("document.fonts пуст — локальные @font-face не подключились");
  }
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
  for (const face of requiredFaces) {
    if (!document.fonts.check(face, sample)) {
      throw new Error(`Шрифт ${face} не загружен для "${sample}"`);
    }
  }
}

function serverUrl(file) {
  const meta = JSON.parse(readFileSync(file, "utf8"));
  if (typeof meta.url !== "string") throw new Error(`Нет адреса сервера в ${path.basename(file)}.`);
  return meta.url;
}

function pngSize(buf) {
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function componentNames() {
  return readdirSync(path.join(systemRoot, "components"))
    .filter((name) => existsSync(path.join(systemRoot, "components", name, "preview.html")))
    .sort();
}

function shotIds(html, name) {
  const ids = [];
  const seen = new Set();
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  for (const match of markup.matchAll(/data-shot="([^"]*)"/g)) {
    const id = match[1];
    if (!SHOT_ID.test(id))
      throw new Error(`${name}: data-shot="${id}" должно быть из латиницы, цифр и дефиса`);
    if (seen.has(id)) throw new Error(`${name}: data-shot="${id}" повторяется`);
    seen.add(id);
    ids.push(id);
  }
  if (ids.length === 0) throw new Error(`${name}: в preview.html нет data-shot`);
  return ids;
}

async function systemCss(browser) {
  const page = await browser.newPage({
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  try {
    await page.goto(serverUrl(path.join(root, "design-system", ".artifact-server.json")), {
      waitUntil: "domcontentloaded",
    });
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
    if (!css.includes("--bg:")) throw new Error("Страница системы не отдала таблицу токенов.");
    return css;
  } finally {
    await page.close();
  }
}

function tokenPx(name) {
  const tokens = readFileSync(path.join(systemRoot, "tokens.json"), "utf8");
  const match = tokens.match(new RegExp(`"name": "${name}"\\s*,\\s*"value": "(\\d+)px"`));
  if (!match) throw new Error(`нет токена ${name}`);
  return Number(match[1]);
}

function layoutSlots() {
  const canvas = JSON.parse(readFileSync(path.join(root, "project", "canvas.json"), "utf8"));
  const widths = [
    ...new Set(
      Object.values(canvas.boards)
        .filter((board) => board.is_interactive !== false && board.page !== "shared")
        .map((board) => board.w),
    ),
  ];
  if (widths.length !== 1) throw new Error("у интерактивных артбордов разная ширина");
  const board = widths[0];
  const rail = tokenPx("rail-w");
  const sidebar = tokenPx("sidebar-w");
  const column = tokenPx("column-w");
  const profile =
    Math.min(PROFILE_MAX, board - rail) - PROFILE_PAD * 2 - PROFILE_SIDE - PROFILE_GAP;
  return {
    bare: board - rail,
    sidebar,
    folder: board - rail - sidebar,
    sources: board - rail - sidebar,
    agents: board - rail - sidebar,
    column,
    profile,
  };
}

function fitWidth(name, id, shot, slots) {
  if (name === "ListRow") return id === "more-toggle" ? 0 : slots.sidebar;
  if (name === "Message") {
    if (id === "compact") return tokenPx("chat-panel-w");
    if (["writing", "ready", "steps-open", "handoff", "error", "generation-info"].includes(id))
      return slots.column;
    return 0;
  }
  if (name === "Composer") {
    return id === "panel" || id === "compact" ? tokenPx("chat-panel-w") : slots.column;
  }
  if (name === "FileEdits" || name === "Ask" || name === "Permission") return slots.column;
  if (name === "ModelConfig") {
    return id === "panel" ? tokenPx("panel-w") - tokenPx("space-4") * 2 : slots.column;
  }
  if (name === "ModelConfig")
    return id === "panel" ? tokenPx("panel-w") - tokenPx("space-4") * 2 : slots.column;
  const grows = shot.wide - shot.narrow > 24;
  const stretches = shot.percent || shot.fr || shot.spacer || shot.child;
  if (!grows || !stretches) return shot.percent || shot.fr ? shot.wide : 0;
  if (shot.wide < PROBE - 180) return shot.wide;
  if (name === "Sidebar") return slots.sidebar;
  if (name === "WorkspaceHeader") {
    if (id === "loose-chat") return slots.bare;
    if (id === "source") return slots.sources;
    if (id === "preset" || id === "agent") return slots.agents;
    return slots.folder;
  }
  if (name === "Document") return slots.folder;
  if (name === "Chart" || name === "Activity") return slots.profile;
  if (name === "AgentCard") return 320;
  return slots.column;
}

async function shootComponents(browser) {
  const slots = layoutSlots();
  const css = await systemCss(browser);
  const bundlePath = path.join(systemRoot, "components", "bundle.css");
  const bundleCss = existsSync(bundlePath) ? readFileSync(bundlePath, "utf8") : "";
  const page = await browser.newPage({
    deviceScaleFactor: 1,
    locale: "ru-RU",
    reducedMotion: "reduce",
    timezoneId: "Europe/Moscow",
    viewport: { width: PROBE, height: 1200 },
  });
  const written = new Set();
  const centeringErrors = [];
  try {
    const vendorDir = path.join(
      root,
      ".agents",
      "skills",
      "claude-design-system",
      "scripts",
      "editor",
      "artifact-type",
      "vendor",
    );
    const reactJs = readFileSync(path.join(vendorDir, "react.production.min.js"), "utf8");
    const reactDomJs = readFileSync(path.join(vendorDir, "react-dom.production.min.js"), "utf8");
    const bundleJsPath = path.join(systemRoot, "components", "bundle.js");
    const bundleJs = existsSync(bundleJsPath) ? readFileSync(bundleJsPath, "utf8") : "";
    await page.addInitScript({ content: `${reactJs}\n${reactDomJs}\n${bundleJs}` });
    await routeOfflineFonts(page);
    await page.route("http://shots.local/**", (route) => {
      const rel = decodeURIComponent(new URL(route.request().url()).pathname).replace(/^\/+/, "");
      const file = path.resolve(systemRoot, rel);
      if (file !== systemRoot && !file.startsWith(systemRoot + path.sep)) return route.abort();
      if (!existsSync(file) || !statSync(file).isFile()) return route.abort();
      return route.fulfill({ path: file });
    });
    for (const name of componentNames()) {
      const html = readFileSync(path.join(systemRoot, "components", name, "preview.html"), "utf8");
      const ids = shotIds(html, name);
      await page.goto(`http://shots.local/components/${name}/preview.html`, {
        waitUntil: "load",
      });
      await page
        .waitForFunction(
          () => {
            const shots = [...document.querySelectorAll("[data-shot]")];
            return shots.length > 0 && shots.every((el) => el.children.length === 1);
          },
          { timeout: 10000 },
        )
        .catch(() => {});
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
      const found = await page.evaluate((probe) => {
        const declared = (el) => {
          const widths = [];
          const columns = [];
          const take = (rule) => {
            const width = rule.style.getPropertyValue("width");
            const grid = rule.style.getPropertyValue("grid-template-columns");
            if (width) widths.push(width);
            if (grid) columns.push(grid);
          };
          take(el);
          for (const sheet of document.styleSheets) {
            let rules = [];
            try {
              rules = [...sheet.cssRules];
            } catch {
              continue;
            }
            for (const rule of rules) {
              if (rule.type !== CSSRule.STYLE_RULE) continue;
              try {
                if (!el.matches(rule.selectorText)) continue;
              } catch {
                continue;
              }
              take(rule);
            }
          }
          return {
            percent: widths.some((value) => value.includes("%")),
            fr: columns.some((value) => value.includes("fr")),
          };
        };
        const rootOf = (el) =>
          el.tagName === "DIV" && el.attributes.length === 1 && el.children.length === 1
            ? el.firstElementChild
            : el;
        const shots = [...document.querySelectorAll("[data-shot]")];
        for (const el of shots) {
          const valid =
            el.tagName === "DIV" &&
            el.attributes.length === 1 &&
            el.children.length === 1 &&
            ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim() !== "");
          if (!valid) {
            throw new Error(`Invalid [data-shot="${el.getAttribute("data-shot")}"] wrapper DOM`);
          }
        }
        const read = () =>
          shots.map((el) => {
            const target = rootOf(el);
            const nodes = [target, ...target.querySelectorAll("*")];
            const spacers = nodes.filter((node) => parseFloat(getComputedStyle(node).flexGrow) > 0);
            return {
              id: el.getAttribute("data-shot"),
              width: Math.round(target.getBoundingClientRect().width),
              spacer: spacers.reduce(
                (max, node) => Math.max(max, node.getBoundingClientRect().width),
                0,
              ),
              kids: nodes.map((node) => Math.round(node.getBoundingClientRect().width)),
            };
          });
        document.body.style.width = "900px";
        const narrow = read();
        document.body.style.width = `${probe}px`;
        const wide = read();
        document.body.style.width = "";
        return shots.map((el, index) => ({
          id: el.getAttribute("data-shot"),
          html: el.outerHTML,
          narrow: narrow[index].width,
          wide: wide[index].width,
          spacer: wide[index].spacer - narrow[index].spacer > 8,
          child: wide[index].kids.some((value, kid) => value - narrow[index].kids[kid] > 24),
          ...declared(rootOf(el)),
        }));
      }, PROBE);
      const got = new Set(found.map((shot) => shot.id));
      for (const id of ids)
        if (!got.has(id)) throw new Error(`${name}: data-shot="${id}" не собрался`);
      const dir = path.join(shotsRoot, "components", name);
      mkdirSync(dir, { recursive: true });
      const files = new Set();
      for (const shot of found) {
        if (!ids.includes(shot.id)) continue;
        const width = fitWidth(name, shot.id, shot, slots);
        await page.evaluate(
          ({ markup, pad, width }) => {
            const inner = width ? `<div id="fit" style="width:${width}px">${markup}</div>` : markup;
            document.body.innerHTML = `<div id="stage" style="display:inline-block;width:max-content;padding:${pad}px;background:var(--bg)">${inner}</div>`;
            const stage = document.getElementById("stage");
            const shotWrap = stage?.querySelector("[data-shot]");
            if (shotWrap) {
              shotWrap.style.display = "flex";
              shotWrap.style.flexDirection = "column";
            }
            document.body.style.margin = "0";
            document.body.style.padding = "0";
            document.body.style.background = "var(--bg)";
          },
          { markup: shot.html, pad: PAD, width },
        );
        await page.evaluate(ensureDesignFonts);
        await page.evaluate(async () => {
          const stage = document.getElementById("stage");
          if (stage) {
            stage.style.display = "none";
            stage.offsetHeight;
            stage.style.display = "inline-block";
            for (const ta of stage.querySelectorAll(
              "textarea.ask-input, textarea.ainp, textarea.alt",
            )) {
              ta.style.height = "auto";
              ta.style.height = `${ta.scrollHeight}px`;
            }
            const focusable = stage.querySelectorAll("input.is-focus, textarea.is-focus");
            if (focusable.length === 1) {
              const target = focusable[0];
              target.focus();
              if (typeof target.setSelectionRange === "function") {
                target.setSelectionRange(0, 0);
              }
            }
          }
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
        const gaps = await page.evaluate((pad) => {
          const stage = document.getElementById("stage");
          const target = stage?.querySelector("[data-shot]")?.firstElementChild;
          if (!stage || !target) return { error: "Missing #stage or [data-shot] target" };
          const sRect = stage.getBoundingClientRect();
          const tRect = target.getBoundingClientRect();
          const leftGap = Math.round(tRect.left - sRect.left);
          const rightGap = Math.round(sRect.right - tRect.right);
          const topGap = Math.round(tRect.top - sRect.top);
          const bottomGap = Math.round(sRect.bottom - tRect.bottom);
          if (
            Math.abs(leftGap - pad) > 2 ||
            Math.abs(rightGap - pad) > 2 ||
            Math.abs(topGap - pad) > 2 ||
            Math.abs(bottomGap - pad) > 2
          ) {
            return {
              error: `left=${leftGap} right=${rightGap} top=${topGap} bottom=${bottomGap} (expected ${pad})`,
            };
          }
          return null;
        }, PAD);
        if (gaps?.error) {
          centeringErrors.push(`${name}/${shot.id}: ${gaps.error}`);
        }
        await page.locator("#stage").screenshot({
          path: path.join(dir, `${shot.id}.png`),
          animations: "disabled",
          caret: "hide",
          scale: "css",
        });
        files.add(`${shot.id}.png`);
        console.log(`components/${name}/${shot.id}.png${width ? ` ${width}` : ""}`);
      }
      for (const file of readdirSync(dir))
        if (!files.has(file)) rmSync(path.join(dir, file), { force: true });
      written.add(name);
    }
  } finally {
    await page.close();
  }
  if (centeringErrors.length) {
    throw new Error(`Centering assertion failed:\n${centeringErrors.join("\n")}`);
  }
  const dir = path.join(shotsRoot, "components");
  if (existsSync(dir)) {
    for (const name of readdirSync(dir))
      if (!written.has(name)) rmSync(path.join(dir, name), { recursive: true, force: true });
  }
}

async function shootArtboards(browser) {
  const canvas = JSON.parse(readFileSync(path.join(root, "project", "canvas.json"), "utf8"));
  const url = serverUrl(path.join(root, ".artifact-server.json"));
  const boards = Object.entries(canvas.boards)
    .filter(([, board]) => board.is_interactive !== false && board.page !== "shared")
    .sort(([a], [b]) => a.localeCompare(b));
  const files = [];
  for (const [file, board] of boards) {
    const page = await browser.newPage({
      deviceScaleFactor: 1,
      locale: "ru-RU",
      reducedMotion: "reduce",
      timezoneId: "Europe/Moscow",
      viewport: { width: Math.max(1680, board.w + 80), height: Math.max(1100, board.h + 80) },
    });
    const shotPage = await browser.newPage({
      deviceScaleFactor: 1,
      locale: "ru-RU",
      reducedMotion: "reduce",
      timezoneId: "Europe/Moscow",
      viewport: { width: board.w, height: board.h },
    });
    try {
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
            if (document.readyState === "complete") {
              done();
            } else {
              window.addEventListener("load", done, { once: true });
            }
          }),
      );
      const snapshot = await frame.locator("html").evaluate((_el, fontsCss) => {
        const scrolls = [];
        for (const el of document.querySelectorAll("*")) {
          if ([...el.attributes].some((attr) => attr.name.startsWith("data-baoyu"))) {
            el.style.setProperty("display", "none", "important");
          }
          if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
            el.setAttribute("value", el.value);
          }
          if (el.scrollTop > 0) {
            el.setAttribute("data-shots-scroll", String(scrolls.length));
            scrolls.push(el.scrollTop);
          }
        }
        const clone = document.documentElement.cloneNode(true);
        for (const s of clone.querySelectorAll(
          'script, link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]',
        )) {
          s.remove();
        }
        if (!clone.querySelector("#__shots_freeze")) {
          const st = document.createElement("style");
          st.id = "__shots_freeze";
          st.textContent = `${fontsCss}\n*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }`;
          const head = clone.querySelector("head") || clone;
          head.prepend(st);
        }
        return { html: "<!doctype html>\n" + clone.outerHTML, scrolls };
      }, INLINE_FONTS_CSS);
      await routeOfflineFonts(shotPage);
      const boardUrl = new URL(`project/${file}`, url).href;
      await shotPage.route(boardUrl, (route) =>
        route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: snapshot.html,
        }),
      );
      await shotPage.goto(boardUrl, { waitUntil: "load" });
      await shotPage.evaluate(ensureDesignFonts);
      await shotPage.evaluate(() =>
        Promise.all([...document.images].map((img) => img.decode().catch(() => {}))),
      );
      await shotPage.evaluate(async (scrolls) => {
        document.documentElement.style.display = "none";
        document.documentElement.offsetHeight;
        document.documentElement.style.display = "";
        for (const el of document.querySelectorAll("[data-shots-scroll]")) {
          const idx = Number(el.getAttribute("data-shots-scroll"));
          if (!Number.isNaN(idx) && scrolls[idx] !== undefined) el.scrollTop = scrolls[idx];
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }, snapshot.scrolls);
      const png = await shotPage.locator("html").screenshot({
        animations: "disabled",
        caret: "hide",
        scale: "css",
      });
      const size = pngSize(png);
      if (size.width !== board.w || size.height !== board.h) {
        throw new Error(
          `${file}: кадр ${size.width}×${size.height}, в canvas.json ${board.w}×${board.h}`,
        );
      }
      files.push({ name: `${file.replace(/\.dc\.html$/, "")}.png`, png });
    } finally {
      await shotPage.close();
      await page.close();
    }
  }
  const dir = path.join(shotsRoot, "artboards");
  mkdirSync(dir, { recursive: true });
  const keep = new Set();
  for (const file of files) {
    writeFileSync(path.join(dir, file.name), file.png);
    keep.add(file.name);
    console.log(`artboards/${file.name}`);
  }
  for (const name of readdirSync(dir)) {
    if (!keep.has(name) && statSync(path.join(dir, name)).isFile())
      rmSync(path.join(dir, name), { force: true });
  }
}

const componentsOnly = process.argv.includes("--components-only");
const browser = await chromium.launch({
  args: ["--font-render-hinting=none", "--disable-lcd-text"],
});
try {
  await shootComponents(browser);
  if (!componentsOnly) {
    await shootArtboards(browser);
  }
} finally {
  await browser.close();
}
