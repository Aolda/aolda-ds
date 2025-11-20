export const progressComponents = {
    '.aolda-progress': {
      'display': 'inline-flex',
      'flex-direction': 'column',
      'justify-content': 'center',
      'gap': '0.25rem',
      'width': 'var(--aolda-progress-width, 15rem)',
      'min-height': '2.25rem'
    },
    '.aolda-progress__header': {
      'display': 'flex',
      'align-items': 'center',
      'justify-content': 'space-between',
      'height': '1.5rem'
    },
    '.aolda-progress__label': {
      'font-size': 'var(--text-title-h5)',
      'font-weight': 'var(--text-title-h5-weight)',
      'line-height': '1.4',
      'color': 'var(--color-base-black)'
    },
    '.aolda-progress__value': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'line-height': '1.4',
      'font-variant-numeric': 'tabular-nums',
      'color': 'var(--color-base-black)'
    },
    '.aolda-progress__track': {
      'position': 'relative',
      'height': '0.5rem',
      'border-radius': '2.625rem',
      'background-color': 'var(--color-secondary-100)',
      'overflow': 'hidden'
    },
    '.aolda-progress__fill': {
      'height': '100%',
      'width': '0%',
      'border-radius': 'inherit',
      'background-color': 'var(--color-primary-400)',
      'transition': 'width 200ms ease'
    },
    '.aolda-progress[data-variant=\'warning\'] .aolda-progress__fill': {
      'background-color': 'var(--color-status-warning)'
    },
    '.aolda-progress[data-variant=\'negative\'] .aolda-progress__fill': {
      'background-color': 'var(--color-status-negative)'
    }
  } as const;

