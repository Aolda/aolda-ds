export const inputComponents = {
    '.aolda-input': {
      'display': 'inline-flex',
      'flex-direction': 'column',
      'align-items': 'flex-start',
      '--aolda-input-min-width': '0',
      'width': 'auto',
      'min-width': 'var(--aolda-input-min-width)',
      'max-width': '100%'
    },
    '.aolda-input--size-small': {
      '--aolda-input-min-width': '240px'
    },
    '.aolda-input--size-medium': {
      '--aolda-input-min-width': '320px'
    },
    '.aolda-input--size-large': {
      '--aolda-input-min-width': '400px'
    },
    '.aolda-input--width-full': {
      'width': '100%',
      '--aolda-input-min-width': '0'
    },
    '.aolda-input--width-default': {
      'width': 'var(--aolda-input-min-width)'
    },
    '.aolda-input__label-row': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.25rem',
      'margin-bottom': '0.25rem',
      'width': '100%'
    },
    '.aolda-input__label-row--no-description': {
      'margin-bottom': '0.5rem'
    },
    '.aolda-input__label': {
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'cursor': 'pointer',
      'user-select': 'none'
    },
    '.aolda-input__label--size-small': {
      'font-size': 'var(--text-title-h5)',
      'font-weight': 'var(--text-title-h5-weight)'
    },
    '.aolda-input__required': {
      'color': 'var(--color-status-negative)'
    },
    '.aolda-input__description': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'margin-bottom': '0.5rem',
      'width': '100%',
      'max-width': '100%',
      'overflow-wrap': 'break-word',
      'contain': 'inline-size',
      'white-space': 'nowrap'
    },
    '.aolda-input__message': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'margin-bottom': '0',
      'width': '100%',
      'max-width': '100%',
      'overflow-wrap': 'break-word',
      'contain': 'inline-size',
      'white-space': 'nowrap'
    },
    '.aolda-input__description--size-large': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)'
    },
    '.aolda-input__message--size-large': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)'
    },
    '.aolda-input__message[data-variant=\'error\']': {
      'color': 'var(--color-status-negative)',
      'margin-top': '0.5rem'
    },
    '.aolda-input__message[data-variant=\'success\']': {
      'color': 'var(--color-status-positive)',
      'margin-top': '0.5rem'
    },
    '.aolda-input__message[data-reserved=\'true\']': {
      'visibility': 'hidden',
      'margin-top': '0.5rem'
    },
    '.aolda-input__control': {
      'position': 'relative',
      'display': 'inline-flex',
      'width': '100%'
    },
    '.aolda-input__field': {
      'width': '100%',
      'border-radius': '0.75rem',
      'border-width': '1px',
      'border-style': 'solid',
      'transition': 'border-color 150ms ease, background-color 150ms ease, color 150ms ease, box-shadow 150ms ease',
      'font-family': 'inherit',
      'color': 'var(--color-base-black)',
      'background-color': 'var(--color-base-white)',
      'outline': 'none'
    },
    '.aolda-input__field::placeholder': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-input__field--size-small': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)',
      'padding-inline': '0.75rem',
      'padding-block': '0.5rem'
    },
    '.aolda-input__field--size-medium': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)',
      'padding-inline': '0.90625rem',
      'padding-block': '0.6875rem'
    },
    '.aolda-input__field--size-large': {
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)',
      'padding-inline': '1rem',
      'padding-block': '0.75rem'
    },
    '.aolda-input__field--state-default': {
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-input__field--state-default:focus-visible': {
      'border-color': 'var(--color-primary-600)'
    },
    '.aolda-input__field--state-error': {
      'border-color': 'var(--color-status-negative)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-input__field--state-error:focus-visible': {
      'border-color': 'var(--color-status-negative)'
    },
    '.aolda-input__field--state-success': {
      'border-color': 'var(--color-status-positive)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-input__field--state-success:focus-visible': {
      'border-color': 'var(--color-status-positive)'
    },
    '.aolda-input__field--state-disabled': {
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-grayscale-50)',
      'cursor': 'not-allowed',
      'color': 'var(--color-grayscale-400)'
    },
    '.aolda-input__field:disabled': {
      'cursor': 'not-allowed'
    },
    '.aolda-input__icon': {
      'position': 'absolute',
      'top': '50%',
      'transform': 'translateY(-50%)',
      'pointer-events': 'none',
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-input__icon--interactive': {
      'pointer-events': 'auto'
    },
    '.aolda-input__icon--size-small': {
      'right': '0.75rem'
    },
    '.aolda-input__icon--size-medium': {
      'right': '0.90625rem'
    },
    '.aolda-input__icon--size-large': {
      'right': '1rem'
    }
  } as const;

