const accent = {light: '#9b3875', dark: '#f4a5d5'};
const hover = {light: '#842e64', dark: '#ffbce2'};
const tint = {light: '#fae4f1', dark: '#492e43'};

export const accentTokens = {
  '--dsw-alias-label-deep-diving': accent,
  '--dsw-alias-label-deep-diving-shimmer': {light: '#641d4b', dark: '#ffe0f2'},
  '--dsw-alias-state-business-primary': accent,
  '--dsw-alias-state-business-tertiary': tint,
  '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
  '--dsw-alias-button-info-fill': accent,
  '--dsw-alias-button-info-hover': hover,
  '--dsw-alias-toast-action': accent,
  '--dsw-alias-trajectory-accent': accent,
  '--dsw-alias-chart-messages': accent,
  '--dsw-alias-label-primary-bluish': {light: '#602143', dark: '#f5eaf4'},
  '--dsw-alias-bg-document-selection': {
    light: 'rgb(155 56 117 / 22%)',
    dark: 'rgb(244 165 213 / 30%)',
  },
  '--dsw-specific-sidebar-nav-item-active-accent': tint,
  // File type icons use these tokens directly.
  '--dsw-static-deepseek-450': hover,
  '--dsw-static-deepseek-500': accent,
};
