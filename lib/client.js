window.__ModuleLoader__.load({id:"@local/hatch-dsh-theme-cyrene-reverie",factory(require){const module={exports:{}};const exports=module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react8 = __toESM(require("react"), 1);

// src/sidebar.tsx
var import_react3 = __toESM(require("react"), 1);

// src/sidebar-refraction.tsx
var import_react2 = __toESM(require("react"), 1);

// src/glass-refraction.tsx
var import_react = __toESM(require("react"), 1);
function supportsDesktopRefraction() {
  return Boolean(window.dshDesktopBoot) && CSS.supports("backdrop-filter", "url(#cyrene-lens)");
}
var displacementScale = 20;
function createDisplacementMap(width, height, radius) {
  const canvas = document.createElement("canvas");
  const mapWidth = Math.min(width, 1024);
  const mapHeight = Math.min(height, 1024);
  canvas.width = mapWidth;
  canvas.height = mapHeight;
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(mapWidth, mapHeight);
  const bevel = Math.min(8, height / 4);
  for (let y = 0; y < mapHeight; y++) {
    for (let x = 0; x < mapWidth; x++) {
      const dx = (x + 0.5) * width / mapWidth - width / 2;
      const dy = (y + 0.5) * height / mapHeight - height / 2;
      const qx = Math.abs(dx) - (width / 2 - radius);
      const qy = Math.abs(dy) - (height / 2 - radius);
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const depth = radius - corner - Math.min(Math.max(qx, qy), 0);
      const nx = corner ? Math.max(qx, 0) / corner : Number(qx > qy);
      const ny = corner ? Math.max(qy, 0) / corner : Number(qy >= qx);
      const bend = Math.pow(1 - Math.min(Math.max(depth / bevel, 0), 1), 1.5) * 8;
      const i = (y * mapWidth + x) * 4;
      image.data[i] = 128 - Math.sign(dx) * nx * bend * 255 / displacementScale;
      image.data[i + 1] = 128 - Math.sign(dy) * ny * bend * 255 / displacementScale;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}
function RefractionFilters({ marker, lenses, lensAttribute: lensAttribute3, blur, opacity, reflection }) {
  return /* @__PURE__ */ import_react.default.createElement("svg", { ref: marker, "aria-hidden": "true", width: "0", height: "0", style: { position: "absolute" } }, !!lenses.length && /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("defs", null, lenses.map((lens) => /* @__PURE__ */ import_react.default.createElement(
    "filter",
    {
      key: lens.id,
      id: lens.id,
      x: "0",
      y: "0",
      width: lens.width,
      height: lens.height,
      filterUnits: "userSpaceOnUse",
      colorInterpolationFilters: "sRGB"
    },
    /* @__PURE__ */ import_react.default.createElement("feImage", { href: lens.map, preserveAspectRatio: "none", x: "0", y: "0", width: lens.width, height: lens.height, result: "rim" }),
    /* @__PURE__ */ import_react.default.createElement("feDisplacementMap", { in: "SourceGraphic", in2: "rim", scale: displacementScale, xChannelSelector: "R", yChannelSelector: "G" })
  ))), /* @__PURE__ */ import_react.default.createElement("style", null, `
        @media (prefers-reduced-transparency: no-preference) and (prefers-contrast: no-preference) {
          ${lenses.map((lens) => `
            [${lensAttribute3}="${lens.id}"] {
              --cyr-glass-filter: url(#${lens.id}) blur(${blur}px);
              --cyr-glass-opacity: ${opacity}%;
              --cyr-glass-reflection: ${reflection}%;
            }
          `).join("")}
        }
      `)));
}

// src/sidebar-glass-selectors.ts
var updateButton = '[class$="_settingsArea"] [class*="_triggerRow"] > button[class$="_indicator"][aria-disabled]';
var sidebarStart = 'button[class$="_newSession"][aria-label]:has([class*="_newSessionLabel"])';
var sidebarNav = 'nav[class$="_panelList"]';
var sidebarEntry = `${sidebarNav} > [class*="_panelEntry"]`;
var sidebarTrigger = `${sidebarNav} :is(button[class*="_panelRow"], button[class*="_panelActive"]):not(${sidebarEntry} *)`;
var sidebarSettings = '[data-slot="sidebar.settings"] button[class*="_trigger"]:not(:disabled, [aria-disabled="true"])';
var footerSlot = '[data-slot="sidebar.footer.action"]';
var sidebarFooter = `${footerSlot} :is(button, a[href], [role="button"]):not(:disabled, [aria-disabled="true"], ${footerSlot} :is([role="menu"], [role="dialog"]) *)`;
var workspaceAction = ':is([data-sidebar-workspace-header], [class*="_sectionHeader"]:has(> [class*="_searchSlot"])) button';
var sidebarControls = `:is(${sidebarTrigger}, ${sidebarSettings}, ${workspaceAction}):not(:disabled, [aria-disabled="true"])`;
var sidebarListRow = ':is([data-row-key^="workspace:"], [data-row-key^="session:"][aria-selected="false"])';

// src/sidebar-refraction.tsx
var targets = [sidebarStart, sidebarEntry, sidebarControls, sidebarFooter, sidebarListRow, updateButton].join(", ");
var lensAttribute = "data-cyrene-sidebar-lens";
function SidebarRefraction() {
  const marker = (0, import_react2.useRef)(null);
  const id = `cyrene-sidebar-lens-${(0, import_react2.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [lenses, setLenses] = (0, import_react2.useState)([]);
  (0, import_react2.useEffect)(() => {
    if (!supportsDesktopRefraction()) return;
    const root = marker.current?.closest('[data-slot="sidebar"]');
    if (!(root instanceof HTMLElement)) return;
    const sidebar = root;
    const observed = /* @__PURE__ */ new Set();
    let hoveredRow = null;
    let active = /* @__PURE__ */ new Map();
    const resize = new ResizeObserver(updateLenses);
    function updateLenses() {
      const next = /* @__PURE__ */ new Map();
      for (const button of observed) {
        const bounds = button.getBoundingClientRect();
        const width = Math.round(bounds.width);
        const height = Math.round(bounds.height);
        if (!width || !height) {
          button.removeAttribute(lensAttribute);
          continue;
        }
        const radius = Math.round(Math.min(parseFloat(getComputedStyle(button).borderTopLeftRadius) || 10, height / 2));
        const key2 = `${id}-${width}-${height}-${radius}`;
        let lens = next.get(key2) ?? active.get(key2);
        if (!lens) {
          const map = createDisplacementMap(width, height, radius);
          if (!map) continue;
          lens = { id: key2, map, width, height };
        }
        next.set(key2, lens);
        if (button.getAttribute(lensAttribute) !== key2) button.setAttribute(lensAttribute, key2);
      }
      if (next.size !== active.size || [...next.keys()].some((key2) => !active.has(key2))) {
        setLenses([...next.values()]);
      }
      active = next;
    }
    function syncButtons() {
      const buttons = new Set(Array.from(sidebar.querySelectorAll(targets)));
      if (hoveredRow?.matches(sidebarListRow) && sidebar.contains(hoveredRow)) buttons.add(hoveredRow);
      for (const button of observed) {
        if (buttons.has(button)) continue;
        resize.unobserve(button);
        button.removeAttribute(lensAttribute);
        observed.delete(button);
      }
      for (const button of buttons) {
        if (observed.has(button)) continue;
        resize.observe(button);
        observed.add(button);
      }
      updateLenses();
    }
    function trackRow(target) {
      const next = target instanceof Element ? target.closest(sidebarListRow) : null;
      if (next === hoveredRow) return;
      hoveredRow = next;
      syncButtons();
    }
    const onPointerOver = (event) => trackRow(event.target);
    const onPointerOut = (event) => trackRow(event.relatedTarget);
    sidebar.addEventListener("pointerover", onPointerOver);
    sidebar.addEventListener("pointerout", onPointerOut);
    const mutations = new MutationObserver((records) => {
      if (records.some((record) => !marker.current?.contains(record.target))) syncButtons();
    });
    mutations.observe(sidebar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "disabled", "aria-disabled", "aria-selected", "data-row-key", "href", "role"]
    });
    syncButtons();
    return () => {
      sidebar.removeEventListener("pointerover", onPointerOver);
      sidebar.removeEventListener("pointerout", onPointerOut);
      mutations.disconnect();
      resize.disconnect();
      observed.forEach((button) => button.removeAttribute(lensAttribute));
    };
  }, [id]);
  return /* @__PURE__ */ import_react2.default.createElement(RefractionFilters, { marker, lenses, lensAttribute, blur: 1, opacity: 17, reflection: 19 });
}

// src/glass-surface.ts
function glassSurface(selector, { compact = false, overrideBackground = false } = {}) {
  const blur = compact ? "6px" : "10px";
  const opacity = compact ? "28%" : "56%";
  const shadow = compact ? "0 1px 4px" : "0 4px 16px";
  const priority = overrideBackground ? " !important" : "";
  return `
${selector} {
  background:
    radial-gradient(ellipse 72px 22px at top left,
      color-mix(in srgb, var(--cyr-glass-light) var(--cyr-glass-reflection, 12%), transparent), transparent),
    radial-gradient(ellipse 60px 18px at bottom right,
      color-mix(in srgb, var(--cyr-glass-light) 6%, transparent), transparent),
    color-mix(in srgb, var(--cyr-glass-fill) var(--cyr-glass-opacity, ${opacity}), transparent)${priority};
  border-color: transparent;
  -webkit-backdrop-filter: var(--cyr-glass-filter, blur(${blur}));
  backdrop-filter: var(--cyr-glass-filter, blur(${blur}));
  box-shadow: ${shadow} rgb(24 20 32 / 15%),
    inset 0 0 0 1px color-mix(in srgb, var(--cyr-glass-light) 14%, transparent);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  ${selector} {
    background: var(--cyr-bubble-fallback)${priority};
    border-color: var(--cyr-bubble-edge);
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  ${selector} {
    background: var(--cyr-bubble-fallback)${priority};
    border-color: var(--cyr-bubble-edge);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
`;
}

// src/sidebar.tsx
var workspaceHeader = ':is([data-sidebar-workspace-header], [class*="_sectionHeader"]):has(> [class*="_sectionLabel"]):has(> [class*="_searchSlot"]):not(:has(> [class*="_searchSlot"] button[aria-expanded="true"]))';
var css = `
.cyr-sidebar-art{position:relative;z-index:1;width:100%;height:0;pointer-events:none}
.cyr-sidebar-art svg{display:block;pointer-events:none;user-select:none}
.cyr-sidebar-footer{position:absolute;right:4px;top:-10px;width:min(155px,58%);height:48px;opacity:.72}
body[data-ds-dark-theme] [class$="_sidebarCol"] {
  --cyr-sidebar-session-selected: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 91%, #E3DDFD);
}
body[data-ds-dark-theme] [class$="_sidebarCol"] [data-row-key^="session:"][aria-selected="true"] {
  background-color: var(--cyr-sidebar-session-selected);
}
@media (hover: hover) {
  body[data-ds-dark-theme] [class$="_sidebarCol"] ${sidebarListRow}:hover {
    background-color: hsl(from var(--cyr-sidebar-session-selected) h calc(s + 3) calc(l - 2.5));
  }
  @media (prefers-reduced-transparency: no-preference) and (prefers-contrast: no-preference) {
    ${glassSurface(`body [data-slot="sidebar"] ${sidebarListRow}[data-cyrene-sidebar-lens]:hover`, { compact: true })}
  }
}
`;
function createSidebarArt(headerUrl, footerUrl, backgrounds) {
  const backgroundCss = `
[class$="_frame"] > [class$="_sidebarCol"] {
  --cyr-sidebar-picture: url(${JSON.stringify(backgrounds.day)});
  --cyr-sidebar-scrim: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 68%, transparent);
  /* Replace the host's macOS vibrancy wash as well as the Web fill. */
  background:
    linear-gradient(var(--cyr-sidebar-scrim), var(--cyr-sidebar-scrim)),
    var(--cyr-sidebar-picture) center / cover no-repeat var(--dsw-specific-sidebar-fill) !important;
}
/* SidebarRoot paints an opaque fill in Web and already clears it on macOS. */
[class$="_sidebarCol"] > [data-slot="sidebar"] > :is([class$="_root"], [class*="_root "]) {
  background: transparent;
}
/* A solid-color scroll fade would leave a visible strip over the artwork. */
[class$="_sidebarCol"] > [data-slot="sidebar"] [class$="_scrollFade"] {
  display: none;
}
body[data-ds-dark-theme] [class$="_frame"] > [class$="_sidebarCol"] {
  --cyr-sidebar-picture: url(${JSON.stringify(backgrounds.night)});
  --cyr-sidebar-scrim: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 66%, transparent);
}
`;
  const headerCss = `
${workspaceHeader} > [class*="_sectionLabel"] { order: -2; }
${workspaceHeader} > [class*="_searchSlot"] { flex: 0 0 28px; }
${workspaceHeader}::after {
  content: "";
  order: -1;
  flex: 0 1 90px;
  min-width: 0;
  aspect-ratio: 1630 / 435;
  max-height: 24px;
  /* Preserve the crop of the original workspace leaf SVG viewBox. */
  background: url(${JSON.stringify(headerUrl)}) 48.28% 45.57% / 117.79% auto no-repeat;
  opacity: .68;
  pointer-events: none;
}
`;
  return function SidebarArt({ wide = true }) {
    return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("style", null, css + backgroundCss + headerCss), wide && /* @__PURE__ */ import_react3.default.createElement(SidebarRefraction, null), wide && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cyr-sidebar-art", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("svg", { className: "cyr-sidebar-footer", viewBox: "55 210 1560 490", preserveAspectRatio: "xMidYMid meet" }, /* @__PURE__ */ import_react3.default.createElement("image", { href: footerUrl, width: "1808", height: "870" }))));
  };
}

// src/composer-glow.ts
var composer = "[data-composer-card]:has(.cyr-wrap-tl)";
var composerGlowCss = `
${glassSurface(composer)}
${composer} {
  --cyr-glass-fill: var(--cyr-composer-bg);
  --cyr-glass-opacity: 88%;
  --cyr-glass-reflection: 9%;
  --cyr-bubble-fallback: var(--cyr-composer-bg);
  --cyr-bubble-edge: var(--cyr-composer-edge);
  transition: box-shadow 180ms ease;
}
${composer}:focus-within {
  box-shadow: 0 0 0 1px color-mix(in srgb, #FEBAE0 25%, transparent),
    0 0 16px color-mix(in srgb, #FEBAE0 12%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  ${composer} { transition: none; }
}
`;

// src/background.tsx
var import_react4 = __toESM(require("react"), 1);

// src/preferences.ts
var defaults = { enabled: true, contrast: 100, brightness: 100, blur: 0 };
function normalize(input) {
  const value = typeof input === "object" && input !== null ? input : {};
  const number = (key2, max) => typeof value[key2] === "number" && Number.isFinite(value[key2]) ? Math.max(0, Math.min(max, value[key2])) : defaults[key2];
  return { enabled: typeof value.enabled === "boolean" ? value.enabled : defaults.enabled, contrast: number("contrast", 200), brightness: number("brightness", 200), blur: number("blur", 40) };
}

// src/background.tsx
var h = import_react4.default.createElement;
var key = "cyrene-background-v1";
function database() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(key, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("images");
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function imageStorage(write = false, blob) {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("images", write ? "readwrite" : "readonly");
      const store = tx.objectStore("images");
      const request = write ? blob ? store.put(blob, "background") : store.delete("background") : store.get("background");
      let result;
      request.onsuccess = () => {
        result = request.result instanceof Blob ? request.result : void 0;
      };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
function createBackgroundComponents(defaultUrl) {
  let initial = defaults;
  try {
    initial = normalize(JSON.parse(localStorage.getItem(key) ?? "null"));
  } catch {
  }
  let state = { ...initial, url: defaultUrl, name: "\u6614\u6D9F \xB7 \u5B98\u65B9\u5BA3\u4F20\u56FE\uFF08\u53BB\u5B57\u7248\uFF09", error: "", busy: false };
  let generation = 0;
  const listeners = /* @__PURE__ */ new Set();
  const emit = () => listeners.forEach((fn) => fn());
  const subscribe = (fn) => {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  };
  const snapshot = () => state;
  function set(patch) {
    state = { ...state, ...normalize({ ...state, ...patch }) };
    try {
      localStorage.setItem(key, JSON.stringify(normalize(state)));
    } catch {
      state = { ...state, error: "\u65E0\u6CD5\u4FDD\u5B58\u8BBE\u7F6E\uFF0C\u5F53\u524D\u4FEE\u6539\u4EC5\u5728\u672C\u9875\u6709\u6548\u3002" };
    }
    emit();
  }
  function swap(url, name) {
    if (state.url.startsWith("blob:")) URL.revokeObjectURL(state.url);
    state = { ...state, url, name };
    emit();
  }
  function Background() {
    const s = (0, import_react4.useSyncExternalStore)(subscribe, snapshot);
    (0, import_react4.useEffect)(() => {
      let active = true;
      const version = generation;
      void imageStorage().then((blob) => {
        if (active && version === generation && blob) swap(URL.createObjectURL(blob), blob instanceof File ? blob.name : "\u672C\u5730\u56FE\u7247");
      }).catch(() => {
        if (active) {
          state = { ...state, error: "\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5B58\u50A8\uFF0C\u6682\u7528\u5185\u7F6E\u80CC\u666F\u3002" };
          emit();
        }
      });
      return () => {
        active = false;
        if (state.url.startsWith("blob:")) {
          URL.revokeObjectURL(state.url);
          state = { ...state, url: defaultUrl };
        }
      };
    }, []);
    const css4 = `[data-conversation-region="chat"]{isolation:isolate;overflow:clip}[data-conversation-region="chat"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:url(${JSON.stringify(s.url)});background-size:cover;background-position:center;filter:contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px);display:${s.enabled ? "block" : "none"}}[data-conversation-region="chat"]::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);display:${s.enabled ? "block" : "none"}}.cyr-theme{color:var(--dsw-alias-label-primary);display:grid;gap:20px;padding-top:8px}.cyr-theme h2{font-size:18px;margin:0}.cyr-theme label{display:grid;gap:8px;font-size:14px}.cyr-theme input[type=range]{width:100%;accent-color:var(--dsw-alias-brand-primary)}.cyr-theme button{font:inherit;color:inherit;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 12px;cursor:pointer}.cyr-theme small{color:var(--dsw-alias-label-secondary)}.cyr-theme-preview{height:160px;overflow:hidden;border-radius:12px;background:var(--dsw-alias-bg-base);position:relative}.cyr-theme-preview img{width:100%;height:100%;object-fit:cover}.cyr-theme-preview span{position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);font-size:16px}`;
    return h("style", null, css4);
  }
  function ThemeSettings() {
    const s = (0, import_react4.useSyncExternalStore)(subscribe, snapshot);
    const busy = s.busy;
    const setBusy = (busy2) => {
      state = { ...state, busy: busy2 };
      emit();
    };
    async function choose(file) {
      if (!file || state.busy) return;
      const id = ++generation;
      setBusy(true);
      state = { ...state, error: "" };
      emit();
      try {
        if (!["image/png", "image/jpeg", "image/webp", "image/avif", "image/gif"].includes(file.type)) throw Error("\u8BF7\u9009\u62E9 PNG\u3001JPEG\u3001WebP\u3001AVIF \u6216 GIF \u56FE\u7247\u3002");
        if (file.size > 20 * 1024 * 1024) throw Error("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 20 MB\u3002");
        const bitmap = await createImageBitmap(file);
        bitmap.close();
        await imageStorage(true, file);
        if (id === generation) swap(URL.createObjectURL(file), file.name);
      } catch (error) {
        if (id === generation) {
          state = { ...state, error: error instanceof Error ? error.message : "\u56FE\u7247\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002" };
          emit();
        }
      } finally {
        if (id === generation) setBusy(false);
      }
    }
    async function resetImage() {
      if (state.busy) return;
      const id = ++generation;
      setBusy(true);
      state = { ...state, error: "" };
      emit();
      try {
        await imageStorage(true);
        if (id === generation) swap(defaultUrl, "\u6614\u6D9F \xB7 \u5B98\u65B9\u5BA3\u4F20\u56FE\uFF08\u53BB\u5B57\u7248\uFF09");
      } catch {
        state = { ...state, error: "\u6062\u590D\u80CC\u666F\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002" };
        emit();
      } finally {
        if (id === generation) setBusy(false);
      }
    }
    const slider = (name, field, min, max, unit) => h("label", { key: field }, `${name}\u3000${s[field]}${unit}`, h("input", { type: "range", min, max, step: 1, value: s[field], onChange: (e) => set({ [field]: Number(e.target.value) }) }));
    return h(
      "section",
      { className: "cyr-theme" },
      h("h2", null, "\u4E3B\u9898"),
      h("label", null, h("span", null, h("input", { type: "checkbox", checked: s.enabled, onChange: (e) => set({ enabled: e.target.checked }) }), " \u663E\u793A\u4F1A\u8BDD\u80CC\u666F")),
      h("div", { className: "cyr-theme-preview" }, h("img", { src: s.url, alt: "\u80CC\u666F\u9884\u89C8", style: { filter: `contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px)` } }), h("span", null, "\u4F1A\u8BDD\u6587\u5B57\u9884\u89C8")),
      h("label", null, "\u80CC\u666F\u56FE\u7247", h("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/avif,image/gif", disabled: busy, onChange: (e) => {
        void choose(e.target.files?.[0]);
        e.target.value = "";
      } }), h("small", null, s.name)),
      h("button", { type: "button", disabled: busy, onClick: () => void resetImage() }, "\u6062\u590D\u5185\u7F6E\u80CC\u666F"),
      slider("\u5BF9\u6BD4\u5EA6", "contrast", 0, 200, "%"),
      slider("\u660E\u5EA6", "brightness", 0, 200, "%"),
      slider("\u9AD8\u65AF\u6A21\u7CCA", "blur", 0, 40, " px"),
      h("button", { type: "button", onClick: () => set(defaults) }, "\u91CD\u7F6E\u8C03\u8282"),
      h("small", null, "\u56FE\u7247\u548C\u8BBE\u7F6E\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"),
      s.error ? h("p", { role: "alert" }, s.error) : null
    );
  }
  return { Background, ThemeSettings };
}

// src/user-bubble.tsx
var import_react6 = __toESM(require("react"), 1);

// src/bubble-refraction.tsx
var import_react5 = __toESM(require("react"), 1);
var lensAttribute2 = "data-cyrene-bubble-lens";
function BubbleRefraction({ selector }) {
  const id = `cyrene-bubble-lens-${(0, import_react5.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [lenses, setLenses] = (0, import_react5.useState)([]);
  (0, import_react5.useEffect)(() => {
    if (!supportsDesktopRefraction()) return;
    const observed = /* @__PURE__ */ new Set();
    const visible2 = /* @__PURE__ */ new Set();
    let active = /* @__PURE__ */ new Map();
    let frame = 0;
    function refresh() {
      frame = 0;
      const next = /* @__PURE__ */ new Map();
      for (const bubble of visible2) {
        const { width: rawWidth, height: rawHeight } = bubble.getBoundingClientRect();
        const width = Math.round(rawWidth);
        const height = Math.round(rawHeight);
        if (!width || !height) {
          bubble.removeAttribute(lensAttribute2);
          continue;
        }
        const cornerRadius = parseFloat(getComputedStyle(bubble).borderTopLeftRadius) || 0;
        const radius = Math.round(Math.min(cornerRadius, width / 2, height / 2));
        const key2 = `${id}-${width}-${height}-${radius}`;
        let lens = next.get(key2) ?? active.get(key2);
        if (!lens) {
          const map = createDisplacementMap(width, height, radius);
          if (!map) continue;
          lens = { id: key2, map, width, height };
        }
        next.set(key2, lens);
        if (bubble.getAttribute(lensAttribute2) !== key2) bubble.setAttribute(lensAttribute2, key2);
      }
      if (next.size !== active.size || [...next.keys()].some((key2) => !active.has(key2))) {
        setLenses([...next.values()]);
      }
      active = next;
    }
    function scheduleRefresh() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }
    const resize = new ResizeObserver(scheduleRefresh);
    const intersections = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!observed.has(target)) continue;
        if (isIntersecting) {
          visible2.add(target);
          resize.observe(target);
        } else {
          forgetVisible(target);
        }
      }
      scheduleRefresh();
    });
    function forgetVisible(bubble) {
      visible2.delete(bubble);
      resize.unobserve(bubble);
      bubble.removeAttribute(lensAttribute2);
    }
    function syncBubbles() {
      const bubbles = new Set(Array.from(document.querySelectorAll(selector)));
      for (const bubble of observed) {
        if (bubbles.has(bubble)) continue;
        intersections.unobserve(bubble);
        forgetVisible(bubble);
        observed.delete(bubble);
      }
      for (const bubble of bubbles) {
        if (observed.has(bubble)) continue;
        intersections.observe(bubble);
        observed.add(bubble);
      }
      scheduleRefresh();
    }
    const relevant = (node) => node instanceof Element && (node.matches('[data-message-bubble], [data-conversation-region="chat"]') || node.querySelector("[data-message-bubble]"));
    const changes = new MutationObserver((records) => {
      if (records.some((record) => record.type === "attributes" || Array.from(record.addedNodes).some(relevant) || Array.from(record.removedNodes).some(relevant))) syncBubbles();
    });
    changes.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-message-bubble", "data-conversation-region"]
    });
    syncBubbles();
    return () => {
      changes.disconnect();
      resize.disconnect();
      intersections.disconnect();
      cancelAnimationFrame(frame);
      observed.forEach((bubble) => bubble.removeAttribute(lensAttribute2));
    };
  }, [id, selector]);
  return /* @__PURE__ */ import_react5.default.createElement(RefractionFilters, { lenses, lensAttribute: lensAttribute2, blur: 2, opacity: 48, reflection: 14 });
}

