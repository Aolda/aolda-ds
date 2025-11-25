import React, { useId } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils/cn';

const inputVariants = cva('aolda-input__field', {
  variants: {
    size: {
      small: 'aolda-input__field--size-small',
      medium: 'aolda-input__field--size-medium',
      large: 'aolda-input__field--size-large',
    },
    state: {
      default: 'aolda-input__field--state-default',
      error: 'aolda-input__field--state-error',
      success: 'aolda-input__field--state-success',
      disabled: 'aolda-input__field--state-disabled',
    },
  },
  defaultVariants: {
    size: 'medium',
    state: 'default',
  },
});

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'width'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  required?: boolean;
  icon?: React.ReactNode;
  iconInteractive?: boolean;
  button?: React.ReactNode;
  width?: 'default' | 'full';
  reserveMessageSpace?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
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
      iconInteractive = false,
      id,
      disabled,
      reserveMessageSpace = true,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const computedState = disabled ? 'disabled' : error ? 'error' : success ? 'success' : (state ?? 'default');

    const computedSize = size ?? 'medium';
    const computedWidth = width ?? 'default';
    const hasDescription = Boolean(description);

    const iconPadding = icon
      ? computedSize === 'small'
        ? '1.75rem'
        : computedSize === 'medium'
          ? '38.5px'
          : '2.5rem'
      : undefined;

    const describedBy = [
      error ? `${inputId}-error` : null,
      !error && success ? `${inputId}-success` : null,
      description ? `${inputId}-description` : null,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        className={cn(
          'aolda-input',
          `aolda-input--size-${computedSize}`,
          computedWidth === 'full' && 'aolda-input--width-full',
          computedWidth === 'default' && 'aolda-input--width-default',
        )}
      >
        {label && (
          <div className={cn('aolda-input__label-row', !hasDescription && 'aolda-input__label-row--no-description')}>
            <label
              htmlFor={inputId}
              className={cn('aolda-input__label', computedSize === 'small' && 'aolda-input__label--size-small')}
            >
              {label}
            </label>
            {required && <span className="aolda-input__required">*</span>}
          </div>
        )}

        {description && (
          <p
            id={`${inputId}-description`}
            className={cn(
              'aolda-input__description',
              computedSize === 'large' && 'aolda-input__description--size-large',
            )}
          >
            {description}
          </p>
        )}

        <div className="aolda-input__control">
          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy || undefined}
            className={cn(inputVariants({ size: computedSize, state: computedState, className }))}
            style={iconPadding ? { paddingRight: iconPadding } : undefined}
            {...props}
          />

          {icon && (
            <div
              className={cn(
                'aolda-input__icon',
                iconInteractive && 'aolda-input__icon--interactive',
                computedSize === 'small' && 'aolda-input__icon--size-small',
                computedSize === 'medium' && 'aolda-input__icon--size-medium',
                computedSize === 'large' && 'aolda-input__icon--size-large',
              )}
            >
              {icon}
            </div>
          )}
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            className={cn('aolda-input__message', computedSize === 'large' && 'aolda-input__message--size-large')}
            data-variant="error"
          >
            {error}
          </p>
        )}

        {success && !error && (
          <p
            id={`${inputId}-success`}
            className={cn('aolda-input__message', computedSize === 'large' && 'aolda-input__message--size-large')}
            data-variant="success"
          >
            {success}
          </p>
        )}

        {reserveMessageSpace && !error && !success && (
          <p
            className={cn('aolda-input__message', computedSize === 'large' && 'aolda-input__message--size-large')}
            data-reserved="true"
            aria-hidden
          >
            {'\u00A0'}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export { Input, inputVariants };
