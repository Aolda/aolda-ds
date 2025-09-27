import React, { useId } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const inputVariants = cva(
  'rounded-lg border transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-grayscale-600',
  {
    variants: {
      size: {
        small: 'text-content-c7 px-3 py-2',
        medium: 'text-content-c6 px-[14.5px] py-[11px]',
        large: 'text-content-c4 px-4 py-3',
      },
      width: {
        auto: 'w-auto',
        full: 'w-full',
        default: 'w-[285px]',
      },
      state: {
        default: 'border-grayscale-300 bg-white focus:border-primary-600',
        error: 'border-status-negative bg-white focus:border-status-negative',
        success: 'border-status-positive bg-white focus:border-status-positive',
        disabled: 'border-grayscale-300 bg-grayscale-50 cursor-not-allowed',
      },
    },
    defaultVariants: {
      size: 'medium',
      width: 'default',
      state: 'default',
    },
  }
);

const labelVariants = cva('text-base-black', {
  variants: {
    size: {
      small: 'text-title-h5',
      medium: 'text-title-h4', 
      large: 'text-title-h4',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
});

const helperTextVariants = cva('text-grayscale-600 text-content-c7');

export interface InputProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'width'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  required?: boolean;
  icon?: React.ReactNode;
  button?: React.ReactNode;
  /** @deprecated Use width prop instead */
  fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    size = 'medium',
    width,
    state,
    label, 
    description,
    error, 
    success,
    required,
    icon,
    id, 
    fullWidth,
    disabled,
    ...props 
  }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    
    const computedState = disabled ? 'disabled' : 
                         error ? 'error' :
                         success ? 'success' :
                         state || 'default';

    const paddingRight = icon ? (
      size === 'small' ? 'pr-7' :
      size === 'medium' ? 'pr-[38.5px]' : 
      'pr-10'
    ) : '';

    return (
      <div className={cn(fullWidth && 'w-full')}>
        {label && (
          <div className="mb-2 flex items-center gap-1">
            <label
              htmlFor={inputId}
              className={cn(labelVariants({ size }))}
            >
              {label}
            </label>
            {required && (
              <span className="text-status-negative">*</span>
            )}
          </div>
        )}
        
        {description && (
          <p className={cn(helperTextVariants(), 'mb-1')}>
            {description}
          </p>
        )}

        <div className="relative" style={{ display: 'inline-block' }}>
          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error 
                ? `${inputId}-error` 
                : success
                  ? `${inputId}-success`
                  : description
                    ? `${inputId}-description`
                    : undefined
            }
            className={cn(
              inputVariants({ size, width, state: computedState }),
              paddingRight,
              className
            )}
            {...props}
          />
          
          {icon && (
            <div 
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ 
                right: size === 'small' ? '12px' : 
                       size === 'medium' ? '14.5px' : '16px'
              }}
            >
              {icon}
            </div>
          )}
        </div>
        
        {error && (
          <p id={`${inputId}-error`} className="text-status-negative text-content-c7 mt-2">
            {error}
          </p>
        )}

        {success && !error && (
          <p id={`${inputId}-success`} className="text-status-positive text-content-c7 mt-2">
            {success}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };
