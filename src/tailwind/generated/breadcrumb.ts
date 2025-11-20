export const breadcrumbComponents = {
    '.aolda-breadcrumb': {
      'display': 'flex',
      'align-items': 'center',
      'gap': '0.75rem'
    },
    '.aolda-breadcrumb--variant-contained': {
      'padding-block': '0.5rem',
      'padding-inline': '0.5rem',
      'border': '1px solid var(--color-grayscale-400)',
      'border-radius': '0.75rem',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-breadcrumb--variant-highlight': {
      'padding': '0.5rem'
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
    '.aolda-breadcrumb__step': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'min-width': '3rem',
      'height': '1.5rem',
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1',
      'border-radius': '0.5rem',
      'transition': 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
      'color': 'var(--color-base-black)',
      'gap': '0.5rem'
    },
    '.aolda-breadcrumb__step[data-icon-only=\'true\']': {
      'min-width': 'auto',
      'gap': '0'
    },
    '.aolda-breadcrumb__step-label': {
      'display': 'inline-flex',
      'align-items': 'center'
    },
    '.aolda-breadcrumb__step-icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'line-height': '0'
    },
    '.aolda-breadcrumb__step[data-current=\'false\']': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-breadcrumb__step--variant-highlight': {
      'padding-inline': '1rem',
      'padding-block': '0.5rem',
      'height': '2.5rem',
      'border-radius': '0.75rem',
      'background-color': 'transparent'
    },
    '.aolda-breadcrumb__step--variant-highlight[data-current=\'true\']': {
      'background-color': 'var(--color-primary-500)',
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
      'cursor': 'pointer',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'line-height': '1'
    },
    '.aolda-breadcrumb__step-link:hover': {
      'color': 'var(--color-primary-600)'
    }
  } as const;

