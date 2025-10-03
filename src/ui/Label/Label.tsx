import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const labelVariants = cva('aolda-label', {
  variants: {
    variant: {
      black: 'aolda-label--variant-black',
      grayscale: 'aolda-label--variant-grayscale',
      'grayscale-outlined': 'aolda-label--variant-grayscale-outlined',
      'primary-outlined': 'aolda-label--variant-primary-outlined',
      positive: 'aolda-label--variant-positive',
      warning: 'aolda-label--variant-warning',
      negative: 'aolda-label--variant-negative',
      'positive-dashed': 'aolda-label--variant-positive-dashed',
      'warning-dashed': 'aolda-label--variant-warning-dashed',
      'negative-dashed': 'aolda-label--variant-negative-dashed',
    },
    size: {
      large: 'aolda-label--size-large',
      small: 'aolda-label--size-small',
    },
    iconPosition: {
      left: '',
      right: 'aolda-label--icon-right',
    },
    rounded: {
      false: '',
      true: 'aolda-label--rounded',
    },
  },
  defaultVariants: {
    variant: 'black',
    size: 'large',
    iconPosition: 'left',
    rounded: false,
  },
});

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {
  icon?: React.ReactNode;
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ 
    className, 
    variant, 
    size, 
    iconPosition,
    rounded,
    icon,
    children, 
    ...props 
  }, ref) => {
    const iconSize = size === 'large' ? 24 : 16;
    
    return (
      <label
        className={cn(labelVariants({ 
          variant, 
          size, 
          iconPosition,
          rounded,
          className 
        }))}
        ref={ref}
        {...props}
      >
        {icon && (
          <span
            className="aolda-label__icon"
            style={{ width: iconSize, height: iconSize, lineHeight: 1 }}
          >
            {icon}
          </span>
        )}
        {children}
      </label>
    );
  }
);

Label.displayName = 'Label';

export { Label, labelVariants };
