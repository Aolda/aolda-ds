export const dropdownComponents = {
    '.aolda-dropdown': {
      'display': 'inline-flex',
      'flex-direction': 'column'
    },
    '.aolda-dropdown__label-row': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.25rem',
      'margin-bottom': '0.25rem'
    },
    '.aolda-dropdown__label': {
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'user-select': 'none'
    },
    '.aolda-dropdown__label--required::after': {
      'content': '\' *\'',
      'color': 'var(--color-status-negative)'
    },
    '.aolda-dropdown__description': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'margin-bottom': '0.5rem'
    },
    '.aolda-dropdown__message': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'margin-bottom': '0.5rem'
    },
    '.aolda-dropdown__message[data-variant=\'error\']': {
      'color': 'var(--color-status-negative)',
      'margin-top': '0.5rem'
    },
    '.aolda-dropdown__trigger': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'flex-start',
      'gap': '0.5rem',
      'width': 'var(--aolda-dropdown-trigger-width, 25rem)',
      'padding-inline': '0.90625rem',
      'padding-block': '0.6875rem',
      'border-radius': '0.75rem',
      'border': '1px solid var(--color-grayscale-300)',
      'background-color': 'var(--color-base-white)',
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'color': 'var(--color-base-black)',
      'text-align': 'left',
      'transition': 'border-color 150ms ease',
      'cursor': 'pointer'
    },
    '.aolda-dropdown__trigger:disabled': {
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-grayscale-50)',
      'color': 'var(--color-grayscale-400)',
      'cursor': 'not-allowed'
    },
    '.aolda-dropdown__trigger[data-state=\'open\']': {
      'border-color': 'var(--color-primary-600)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger:focus-visible': {
      'border-color': 'var(--color-primary-600)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger--error': {
      'border-color': 'var(--color-status-negative)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger--error:hover': {
      'border-color': 'var(--color-status-negative)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger--error[data-state=\'open\']': {
      'border-color': 'var(--color-status-negative)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger--error:focus-visible': {
      'border-color': 'var(--color-status-negative)',
      'outline': 'none'
    },
    '.aolda-dropdown__trigger-text': {
      'flex': '1',
      'min-width': '0',
      'overflow': 'hidden',
      'text-overflow': 'ellipsis',
      'white-space': 'nowrap',
      'text-align': 'left'
    },
    '.aolda-dropdown__trigger-placeholder': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-dropdown__trigger-icon': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'margin-left': 'auto',
      'color': 'var(--color-grayscale-600)',
      'transition': 'transform 150ms ease, color 150ms ease'
    },
    '.aolda-dropdown__trigger[data-state=\'open\'] .aolda-dropdown__trigger-icon': {
      'transform': 'rotate(180deg)',
      'color': 'var(--color-primary-600)'
    },
    '.aolda-dropdown__content': {
      'width': 'var(--aolda-dropdown-trigger-width, 25rem)',
      'min-width': 'var(--aolda-dropdown-trigger-width, 25rem)',
      'padding': '0.75rem 1rem',
      'border-radius': '0.5rem',
      'border': '1px solid var(--color-grayscale-300)',
      'background-color': 'var(--color-base-white)',
      'box-shadow': '0 12px 24px rgba(0, 0, 0, 0.08)'
    },
    '.aolda-dropdown__item': {
      'display': 'flex',
      'align-items': 'center',
      'gap': '0.75rem',
      'padding': '0',
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'color': 'var(--color-grayscale-600)',
      'cursor': 'pointer',
      'border': 'none',
      'outline': 'none',
      'min-height': '1.5rem'
    },
    '.aolda-dropdown__item + .aolda-dropdown__item': {
      'margin-top': '0.75rem'
    },
    '.aolda-dropdown__item[data-disabled]': {
      'color': 'var(--color-grayscale-400)',
      'cursor': 'not-allowed'
    },
    '.aolda-dropdown__item[data-highlighted]': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-dropdown__item--selected': {
      'color': 'var(--color-primary-600)'
    }
  } as const;

