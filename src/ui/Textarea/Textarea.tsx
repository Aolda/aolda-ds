import React, { useId } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils/cn';

const textareaVariants = cva('aolda-textarea__field', {
  variants: {
    size: {
      small: 'aolda-textarea__field--size-small',
      medium: 'aolda-textarea__field--size-medium',
      large: 'aolda-textarea__field--size-large',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
});

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    VariantProps<typeof textareaVariants> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  required?: boolean;
  width?: 'auto' | 'full' | 'default';
  state?: 'default' | 'error' | 'success' | 'disabled';
}

type TextareaState = 'default' | 'error' | 'success' | 'disabled';

const controlStateClasses: Record<TextareaState, string> = {
  default: 'aolda-textarea__control--state-default',
  error: 'aolda-textarea__control--state-error',
  success: 'aolda-textarea__control--state-success',
  disabled: 'aolda-textarea__control--state-disabled',
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, size = 'medium', width, state, label, description, error, success, required, id, disabled, ...props },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const computedState: TextareaState = disabled
      ? 'disabled'
      : error
        ? 'error'
        : success
          ? 'success'
          : (state ?? 'default');
    const computedSize = size ?? 'medium';
    const computedWidth = width ?? 'default';
    const hasDescription = Boolean(description);

    const controlStateClass = controlStateClasses[computedState];

    const describedBy = [
      error ? `${textareaId}-error` : null,
      !error && success ? `${textareaId}-success` : null,
      description ? `${textareaId}-description` : null,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={cn('aolda-textarea', computedWidth === 'full' && 'aolda-textarea--width-full')}>
        {label && (
          <div
            className={cn('aolda-textarea__label-row', !hasDescription && 'aolda-textarea__label-row--no-description')}
          >
            <label
              htmlFor={textareaId}
              className={cn(
                'aolda-textarea__label',
                computedSize === 'small' && 'aolda-textarea__label--size-small',
                required && 'aolda-textarea__label--required',
              )}
            >
              {label}
            </label>
          </div>
        )}

        {description && (
          <p
            id={`${textareaId}-description`}
            className={cn(
              'aolda-textarea__description',
              computedSize === 'large' && 'aolda-textarea__description--size-large',
            )}
          >
            {description}
          </p>
        )}

        <div
          className={cn(
            'aolda-textarea__control',
            controlStateClass,
            `aolda-textarea__control--size-${computedSize}`,
            computedWidth === 'full' && 'aolda-textarea__control--width-full',
            computedWidth === 'auto' && 'aolda-textarea__control--width-auto',
          )}
        >
          <textarea
            id={textareaId}
            ref={ref}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy || undefined}
            className={cn(textareaVariants({ size: computedSize }), className)}
            {...props}
          />
        </div>

        {error && (
          <p id={`${textareaId}-error`} className="aolda-textarea__message" data-variant="error">
            {error}
          </p>
        )}

        {success && !error && (
          <p id={`${textareaId}-success`} className="aolda-textarea__message" data-variant="success">
            {success}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';

export { Textarea, textareaVariants };
