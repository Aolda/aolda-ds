export const paginationComponents = {
    '.aolda-pagination': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem',
      'user-select': 'none',
      '--aolda-pagination-slot-count': '5',
      '--aolda-pagination-slot-width': '2.5rem',
      '--aolda-pagination-slot-height': '2rem',
      '--aolda-pagination-slot-gap': '0.5rem',
      '--aolda-pagination-window-radius': '0.5rem',
      '--aolda-pagination-track-shift': '0'
    },
    '.aolda-pagination__spacer': {
      'width': '2.25rem',
      'flex-shrink': '0'
    },
    '.aolda-pagination__pages': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': 'var(--aolda-pagination-slot-gap)',
      'min-width': '0',
      'justify-content': 'center'
    },
    '.aolda-pagination__free': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': 'var(--aolda-pagination-slot-gap)'
    },
    '.aolda-pagination__side': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': 'var(--aolda-pagination-slot-gap)'
    },
    '.aolda-pagination__window': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': 'calc( var(--aolda-pagination-slot-width) * var(--aolda-pagination-slot-count) + var(--aolda-pagination-slot-gap) * (var(--aolda-pagination-slot-count) - 1) )',
      'min-height': 'var(--aolda-pagination-slot-height)',
      'overflow': 'hidden'
    },
    '.aolda-pagination__highlight': {
      'position': 'absolute',
      'top': '50%',
      'left': '50%',
      'width': 'var(--aolda-pagination-slot-width)',
      'height': 'var(--aolda-pagination-slot-height)',
      'border-radius': 'var(--aolda-pagination-window-radius)',
      'border': '1px solid var(--color-grayscale-200)',
      'background-color': 'var(--color-base-white)',
      'transform': 'translate(-50%, -50%)',
      'pointer-events': 'none',
      'z-index': '0'
    },
    '.aolda-pagination__window[data-variant=\'filled\'] .aolda-pagination__highlight': {
      'background-color': 'var(--color-primary-600)',
      'border-color': 'transparent',
      'box-shadow': '0 1px 2px rgba(16, 85, 137, 0.3)'
    },
    '.aolda-pagination__window[data-variant=\'default\'] .aolda-pagination__highlight': {
      'display': 'none'
    },
    '.aolda-pagination__window[data-variant=\'underlined\'] .aolda-pagination__highlight': {
      'display': 'none'
    },
    '.aolda-pagination__track': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': 'var(--aolda-pagination-slot-gap)',
      'z-index': '1',
      'transform': 'translateX( calc(var(--aolda-pagination-track-shift) * (var(--aolda-pagination-slot-width) + var(--aolda-pagination-slot-gap))) )'
    },
    '.aolda-pagination__track > *': {
      'flex': '0 0 var(--aolda-pagination-slot-width)'
    },
    '.aolda-pagination__nav-button': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.75rem',
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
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
      'font-variant-numeric': 'tabular-nums',
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '0.71875rem',
      'padding-block': '0.25rem',
      'min-width': 'var(--aolda-pagination-slot-width)',
      'min-height': 'var(--aolda-pagination-slot-height)',
      'background-color': 'transparent',
      'border': '1px solid transparent',
      'border-radius': '0.5rem',
      'cursor': 'pointer'
    },
    '.aolda-pagination__page-button[data-variant=\'default\']': {
      'border-radius': '0',
      'padding-inline': '0.25rem'
    },
    '.aolda-pagination__page-button[data-variant=\'default\'][data-active=\'true\']': {
      'border': 'none'
    },
    '.aolda-pagination__page-button--window': {
      'padding-inline': '0',
      'padding-block': '0',
      'height': 'var(--aolda-pagination-slot-height)'
    },
    '.aolda-pagination__page-button:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__page-button[data-active=\'true\'][data-variant=\'default\']': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-pagination__page-button[data-variant=\'default\'][data-active=\'false\']': {
      'border-color': 'transparent'
    },
    '.aolda-pagination__page-button[data-variant=\'default\'][data-active=\'false\']:hover': {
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
    '.aolda-pagination__page-button--window[data-variant=\'filled\'][data-active=\'true\']': {
      'background-color': 'transparent',
      'color': 'var(--color-base-white)',
      'box-shadow': 'none'
    },
    '.aolda-pagination__ellipsis': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'font-variant-numeric': 'tabular-nums',
      'padding-inline': '0.25rem',
      'min-width': 'var(--aolda-pagination-slot-width)',
      'min-height': 'var(--aolda-pagination-slot-height)'
    },
    '.aolda-pagination__more-button': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'font-variant-numeric': 'tabular-nums',
      'font-size': 'var(--text-content-c4)',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '0.71875rem',
      'padding-block': '0.25rem',
      'min-width': 'var(--aolda-pagination-slot-width)',
      'min-height': 'var(--aolda-pagination-slot-height)',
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

