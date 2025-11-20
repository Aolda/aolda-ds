export const tableComponents = {
    '.aolda-table__container': {
      'width': '100%',
      'overflow-x': 'auto',
      'border': '1px solid var(--color-border)',
      'border-radius': '0.75rem',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-table': {
      'width': 'max-content',
      'border-collapse': 'separate',
      'border-spacing': '0',
      'background-color': 'inherit'
    },
    '.aolda-table--layout-fixed': {
      'table-layout': 'fixed'
    },
    '.aolda-table thead .aolda-table__row': {
      'background-color': 'var(--color-primary-50)',
      'color': 'var(--color-base-black)'
    },
    '.aolda-table__head-cell': {
      'font-size': 'var(--text-content-c4)',
      'font-weight': '600',
      'line-height': '1.5',
      'border-bottom': '1px solid var(--color-grayscale-200)',
      'text-align': 'center',
      'vertical-align': 'middle',
      'background-color': 'inherit',
      'transition': 'background-color 0.15s ease, color 0.15s ease',
      'white-space': 'nowrap',
      'min-width': '120px',
      'color': 'inherit',
      'letter-spacing': '0.01em',
      'padding-block': '0.75rem',
      'padding-inline': '1rem',
      'width': '120px'
    },
    '.aolda-table__cell': {
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'line-height': '1.5',
      'border-bottom': '1px solid var(--color-grayscale-200)',
      'text-align': 'center',
      'vertical-align': 'middle',
      'background-color': 'inherit',
      'transition': 'background-color 0.15s ease, color 0.15s ease',
      'white-space': 'nowrap',
      'min-width': '120px',
      'color': 'var(--color-foreground)',
      'padding-block': '1rem',
      'padding-inline': '1rem',
      'width': '120px'
    },
    '.aolda-table__cell--align-left': {
      'text-align': 'left'
    },
    '.aolda-table__head-cell--align-left': {
      'text-align': 'left'
    },
    '.aolda-table--density-comfortable .aolda-table__head-cell': {
      'padding-block': '0.75rem',
      'padding-inline': '1rem'
    },
    '.aolda-table--density-comfortable .aolda-table__cell': {
      'padding-block': '1rem',
      'padding-inline': '1rem'
    },
    '.aolda-table--density-compact .aolda-table__head-cell': {
      'padding-block': '0.5rem',
      'padding-inline': '0.75rem'
    },
    '.aolda-table--density-compact .aolda-table__cell': {
      'padding-block': '0.5rem',
      'padding-inline': '0.75rem'
    },
    '.aolda-table tbody .aolda-table__row:last-child .aolda-table__cell': {
      'border-bottom': 'none'
    },
    '.aolda-table--row-striped tbody .aolda-table__row:nth-child(even) .aolda-table__cell': {
      'background-color': 'var(--color-grayscale-50)'
    },
    '.aolda-table__row--interactive:hover .aolda-table__cell': {
      'background-color': 'var(--color-primary-50)',
      'cursor': 'pointer'
    },
    '.aolda-table__row--interactive:focus-within .aolda-table__cell': {
      'background-color': 'var(--color-primary-50)'
    },
    '.aolda-table__cell--align-center': {
      'text-align': 'center'
    },
    '.aolda-table__head-cell--align-center': {
      'text-align': 'center'
    },
    '.aolda-table__cell--align-right': {
      'text-align': 'right'
    },
    '.aolda-table__head-cell--align-right': {
      'text-align': 'right'
    },
    '.aolda-table__caption': {
      'caption-side': 'bottom',
      'padding-top': '0.75rem',
      'padding-inline': '0.5rem',
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)',
      'line-height': '1.4',
      'color': 'var(--color-grayscale-700)',
      'text-align': 'left'
    },
    '.aolda-table__empty': {
      'text-align': 'center',
      'color': 'var(--color-grayscale-700)',
      'padding-block': '2.5rem',
      'padding-inline': '1rem',
      'border-bottom': 'none'
    },
    '.aolda-table__empty[data-variant=\'subtle\']': {
      'color': 'var(--color-grayscale-600)'
    }
  } as const;

