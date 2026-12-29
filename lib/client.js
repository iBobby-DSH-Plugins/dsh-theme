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
var import_react5 = __toESM(require("react"), 1);

// assets.json
var assets_default = {
  crystalFlower: "crystal-flower-soft-folds-v2.png",
  composerTopLeft: "composer-wrap-soft-folds-v9.png",
  composerBottomRight: "composer-wrap-br-soft-folds-v9.png",
  userBubbleRose: "user-bubble-rose-ribbon-v3.png",
  userBubbleRibbon: "user-bubble-ribbon-soft-highlights-v6.png",
  sidebarWorkspace: "sidebar-workspace-leaf-v4.png",
  sidebarFooter: "sidebar-footer-glow-v3.png",
  sidebarDay: "cyrene-day-1254x3762.png",
  sidebarNight: "cyrene-night-1254x3762.png",
  guidePortrait: "cyrene-guide.png",
  conversationBackground: "conversation-background.v1.png"
};

// src/sidebar.tsx
var import_react = __toESM(require("react"), 1);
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
  body[data-ds-dark-theme] [class$="_sidebarCol"] :is([data-row-key^="workspace:"], [data-row-key^="session:"][aria-selected="false"]):hover {
    background-color: hsl(from var(--cyr-sidebar-session-selected) h calc(s + 3) calc(l - 2.5));
  }
}
`;
function createSidebarArt(headerUrl, footerUrl, backgrounds) {
  const backgroundCss = `
[class$="_frame"] > [class$="_sidebarCol"] {
  --dsh-glass-sidebar-picture: url(${JSON.stringify(backgrounds.day)});
  --dsh-glass-sidebar-scrim: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 68%, transparent);
  /* Replace the host's macOS vibrancy wash as well as the Web fill. */
  background:
    linear-gradient(var(--dsh-glass-sidebar-scrim), var(--dsh-glass-sidebar-scrim)),
    var(--dsh-glass-sidebar-picture) center / cover no-repeat var(--dsw-specific-sidebar-fill) !important;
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
  --dsh-glass-sidebar-picture: url(${JSON.stringify(backgrounds.night)});
  --dsh-glass-sidebar-scrim: color-mix(in srgb, var(--dsw-specific-sidebar-fill) 66%, transparent);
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
    return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("style", null, css + backgroundCss + headerCss), wide && /* @__PURE__ */ import_react.default.createElement("div", { className: "cyr-sidebar-art", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "cyr-sidebar-footer", viewBox: "55 210 1560 490", preserveAspectRatio: "xMidYMid meet" }, /* @__PURE__ */ import_react.default.createElement("image", { href: footerUrl, width: "1808", height: "870" }))));
  };
}

// src/composer-glow.ts
var composer = "[data-composer-card]:has(.cyr-wrap-tl)";
var composerSeat = '[data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat]:has([data-composer-card])';
var composerGlowCss = `
/* Paint the host gradient on its own layer so the fade never clips controls or ribbons. */
${composerSeat} {
  --cyr-mask-inset: var(--dsh-composer-side-clearance);
  background-size: 0 0;
}
${composerSeat}::before {
  --cyr-fade: 14px;
  --cyr-card-width: min(var(--dsh-composer-card-max-width), 100% - 2 * var(--cyr-mask-inset));
  content: "";
  position: absolute;
  inset: 0;
  margin-inline: auto;
  width: calc(var(--cyr-card-width) + 2 * var(--cyr-fade));
  z-index: -1;
  pointer-events: none;
  background-image: inherit;
  mask-image: linear-gradient(to right, transparent, black var(--cyr-fade), black calc(100% - var(--cyr-fade)), transparent);
}
/* The embedded percentage cap subtracts both gutters again inside the padded parent. */
[data-conversation-variant="embedded"]${composerSeat} {
  --cyr-mask-inset: calc(2 * var(--dsh-composer-side-clearance));
}
${composer} {
  background: var(--cyr-composer-bg);
  border-color: var(--cyr-composer-edge);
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
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var import_react2 = __toESM(require("react"), 1);

// src/preferences.ts
var MAX_BLUR = 10;
var defaults = { enabled: true, contrast: 100, brightness: 100, blur: 3 };
function normalize(input, fallback = defaults) {
  const value = typeof input === "object" && input !== null ? input : {};
  const number = (key2, max) => typeof value[key2] === "number" && Number.isFinite(value[key2]) ? Math.max(0, Math.min(max, value[key2])) : fallback[key2];
  return { enabled: typeof value.enabled === "boolean" ? value.enabled : fallback.enabled, contrast: number("contrast", 200), brightness: number("brightness", 200), blur: number("blur", MAX_BLUR) };
}

// src/guide.tsx
var guideTab = "[data-sidebar-right-tab]:has([data-sidebar-right-guide])";
function guideCss(portraitUrl, blur) {
  return `
