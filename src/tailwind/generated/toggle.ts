export const toggleComponents = {
    '.aolda-toggle': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'border-radius': '9999px',
      'padding': '0.125rem',
      'width': '2.75rem',
      'height': '1.5rem',
      'border': 'none',
      'transition': 'background-color 150ms ease, box-shadow 150ms ease',
      'cursor': 'pointer'
    },
    '.aolda-toggle[data-variant=\'default\']': {
      'background-color': 'var(--color-grayscale-400)'
    },
    '.aolda-toggle[data-variant=\'primary\']': {
      'background-color': 'var(--color-primary-600)'
    },
    '.aolda-toggle:focus-visible': {
      'outline': '2px solid transparent',
      'box-shadow': '0 0 0 2px var(--color-base-white), 0 0 0 4px var(--color-primary-500)'
    },
    '.aolda-toggle[disabled]': {
      'cursor': 'not-allowed',
      'opacity': '0.5'
    },
    '.aolda-toggle__thumb': {
      'display': 'block',
      'width': '1.25rem',
      'height': '1.25rem',
      'border-radius': '9999px',
      'background-color': 'var(--color-base-white)',
      'transition': 'transform 200ms ease',
      'transform': 'translateX(0)'
    },
    '.aolda-toggle__thumb[data-checked=\'true\']': {
      'transform': 'translateX(1.25rem)'
    }
  } as const;

