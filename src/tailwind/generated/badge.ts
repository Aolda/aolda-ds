export const badgeComponents = {
    '.aolda-badge': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'gap': '0.25rem',
      'height': '2rem',
      'border-radius': '0.25rem',
      'padding-inline': '0.5rem',
      'padding-block': '0.25rem',
      'background-color': 'var(--color-primary-50)',
      'color': 'var(--color-primary-600)',
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'line-height': '1.4'
    },
    '.aolda-badge__label': {
      'display': 'inline-flex',
      'align-items': 'center',
      'color': 'inherit'
    },
    '.aolda-badge__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1.5rem',
      'height': '1.5rem',
      'color': 'inherit',
      'flex': '0 0 auto'
    },
    '.aolda-badge[data-icon-only=\'true\']': {
      'padding': '0.25rem',
      'min-width': '2rem',
      'height': '2rem',
      'gap': '0'
    },
    '.aolda-badge[data-icon-only=\'true\'] .aolda-badge__icon': {
      'width': '1.5rem',
      'height': '1.5rem'
    },
    '.aolda-badge__corner': {
      'position': 'absolute',
      'top': '0',
      'right': '0',
      'transform': 'translate(50%, -50%)',
      'border-radius': '1.25rem',
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)',
      'font-size': 'var(--text-content-c7)',
      'line-height': '1.4',
      'padding-inline': '0.25rem',
      'padding-block': '0',
      'font-weight': 'var(--text-content-c7-weight)',
      'white-space': 'nowrap'
    },
    '.aolda-badge[data-variant=\'primary\']': {
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-badge[data-variant=\'primary\'] .aolda-badge__corner': {
      'background-color': 'var(--color-status-negative)'
    },
    '.aolda-badge[data-variant=\'primary-outline\']': {
      'background-color': 'var(--color-base-white)',
      'color': 'var(--color-primary-600)',
      'box-shadow': 'inset 0 0 0 1px var(--color-primary-600)'
    },
    '.aolda-badge[data-variant=\'primary-outline\'] .aolda-badge__corner': {
      'background-color': 'var(--color-primary-600)'
    },
    '.aolda-badge[data-variant=\'grayscale-outline\']': {
      'background-color': 'var(--color-base-white)',
      'color': 'var(--color-base-black)',
      'box-shadow': 'inset 0 0 0 1px var(--color-grayscale-600)'
    },
    '.aolda-badge[data-variant=\'grayscale-outline\'] .aolda-badge__corner': {
      'background-color': 'var(--color-primary-600)'
    },
    '.aolda-badge[data-variant=\'grayscale-soft\']': {
      'background-color': 'var(--color-grayscale-200)',
      'color': 'var(--color-base-black)'
    },
    '.aolda-badge[data-variant=\'grayscale-soft\'] .aolda-badge__corner': {
      'background-color': 'var(--color-primary-600)'
    }
  } as const;

