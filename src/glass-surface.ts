// Use a quiet, translucent center with short reflections at opposing corners.
export function glassSurface(selector: string, {compact = false, overrideBackground = false} = {}) {
  const blur = compact ? '6px' : '10px';
  const opacity = compact ? '28%' : '56%';
  const shadow = compact ? '0 1px 4px' : '0 4px 16px';
  // Plugin-provided controls can set their background inline.
  const priority = overrideBackground ? ' !important' : '';
  return `
${selector} {
  background:
    radial-gradient(ellipse 72px 22px at top left,
      color-mix(in srgb, var(--cyr-glass-light) var(--cyr-glass-reflection, 12%), transparent), transparent),
    radial-gradient(ellipse 60px 18px at bottom right,
      color-mix(in srgb, var(--cyr-glass-light) 6%, transparent), transparent),
    color-mix(in srgb, var(--cyr-glass-fill) var(--cyr-glass-opacity, ${opacity}), transparent)${priority};
  border-color: transparent;
  -webkit-backdrop-filter: var(--cyr-glass-filter, blur(${blur}));
  backdrop-filter: var(--cyr-glass-filter, blur(${blur}));
  box-shadow: ${shadow} rgb(24 20 32 / 15%),
    inset 0 0 0 1px color-mix(in srgb, var(--cyr-glass-light) 14%, transparent);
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