${guideTab} {
  position: relative;
  isolation: isolate;
  --dsh-glass-cover-image: url(${JSON.stringify(portraitUrl)});
  --dsh-glass-cover-opacity: .60;
  --dsh-glass-cover-blur: ${blur}px;
}
body[data-ds-dark-theme] ${guideTab} {
  --dsh-glass-cover-opacity: .42;
}
${guideTab}::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: var(--dsh-glass-cover-image) center / cover no-repeat;
  opacity: var(--dsh-glass-cover-opacity);
  filter: blur(var(--dsh-glass-cover-blur));
  clip-path: inset(0);
}
/* Keep the portrait visible through resting cards. The host and Liquid Glass
   still own hover, press and menu-open backgrounds. */
[data-sidebar-right-guide] :is([data-sidebar-right-guide-entry], button[aria-haspopup="menu"][class$="_entry"]):not(:hover, :active, [aria-expanded="true"], :has([aria-expanded="true"])) {
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 40%, transparent);
  --dsw-alias-label-tertiary: var(--dsw-alias-label-secondary);
}
`;
}

// src/background.tsx
var key = "cyrene-background-v1";
var types = ["image/png", "image/jpeg", "image/webp", "image/avif", "image/gif"];
async function imageStorage(id, write) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open(key, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("images");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("images", write === void 0 ? "readonly" : "readwrite");
      const store = tx.objectStore("images");
      const request = write === void 0 ? store.get(id) : write ? store.put(write, id) : store.delete(id);
      tx.oncomplete = () => resolve(request.result instanceof Blob ? request.result : void 0);
      tx.onabort = () => reject(tx.error);
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
function createWallpaper(id, defaultUrl, defaultName) {
  const guide = id === "guide";
  const storageKey = guide ? "cyrene-guide-v1" : key;
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
  } catch {
  }
  let state = { ...normalize(saved), url: defaultUrl, name: defaultName, preferenceError: "", error: "", busy: false };
  let generation = 0;
  const listeners = /* @__PURE__ */ new Set();
  const subscribe = (fn) => {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  };
  const snapshot = () => state;
  function update(patch) {
    state = { ...state, ...patch };
    listeners.forEach((fn) => fn());
  }
  function set(patch) {
    const values = normalize({ ...state, ...patch });
    try {
      const settings2 = guide ? { enabled: values.enabled, blur: values.blur } : { ...saved && typeof saved === "object" ? saved : {}, ...values };
      localStorage.setItem(storageKey, JSON.stringify(settings2));
      update({ ...values, preferenceError: "" });
    } catch {
      update({ ...values, preferenceError: "\u65E0\u6CD5\u4FDD\u5B58\u8BBE\u7F6E\uFF0C\u5F53\u524D\u4FEE\u6539\u4EC5\u5728\u672C\u9875\u6709\u6548\u3002" });
    }
  }
  function swap(blob) {
    const previous = state.url;
    update({
      url: blob ? URL.createObjectURL(blob) : defaultUrl,
      name: blob ? blob instanceof File ? blob.name : "\u672C\u5730\u56FE\u7247" : defaultName
    });
    if (previous.startsWith("blob:")) URL.revokeObjectURL(previous);
  }
  function useImage() {
    const s = (0, import_react2.useSyncExternalStore)(subscribe, snapshot);
    (0, import_react2.useEffect)(() => {
      const version = generation;
      let active = true;
      void imageStorage(id).then((blob) => {
        if (active && version === generation && blob) swap(blob);
      }).catch(() => {
        if (active && version === generation) update({ error: "\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730\u56FE\u7247\u5B58\u50A8\uFF0C\u6682\u7528\u5185\u7F6E\u80CC\u666F\u3002" });
      });
      return () => {
        active = false;
        if (state.url.startsWith("blob:")) {
          URL.revokeObjectURL(state.url);
          state = { ...state, url: defaultUrl, name: defaultName };
        }
      };
    }, []);
    return s;
  }
  async function choose(file) {
    if (state.busy) return;
    ++generation;
    update({ busy: true, error: "" });
    try {
      if (file) {
        if (!types.includes(file.type)) throw Error("\u8BF7\u9009\u62E9 PNG\u3001JPEG\u3001WebP\u3001AVIF \u6216 GIF \u56FE\u7247\u3002");
        if (file.size > 20 * 1024 * 1024) throw Error("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 20 MB\u3002");
        const bitmap = await createImageBitmap(file);
        bitmap.close();
      }
      await imageStorage(id, file);
      swap(file ?? void 0);
    } catch (error) {
      update({ error: error instanceof Error ? error.message : "\u56FE\u7247\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002" });
    } finally {
      update({ busy: false });
    }
  }
  function Controls() {
    const s = (0, import_react2.useSyncExternalStore)(subscribe, snapshot);
    const picker = import_react2.default.useRef(null);
    const label = guide ? "\u663E\u793A\u53F3\u4FA7\u8FB9\u680F\u80CC\u666F" : "\u663E\u793A\u4F1A\u8BDD\u80CC\u666F";
    const slider = (name, field, max, unit) => /* @__PURE__ */ import_react2.default.createElement("label", null, name, "\u3000", s[field], unit, /* @__PURE__ */ import_react2.default.createElement(
      "input",
      {
        type: "range",
        min: 0,
        max,
        step: 1,
        value: s[field],
        "aria-label": name,
        onChange: (event) => set({ [field]: Number(event.target.value) })
      }
    ));
    return /* @__PURE__ */ import_react2.default.createElement("section", { className: "cyr-wallpaper", "data-wallpaper": id, "aria-label": guide ? "\u53F3\u4FA7\u8FB9\u680F" : "\u4F1A\u8BDD" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "cyr-toggle" }, label, /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives.Switch, { label, checked: s.enabled, onChange: (enabled) => set({ enabled }) })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cyr-theme-preview" }, /* @__PURE__ */ import_react2.default.createElement("img", { src: s.url, alt: guide ? "\u53F3\u4FA7\u8FB9\u680F\u9884\u89C8" : "\u80CC\u666F\u9884\u89C8", style: { filter: guide ? `blur(${s.blur}px)` : chatFilter(s) } }), !guide && /* @__PURE__ */ import_react2.default.createElement("span", null, "\u4F1A\u8BDD\u6587\u5B57\u9884\u89C8")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cyr-picker" }, /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: s.busy, onClick: () => picker.current?.click() }, guide ? "\u9009\u62E9\u53F3\u4FA7\u8FB9\u680F\u56FE\u7247" : "\u9009\u62E9\u80CC\u666F\u56FE\u7247"), /* @__PURE__ */ import_react2.default.createElement("input", { ref: picker, hidden: true, type: "file", accept: types.join(","), disabled: s.busy, onChange: (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (file) void choose(file);
    } }), /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives.Button, { variant: "outline", disabled: s.busy, onClick: () => void choose(null) }, guide ? "\u6062\u590D\u5185\u7F6E\u7ACB\u7ED8" : "\u6062\u590D\u5185\u7F6E\u80CC\u666F"), /* @__PURE__ */ import_react2.default.createElement("small", null, s.name)), !guide && slider("\u5BF9\u6BD4\u5EA6", "contrast", 200, "%"), !guide && slider("\u660E\u5EA6", "brightness", 200, "%"), slider(guide ? "\u53F3\u4FA7\u8FB9\u680F\u6A21\u7CCA" : "\u9AD8\u65AF\u6A21\u7CCA", "blur", MAX_BLUR, " px"), /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives.Button, { variant: "outline", onClick: () => set(defaults) }, guide ? "\u91CD\u7F6E\u53F3\u4FA7\u8FB9\u680F\u8C03\u8282" : "\u91CD\u7F6E\u8C03\u8282"), s.preferenceError && /* @__PURE__ */ import_react2.default.createElement("p", { role: "alert" }, s.preferenceError), s.error && /* @__PURE__ */ import_react2.default.createElement("p", { role: "alert" }, s.error));
  }
  return { useImage, Controls };
}
var chatFilter = (s) => `contrast(${s.contrast}%) brightness(${s.brightness}%) blur(${s.blur}px)`;
function createBackgroundComponents(defaultUrl, portrait) {
  const chat = createWallpaper("background", defaultUrl, "\u6614\u6D9F \xB7 \u5B98\u65B9\u5BA3\u4F20\u56FE\uFF08\u53BB\u5B57\u7248\uFF09");
  const guide = createWallpaper("guide", portrait, "\u6614\u6D9F \xB7 \u5B98\u65B9\u7ACB\u7ED8");
  function GuideArt() {
    const s = guide.useImage();
    return /* @__PURE__ */ import_react2.default.createElement("style", null, s.enabled ? guideCss(s.url, s.blur) : "");
  }
  function Background() {
    const s = chat.useImage();
    const css4 = `
