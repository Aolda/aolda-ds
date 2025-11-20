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
      'font-weight': 'var(--text-content-c4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-500)',
      'background': 'transparent',
      'border': '1px solid transparent',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease'
    },
    '.aolda-tab:focus-visible': {
      'outline': '2px solid transparent'
    },
    '.aolda-tab[data-disabled=\'true\']': {
      'cursor': 'not-allowed',
      'opacity': '0.6'
    },
    '.aolda-tab[data-active=\'true\']': {
      'color': 'var(--color-primary-600)',
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)'
    },
    '.aolda-tab[data-variant=\'underline-light\']': {
      'border-bottom-width': '1px',
      'border-bottom-color': 'var(--color-grayscale-300)'
    },
    '.aolda-tab[data-variant=\'underline-light\'][data-active=\'true\']': {
      'border-bottom-color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'underline-bold\']': {
      'border-bottom-width': '2px',
      'border-bottom-color': 'transparent'
    },
    '.aolda-tab[data-variant=\'underline-bold\'][data-active=\'true\']': {
      'border-bottom-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'overline-bold\']': {
      'border-top-width': '2px',
      'border-top-color': 'transparent'
    },
    '.aolda-tab[data-variant=\'overline-bold\'][data-active=\'true\']': {
      'border-top-color': 'var(--color-primary-600)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-tab[data-variant=\'filled\']': {
      'background-color': 'var(--color-base-white)',
      'border-color': 'transparent',
      'border-radius': '0'
    },
    '.aolda-tab[data-variant=\'filled\'][data-active=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'border-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-tab[data-variant=\'filled-rounded\']': {
      'position': 'relative',
      'z-index': '0',
      'border-radius': '0',
      'background-color': 'var(--color-base-white)',
      'border-color': 'transparent',
      'overflow': 'hidden'
    },
    '.aolda-tab[data-variant=\'filled-rounded\']::before': {
      'content': '\'\'',
      'position': 'absolute',
      'inset-block': '0',
      'inset-inline': 'calc(0.125rem - 1px)',
      'border-radius': '9999px',
      'background-color': 'var(--color-base-white)',
      'transition': 'background-color 150ms ease, border-color 150ms ease',
      'pointer-events': 'none',
      'z-index': '-1'
    },
    '.aolda-tab[data-variant=\'filled-rounded\'][data-active=\'true\']': {
      'color': 'var(--color-base-white)',
      'z-index': '1'
    },
    '.aolda-tab[data-variant=\'filled-rounded\'][data-active=\'true\']::before': {
      'background-color': 'var(--color-primary-600)',
      'border-radius': '9999px'
    },
    '.aolda-tab--first[data-variant=\'filled-rounded\']': {
      'border-top-left-radius': '9999px',
      'border-bottom-left-radius': '9999px'
    },
    '.aolda-tab--last[data-variant=\'filled-rounded\']': {
      'border-top-right-radius': '9999px',
      'border-bottom-right-radius': '9999px'
    },
    '.aolda-tab--first[data-variant=\'filled-rounded\']::before': {
      'inset-block': '0',
      'inset-inline-start': '0',
      'inset-inline-end': 'calc(0.125rem - 1px)',
      'border-top-left-radius': '9999px',
      'border-bottom-left-radius': '9999px'
    },
    '.aolda-tab--last[data-variant=\'filled-rounded\']::before': {
      'inset-block': '0',
      'inset-inline-start': 'calc(0.125rem - 1px)',
      'inset-inline-end': '0',
      'border-top-right-radius': '9999px',
      'border-bottom-right-radius': '9999px'
    },
    '.aolda-tab[data-variant=\'filled-rounded-edges\']': {
      'border-radius': '0',
      'background-color': 'var(--color-base-white)',
      'border-color': 'transparent'
    },
    '.aolda-tab[data-variant=\'filled-rounded-edges\'][data-active=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'border-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-tab--first[data-variant=\'filled-rounded-edges\']': {
      'border-top-left-radius': '9999px',
      'border-bottom-left-radius': '9999px'
    },
    '.aolda-tab--last[data-variant=\'filled-rounded-edges\']': {
      'border-top-right-radius': '9999px',
      'border-bottom-right-radius': '9999px'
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

