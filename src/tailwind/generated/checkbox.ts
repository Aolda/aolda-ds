export const checkboxComponents = {
    '.aolda-checkbox-group': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem'
    },
    '.aolda-checkbox-control': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1.5rem',
      'height': '1.5rem',
      'border-radius': '0.5rem',
      'border-width': '2px',
      'border-style': 'solid',
      'border-color': 'var(--color-grayscale-600)',
      'background-color': 'var(--color-base-white)',
      'transition': 'background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease',
      'cursor': 'pointer'
    },
    '.aolda-checkbox-control:focus-visible': {
      'outline': '2px solid transparent',
      'box-shadow': '0 0 0 2px var(--color-base-white), 0 0 0 4px var(--color-primary-500)'
    },
    '.aolda-checkbox-control[data-state=\'checked\']': {
      'background-color': 'var(--color-base-black)',
      'border-color': 'transparent',
      'color': 'var(--color-base-white)'
    },
    '.aolda-checkbox-control[data-state=\'indeterminate\']': {
      'background-color': 'var(--color-base-black)',
      'border-color': 'transparent',
      'color': 'var(--color-base-white)'
    },
    '.aolda-checkbox-control[data-disabled=\'true\']': {
      'cursor': 'not-allowed',
      'opacity': '0.5'
    },
    '.aolda-checkbox-control[data-disabled=\'true\'][data-state=\'checked\']': {
      'background-color': 'var(--color-grayscale-400)',
      'border-color': 'transparent'
    },
    '.aolda-checkbox-control[data-disabled=\'true\'][data-state=\'indeterminate\']': {
      'background-color': 'var(--color-grayscale-400)',
      'border-color': 'transparent'
    },
    '.aolda-checkbox-control[data-disabled=\'true\'][data-state=\'unchecked\']': {
      'border-color': 'var(--color-grayscale-400)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-checkbox__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1rem',
      'height': '1rem',
      'color': 'currentColor'
    },
    '.aolda-checkbox__indicator': {
      'width': '0.625rem',
      'height': '0.125rem',
      'border-radius': '0.125rem',
      'background-color': 'currentColor'
    },
    '.aolda-checkbox__label': {
      'font-size': 'var(--text-title-h4)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'cursor': 'pointer',
      'user-select': 'none'
    },
    '.aolda-checkbox__label[data-disabled=\'true\']': {
      'color': 'var(--color-grayscale-400)',
      'cursor': 'not-allowed'
    }
  } as const;