// src/user-bubble.tsx
var chat = '[data-conversation-region="chat"]';
var userBubble = `${chat} [data-message-bubble]`;
var thinkingHeader = `${chat} [data-variant="think"][data-expanded] > [data-open] > [data-disclosure-header]`;
var compactionToggle = `${chat} button:has([data-compaction-disclosure])`;
var openCompaction = `${compactionToggle}[aria-expanded="true"]`;
var hoveredCompaction = `${compactionToggle}[aria-expanded]:hover`;
var turnActions = `${chat} [data-turn-tail] [data-clock="end"]`;
var turnAction = `${turnActions} > button:not(:disabled, [data-unavailable])`;
var turnUsage = `${turnActions} > [class$="_endInfo"] button[aria-haspopup="dialog"]`;
var previewBadge = `${chat} [class$="_titleGroup"] > [class$="_previewBadge"]`;
var heroRow = `${chat} [class$="_heroWorkspaceRow"]`;
var heroMenu = 'button[aria-haspopup="menu"]:not(:disabled)';
var heroControl = `${heroRow} :is(${heroMenu}, button:is([data-forge-current-branch], [data-forge-base-branch]), [data-forge-worktree] label:not([data-disabled]))`;
function createUserBubbleStyle(rose, ribbon) {
  const css4 = `
${thinkingHeader},
${compactionToggle} {
  --cyr-glass-reflection: 7%;
}
${glassSurface(`${userBubble},
${thinkingHeader},
${openCompaction}`)}
${glassSurface(`${previewBadge},
${turnUsage}[aria-expanded="true"]`, { compact: true })}
${glassSurface(`${heroRow} ${heroMenu}[aria-expanded="true"]`, { compact: true, overrideBackground: true })}
${glassSurface(updateButton, { compact: true })}
${glassSurface(`${sidebarStart},
${sidebarEntry}:has(> button[aria-current="page"], :focus-visible),
${sidebarControls}:is([aria-current="page"], [aria-expanded="true"])`, { compact: true })}
${glassSurface(`${sidebarFooter}:is([aria-current="page"], [aria-expanded="true"])`, { compact: true, overrideBackground: true })}
${updateButton} {
  --cyr-glass-fill: #4D96AD;
  --cyr-glass-opacity: 24%;
  --cyr-glass-light: #C4EBFF;
  --cyr-bubble-fallback: #D3F1FE;
  --cyr-bubble-edge: #34667B;
  color: #2C4E63;
  position: relative;
  z-index: 2;
}
body[data-ds-dark-theme] ${updateButton} {
  --cyr-bubble-fallback: #203344;
  --cyr-bubble-edge: #4D96AD;
  color: #AEE4FE;
}
@media (hover: hover) {
  ${glassSurface(`${sidebarStart}:hover,
${sidebarEntry}:hover,
${sidebarControls}:hover`, { compact: true })}
  ${glassSurface(`${sidebarFooter}:hover`, { compact: true, overrideBackground: true })}
  ${updateButton}[aria-disabled="false"]:hover {
    --cyr-glass-fill: #9DDBFD;
  }
  ${glassSurface(`${turnAction}:hover,
${turnUsage}:hover`, { compact: true })}
  ${glassSurface(`${heroControl}:hover`, { compact: true, overrideBackground: true })}
  ${glassSurface(hoveredCompaction)}
  ${hoveredCompaction} {
    border-radius: 10px;
  }
}
${thinkingHeader},
${openCompaction} {
  border-radius: 10px;
}
${userBubble} {
  position: relative;
  isolation: isolate;
  overflow: visible;
  padding: 14px 24px 14px 32px;
  border-radius: 22px;
  color: var(--dsw-alias-label-primary);
  border-width: 1px;
  border-style: solid;
  margin-block: 16px 18px;
}
[data-conversation-region="chat"] [data-message-bubble]::before,
[data-conversation-region="chat"] [data-message-bubble]::after {
  content: '';
  position: absolute;
  pointer-events: none;
  user-select: none;
  background-repeat: no-repeat;
  opacity: .78;
}
[data-conversation-region="chat"] [data-message-bubble]::before {
  width: 64px;
  height: 64px;
  top: -36px;
  left: -36px;
  background-image: url(${JSON.stringify(rose)});
  background-position: center;
  background-size: contain;
  filter: brightness(.80) saturate(.86);
}
[data-conversation-region="chat"] [data-message-bubble]::after {
  /* Threshold on this bubble's own width. No text-length heuristic or DOM observer.
   * The 190px image extends 12px beyond the right edge, so it needs 178px
   * inside the bubble. Below that the decoration has zero width; above it
   * a fixed 190x65 image
   * appears. The subpixel transition spans only 0.19 CSS pixels.
   * A fixed background size keeps the image proportional even at that threshold.
   */
  width: clamp(0px, calc((100% - 178px) * 1000), 190px);
  height: 65px;
  right: -12px;
  bottom: -31px;
  background-image: url(${JSON.stringify(ribbon)});
  background-size: 190px auto;
  background-position: right bottom;
  filter: brightness(.80) saturate(.86);
}
@media (max-width: 600px) {
  [data-conversation-region="chat"] [data-message-bubble] {
    padding: 12px 20px 12px 28px;
    margin-block: 12px 16px;
  }
  [data-conversation-region="chat"] [data-message-bubble]::before {
    width: 48px;
    height: 48px;
    top: -27px;
    left: -25px;
  }
}
`;
  return function UserBubbleStyle() {
    return /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("style", { "data-cyrene-user-bubbles": "" }, css4), /* @__PURE__ */ import_react6.default.createElement(BubbleRefraction, { selector: userBubble }));
  };
}