[data-conversation-region="chat"]{isolation:isolate;overflow:clip}
[data-conversation-region="chat"]::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:url(${JSON.stringify(s.url)});background-size:cover;background-position:center;filter:${chatFilter(s)};display:${s.enabled ? "block" : "none"}}
[data-conversation-region="chat"]::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);display:${s.enabled ? "block" : "none"}}
.cyr-theme{color:var(--dsw-alias-label-primary);display:grid;grid-template-columns:minmax(0,1fr);gap:32px;font-size:13px;line-height:1.5}
.cyr-theme label{display:grid;gap:8px;font-size:13px}
.cyr-theme input[type=range]{width:100%;margin:0;accent-color:var(--dsw-alias-brand-primary)}
.cyr-theme small{overflow-wrap:anywhere;font-size:12px;color:var(--dsw-alias-label-secondary)}
.cyr-theme-preview{height:160px;overflow:hidden;border-radius:12px;background:var(--dsw-alias-bg-base);position:relative}
.cyr-theme-preview img{width:100%;height:100%;object-fit:cover}
.cyr-theme-preview span{position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);font-size:16px}
.cyr-wallpaper{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.cyr-wallpaper + .cyr-wallpaper{border-top:0.5px solid var(--dsw-alias-border-l3);padding-top:32px}
.cyr-toggle,.cyr-picker{display:flex;align-items:center;gap:12px}
.cyr-toggle{justify-content:space-between;font-weight:600}
.cyr-picker{flex-wrap:wrap}
.cyr-wallpaper[data-wallpaper="guide"] img{opacity:.60;object-position:center 28%}
body[data-ds-dark-theme] .cyr-wallpaper[data-wallpaper="guide"] img{opacity:.42}
`;
    return /* @__PURE__ */ import_react2.default.createElement("style", null, css4);
  }
  function ThemeSettings() {
    return /* @__PURE__ */ import_react2.default.createElement("section", { className: "cyr-theme", "aria-label": "\u80CC\u666F\u8BBE\u7F6E" }, /* @__PURE__ */ import_react2.default.createElement(chat.Controls, null), /* @__PURE__ */ import_react2.default.createElement(guide.Controls, null));
  }
  return { Background, GuideArt, ThemeSettings };
}

// src/user-bubble.tsx
var import_react3 = __toESM(require("react"), 1);
var userBubble = '[data-conversation-region="chat"] [data-message-bubble]';
function createUserBubbleStyle(rose, ribbon) {
  const css4 = `
${userBubble} {
  position: relative;
  isolation: isolate;
  overflow: visible;
  padding: 14px 24px 14px 32px;
  border-radius: 22px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-specific-bubble);
  border: 1px solid var(--dsh-glass-edge);
  margin-block: 16px 18px;
}
[data-conversation-region="chat"] [data-message-bubble]::before,
[data-conversation-region="chat"] [data-message-bubble]::after {
  content: '';
  position: absolute;
  pointer-events: none;
  user-select: none;
  background-repeat: no-repeat;
}
[data-conversation-region="chat"] [data-message-bubble]::before {
  width: 64px;
  height: 64px;
  top: -36px;
  left: -36px;
  background-image: url(${JSON.stringify(rose)});
  background-position: center;
  background-size: contain;
  filter: brightness(.85);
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
  filter: brightness(.85);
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
    return /* @__PURE__ */ import_react3.default.createElement("style", { "data-cyrene-user-bubbles": "" }, css4);
  };
}

