import React from 'react';
const userBubble = '[data-conversation-region="chat"] [data-message-bubble]';

export function createUserBubbleStyle(rose: string, ribbon: string) {
  const css = `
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
    return <style data-cyrene-user-bubbles="">{css}</style>;
  };
}
