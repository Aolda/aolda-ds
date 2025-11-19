export const modalComponents = {
    '.aolda-modal__overlay': {
      'position': 'fixed',
      'inset': '0',
      'background-color': 'rgba(0, 0, 0, 0.4)',
      'backdrop-filter': 'blur(1px)',
      'z-index': '999'
    },
    '.aolda-modal__content': {
      'position': 'fixed',
      'left': '50%',
      'top': '50%',
      'transform': 'translate(-50%, -50%)',
      'z-index': '1000',
      'background-color': 'var(--color-base-white)',
      'color': 'var(--color-foreground)',
      'border': '1px solid var(--color-border)',
      'border-radius': '0.75rem',
      'box-shadow': '0 10px 30px rgba(0, 0, 0, 0.12)',
      'padding-inline': '32px',
      'padding-block': '28px',
      'max-width': '90vw',
      'max-height': '85vh',
      'overflow': 'auto',
      'outline': 'none'
    }
  } as const;

