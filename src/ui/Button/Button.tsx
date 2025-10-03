import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva('aolda-btn', {
  variants: {
    variant: {
      'primary-filled': 'aolda-btn--primary-filled',
      'primary-soft': 'aolda-btn--primary-soft',
      'primary-outline': 'aolda-btn--primary-outline',
      'primary-ghost': 'aolda-btn--primary-ghost',

      'secondary-filled': 'aolda-btn--secondary-filled',
      'secondary-soft': 'aolda-btn--secondary-soft',
      'secondary-outline': 'aolda-btn--secondary-outline',
      'secondary-ghost': 'aolda-btn--secondary-ghost',

      'grayscale-filled': 'aolda-btn--grayscale-filled',
      'grayscale-soft': 'aolda-btn--grayscale-soft',
      'grayscale-outline': 'aolda-btn--grayscale-outline',
      'grayscale-ghost': 'aolda-btn--grayscale-ghost',

      'disabled-filled': 'aolda-btn--disabled-filled',
      'disabled-ghost': 'aolda-btn--disabled-ghost',
    },
    size: {
      large: 'aolda-btn--size-large',
      medium: 'aolda-btn--size-medium',
      small: 'aolda-btn--size-small',
    },
    iconType: {
      none: '',
      'icon-text': 'aolda-btn--icon-text',
      'icon-only': 'aolda-btn--icon-only',
    },
    rounded: {
      false: '',
      true: 'aolda-btn--rounded-full',
    },
  },
  defaultVariants: {
    variant: 'primary-filled',
    size: 'medium',
    iconType: 'none',
    rounded: false,
  },
});

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    iconType,
    rounded,
    asChild = false, 
    icon,
    iconPosition = 'left',
    loading = false,
    children, 
    disabled, 
    ...props 
  }, ref) => {
    const Comp = asChild ? Slot : 'button';
    
    const computedIconType = iconType || (
      icon && !children ? 'icon-only' :
      icon && children ? 'icon-text' :
      'none'
    );
    
    const isDisabled = disabled || loading;
    const computedVariant = isDisabled ? 
      (variant?.includes('ghost') ? 'disabled-ghost' : 'disabled-filled') : 
      variant;
    
    const iconSize = size === 'large' ? 24 : 
                   size === 'medium' ? 16 : 16;
    
    return (
      <Comp
        className={cn(buttonVariants({ 
          variant: computedVariant, 
          size, 
          iconType: computedIconType,
          rounded,
          className 
        }))}
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <svg
            className="aolda-btn__spinner"
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
              className="aolda-btn__spinner-track"
            />
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 1 10 10h-2a8 8 0 0 0-8-8V2z"
              className="aolda-btn__spinner-head"
            />
          </svg>
        )}
        
        {!loading && icon && iconPosition === 'left' && (
          <span className="aolda-btn__icon" style={{ width: iconSize, height: iconSize }}>
            {icon}
          </span>
        )}
        
        {children}
        
        {!loading && icon && iconPosition === 'right' && (
          <span className="aolda-btn__icon" style={{ width: iconSize, height: iconSize }}>
            {icon}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants }; 