// src/work-particles.tsx
var import_react4 = __toESM(require("react"), 1);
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
  const style = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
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
      const composer3 = style.current?.closest("[data-composer-seat]");
      const viewport = {
        left: origin.left,
        right: origin.right,
        top: origin.top,
        bottom: Math.min(origin.bottom, composer3?.getBoundingClientRect().top ?? Infinity)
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
  return /* @__PURE__ */ import_react4.default.createElement("style", { ref: style }, css2);
}

// src/theme-tokens.ts
var accent = { light: "#934580", dark: "#FDA9D8" };
var hover = { light: "#7A386B", dark: "#FEBAE0" };
var tint = { light: "#FEE2F4", dark: "#542A4E" };
var themeTokens = {
  "--dsw-alias-bg-base": {
    light: "#FCF8FC",
    dark: "color-mix(in srgb, #2F293A 82%, black)"
  },
  "--dsw-alias-bg-layer-1": { light: "#F1EBFD", dark: "#2F293A" },
  "--dsw-alias-bg-layer-2": { light: "#F9DEFD", dark: "#38254A" },
  "--dsw-alias-bg-module-platform": { light: "#F1EBFD", dark: "#49375C" },
  "--dsw-alias-label-primary": { light: "#38254A", dark: "#FEF3FA" },
  "--dsw-alias-label-secondary": { light: "#513269", dark: "#E3DDFD" },
  "--dsw-alias-label-tertiary": { light: "#5D4D91", dark: "#C5BBFD" },
  "--dsw-alias-label-primary-foreground": { light: "#FEFCF6", dark: "#331F38" },
  "--dsw-alias-border-l1": { light: "#D3C9FD", dark: "#513269" },
  "--dsw-alias-border-l2": { light: "#E3DDFD", dark: "#38254A" },
  "--dsw-alias-border-l3": { light: "#C5BBFD", dark: "#693D63" },
  "--dsw-alias-interactive-bg-hover": { light: "#FEDFF1", dark: "#383341" },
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
  "--cyr-composer-bg": { light: "#F9F4FB", dark: "#322A40" },
  "--cyr-composer-edge": {
    light: "color-mix(in srgb, #5D4D91 28%, transparent)",
    dark: "color-mix(in srgb, #D3C9FD 32%, transparent)"
  },
  "--dsh-glass-fallback": { light: "#FEDFF1", dark: "#38254A" },
  "--dsh-glass-edge": {
    light: "color-mix(in srgb, #7D4CA0 38%, transparent)",
    dark: "color-mix(in srgb, #F4CFFD 42%, transparent)"
  },
  "--dsh-glass-fill": { light: "#F1EBFD", dark: "#2F293A" },
  "--dsh-glass-update-fill": { light: "#4D96AD", dark: "#4D96AD" },
  "--dsh-glass-light": { light: "#FFFFFF", dark: "#E8E0F3" }
};

