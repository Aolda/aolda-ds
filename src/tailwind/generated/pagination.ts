export const paginationComponents = {
    '.aolda-pagination': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem',
      'user-select': 'none'
    },
    '.aolda-pagination__spacer': {
      'width': '2.25rem',
      'flex-shrink': '0'
    },
    '.aolda-pagination__pages': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem',
      'min-width': '0',
      'justify-content': 'center'
    },
    '.aolda-pagination__nav-button': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.75rem',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'padding-block': '0.25rem',
      'padding-inline': '0',
      'background': 'none',
      'border': 'none',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, opacity 150ms ease'
    },
    '.aolda-pagination__nav-button:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__nav-button[disabled]': {
      'cursor': 'not-allowed',
      'opacity': '0.5'
    },
    '.aolda-pagination__page-button': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '0.71875rem',
      'padding-block': '0.25rem',
      'background-color': 'transparent',
      'border': '1px solid transparent',
      'border-radius': '0.5rem',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease'
    },
    '.aolda-pagination__page-button:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__page-button[data-active=\'true\'][data-variant=\'default\']': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__page-button[data-variant=\'filled\']': {
      'border-radius': '0.75rem'
    },
    '.aolda-pagination__page-button[data-variant=\'filled\'][data-active=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)',
      'box-shadow': '0 1px 2px rgba(16, 85, 137, 0.3)'
    },
    '.aolda-pagination__page-button[data-variant=\'filled\'][data-active=\'false\']': {
      'background-color': 'transparent'
    },
    '.aolda-pagination__page-button[data-variant=\'filled\'][data-active=\'false\']:hover': {
      'background-color': 'var(--color-grayscale-100)'
    },
    '.aolda-pagination__page-button[data-variant=\'underlined\']': {
      'border-radius': '0',
      'border-bottom-width': '2px',
      'border-bottom-color': 'transparent'
    },
    '.aolda-pagination__page-button[data-variant=\'underlined\'][data-active=\'true\']': {
      'border-bottom-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__page-button[data-variant=\'underlined\'][data-active=\'false\']:hover': {
      'border-bottom-color': 'var(--color-grayscale-300)'
    },
    '.aolda-pagination__ellipsis': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'padding-inline': '0.25rem'
    },
    '.aolda-pagination__more-button': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'font-size': 'var(--text-content-c4)',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '0.71875rem',
      'padding-block': '0.25rem',
      'border': '1px solid transparent',
      'border-radius': '0.5rem',
      'background': 'none',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, background-color 150ms ease'
    },
    '.aolda-pagination__more-button:hover': {
      'color': 'var(--color-primary-600)',
      'background-color': 'var(--color-grayscale-100)'
    }
  } as const;

