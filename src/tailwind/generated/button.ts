export const buttonComponents = {
    '.aolda-btn': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'gap': 'var(--btn-gap, 0)',
      'padding-inline': 'var(--btn-padding-x, 1rem)',
      'padding-block': 'var(--btn-padding-y, 0.6875rem)',
      'border-radius': 'var(--btn-radius, 0.5rem)',
      'font-size': 'var(--btn-font-size, var(--text-title-h5))',
      'font-weight': '600',
      'line-height': '1',
      'transition': 'background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease',
      'border-width': 'var(--btn-border-width, 1px)',
      'border-style': 'solid',
      'border-color': 'var(--btn-border-color, transparent)',
      'background-color': 'var(--btn-bg, transparent)',
      'color': 'var(--btn-fg, inherit)',
      'cursor': 'pointer',
      'text-decoration': 'none',
      'position': 'relative'
    },
    '.aolda-btn__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center'
    },
    '.aolda-btn__spinner': {
      'animation': 'aolda-btn-spin 1s linear infinite',
      'display': 'inline-block'
    },
    '.aolda-btn__spinner-track': {
      'opacity': '0.25'
    },
    '.aolda-btn__spinner-head': {
      'opacity': '0.75'
    },
    'from': {
      'transform': 'rotate(0deg)'
    },
    'to': {
      'transform': 'rotate(360deg)'
    },
    '.aolda-btn:focus-visible': {
      'outline': '2px solid transparent',
      'box-shadow': '0 0 0 2px var(--color-primary-500), 0 0 0 4px var(--color-base-white)'
    },
    '.aolda-btn:disabled': {
      'cursor': 'not-allowed',
      'pointer-events': 'none'
    },
    '.aolda-btn[aria-disabled=\'true\']': {
      'cursor': 'not-allowed',
      'pointer-events': 'none'
    },
    '.aolda-btn--size-large': {
      '--btn-font-size': 'var(--text-title-h4)',
      '--btn-radius': '0.75rem',
      '--btn-padding-x': '1rem',
      '--btn-padding-y': '0.75rem'
    },
    '.aolda-btn--size-medium': {
      '--btn-font-size': 'var(--text-title-h5)',
      '--btn-radius': '0.5rem',
      '--btn-padding-x': '1rem',
      '--btn-padding-y': '0.6875rem'
    },
    '.aolda-btn--size-small': {
      '--btn-font-size': 'var(--text-title-h6)',
      '--btn-radius': '0.5rem',
      '--btn-padding-x': '0.75rem',
      '--btn-padding-y': '0.53125rem'
    },
    '.aolda-btn--icon-text': {
      '--btn-gap': '0.5rem'
    },
    '.aolda-btn--icon-only': {
      '--btn-gap': '0'
    },
    '.aolda-btn--size-large.aolda-btn--icon-only': {
      '--btn-padding-x': '0.75rem',
      '--btn-padding-y': '0.75rem'
    },
    '.aolda-btn--size-medium.aolda-btn--icon-only': {
      '--btn-padding-x': '0.75rem',
      '--btn-padding-y': '0.75rem'
    },
    '.aolda-btn--size-small.aolda-btn--icon-only': {
      '--btn-padding-x': '0.5rem',
      '--btn-padding-y': '0.5rem'
    },
    '.aolda-btn--rounded-full': {
      '--btn-radius': '9999px'
    },
    '.aolda-btn--primary-filled': {
      '--btn-bg': 'var(--color-primary-600)',
      '--btn-fg': 'var(--color-base-white)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--primary-filled:hover': {
      '--btn-bg': 'var(--color-primary-700)'
    },
    '.aolda-btn--primary-soft': {
      '--btn-bg': 'var(--color-primary-100)',
      '--btn-fg': 'var(--color-primary-600)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--primary-soft:hover': {
      '--btn-bg': 'var(--color-primary-200)'
    },
    '.aolda-btn--primary-outline': {
      '--btn-bg': 'var(--color-base-white)',
      '--btn-fg': 'var(--color-primary-600)',
      '--btn-border-color': 'var(--color-primary-600)'
    },
    '.aolda-btn--primary-outline:hover': {
      '--btn-bg': 'var(--color-primary-50)'
    },
    '.aolda-btn--primary-ghost': {
      '--btn-bg': 'transparent',
      '--btn-fg': 'var(--color-primary-600)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--primary-ghost:hover': {
      'text-decoration': 'underline'
    },
    '.aolda-btn--secondary-filled': {
      '--btn-bg': 'var(--color-secondary-600)',
      '--btn-fg': 'var(--color-base-white)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--secondary-filled:hover': {
      '--btn-bg': 'var(--color-secondary-700)'
    },
    '.aolda-btn--secondary-soft': {
      '--btn-bg': 'var(--color-secondary-100)',
      '--btn-fg': 'var(--color-secondary-600)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--secondary-soft:hover': {
      '--btn-bg': 'var(--color-secondary-200)'
    },
    '.aolda-btn--secondary-outline': {
      '--btn-bg': 'var(--color-base-white)',
      '--btn-fg': 'var(--color-secondary-600)',
      '--btn-border-color': 'var(--color-secondary-600)'
    },
    '.aolda-btn--secondary-outline:hover': {
      '--btn-bg': 'var(--color-secondary-50)'
    },
    '.aolda-btn--secondary-ghost': {
      '--btn-bg': 'transparent',
      '--btn-fg': 'var(--color-secondary-600)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--secondary-ghost:hover': {
      'text-decoration': 'underline'
    },
    '.aolda-btn--grayscale-filled': {
      '--btn-bg': 'var(--color-grayscale-600)',
      '--btn-fg': 'var(--color-base-white)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--grayscale-filled:hover': {
      '--btn-bg': 'var(--color-grayscale-700)'
    },
    '.aolda-btn--grayscale-soft': {
      '--btn-bg': 'var(--color-grayscale-100)',
      '--btn-fg': 'var(--color-base-black)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--grayscale-soft:hover': {
      '--btn-bg': 'var(--color-grayscale-200)'
    },
    '.aolda-btn--grayscale-outline': {
      '--btn-bg': 'var(--color-base-white)',
      '--btn-fg': 'var(--color-base-black)',
      '--btn-border-color': 'var(--color-grayscale-600)'
    },
    '.aolda-btn--grayscale-outline:hover': {
      '--btn-bg': 'var(--color-secondary-50)'
    },
    '.aolda-btn--grayscale-ghost': {
      '--btn-bg': 'transparent',
      '--btn-fg': 'var(--color-base-black)',
      '--btn-border-color': 'transparent'
    },
    '.aolda-btn--grayscale-ghost:hover': {
      'text-decoration': 'underline'
    },
    '.aolda-btn--disabled-filled': {
      '--btn-bg': 'var(--color-grayscale-300)',
      '--btn-fg': 'var(--color-base-white)',
      '--btn-border-color': 'transparent',
      'cursor': 'not-allowed',
      'pointer-events': 'none'
    },
    '.aolda-btn--disabled-ghost': {
      '--btn-bg': 'transparent',
      '--btn-fg': 'var(--color-grayscale-300)',
      '--btn-border-color': 'transparent',
      'cursor': 'not-allowed',
      'pointer-events': 'none'
    }
  } as const;

