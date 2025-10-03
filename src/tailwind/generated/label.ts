export const labelComponents = {
    '.aolda-label': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'gap': '0.5rem',
      'cursor': 'pointer',
      'user-select': 'none',
      'line-height': '1.5',
      'transition': 'background-color 150ms ease, color 150ms ease, border-color 150ms ease',
      'border': '1px solid transparent'
    },
    '.aolda-label--size-large': {
      'font-size': 'var(--text-title-h4)',
      'border-radius': '0.75rem',
      'padding-inline': '1rem',
      'padding-block': '0.75rem'
    },
    '.aolda-label--size-small': {
      'font-size': 'var(--text-title-h5)',
      'border-radius': '0.75rem',
      'padding-inline': '1rem',
      'padding-block': '0.4375rem'
    },
    '.aolda-label--icon-right': {
      'flex-direction': 'row-reverse'
    },
    '.aolda-label--rounded': {
      'border-radius': '9999px'
    },
    '.aolda-label__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center'
    },
    '.aolda-label--variant-black': {
      'background-color': 'var(--color-base-black)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-label--variant-black:hover': {
      'background-color': 'var(--color-grayscale-400)'
    },
    '.aolda-label--variant-grayscale': {
      'background-color': 'var(--color-grayscale-600)',
      'color': 'var(--color-base-white)'
    },
    '.aolda-label--variant-grayscale:hover': {
      'background-color': 'var(--color-grayscale-700)'
    },
    '.aolda-label--variant-grayscale-outlined': {
      'background-color': 'var(--color-grayscale-200)',
      'color': 'var(--color-grayscale-600)',
      'border': '1px solid var(--color-grayscale-600)'
    },
    '.aolda-label--variant-grayscale-outlined:hover': {
      'background-color': 'var(--color-grayscale-300)'
    },
    '.aolda-label--variant-primary-outlined': {
      'background-color': 'var(--color-primary-50)',
      'color': 'var(--color-primary-600)',
      'border': '1px solid var(--color-primary-600)'
    },
    '.aolda-label--variant-primary-outlined:hover': {
      'background-color': 'var(--color-primary-100)'
    },
    '.aolda-label--variant-positive': {
      'background-color': '#F1FDF1',
      'color': 'var(--color-status-positive)',
      'border': '1px solid var(--color-status-positive)'
    },
    '.aolda-label--variant-positive:hover': {
      'background-color': '#DBF6DB'
    },
    '.aolda-label--variant-warning': {
      'background-color': '#FDF7F1',
      'color': 'var(--color-status-warning)',
      'border': '1px solid var(--color-status-warning)'
    },
    '.aolda-label--variant-warning:hover': {
      'background-color': '#FEF0E0'
    },
    '.aolda-label--variant-negative': {
      'background-color': '#FDF6F1',
      'color': 'var(--color-status-negative)',
      'border': '1px solid var(--color-status-negative)'
    },
    '.aolda-label--variant-negative:hover': {
      'background-color': '#F9DDDD'
    },
    '.aolda-label--variant-positive-dashed': {
      'background-color': '#F1FDF1',
      'color': 'var(--color-status-positive)',
      'border': '1px dashed var(--color-status-positive)'
    },
    '.aolda-label--variant-positive-dashed:hover': {
      'background-color': '#DBF6DB'
    },
    '.aolda-label--variant-warning-dashed': {
      'background-color': '#FDF7F1',
      'color': 'var(--color-status-warning)',
      'border': '1px dashed var(--color-status-warning)'
    },
    '.aolda-label--variant-warning-dashed:hover': {
      'background-color': '#FEF0E0'
    },
    '.aolda-label--variant-negative-dashed': {
      'background-color': '#FDF6F1',
      'color': 'var(--color-status-negative)',
      'border': '1px dashed var(--color-status-negative)'
    },
    '.aolda-label--variant-negative-dashed:hover': {
      'background-color': '#F9DDDD'
    }
  } as const;

