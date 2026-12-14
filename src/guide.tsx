// Anchor to the tab viewport so a short guide can scroll over a stationary image.
// Keep the host's ::after spacer and the glass bridge's ancestor fills intact.
const guideTab = '[data-sidebar-right-tab]:has([data-sidebar-right-guide])';

export function guideCss(portraitUrl: string, blur: number) {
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