// src/work-particles.tsx
var import_react7 = __toESM(require("react"), 1);
var running = "[data-chat-running]:not([data-holding])";
var thinking = '[data-variant="think"]';
var bashRow = '[data-sample="bash"]';
var tools = `[data-tool], ${bashRow}`;
var contextNotice = '[data-chat-flow-kind="context"]';
var workNotices = `${tools}, ${contextNotice}`;
var workRows = `${thinking}, ${workNotices}`;
var rowHeader = "[data-disclosure-header] > [data-disclosure-row]";
var reasoningPreview = `${rowHeader} [data-shimmer-decoration] + span, ${rowHeader} [data-streaming="true"]`;
var activeShimmer = '[data-shimmer="true"]';
var boundaries = `[data-chat-flow], [data-chat-running], [data-chat-flow-key], [data-chat-group-part="response"], ${workRows}, ${activeShimmer}`;
var maxParticles = 24;
var maxThinkingParticles = 8;
var maxParticlesPerTool = 8;
var toolParticleSpacing = 86;
var workRevealWindow = 450;
var shimmerInterval = 400;
var shimmerParticleCeiling = 16;
var colors = ["#EBBEFD", "#FDA9D8", "#FEBAE0"];
var css2 = `
[data-cyr-work-layer] {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: clip;
  pointer-events: none;
  user-select: none;
}
[data-cyr-tool-burst] {
  position: absolute;
  top: 0;
  left: 0;
}
[data-cyr-work-layer] i {
  position: absolute;
  width: var(--cyr-size);
  height: var(--cyr-size);
  border-radius: 50%;
  background: radial-gradient(circle, var(--cyr-color) 0%, color-mix(in srgb, var(--cyr-color) 45%, transparent) 30%, transparent 71%);
  animation: cyr-work-rise var(--cyr-life) linear both,
             cyr-work-twinkle var(--cyr-life) ease-in-out both;
}
@keyframes cyr-work-rise {
  from { transform: translate(-50%, -50%); }
  to { transform: translate(calc(-50% + var(--cyr-dx)), calc(-50% - var(--cyr-rise))); }
}
@keyframes cyr-work-twinkle {
  0% { opacity: .14; }
  19% { opacity: .77; }
  40% { opacity: .33; }
  57% { opacity: .64; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  [data-cyr-work-layer] { display: none; }
}
`;
function visible(element) {
  return !!element?.checkVisibility({ visibilityProperty: true });
}
function* currentWorkSeats(region) {
  const status = region.querySelector(running);
  if (!visible(status)) return;
  let turn = null;
  for (let seat = status.previousElementSibling; seat; seat = seat.previousElementSibling) {
    const seatTurn = seat.getAttribute("data-chat-turn");
    if (seatTurn === null) continue;
    turn ??= seatTurn;
    if (seatTurn !== turn || seat.matches('[data-chat-group-part="response"]')) return;
    yield seat;
  }
}
function visibleToolHeader(header, seat) {
  if (visible(header)) return header;
  const groupTitle = seat.querySelector(':scope > div > button[data-process-activity][aria-expanded="false"]');
  return visible(groupTitle) ? groupTitle : null;
}
function newTextRects(stream, previous, text) {
  let start = 0;
  while (start < previous.length && start < text.length && previous[start] === text[start]) start++;
  let end = text.length;
  let oldEnd = previous.length;
  while (end > start && oldEnd > start && text[end - 1] === previous[oldEnd - 1]) {
    end--;
    oldEnd--;
  }
  if (start === end || !text.slice(start, end).trim()) return [];
  const walker = document.createTreeWalker(stream, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let offset = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const length = node.textContent?.length ?? 0;
    if (offset <= start && start < offset + length) range.setStart(node, start - offset);
    if (offset < end && end <= offset + length) {
      range.setEnd(node, end - offset);
      break;
    }
    offset += length;
  }
  return Array.from(range.getClientRects());
}
function intersect(a, b) {
  return {
    left: Math.max(a.left, b.left),
    right: Math.min(a.right, b.right),
    top: Math.max(a.top, b.top),
    bottom: Math.min(a.bottom, b.bottom)
  };
}
function toolTextRects(header, bounds, start) {
  const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const rects = [];
  let offset = 0;
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    const content = text.textContent ?? "";
    const localStart = Math.max(0, start - offset);
    offset += content.length;
    if (!content.slice(localStart).trim()) continue;
    const parent = text.parentElement;
    if (!parent || parent.closest('[aria-hidden="true"], [inert]') || !visible(parent)) continue;
    const parentBounds = intersect(bounds, parent.getBoundingClientRect());
    range.setStart(text, localStart);
    range.setEnd(text, content.length);
    for (const rect of Array.from(range.getClientRects())) {
      const visibleText = intersect(parentBounds, rect);
      if (visibleText.right - visibleText.left > 1 && visibleText.bottom - visibleText.top > 1) rects.push(visibleText);
    }
  }
  return rects;
}
function WorkParticles() {
  const style = (0, import_react7.useRef)(null);
  (0, import_react7.useEffect)(() => {
    const owner = style.current?.closest('[data-conversation-region="chat"]');
    if (!owner) return;
    const region = owner;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layer = document.createElement("div");
    layer.setAttribute("data-cyr-work-layer", "");
    layer.setAttribute("aria-hidden", "true");
    region.append(layer);
    let scheduled;
    let shimmerTimer;
    let shimmerCursor = 0;
    let session = region.getAttribute("data-conversation-session");
    let toolAppearances = /* @__PURE__ */ new WeakMap();
    let pendingUntil = 0;
    let streams = /* @__PURE__ */ new WeakMap();
    let liveReasoningRows = /* @__PURE__ */ new Set();
    let thinkingParticles = 0;
    let particleCount = 0;
    const bursts = /* @__PURE__ */ new Map();
    function clearParticles() {
      layer.replaceChildren();
      bursts.clear();
      thinkingParticles = 0;
      particleCount = 0;
    }
    function emit(x, y, target) {
      const dot = document.createElement("i");
      const life = 1450 + Math.random() * 650;
      const size = 5 + Math.random() * 5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      dot.style.cssText = `left:${x}px;top:${y}px;--cyr-dx:${Math.random() * 12 - 6}px;--cyr-rise:${12 + Math.random() * 11}px;--cyr-size:${size}px;--cyr-life:${life}ms;--cyr-color:${color}`;
      particleCount++;
      if (target === layer) thinkingParticles++;
      const retire = (event) => {
        if (event.animationName !== "cyr-work-twinkle" || !layer.contains(dot)) return;
        particleCount--;
        if (target === layer) thinkingParticles--;
        if (pendingUntil > performance.now()) schedule();
        dot.remove();
        if (target !== layer && target.childElementCount === 0) {
          bursts.delete(target);
          target.remove();
        }
      };
      dot.addEventListener("animationend", retire);
      dot.addEventListener("animationcancel", retire);
      target.append(dot);
    }
    function update(seed = false, shimmerTick = false) {
      const nextSession = region.getAttribute("data-conversation-session");
      if (session !== nextSession) {
        session = nextSession;
        toolAppearances = /* @__PURE__ */ new WeakMap();
        streams = /* @__PURE__ */ new WeakMap();
        seed = true;
        liveReasoningRows.clear();
        shimmerCursor = 0;
        clearParticles();
      }
      const muted = document.hidden || motion.matches;
      if (muted) clearParticles();
      const shimmers = muted ? [] : Array.from(region.querySelectorAll(activeShimmer)).filter((root) => !root.closest("[inert]") && visible(root) && visible(root.querySelector(':scope > [inert][aria-hidden="true"]')));
      if (shimmers.length === 0 || seed) {
        window.clearTimeout(shimmerTimer);
        shimmerTimer = void 0;
      }
      if (shimmers.length > 0 && shimmerTimer === void 0) {
        shimmerTimer = window.setTimeout(() => {
          shimmerTimer = void 0;
          update(false, true);
        }, shimmerInterval);
      }
      pendingUntil = 0;
      const now = performance.now();
      const seats = Array.from(currentWorkSeats(region));
      const reasoningRows = new Set(Array.from(liveReasoningRows).filter((row) => row.isConnected && row.matches('[data-state="ok"]:not([data-expanded])')));
      liveReasoningRows = /* @__PURE__ */ new Set();
      for (const seat of seats) {
        for (const row of Array.from(seat.querySelectorAll(thinking))) {
          reasoningRows.add(row);
          if (row.matches('[data-state="running"]')) liveReasoningRows.add(row);
        }
      }
      if (seats.length === 0 && reasoningRows.size === 0 && bursts.size === 0 && !shimmerTick) return;
      const origin = layer.getBoundingClientRect();
      const composer2 = style.current?.closest("[data-composer-seat]");
      const viewport = {
        left: origin.left,
        right: origin.right,
        top: origin.top,
        bottom: Math.min(origin.bottom, composer2?.getBoundingClientRect().top ?? Infinity)
      };
      function clip(element, rect) {
        const group = element.closest("[data-step-process-body]");
        const scroller = element.closest("[data-conversation-scroll]");
        let bounds = intersect(viewport, rect);
        if (scroller) bounds = intersect(bounds, scroller.getBoundingClientRect());
        if (group) bounds = intersect(bounds, group.getBoundingClientRect());
        return bounds;
      }
      function positionBurst(burst, header, rect) {
        const bounds = clip(header, rect);
        burst.style.visibility = bounds.top < bounds.bottom && bounds.left < bounds.right ? "" : "hidden";
        burst.style.transform = `translate(${rect.left - origin.left}px, ${rect.top - origin.top}px)`;
      }
      for (const [burst, header] of bursts) {
        if (header.isConnected && visible(header)) positionBurst(burst, header, header.getBoundingClientRect());
      }
      function emitBurst(header, row, rects, textWidth, count) {
        const burst = document.createElement("span");
        burst.setAttribute("data-cyr-tool-burst", "");
        positionBurst(burst, header, row);
        for (let i = 0; i < count; i++) {
          let offset = Math.random() * textWidth;
          for (const rect of rects) {
            const width = rect.right - rect.left;
            if (offset < width) {
              emit(rect.left + offset - row.left, rect.top - row.top - (4 + Math.random() * 10), burst);
              break;
            }
            offset -= width;
          }
        }
        bursts.set(burst, header);
        layer.append(burst);
      }
      function isPending(appearance) {
        if (seed || muted || now >= appearance.seenAt + workRevealWindow) appearance.consumed = true;
        if (appearance.consumed) return false;
        pendingUntil = Math.max(pendingUntil, appearance.seenAt + workRevealWindow);
        return true;
      }
      for (const row of reasoningRows) {
        const expanded = row.hasAttribute("data-expanded");
        if (expanded && !liveReasoningRows.has(row)) continue;
        const element = row.querySelector(expanded ? '[data-markdown-variant="compact"]' : reasoningPreview);
        const text = element?.textContent ?? "";
        const previous = streams.get(row);
        const snapshot = { expanded, text };
        streams.set(row, snapshot);
        if (seed || muted || !visible(element) || previous && previous.expanded !== expanded) continue;
        const pending = text !== previous?.text ? {
          previousText: previous?.pending?.previousText ?? previous?.text ?? "",
          seenAt: now,
          consumed: false
        } : previous?.pending;
        if (!pending || !isPending(pending)) continue;
        snapshot.pending = pending;
        if (thinkingParticles >= maxThinkingParticles || particleCount >= maxParticles) continue;
        const textBounds = clip(element, element.getBoundingClientRect());
        const rects = newTextRects(element, pending.previousText, text).map((rect) => intersect(textBounds, rect)).filter((rect) => rect.left < rect.right && rect.top < rect.bottom).slice(-3);
        for (const { left, right, top } of rects) {
          if (thinkingParticles >= maxThinkingParticles || particleCount >= maxParticles) break;
          emit((left + right) / 2 - origin.left, top - origin.top, layer);
          snapshot.pending = void 0;
        }
      }
      const headers = /* @__PURE__ */ new Map();
      for (const seat of seats) {
        const rows = seat.matches(contextNotice) ? [seat] : Array.from(seat.querySelectorAll(workNotices));
        for (const row of rows) {
          const call = row.closest("[data-chat-call-id]") ?? row;
          let state = toolAppearances.get(call);
          if (!state) {
            state = { row: { seenAt: now, consumed: false } };
            toolAppearances.set(call, state);
          }
          const header = row.matches(bashRow) ? row : row.querySelector(rowHeader) ?? row;
          const description = row.matches(tools) ? header.querySelector('[data-shimmer-decoration] + :not([aria-hidden="true"])') : null;
          const text = description?.textContent ?? "";
          const previous = state.description;
          if (text.trim() && text !== previous?.text) {
            const before = previous?.text ?? "";
            state.description = {
              text,
              start: previous && !previous.consumed ? previous.start : before.length,
              seenAt: now,
              consumed: !text.startsWith(before)
            };
          }
          const rowPending = isPending(state.row);
          const descriptionPending = state.description && isPending(state.description);
          const anchor = rowPending ? visibleToolHeader(header, seat) : header;
          const textRoot = rowPending ? anchor : descriptionPending && text.trim() && visible(header) ? description : null;
          if (!anchor || !textRoot) continue;
          const start = rowPending ? 0 : state.description?.start ?? 0;
          const entry = headers.get(anchor) ?? { textRoot, start, appearances: [] };
          if (rowPending) entry.appearances.push(state.row);
          if (descriptionPending && state.description && text.trim()) entry.appearances.push(state.description);
          headers.set(anchor, entry);
        }
      }
      const visibleTools = [];
      for (const [header, { textRoot, start, appearances }] of headers) {
        const row = header.getBoundingClientRect();
        const rects = toolTextRects(textRoot, clip(header, row), start);
        if (rects.length === 0) continue;
        const textWidth = rects.reduce((sum, rect) => sum + rect.right - rect.left, 0);
        visibleTools.push({ header, appearances, row, rects, textWidth });
      }
      for (const [index, { header, appearances, row, rects, textWidth }] of visibleTools.entries()) {
        const remaining = maxParticles - particleCount;
        if (remaining === 0) break;
        const rowsLeft = visibleTools.length - index;
        const desired = Math.min(maxParticlesPerTool, Math.ceil(textWidth / toolParticleSpacing));
        const count = Math.min(desired, Math.max(1, remaining - rowsLeft + 1));
        for (const appearance of appearances) appearance.consumed = true;
        emitBurst(header, row, rects, textWidth, count);
      }
      if (!shimmerTick || seed || shimmers.length === 0) return;
      let budget = Math.min(4, shimmerParticleCeiling - particleCount);
      for (let visited = 0; visited < shimmers.length && budget > 0; visited++) {
        shimmerCursor %= shimmers.length;
        const root = shimmers[shimmerCursor++];
        const base = root.firstElementChild;
        if (!base) continue;
        const row = root.getBoundingClientRect();
        const bounds = clip(root, row);
        if (bounds.left >= bounds.right || bounds.top >= bounds.bottom) continue;
        const rects = toolTextRects(base, bounds, 0);
        const width = rects.reduce((sum, rect) => sum + rect.right - rect.left, 0);
        if (width === 0) continue;
        const count = Math.min(budget, 2, Math.ceil(width / toolParticleSpacing));
        emitBurst(root, row, rects, width, count);
        budget -= count;
      }
    }
    function schedule() {
      if (scheduled !== void 0) return;
      scheduled = window.requestAnimationFrame(() => {
        scheduled = void 0;
        update();
      });
    }
    const observer = new MutationObserver((records) => {
      const changed = records.some((record) => {
        if (layer.contains(record.target)) return false;
        if (record.type === "attributes") return true;
        const target = record.target instanceof Element ? record.target : record.target.parentElement;
        if (target?.closest(thinking)) return true;
        if (target?.closest(bashRow) || target?.closest(rowHeader)?.closest(tools)) return true;
        return Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some((node) => node instanceof Element && (node.matches(boundaries) || node.querySelector(boundaries)));
      });
      if (changed) schedule();
    });
    observer.observe(region, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "data-state",
        "data-streaming",
        "data-holding",
        "data-expanded",
        "data-conversation-session",
        "aria-expanded",
        "data-group-expanded-mode",
        "data-preview",
        "data-shimmer",
        "hidden"
      ]
    });
    const followScroll = () => {
      if (bursts.size > 0 || pendingUntil > performance.now()) schedule();
    };
    document.addEventListener("scroll", followScroll, { capture: true, passive: true });
    window.addEventListener("resize", followScroll);
    const updateVisibility = () => update(true);
    motion.addEventListener("change", updateVisibility);
    document.addEventListener("visibilitychange", updateVisibility);
    update(true);
    return () => {
      observer.disconnect();
      document.removeEventListener("scroll", followScroll, true);
      window.removeEventListener("resize", followScroll);
      motion.removeEventListener("change", updateVisibility);
      document.removeEventListener("visibilitychange", updateVisibility);
      if (scheduled !== void 0) window.cancelAnimationFrame(scheduled);
      window.clearTimeout(shimmerTimer);
      layer.remove();
    };
  }, []);
  return /* @__PURE__ */ import_react7.default.createElement("style", { ref: style }, css2);
}

