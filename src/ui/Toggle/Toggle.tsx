import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const toggleVariants = cva(
  'relative inline-flex items-center rounded-full px-0.5 py-0.5 transition-colors cursor-pointer focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-grayscale-400',
        primary: 'bg-primary-600',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const toggleThumbVariants = cva(
  'block rounded-full bg-white transition-transform duration-200 ease-in-out',
  {
    variants: {
      size: {
        default: 'h-5 w-5',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

export interface ToggleProps 
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>,
    VariantProps<typeof toggleVariants> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-label'?: string;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, checked = false, onChange, disabled, 'aria-label': ariaLabel, ...props }, ref) => {
    const handleClick = () => {
      if (!disabled && onChange) {
        onChange(!checked);
      }
    };

    const computedVariant = checked ? 'primary' : 'default';

    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        className={cn(
          toggleVariants({ variant: computedVariant, className }),
          'h-6 w-11'
        )}
        onClick={handleClick}
        disabled={disabled}
        ref={ref}
        {...props}
      >
        <span
          className={cn(
            toggleThumbVariants(),
            checked ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
    );
  }
);

Toggle.displayName = 'Toggle';

export { Toggle, toggleVariants };