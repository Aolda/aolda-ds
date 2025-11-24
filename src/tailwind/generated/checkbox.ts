export const checkboxComponents = {
    '.aolda-checkbox-group': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem'
    },
    '.aolda-checkbox__control-wrapper': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center'
    },
    '.aolda-checkbox-control': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1.5rem',
      'height': '1.5rem',
      'border-radius': '0.5rem',
      'color': 'var(--color-grayscale-600)',
      'transition': 'color 150ms ease, opacity 150ms ease',
      'cursor': 'pointer'
    },
    '.aolda-checkbox-control:focus-visible': {
      'outline': '2px solid transparent'
    },
    '.aolda-checkbox-control[data-state=\'checked\']': {
      'color': 'var(--color-base-black)'
    },
    '.aolda-checkbox-control[data-state=\'indeterminate\']': {
      'color': 'var(--color-base-black)'
    },
    '.aolda-checkbox-control--tone-primary[data-state=\'checked\']': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-checkbox-control--tone-primary[data-state=\'indeterminate\']': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-checkbox-control[data-disabled=\'true\']': {
      'opacity': '0.5',
      'cursor': 'not-allowed'
    },
    '.aolda-checkbox__icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1.5rem',
      'height': '1.5rem',
      'color': 'currentColor',
      'position': 'relative'
    },
    '.aolda-checkbox__graphic': {
      'position': 'absolute',
      'inset': '0',
      'opacity': '0',
      'transition': 'opacity 150ms ease'
    },
    '.aolda-checkbox__graphic--unfilled': {
      'opacity': '1'
    },
    '.aolda-checkbox__icon[data-state=\'checked\'] .aolda-checkbox__graphic--filled': {
      'opacity': '1'
    },
    '.aolda-checkbox__icon[data-state=\'checked\'] .aolda-checkbox__graphic--unfilled': {
      'opacity': '0'
    },
    '.aolda-checkbox__indicator': {
      'display': 'block',
      'width': '0.625rem',
      'height': '0.125rem',
      'border-radius': '0.125rem',
      'background-color': 'currentColor',
      'pointer-events': 'none',
      'position': 'absolute',
      'transition': 'opacity 150ms ease',
      'opacity': '0'
    },
    '.aolda-checkbox__icon[data-state=\'indeterminate\'] .aolda-checkbox__indicator': {
      'opacity': '1'
    },
    '.aolda-checkbox__label': {
      'cursor': 'pointer',
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'user-select': 'none'
    },
    '.aolda-checkbox__label[data-disabled=\'true\']': {
      'color': 'var(--color-grayscale-400)',
      'cursor': 'not-allowed'
    }
  } as const;

