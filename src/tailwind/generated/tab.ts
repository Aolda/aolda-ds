export const tabComponents = {
    '.aolda-tabs': {
      'display': 'inline-flex'
    },
    '.aolda-tab': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.75rem',
      'padding-inline': '1.25rem',
      'padding-block': '0.5rem',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-500)',
      'background': 'transparent',
      'border': '1px solid transparent',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease'
    },
    '.aolda-tab:focus-visible': {
      'outline': '2px solid transparent',
      'box-shadow': '0 0 0 2px var(--color-base-white), 0 0 0 4px var(--color-primary-200)'
    },
    '.aolda-tab[data-disabled=\'true\']': {
      'cursor': 'not-allowed',
      'opacity': '0.6'
    },
    '.aolda-tab[data-active=\'true\']': {
      'color': 'var(--color-primary-600)',
      'font-size': 'var(--text-title-h4)'
    },
    '.aolda-tab[data-variant=\'bottom-border-1\']': {
      'border-bottom-width': '1px',
      'border-bottom-color': 'var(--color-grayscale-300)'
    },
    '.aolda-tab[data-variant=\'bottom-border-1\'][data-active=\'true\']': {
      'border-bottom-color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'bottom-border-2\']': {
      'border-bottom-width': '2px',
      'border-bottom-color': 'transparent'
    },
    '.aolda-tab[data-variant=\'bottom-border-2\'][data-active=\'true\']': {
      'border-bottom-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'top-border-2\']': {
      'border-top-width': '2px',
      'border-top-color': 'transparent'
    },
    '.aolda-tab[data-variant=\'top-border-2\'][data-active=\'true\']': {
      'border-top-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'filled\']': {
      'border-radius': '0.75rem'
    },
    '.aolda-tab[data-variant=\'filled\'][data-active=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-tab[data-variant=\'filled\']:not([data-active=\'true\'])': {
      'color': 'var(--color-grayscale-500)'
    },
    '.aolda-tab[data-variant=\'filled-rounded\']': {
      'border-radius': '9999px'
    },
    '.aolda-tab[data-variant=\'filled-rounded\'][data-active=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-tab[data-variant=\'top-border-rounded\']': {
      'border-top-width': '2px',
      'border-top-color': 'transparent',
      'border-top-left-radius': '0',
      'border-top-right-radius': '0'
    },
    '.aolda-tab[data-variant=\'top-border-rounded\'][data-active=\'true\']': {
      'border-top-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-tab--first[data-variant=\'filled-rounded\']': {
      'border-top-left-radius': '9999px',
      'border-bottom-left-radius': '9999px'
    },
    '.aolda-tab--last[data-variant=\'filled-rounded\']': {
      'border-top-right-radius': '9999px',
      'border-bottom-right-radius': '9999px'
    },
    '.aolda-tab--last[data-variant=\'top-border-rounded\']': {
      'border-top-right-radius': '9999px'
    },
    '.aolda-tab__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'margin-right': '0.75rem',
      'width': '1.5rem',
      'height': '1.5rem'
    }
  } as const;

