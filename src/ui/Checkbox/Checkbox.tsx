import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const checkboxVariants = cva('aolda-checkbox-control', {
  variants: {
    size: {
      default: '',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export interface CheckboxProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'>,
    VariantProps<typeof checkboxVariants> {
  label?: string;
  indeterminate?: boolean;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, size, label, indeterminate = false, id, disabled, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 11)}`;

    const isDisabled = disabled;
    const isChecked = Boolean(props.checked);
    const state = indeterminate ? 'indeterminate' : isChecked ? 'checked' : 'unchecked';
    
    return (
      <div className="aolda-checkbox-group">
        <div>
          <input
            type="checkbox"
            id={checkboxId}
            className="aolda-sr-only"
            disabled={disabled}
            ref={ref}
            {...props}
          />
          <label
            htmlFor={checkboxId}
            className={cn(
              checkboxVariants({ size, className }),
            )}
            data-state={state}
            data-disabled={isDisabled ? 'true' : 'false'}
          >
            {(isChecked || indeterminate) && (
              <span className="aolda-checkbox__icon">
                {indeterminate ? (
                  <span className="aolda-checkbox__indicator" />
                ) : (
                  <Icon name="check" size={16} />
                )}
              </span>
            )}
          </label>
        </div>
        {label && (
          <label
            htmlFor={checkboxId}
            className="aolda-checkbox__label"
            data-disabled={isDisabled ? 'true' : 'false'}
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox, checkboxVariants };
