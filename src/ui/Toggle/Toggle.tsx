import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const toggleVariants = cva('aolda-toggle', {
  variants: {
    variant: {
      default: '',
      primary: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const toggleThumbVariants = cva('aolda-toggle__thumb');

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>,
    VariantProps<typeof toggleVariants> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-label'?: string;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    { className, checked = false, onChange, disabled, variant = 'default', 'aria-label': ariaLabel, ...props },
    ref,
  ) => {
    const handleClick = () => {
      if (!disabled && onChange) {
        onChange(!checked);
      }
    };

    const computedVariant = checked ? 'primary' : variant ?? 'default';

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        className={cn(toggleVariants({ variant: computedVariant, className }))}
        data-variant={computedVariant}
        onClick={handleClick}
        disabled={disabled}
        ref={ref}
        {...props}
      >
        <span
          className={cn(toggleThumbVariants())}
          data-checked={checked ? 'true' : 'false'}
        />
      </button>
    );
  },
);

Toggle.displayName = 'Toggle';

export { Toggle, toggleVariants };
