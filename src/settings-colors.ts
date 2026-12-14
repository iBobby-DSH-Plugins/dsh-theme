const settings = '[data-shortcut-modal="settings"]';
const plugins = '[data-plugin-panel]';
// ModelsSection's add row has no public marker in rc.5. CSS modules use [hash]_[local].
const addModel = `${settings} :is([class$="_addButton"], [class*="_addButton "])`;
const webSearch = `${plugins} section:is([aria-labelledby="plugin-config-web-search-section"], [aria-labelledby="plugin-config-web-fetch-section"])`;
const offSwitch = `:is(${settings}, ${plugins}) button[role="switch"][aria-checked="false"]`;
const composer = '[data-composer-card]';
const bubble = '[data-conversation-region="chat"] [data-message-bubble]';
const menu = '[data-menu-material="translucent"]';

export const settingsCss = `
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

body ${composer} {
  --dsw-specific-input-major: var(--cyr-composer-bg);
  --dsw-alias-label-caption: #6F607B;
}
body[data-ds-dark-theme] ${composer} {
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
