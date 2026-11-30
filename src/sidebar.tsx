import React from 'react';
import {SidebarRefraction} from './sidebar-refraction';
import {sidebarListRow} from './sidebar-glass-selectors';
import {glassSurface} from './glass-surface';

// rc.1 predates the header marker. Both builds have the label and search slot.
const workspaceHeader = ':is([data-sidebar-workspace-header], [class*="_sectionHeader"]):has(> [class*="_sectionLabel"]):has(> [class*="_searchSlot"]):not(:has(> [class*="_searchSlot"] button[aria-expanded="true"]))';

const css = `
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
    ${glassSurface(`body [data-slot="sidebar"] ${sidebarListRow}[data-cyrene-sidebar-lens]:hover`, {compact: true})}
  }
}
`;

export function createSidebarArt(headerUrl: string, footerUrl: string, backgrounds: {day: string; night: string}) {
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
  return function SidebarArt({wide=true}:{wide?:boolean}){
    return <><style>{css + backgroundCss + headerCss}</style>{wide && <SidebarRefraction/>}{wide && <div className="cyr-sidebar-art" aria-hidden="true">
      <svg className="cyr-sidebar-footer" viewBox="55 210 1560 490" preserveAspectRatio="xMidYMid meet">
        <image href={footerUrl} width="1808" height="870"/>
      </svg>
    </div>}</>;
  };
}
