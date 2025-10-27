export const searchComponents = {
    '.aolda-search': {
      'display': 'inline-flex',
      'align-items': 'center',
      'background-color': 'var(--color-base-white)',
      'border': '1px solid var(--color-grayscale-300)',
      'border-radius': '0.75rem',
      'transition': 'border-color 150ms ease, box-shadow 150ms ease'
    },
    '.aolda-search:focus-within': {
      'border-color': 'var(--color-primary-600)',
      'box-shadow': '0 0 0 2px var(--color-base-white), 0 0 0 4px var(--color-primary-100)'
    },
    '.aolda-search__dropdown-trigger': {
      'display': 'inline-flex',
      'align-items': 'center',
      'position': 'relative',
      'gap': '0.5rem',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '1rem',
      'padding-block': '0.75rem',
      'border-right': 'none',
      'border-top-left-radius': '0.75rem',
      'border-bottom-left-radius': '0.75rem',
      'background': 'transparent',
      'cursor': 'pointer',
      'transition': 'background-color 150ms ease, color 150ms ease'
    },
    '.aolda-search__dropdown-trigger::after': {
      'content': '\'\'',
      'position': 'absolute',
      'top': '0.9375rem',
      'bottom': '0.9375rem',
      'right': '0',
      'width': '1px',
      'background-color': 'var(--color-primary-600)',
      'pointer-events': 'none'
    },
    '.aolda-search__dropdown-trigger:hover': {
      'background-color': 'var(--color-grayscale-50)'
    },
    '.aolda-search__dropdown': {
      'position': 'absolute',
      'top': '100%',
      'left': '0',
      'margin-top': '0.25rem',
      'min-width': '8rem',
      'background-color': 'var(--color-base-white)',
      'border': '1px solid var(--color-grayscale-300)',
      'border-radius': '0.75rem',
      'box-shadow': '0 8px 16px rgba(0, 0, 0, 0.08)',
      'z-index': '10',
      'overflow': 'hidden'
    },
    '.aolda-search__dropdown-wrapper': {
      'position': 'relative'
    },
    '.aolda-search__dropdown-item': {
      'display': 'block',
      'width': '100%',
      'text-align': 'left',
      'padding-inline': '1rem',
      'padding-block': '0.5rem',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'background': 'transparent',
      'border': 'none',
      'cursor': 'pointer',
      'transition': 'background-color 150ms ease'
    },
    '.aolda-search__dropdown-item:hover': {
      'background-color': 'var(--color-grayscale-50)'
    },
    '.aolda-search__dropdown-item:first-child': {
      'border-top-left-radius': '0.75rem',
      'border-top-right-radius': '0.75rem'
    },
    '.aolda-search__dropdown-item:last-child': {
      'border-bottom-left-radius': '0.75rem',
      'border-bottom-right-radius': '0.75rem'
    },
    '.aolda-search__input': {
      'flex': '1 1 auto',
      'border': 'none',
      'background': 'transparent',
      'font-size': 'var(--text-content-c4)',
      'line-height': '1.5',
      'color': 'var(--color-grayscale-600)',
      'padding-inline': '1rem',
      'padding-block': '0.75rem',
      'outline': 'none'
    },
    '.aolda-search__input::placeholder': {
      'color': 'var(--color-grayscale-600)'
    },
    '.aolda-search__action': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'padding-inline': '1rem',
      'padding-block': '0.75rem',
      'color': 'var(--color-grayscale-600)',
      'background': 'none',
      'border': 'none',
      'cursor': 'pointer',
      'transition': 'color 150ms ease'
    },
    '.aolda-search__action:hover': {
      'color': 'var(--color-primary-600)'
    },
    '.aolda-search__icon-trigger': {
      'display': 'inline-flex',
      'align-items': 'center',
      'justify-content': 'center',
      'padding': '0.75rem',
      'background': 'var(--color-base-white)',
      'border': 'none',
      'color': 'var(--color-grayscale-600)',
      'border-radius': '0.75rem',
      'cursor': 'pointer',
      'transition': 'color 150ms ease, background-color 150ms ease'
    },
    '.aolda-search__icon-trigger:hover': {
      'background-color': 'var(--color-grayscale-50)'
    },
    '.aolda-search__icon-trigger:focus-visible': {
      'outline': '2px solid transparent',
      'box-shadow': '0 0 0 2px var(--color-base-white), 0 0 0 4px var(--color-primary-100)'
    }
  } as const;

