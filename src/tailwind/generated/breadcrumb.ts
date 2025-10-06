export const breadcrumbComponents = {
    '.aolda-breadcrumb': {
      'display': 'flex',
      'align-items': 'center',
      'gap': '0.75rem'
    },
    '.aolda-breadcrumb--variant-contained': {
      'padding-block': '0.75rem',
      'padding-inline': '0.5rem',
      'border': '1px solid var(--color-grayscale-400)',
      'border-radius': '0.75rem',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-breadcrumb--variant-highlight': {
      'padding-block': '0.75rem',
      'padding-inline': '0.5rem'
    },
    '.aolda-breadcrumb__list': {
      'display': 'flex',
      'align-items': 'center',
      'gap': '0.75rem',
      'margin': '0',
      'padding': '0',
      'list-style': 'none'
    },
    '.aolda-breadcrumb__item': {
      'display': 'flex',
      'align-items': 'center',
      'gap': '0.75rem'
    },
    '.aolda-breadcrumb__separator': {
      'color': 'var(--color-grayscale-600)',
      'display': 'flex',
      'align-items': 'center'
    },
    '.aolda-breadcrumb__home-button': {
      'color': 'var(--color-base-black)',
      'display': 'inline-flex',
      'align-items': 'center',
      'transition': 'color 150ms ease'
    },
    '.aolda-breadcrumb__home-button:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-breadcrumb__step': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'min-width': '3rem',
      'height': '1.5rem',
      'font-size': 'var(--text-title-h4)',
      'line-height': '1.5',
      'border-radius': '0.5rem',
      'transition': 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
      'color': 'var(--color-base-black)'
    },
    '.aolda-breadcrumb__step[data-current=\'false\']': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-breadcrumb__step--variant-highlight': {
      'padding-inline': '1rem',
      'padding-block': '0.5rem',
      'min-height': '2rem',
      'border-radius': '0.75rem',
      'background-color': 'transparent'
    },
    '.aolda-breadcrumb__step--variant-highlight[data-current=\'true\']': {
      'background-color': 'var(--color-primary-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-breadcrumb__step-link': {
      'color': 'inherit',
      'text-decoration': 'none',
      'transition': 'color 150ms ease',
      'background': 'none',
      'border': 'none',
      'padding': '0',
      'font': 'inherit',
      'cursor': 'pointer'
    },
    '.aolda-breadcrumb__step-link:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-breadcrumb__label': {
      'font-size': 'var(--text-title-h4)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'cursor': 'pointer',
      'user-select': 'none',
      'transition': 'color 150ms ease'
    },
    '.aolda-breadcrumb__label[data-disabled=\'true\']': {
      'color': 'var(--color-grayscale-600)',
      'cursor': 'not-allowed'
    }
  } as const;