// src/settings-colors.ts
var settings = '[data-shortcut-modal="settings"]';
var plugins = "[data-plugin-panel]";
var addModel = `${settings} :is([class$="_addButton"], [class*="_addButton "])`;
var webSearch = `${plugins} section:is([aria-labelledby="plugin-config-web-search-section"], [aria-labelledby="plugin-config-web-fetch-section"])`;
var offSwitch = `:is(${settings}, ${plugins}) button[role="switch"][aria-checked="false"]`;
var composer2 = "[data-composer-card]";
var bubble = '[data-conversation-region="chat"] [data-message-bubble]';
var menu = '[data-menu-material="translucent"]';
var settingsCss = `
body ${settings} {
  --dsw-alias-bg-layer-2: #FAF5FC;
  --dsw-alias-bg-module-platform: #F0E9F4;
  --dsw-alias-interactive-bg-hover: #EDE4F3;
  --dsw-specific-sidebar-nav-item-active: #E9DDEF;
  --dsw-alias-border-l2: #D9CEDF;
  --dsw-alias-settings-card-fill: #F6EFF8;
  --dsw-alias-settings-card-stroke: #C5B7CF;
}
body[data-ds-dark-theme] ${settings} {
  --dsw-alias-bg-layer-2: #30273B;
  --dsw-alias-bg-module-platform: #3E344A;
  --dsw-alias-interactive-bg-hover: #493B57;
  --dsw-specific-sidebar-nav-item-active: #514260;
  --dsw-alias-border-l2: #584A64;
  --dsw-alias-settings-card-fill: #362D40;
  --dsw-alias-settings-card-stroke: #695A76;
}
body ${addModel} {
  --dsw-alias-border-l3: #B8A8C3;
}
body[data-ds-dark-theme] ${addModel} {
  --dsw-alias-border-l3: #746581;
}

body ${webSearch} {
  --dsw-alias-bg-module-platform: #F0E9F4;
  --dsw-alias-bg-layer-3: #FAF5FC;
  --dsw-alias-border-l2: #D9CEDF;
  --dsw-alias-border-l4: #B9AAC5;
  --dsw-alias-interactive-bg-hover: #EDE4F3;
}
body[data-ds-dark-theme] ${webSearch} {
  --dsw-alias-bg-module-platform: #392F46;
  --dsw-alias-bg-layer-3: #392F46;
  --dsw-alias-border-l2: #665772;
  --dsw-alias-border-l4: #746581;
  --dsw-alias-interactive-bg-hover: #493B57;
}

body ${offSwitch} {
  --cyr-switch-off-track: #82728D;
  --dsw-alias-switch-thumb: #FFFFFF;
  background-color: var(--cyr-switch-off-track) !important;
}
body[data-ds-dark-theme] ${offSwitch} {
  --cyr-switch-off-track: #62586B;
  --dsw-alias-switch-thumb: #E3DDFD;
  box-shadow: inset 0 0 0 1px #81728F;
}
body ${offSwitch} > span:only-child {
  background-color: var(--dsw-alias-switch-thumb) !important;
}

body ${composer2} {
  --dsw-specific-input-major: var(--cyr-composer-bg);
  --dsw-alias-label-caption: #6F607B;
}
body[data-ds-dark-theme] ${composer2} {
  --dsw-alias-label-caption: #B1A4BC;
}

body ${bubble} {
  --dsw-specific-bubble: #F1E6F5;
}
body[data-ds-dark-theme] ${bubble} {
  --dsw-specific-bubble: #3E324D;
}

/* The stock overflow fade paints a dark strip over the last visible command.
   Keep the scrollbar as the overflow indicator in both palettes. */
[data-trigger-menu][data-menu-material][data-overflow-below]::after {
  content: none;
}

body ${menu} {
  --dsw-menu-surface-fill: rgb(250 245 252 / 90%);
  --dsw-alias-border-l1: #C5B7CF;
  --dsw-alias-interactive-bg-hover: #E9DDEF;
}
body[data-ds-dark-theme] ${menu} {
  --dsw-menu-surface-fill: rgb(64 53 76 / 90%);
  --dsw-alias-border-l1: #746581;
  --dsw-alias-interactive-bg-hover: #5E4E6F;
}
`;

