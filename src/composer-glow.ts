// Public composer marker and button tokens verified in the installed InputBar.
// Inset border avoids changing layout; native workspace-trigger ::after is preserved.
export const composerGlowCss = `
[data-composer-card]:has(.cyr-wrap-tl) {
  background: var(--cyr-composer-bg);
  box-shadow: 0 2px 12px color-mix(in srgb, #2F293A 22%, transparent),
    0 0 9px color-mix(in srgb, #FEBAE0 7%, transparent);
  transition: box-shadow 180ms ease;
}
[data-composer-card]:has(.cyr-wrap-tl)::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid var(--cyr-composer-edge);
  pointer-events: none;
}
[data-composer-card]:has(.cyr-wrap-tl):focus-within {
  box-shadow: 0 0 0 1px color-mix(in srgb, #FEBAE0 25%, transparent),
    0 0 16px color-mix(in srgb, #FEBAE0 12%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  [data-composer-card]:has(.cyr-wrap-tl) { transition: none; }
}
`;
