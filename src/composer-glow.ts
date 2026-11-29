// Public composer marker and button tokens verified in the installed InputBar.
// Inset border avoids changing layout; native workspace-trigger ::after is preserved.
export const composerGlowCss = `
[data-composer-card]:has(.cyr-wrap-tl) {
  background: var(--cyr-composer-bg);
  --dsw-alias-button-info-fill: #756781;
  --dsw-alias-button-info-hover: #83728f;
  box-shadow: 0 2px 12px rgb(18 12 24 / 22%),
    0 0 9px rgb(201 167 184 / 7%);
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
  box-shadow: 0 0 0 1px rgb(201 167 184 / 25%),
    0 0 16px rgb(201 167 184 / 12%);
}
@media (prefers-reduced-motion: reduce) {
  [data-composer-card]:has(.cyr-wrap-tl) { transition: none; }
}
`;
