import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const checkboxVariants = cva(
  'relative inline-flex items-center rounded transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      size: {
        default: 'h-6 w-6',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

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
    const isChecked = props.checked || false;
    
    const getBackgroundColor = () => {
      if (isDisabled) {
        if (isChecked || indeterminate) return 'bg-grayscale-400';
        return 'bg-white border-2 border-grayscale-400';
      }
      if (isChecked || indeterminate) return 'bg-base-black';
      return 'bg-white border-2 border-grayscale-600';
    };
    
    const getIconColor = () => {
      if (isDisabled) return 'text-white';
      return 'text-white';
    };
    
    const getTextColor = () => {
      if (isDisabled) return 'text-grayscale-400';
      return 'text-base-black';
    };
    
    return (
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="checkbox"
            id={checkboxId}
            className="sr-only"
            disabled={disabled}
            ref={ref}
            {...props}
          />
          <label
            htmlFor={checkboxId}
            className={cn(
              checkboxVariants({ size, className }),
              getBackgroundColor(),
              'flex items-center justify-center'
            )}
          >
            {(isChecked || indeterminate) && (
              <span className={cn("flex items-center justify-center", getIconColor())}>
                {indeterminate ? (
                  <div className="w-2.5 h-0.5 bg-current rounded-sm" />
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
            className={cn(
              'text-title-h4 cursor-pointer select-none',
              getTextColor()
            )}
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