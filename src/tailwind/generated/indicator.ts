export const indicatorComponents = {
    '.aolda-indicator': {
      'display': 'inline-flex',
      'align-items': 'flex-start',
      'gap': '0'
    },
    '.aolda-indicator__step': {
      'display': 'flex',
      'flex-direction': 'column',
      'align-items': 'flex-start'
    },
    '.aolda-indicator__header': {
      'display': 'inline-flex',
      'align-items': 'center'
    },
    '.aolda-indicator__circle': {
      'width': '2.25rem',
      'height': '2.25rem',
      'border-radius': '9999px',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'transition': 'background-color 150ms ease, border-color 150ms ease',
      'flex-shrink': '0'
    },
    '.aolda-indicator__circle[data-status=\'completed\']': {
      'background-color': 'var(--color-secondary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-indicator__circle[data-status=\'current\']': {
      'background-color': 'var(--color-base-white)',
      'border': '2px solid var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-indicator__circle[data-status=\'pending\']': {
      'background-color': 'var(--color-grayscale-400)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-indicator__circle-inner': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '100%',
      'height': '100%'
    },
    '.aolda-indicator__icon': {
      'color': 'currentColor'
    },
    '.aolda-indicator__spinner': {
      'animation': 'aolda-indicator-spin 2s linear infinite',
      'transform-origin': 'center'
    },
    '.aolda-indicator__connector': {
      'height': '2px',
      'transition': 'background-color 150ms ease',
      'flex-shrink': '0'
    },
    '.aolda-indicator__connector[data-status=\'completed\']': {
      'background-color': 'var(--color-secondary-600)'
    },
    '.aolda-indicator__connector[data-status=\'active\']': {
      'background-color': 'var(--color-secondary-600)'
    },
    '.aolda-indicator__connector[data-status=\'pending\']': {
      'background-color': 'var(--color-grayscale-400)'
    },
    '.aolda-indicator__body': {
      'margin-top': '1rem'
    },
    '.aolda-indicator__description': {
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'white-space': 'nowrap'
    },
    '.aolda-indicator__title': {
      'font-size': 'var(--text-title-h3)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'margin-top': '0.25rem',
      'white-space': 'nowrap'
    },
    'from': {
      'transform': 'rotate(0deg)'
    },
    'to': {
      'transform': 'rotate(360deg)'
    }
  } as const;