// src/theme-tokens.ts
var accent = { light: "#934580", dark: "#FDA9D8" };
var hover = { light: "#7A386B", dark: "#FEBAE0" };
var tint = { light: "#FEE2F4", dark: "#542A4E" };
var themeTokens = {
  "--dsw-alias-bg-base": {
    light: "#FEF3FA",
    dark: "color-mix(in srgb, #2F293A 82%, black)"
  },
  "--dsw-alias-bg-layer-1": { light: "#F1EBFD", dark: "#2F293A" },
  "--dsw-alias-bg-layer-2": { light: "#F9DEFD", dark: "#38254A" },
  "--dsw-alias-bg-module-platform": { light: "#F1EBFD", dark: "#38254A" },
  "--dsw-alias-label-primary": { light: "#38254A", dark: "#FEF3FA" },
  "--dsw-alias-label-secondary": { light: "#513269", dark: "#E3DDFD" },
  "--dsw-alias-label-tertiary": { light: "#5D4D91", dark: "#C5BBFD" },
  "--dsw-alias-label-primary-foreground": { light: "#FEFCF6", dark: "#331F38" },
  "--dsw-alias-border-l1": { light: "#D3C9FD", dark: "#513269" },
  "--dsw-alias-border-l2": { light: "#E3DDFD", dark: "#38254A" },
  "--dsw-alias-border-l3": { light: "#C5BBFD", dark: "#693D63" },
  "--dsw-alias-interactive-bg-hover": { light: "#FEDFF1", dark: "#38254A" },
  "--dsw-alias-interactive-bg-active": { light: "#FECEEA", dark: "#542A4E" },
  "--dsw-alias-interactive-bg-hover-accent": tint,
  "--dsw-alias-brand-primary": accent,
  "--dsw-alias-brand-text": { light: "#7A386B", dark: "#FEDFF1" },
  "--dsw-alias-button-primary-fill": accent,
  "--dsw-alias-button-primary-hover": hover,
  "--dsw-alias-button-primary-dimmed": { light: "#E3DDFD", dark: "#693D63" },
  "--dsw-alias-link": { light: "#7A386B", dark: "#FEBAE0" },
  "--dsw-alias-label-deep-diving": accent,
  "--dsw-alias-label-deep-diving-shimmer": { light: "#542A4E", dark: "#FEDFF1" },
  "--dsw-alias-state-business-primary": accent,
  "--dsw-alias-state-business-tertiary": tint,
  "--dsw-alias-brand-primary-new-colorprimary-new-color": accent,
  "--dsw-alias-button-info-fill": accent,
  "--dsw-alias-button-info-hover": hover,
  "--dsw-alias-toast-action": accent,
  "--dsw-alias-trajectory-accent": accent,
  "--dsw-alias-chart-messages": accent,
  "--dsw-alias-label-primary-bluish": { light: "#542A4E", dark: "#FEF3FA" },
  "--dsw-alias-bg-document-selection": {
    light: "color-mix(in srgb, #934580 22%, transparent)",
    dark: "color-mix(in srgb, #FDA9D8 30%, transparent)"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": tint,
  "--dsw-specific-sidebar-fill": { light: "var(--dsw-static-neutral-bluish-50)", dark: "#2F293A" },
  // The macOS column uses these translucent layers over system vibrancy.
  "--dsw-specific-sidebar-tint": {
    light: "color-mix(in srgb, color-mix(in srgb, var(--dsw-specific-sidebar-fill) 97%, rgb(122 155 240)) 40%, transparent)",
    dark: "color-mix(in srgb, var(--dsw-specific-sidebar-fill) 76%, transparent)"
  },
  "--dsw-specific-sidebar-wash-top": { light: "rgb(122 155 240 / 10%)", dark: "rgb(93 77 145 / 8%)" },
  "--dsw-specific-sidebar-wash-top-clear": { light: "rgb(122 155 240 / 0%)", dark: "rgb(93 77 145 / 0%)" },
  "--dsw-specific-sidebar-wash-bottom": { light: "rgb(143 137 184 / 9%)", dark: "rgb(125 76 160 / 6%)" },
  "--dsw-specific-sidebar-wash-bottom-clear": { light: "rgb(143 137 184 / 0%)", dark: "rgb(125 76 160 / 0%)" },
  // File type icons use these tokens directly.
  "--dsw-static-deepseek-450": hover,
  "--dsw-static-deepseek-500": accent,
  "--cyr-composer-bg": { light: "#F1EBFD", dark: "#2F293A" },
  "--cyr-composer-edge": {
    light: "color-mix(in srgb, #5D4D91 28%, transparent)",
    dark: "color-mix(in srgb, #D3C9FD 32%, transparent)"
  },
  "--cyr-bubble-fallback": { light: "#FEDFF1", dark: "#38254A" },
  "--cyr-bubble-edge": {
    light: "color-mix(in srgb, #7D4CA0 38%, transparent)",
    dark: "color-mix(in srgb, #F4CFFD 42%, transparent)"
  },
  "--cyr-glass-fill": { light: "#F1EBFD", dark: "#2F293A" },
  "--cyr-glass-light": { light: "#FFFFFF", dark: "#E8E0F3" }
};

// src/client.tsx
var urls = { "crystal-flower": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/crystal-flower.d5fd89baf84c.png", "composer-wrap": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/composer-wrap-smooth-v8.png", "composer-wrap-br": "plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/composer-wrap-br-smooth-v8.png" };
for (const id of Object.keys(urls)) urls[id] = require.asset(urls[id]);
var h2 = import_react8.default.createElement;
var slots = [
  { name: "conversation.hero.options", order: 90 },
  { name: "conversation.input.overlay", order: 90 },
  { name: "conversation.input.right", order: 95 }
];
var css3 = '.cyr{box-sizing:border-box;max-width:100%;pointer-events:none}.cyr-hero{display:none;pointer-events:none;width:52px;height:32px}.cyr-hero svg{display:block;pointer-events:none}@supports(anchor-name:--cyrene-hero-title){span:has(>[data-slot="conversation.hero.brand.mark"])+span{anchor-name:--cyrene-hero-title}.cyr-hero{display:block;position:absolute;position-anchor:--cyrene-hero-title;left:anchor(right);top:anchor(center);margin-left:8px;transform:translateY(-50%);position-visibility:anchors-visible}}.cyr-wrap-tl{position:absolute;left:0;right:0;top:0;height:0;z-index:1;pointer-events:none}.cyr-wrap-tl img{position:absolute;display:block;left:-22px;top:-18px;width:148px;height:112px;object-fit:contain;opacity:.72;filter:brightness(.84) saturate(.86);pointer-events:none;user-select:none}.cyr-wrap-br{position:absolute;display:block;right:-14px;bottom:-24px;width:148px;height:112px;object-fit:contain;opacity:.72;filter:brightness(.84) saturate(.86);z-index:1;pointer-events:none;user-select:none}@media(max-width:600px){.cyr-wrap-tl img{left:-14px;top:-12px;width:96px;height:73px}.cyr-wrap-br{right:-9px;bottom:-16px;width:96px;height:73px}}';
var inject = ["slots", "theme"];
function apply(ctx) {
  const UserBubbleStyle = createUserBubbleStyle(require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/user-bubble-rose-smooth-v2.png"), require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/user-bubble-ribbon-smooth-v2.png"));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-user-bubbles", order: 5 }, UserBubbleStyle));
  const SidebarArt = createSidebarArt(
    require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/sidebar-workspace-leaf-v4.png"),
    require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/sidebar-footer-glow-v3.png"),
    {
      day: require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/cyrene-day-1254x3762.png"),
      night: require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/cyrene-night-1254x3762.png")
    }
  );
  ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({ name: "sidebar.footer.action", id: "cyrene-sidebar-art", order: 90 }, SidebarArt));
  const { Background, ThemeSettings } = createBackgroundComponents(require.asset("plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/conversation-background.v1.png"));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-background", order: 0 }, Background));
  ctx.slots.inject("settings.section", () => ctx.slots.register({ name: "settings.section", id: "cyrene-theme", order: 25, label: "\u4E3B\u9898" }, ThemeSettings));
  ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register({ name: "conversation.input.overlay", id: "cyrene-work-particles", order: 85 }, WorkParticles));
  ctx.effect(() => ctx.theme.overrideTokens("cyrene-reverie", themeTokens));
  function TopLeftWrap() {
    return h2("div", { className: "cyr-wrap-tl", "aria-hidden": true }, h2("style", null, css3 + composerGlowCss), h2("img", { src: urls["composer-wrap"], alt: "", draggable: false }));
  }
  function BottomRightWrap() {
    return h2(import_react8.default.Fragment, null, h2("style", null, css3), h2("img", { className: "cyr-wrap-br", src: urls["composer-wrap-br"], alt: "", "aria-hidden": true, draggable: false }));
  }
  function HeroFlower() {
    return h2("div", { className: "cyr-hero", "aria-hidden": true }, h2("style", null, css3), h2("svg", { width: 52, height: 32, viewBox: "440 60 1060 630", preserveAspectRatio: "xMidYMid meet" }, h2("image", { href: urls["crystal-flower"], width: 1942, height: 809 })));
  }
  const components = [HeroFlower, TopLeftWrap, BottomRightWrap];
  slots.forEach((slot, i) => ctx.slots.inject(slot.name, () => ctx.slots.register({ name: slot.name, id: "cyrene-reverie-" + i, order: slot.order }, components[i])));
}

return module.exports;}});

//# sourceMappingURL=client.js.map