// src/client.tsx
function resolveAsset(name) {
  return require.asset(`plugins/@local/hatch-dsh-theme-cyrene-reverie/assets/${assets_default[name]}`);
}
var crystalFlower = resolveAsset("crystalFlower");
var composerTopLeft = resolveAsset("composerTopLeft");
var composerBottomRight = resolveAsset("composerBottomRight");
var h = import_react5.default.createElement;
var slots = [
  { name: "conversation.hero.options", order: 90 },
  { name: "conversation.input.overlay", order: 90 },
  { name: "conversation.input.right", order: 95 }
];
var css3 = '.cyr{box-sizing:border-box;max-width:100%;pointer-events:none}.cyr-hero{display:none;pointer-events:none;width:52px;height:32px}.cyr-hero svg{display:block;pointer-events:none}@supports(anchor-name:--cyrene-hero-title){span:has(>[data-slot="conversation.hero.brand.mark"])+span{anchor-name:--cyrene-hero-title}.cyr-hero{display:block;position:absolute;position-anchor:--cyrene-hero-title;left:anchor(right);top:anchor(center);margin-left:8px;transform:translateY(-50%);position-visibility:anchors-visible}}.cyr-wrap-tl{position:absolute;left:0;right:0;top:0;height:0;z-index:1;pointer-events:none}.cyr-wrap-tl img{position:absolute;display:block;left:-22px;top:-18px;width:148px;height:112px;object-fit:contain;filter:brightness(.85);pointer-events:none;user-select:none}.cyr-wrap-br{position:absolute;display:block;right:-14px;bottom:-24px;width:148px;height:112px;object-fit:contain;filter:brightness(.85);z-index:1;pointer-events:none;user-select:none}@media(max-width:600px){.cyr-wrap-tl img{left:-14px;top:-12px;width:96px;height:73px}.cyr-wrap-br{right:-9px;bottom:-16px;width:96px;height:73px}}';
var inject = ["slots", "theme"];
function apply(ctx) {
  function SettingsColors() {
    return h("style", null, settingsCss);
  }
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-settings-colors", order: 0 }, SettingsColors));
  const UserBubbleStyle = createUserBubbleStyle(resolveAsset("userBubbleRose"), resolveAsset("userBubbleRibbon"));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-user-bubbles", order: 5 }, UserBubbleStyle));
  const SidebarArt = createSidebarArt(
    resolveAsset("sidebarWorkspace"),
    resolveAsset("sidebarFooter"),
    {
      day: resolveAsset("sidebarDay"),
      night: resolveAsset("sidebarNight")
    }
  );
  ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({ name: "sidebar.footer.action", id: "cyrene-sidebar-art", order: 90 }, SidebarArt));
  const { Background, GuideArt, ThemeSettings } = createBackgroundComponents(resolveAsset("conversationBackground"), resolveAsset("guidePortrait"));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-guide-art", order: 0 }, GuideArt));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "cyrene-background", order: 0 }, Background));
  ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({ name: "plugins.bundle.config", key: "@local/hatch-dsh-theme-cyrene-reverie" }, ThemeSettings));
  ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register({ name: "conversation.input.overlay", id: "cyrene-work-particles", order: 85 }, WorkParticles));
  ctx.effect(() => ctx.theme.overrideTokens("cyrene-reverie", themeTokens));
  function TopLeftWrap() {
    return h("div", { className: "cyr-wrap-tl", "aria-hidden": true }, h("style", null, css3 + composerGlowCss), h("img", { src: composerTopLeft, alt: "", draggable: false }));
  }
  function BottomRightWrap() {
    return h(import_react5.default.Fragment, null, h("style", null, css3), h("img", { className: "cyr-wrap-br", src: composerBottomRight, alt: "", "aria-hidden": true, draggable: false }));
  }
  function HeroFlower() {
    return h("div", { className: "cyr-hero", "aria-hidden": true }, h("style", null, css3), h("svg", { width: 52, height: 32, viewBox: "440 60 1060 630", preserveAspectRatio: "xMidYMid meet" }, h("image", { href: crystalFlower, width: 1942, height: 809 })));
  }
  const components = [HeroFlower, TopLeftWrap, BottomRightWrap];
  slots.forEach((slot, i) => ctx.slots.inject(slot.name, () => ctx.slots.register({ name: slot.name, id: "cyrene-reverie-" + i, order: slot.order }, components[i])));
}

return module.exports;}});

//# sourceMappingURL=client.js.map
