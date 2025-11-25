export const textareaComponents = {
    '.aolda-textarea': {
      'display': 'inline-flex',
      'flex-direction': 'column',
      'align-items': 'flex-start',
      '--aolda-textarea-min-width': '0',
      'width': 'auto',
      'min-width': 'var(--aolda-textarea-min-width)',
      'max-width': '100%'
    },
    '.aolda-textarea--size-small': {
      '--aolda-textarea-min-width': '22.5rem'
    },
    '.aolda-textarea--size-medium': {
      '--aolda-textarea-min-width': '30rem'
    },
    '.aolda-textarea--size-large': {
      '--aolda-textarea-min-width': '37.5rem'
    },
    '.aolda-textarea--width-full': {
      'width': '100%',
      '--aolda-textarea-min-width': '0'
    },
    '.aolda-textarea--width-default': {
      'width': 'var(--aolda-textarea-min-width)'
    },
    '.aolda-textarea__label-row': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.25rem',
      'margin-bottom': '0.25rem',
      'width': '100%'
    },
    '.aolda-textarea__label-row--no-description': {
      'margin-bottom': '0.5rem'
    },
    '.aolda-textarea__label': {
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1.5',
      'color': 'var(--color-base-black)',
      'cursor': 'pointer',
      'user-select': 'none'
    },
    '.aolda-textarea__label--size-small': {
      'font-size': 'var(--text-title-h5)',
      'font-weight': 'var(--text-title-h5-weight)'
    },
    '.aolda-textarea__label--required::after': {
      'content': '\' *\'',
      'color': 'var(--color-status-negative)'
    },
    '.aolda-textarea__description': {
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
    '.aolda-textarea__message': {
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
    '.aolda-textarea__description--size-large': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)'
    },
    '.aolda-textarea__message--size-large': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)'
    },
    '.aolda-textarea__message[data-variant=\'error\']': {
      'color': 'var(--color-status-negative)',
      'margin-top': '0.5rem'
    },
    '.aolda-textarea__message[data-variant=\'success\']': {
      'color': 'var(--color-status-positive)',
      'margin-top': '0.5rem'
    },
    '.aolda-textarea__message[data-reserved=\'true\']': {
      'visibility': 'hidden',
      'margin-top': '0.5rem'
    },
    '.aolda-textarea__control': {
      'position': 'relative',
      'display': 'inline-flex',
      'width': '100%',
      'border-radius': '0.75rem',
      'border-width': '1px',
      'border-style': 'solid',
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-base-white)',
      'transition': 'border-color 150ms ease, background-color 150ms ease, color 150ms ease, box-shadow 150ms ease'
    },
    '.aolda-textarea__control--size-small': {
      'min-height': '4.5rem',
      'padding-inline': '0.75rem',
      'padding-block': '0.5rem'
    },
    '.aolda-textarea__control--size-medium': {
      'min-height': '6rem',
      'padding-inline': '0.90625rem',
      'padding-block': '0.5rem'
    },
    '.aolda-textarea__control--size-large': {
      'min-height': '9rem',
      'padding-inline': '1rem',
      'padding-block': '0.75rem'
    },
    '.aolda-textarea__control--state-default': {
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-textarea__control--state-default:focus-within': {
      'border-color': 'var(--color-primary-600)'
    },
    '.aolda-textarea__control--state-error': {
      'border-color': 'var(--color-status-negative)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-textarea__control--state-error:focus-within': {
      'border-color': 'var(--color-status-negative)'
    },
    '.aolda-textarea__control--state-success': {
      'border-color': 'var(--color-status-positive)',
      'background-color': 'var(--color-base-white)'
    },
    '.aolda-textarea__control--state-success:focus-within': {
      'border-color': 'var(--color-status-positive)'
    },
    '.aolda-textarea__control--state-disabled': {
      'border-color': 'var(--color-grayscale-300)',
      'background-color': 'var(--color-grayscale-50)',
      'cursor': 'not-allowed'
    },
    '.aolda-textarea__field': {
      'display': 'block',
      'width': '100%',
      'min-height': '100%',
      'border': 'none',
      'background-color': 'transparent',
      'color': 'var(--color-base-black)',
      'font-family': 'inherit',
      'line-height': '1.5',
      'outline': 'none',
      'resize': 'vertical',
      'padding': '0'
    },
    '.aolda-textarea__field::placeholder': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-textarea__field--size-small': {
      'font-size': 'var(--text-content-c7)',
      'font-weight': 'var(--text-content-c7-weight)'
    },
    '.aolda-textarea__field--size-medium': {
      'font-size': 'var(--text-content-c6)',
      'font-weight': 'var(--text-content-c6-weight)'
    },
    '.aolda-textarea__field--size-large': {
      'font-size': 'var(--text-content-c4)',
      'font-weight': 'var(--text-content-c4-weight)'
    },
    '.aolda-textarea__control--state-disabled .aolda-textarea__field': {
      'color': 'var(--color-grayscale-400)'
    },
    '.aolda-textarea__control--state-disabled .aolda-textarea__field::placeholder': {
      'color': 'var(--color-grayscale-400)'
    },
    '.aolda-textarea__field:disabled': {
      'cursor': 'not-allowed'
    }
  } as const;

