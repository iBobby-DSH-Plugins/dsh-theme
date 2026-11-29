import React from 'react';

const chat = '[data-conversation-region="chat"]';
const userBubble = `${chat} [data-message-bubble]`;
const thinkingHeader = `${chat} [data-variant="think"][data-expanded] > [data-open] > [data-disclosure-header]`;
const compactionToggle = `${chat} button:has([data-compaction-disclosure])`;
const openCompaction = `${compactionToggle}[aria-expanded="true"]`;
const hoveredCompaction = `${compactionToggle}[aria-expanded]:hover`;
const turnActions = `${chat} [data-turn-tail] [data-clock="end"]`;
const turnAction = `${turnActions} > button:not(:disabled, [data-unavailable])`;
const turnUsage = `${turnActions} > [class$="_endInfo"] button[aria-haspopup="dialog"]`;
const previewBadge = `${chat} [class$="_titleGroup"] > [class$="_previewBadge"]`;
const heroRow = `${chat} [class$="_heroWorkspaceRow"]`;
const heroMenu = 'button[aria-haspopup="menu"]:not(:disabled)';
const heroControl = `${heroRow} :is(${heroMenu}, button:is([data-forge-current-branch], [data-forge-base-branch]), [data-forge-worktree] label:not([data-disabled]))`;
const updateButton = '[class$="_settingsArea"] [class*="_triggerRow"] > button[class$="_indicator"][aria-disabled]';
const sidebarStart = 'button[class$="_newSession"][aria-label]:has([class*="_newSessionLabel"])';
const sidebarNav = 'nav[class$="_panelList"]';
const sidebarEntry = `${sidebarNav} > [class*="_panelEntry"]`;
const sidebarTrigger = `${sidebarNav} :is(button[class*="_panelRow"], button[class*="_panelActive"]):not(${sidebarEntry} *)`;
const sidebarSettings = '[data-slot="sidebar.settings"] button[class*="_trigger"]:not(:disabled, [aria-disabled="true"])';
const footerSlot = '[data-slot="sidebar.footer.action"]';
const sidebarFooter = `${footerSlot} :is(button, a[href], [role="button"]):not(:disabled, [aria-disabled="true"], ${footerSlot} :is([role="menu"], [role="dialog"]) *)`;
const workspaceAction = ':is([data-sidebar-workspace-header], [class*="_sectionHeader"]:has(> [class*="_searchSlot"])) button';
const sidebarControls = `:is(${sidebarTrigger}, ${sidebarSettings}, ${workspaceAction}):not(:disabled, [aria-disabled="true"])`;

function glassSurface(selector: string, {compact = false, overrideBackground = false} = {}) {
  const blur = compact ? '8px' : '12px';
  const shadow = compact ? '0 2px 8px' : '0 8px 24px';
  // Plugin-provided controls can set their background inline.
  const priority = overrideBackground ? ' !important' : '';
  return `
${selector} {
  /* Adapted from GANSGX/liquid-glass-css (MIT). See THIRD-PARTY-NOTICES.txt. */
  background:
    linear-gradient(135deg, color-mix(in srgb, var(--cyr-glass-tint-start) 14%, transparent),
      color-mix(in srgb, var(--cyr-glass-tint-end) 20%, transparent)) padding-box,
    linear-gradient(180deg, color-mix(in srgb, #FEF3FA calc(24% * var(--cyr-glass-top-highlight, 1)), transparent),
      color-mix(in srgb, #F9DEFD 4%, transparent) 28%, color-mix(in srgb, #F9DEFD 1%, transparent) 55%,
      color-mix(in srgb, #F4CFFD calc(13% * var(--cyr-glass-bottom-highlight, 1)), transparent)) border-box${priority};
  border-color: transparent;
  -webkit-backdrop-filter: blur(${blur}) saturate(105%);
  backdrop-filter: blur(${blur}) saturate(105%);
  box-shadow: ${shadow} color-mix(in srgb, #2F293A 24%, transparent),
    inset 0 1px 1px color-mix(in srgb, #FEF3FA calc(22% * var(--cyr-glass-top-highlight, 1)), transparent),
    inset 1px 0 0 color-mix(in srgb, #FEF3FA 7%, transparent),
    inset 0 -1px 1px color-mix(in srgb, #E3DDFD calc(10% * var(--cyr-glass-bottom-highlight, 1)), transparent);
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

/** Shipped Chat's user-content factory owns this public bubble marker (DSH 0.2.2-rc.1).
 * Keep native content, image galleries, gestures and action rows intact.
 */
export function createUserBubbleStyle(rose: string, ribbon: string) {
  const css = `
${thinkingHeader},
${compactionToggle} {
  --cyr-glass-top-highlight: .6;
  --cyr-glass-bottom-highlight: .64;
}
${glassSurface(`${userBubble},\n${thinkingHeader},\n${openCompaction}`)}
${glassSurface(`${previewBadge},\n${turnUsage}[aria-expanded="true"]`, {compact: true})}
${glassSurface(`${heroRow} ${heroMenu}[aria-expanded="true"]`, {compact: true, overrideBackground: true})}
${glassSurface(updateButton, {compact: true})}
${glassSurface(`${sidebarStart},\n${sidebarEntry}:has(> button[aria-current="page"], :focus-visible),\n${sidebarControls}:is([aria-current="page"], [aria-expanded="true"])`, {compact: true})}
${glassSurface(`${sidebarFooter}:is([aria-current="page"], [aria-expanded="true"])`, {compact: true, overrideBackground: true})}
${updateButton} {
  --cyr-glass-tint-start: #9DDBFD;
  --cyr-glass-tint-end: #4D96AD;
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
  ${glassSurface(`${sidebarStart}:hover,\n${sidebarEntry}:hover,\n${sidebarControls}:hover`, {compact: true})}
  ${glassSurface(`${sidebarFooter}:hover`, {compact: true, overrideBackground: true})}
  ${updateButton}[aria-disabled="false"]:hover {
    --cyr-glass-tint-start: #E6F7FE;
    --cyr-glass-tint-end: #9DDBFD;
  }
  ${glassSurface(`${turnAction}:hover,\n${turnUsage}:hover`, {compact: true})}
  ${glassSurface(`${heroControl}:hover`, {compact: true, overrideBackground: true})}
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
    return React.createElement('style', {'data-cyrene-user-bubbles': ''}, css);
  };
}
