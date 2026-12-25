// Public composer marker verified in the installed InputBar.
const composer = '[data-composer-card]:has(.cyr-wrap-tl)';
const composerSeat = '[data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat]:has([data-composer-card])';

export const composerGlowCss = `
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
