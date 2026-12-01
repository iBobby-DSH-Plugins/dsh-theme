// Use the swatches in color-palette/*.csv. Text and accents can use the
// opposite palette to retain contrast against their mode's surfaces.
const accent = {light: '#934580', dark: '#FDA9D8'};
const hover = {light: '#7A386B', dark: '#FEBAE0'};
const tint = {light: '#FEE2F4', dark: '#542A4E'};

export const themeTokens = {
  '--dsw-alias-bg-base': {
    light: '#FCF8FC',
    dark: 'color-mix(in srgb, #2F293A 82%, black)',
  },
  '--dsw-alias-bg-layer-1': {light: '#F1EBFD', dark: '#2F293A'},
  '--dsw-alias-bg-layer-2': {light: '#F9DEFD', dark: '#38254A'},
  '--dsw-alias-bg-module-platform': {light: '#F1EBFD', dark: '#49375C'},
  '--dsw-alias-label-primary': {light: '#38254A', dark: '#FEF3FA'},
  '--dsw-alias-label-secondary': {light: '#513269', dark: '#E3DDFD'},
  '--dsw-alias-label-tertiary': {light: '#5D4D91', dark: '#C5BBFD'},
  '--dsw-alias-label-primary-foreground': {light: '#FEFCF6', dark: '#331F38'},
  '--dsw-alias-border-l1': {light: '#D3C9FD', dark: '#513269'},
  '--dsw-alias-border-l2': {light: '#E3DDFD', dark: '#38254A'},
  '--dsw-alias-border-l3': {light: '#C5BBFD', dark: '#693D63'},
  '--dsw-alias-interactive-bg-hover': {light: '#FEDFF1', dark: '#383341'},
  '--dsw-alias-interactive-bg-active': {light: '#FECEEA', dark: '#542A4E'},
  '--dsw-alias-interactive-bg-hover-accent': tint,
  '--dsw-alias-brand-primary': accent,
  '--dsw-alias-brand-text': {light: '#7A386B', dark: '#FEDFF1'},
  '--dsw-alias-button-primary-fill': accent,
  '--dsw-alias-button-primary-hover': hover,
  '--dsw-alias-button-primary-dimmed': {light: '#E3DDFD', dark: '#693D63'},
  '--dsw-alias-link': {light: '#7A386B', dark: '#FEBAE0'},
  '--dsw-alias-label-deep-diving': accent,
  '--dsw-alias-label-deep-diving-shimmer': {light: '#542A4E', dark: '#FEDFF1'},
  '--dsw-alias-state-business-primary': accent,
  '--dsw-alias-state-business-tertiary': tint,
  '--dsw-alias-brand-primary-new-colorprimary-new-color': accent,
  '--dsw-alias-button-info-fill': accent,
  '--dsw-alias-button-info-hover': hover,
  '--dsw-alias-toast-action': accent,
  '--dsw-alias-trajectory-accent': accent,
  '--dsw-alias-chart-messages': accent,
  '--dsw-alias-label-primary-bluish': {light: '#542A4E', dark: '#FEF3FA'},
  '--dsw-alias-bg-document-selection': {
    light: 'color-mix(in srgb, #934580 22%, transparent)',
    dark: 'color-mix(in srgb, #FDA9D8 30%, transparent)',
  },
  '--dsw-specific-sidebar-nav-item-active-accent': tint,
  '--dsw-specific-sidebar-fill': {light: 'var(--dsw-static-neutral-bluish-50)', dark: '#2F293A'},
  // The macOS column uses these translucent layers over system vibrancy.
  '--dsw-specific-sidebar-tint': {
    light: 'color-mix(in srgb, color-mix(in srgb, var(--dsw-specific-sidebar-fill) 97%, rgb(122 155 240)) 40%, transparent)',
    dark: 'color-mix(in srgb, var(--dsw-specific-sidebar-fill) 76%, transparent)',
  },
  '--dsw-specific-sidebar-wash-top': {light: 'rgb(122 155 240 / 10%)', dark: 'rgb(93 77 145 / 8%)'},
  '--dsw-specific-sidebar-wash-top-clear': {light: 'rgb(122 155 240 / 0%)', dark: 'rgb(93 77 145 / 0%)'},
  '--dsw-specific-sidebar-wash-bottom': {light: 'rgb(143 137 184 / 9%)', dark: 'rgb(125 76 160 / 6%)'},
  '--dsw-specific-sidebar-wash-bottom-clear': {light: 'rgb(143 137 184 / 0%)', dark: 'rgb(125 76 160 / 0%)'},
  // File type icons use these tokens directly.
  '--dsw-static-deepseek-450': hover,
  '--dsw-static-deepseek-500': accent,
  '--cyr-composer-bg': {light: '#F9F4FB', dark: '#322A40'},
  '--cyr-composer-edge': {
    light: 'color-mix(in srgb, #5D4D91 28%, transparent)',
    dark: 'color-mix(in srgb, #D3C9FD 32%, transparent)',
  },
  '--dsh-glass-fallback': {light: '#FEDFF1', dark: '#38254A'},
  '--dsh-glass-edge': {
    light: 'color-mix(in srgb, #7D4CA0 38%, transparent)',
    dark: 'color-mix(in srgb, #F4CFFD 42%, transparent)',
  },
  '--dsh-glass-fill': {light: '#F1EBFD', dark: '#2F293A'},
  '--dsh-glass-update-fill': {light: '#4D96AD', dark: '#4D96AD'},
  '--dsh-glass-light': {light: '#FFFFFF', dark: '#E8E0F3'},
};
