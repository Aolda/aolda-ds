export const radioComponents = {
    '.aolda-radio-group': {
      'display': 'inline-flex',
      'flex-direction': 'column',
      'gap': '1rem'
    },
    '.aolda-radio-row': {
      'display': 'inline-flex',
      'align-items': 'center',
      'gap': '0.5rem',
      'min-height': '1.5rem'
    },
    '.aolda-radio-row > div:first-child': {
      'display': 'inline-flex',
      'align-items': 'center',
      'height': '1.5rem'
    },
    '.aolda-radio-control': {
      'position': 'relative',
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'width': '1.5rem',
      'height': '1.5rem',
      'box-sizing': 'border-box',
      'border-radius': '9999px',
      'border': '2px solid var(--color-grayscale-600)',
      'background-color': 'var(--color-base-white)',
      'transition': 'border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease, opacity 150ms ease',
      'cursor': 'pointer'
    },
    '.aolda-radio-control:focus-visible': {
      'outline': '2px solid transparent'
    },
    '.aolda-radio-control[data-disabled=\'true\']': {
      'cursor': 'not-allowed',
      'opacity': '0.5'
    },
    '.aolda-radio-dot': {
      'position': 'absolute',
      'inset': '0.25rem',
      'border-radius': '9999px',
      'background-color': 'var(--color-grayscale-600)',
      'opacity': '0',
      'transition': 'opacity 150ms ease'
    },
    '.aolda-radio-dot[data-checked=\'true\']': {
      'opacity': '1'
    },
    '.aolda-radio-label': {
      'display': 'inline-flex',
      'align-items': 'center',
      'height': '1.5rem',
      'font-size': 'var(--text-title-h4)',
      'font-weight': 'var(--text-title-h4-weight)',
      'line-height': '1',
      'color': 'var(--color-base-black)',
      'cursor': 'pointer',
      'user-select': 'none'
    },
    '.aolda-radio-label[data-disabled=\'true\']': {
      'color': 'var(--color-grayscale-400)',
      'cursor': 'not-allowed'
    }
  } as const;

