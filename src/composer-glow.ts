import {glassSurface} from './glass-surface';

// Public composer marker verified in the installed InputBar.
const composer = '[data-composer-card]:has(.cyr-wrap-tl)';

export const composerGlowCss = `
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
