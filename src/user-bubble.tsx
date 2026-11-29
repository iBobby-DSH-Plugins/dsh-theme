import React from 'react';

const chat = '[data-conversation-region="chat"]';
const userBubble = `${chat} [data-message-bubble]`;
const thinkingHeader = `${chat} [data-variant="think"][data-expanded] > [data-open] > [data-disclosure-header]`;
const compactionToggle = `${chat} button:has([data-compaction-disclosure])`;
const openCompaction = `${compactionToggle}[aria-expanded="true"]`;
const hoveredCompaction = `${compactionToggle}[aria-expanded]:hover`;

function glassSurface(selector: string) {
  return `
${selector} {
  /* Adapted from GANSGX/liquid-glass-css (MIT). See THIRD-PARTY-NOTICES.txt. */
  background:
    linear-gradient(135deg, rgb(125 91 140 / 14%), rgb(44 31 57 / 20%)) padding-box,
    linear-gradient(180deg, rgb(255 244 255 / calc(24% * var(--cyr-glass-top-highlight, 1))),
      rgb(242 223 250 / 4%) 28%, rgb(242 223 250 / 1%) 55%,
      rgb(232 208 241 / calc(13% * var(--cyr-glass-bottom-highlight, 1)))) border-box;
  border-color: transparent;
  -webkit-backdrop-filter: blur(12px) saturate(105%);
  backdrop-filter: blur(12px) saturate(105%);
  box-shadow: 0 8px 24px rgb(10 5 18 / 24%),
    inset 0 1px 1px rgb(255 245 255 / calc(22% * var(--cyr-glass-top-highlight, 1))),
    inset 1px 0 0 rgb(255 240 255 / 7%),
    inset 0 -1px 1px rgb(224 204 238 / calc(10% * var(--cyr-glass-bottom-highlight, 1)));
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  ${selector} {
    background: var(--cyr-bubble-fallback);
    border-color: var(--cyr-bubble-edge);
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  ${selector} {
    background: var(--cyr-bubble-fallback);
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
@media (hover: hover) {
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
