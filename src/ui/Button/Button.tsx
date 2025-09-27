import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        'primary-filled': 'bg-primary-600 text-white hover:bg-primary-700',
        'primary-soft': 'bg-primary-100 text-primary-600 hover:bg-primary-200', 
        'primary-outline': 'bg-white text-primary-600 border border-primary-600 hover:bg-primary-50',
        'primary-ghost': 'bg-transparent text-primary-600 hover:underline',
        
        'secondary-filled': 'bg-secondary-600 text-white hover:bg-secondary-700',
        'secondary-soft': 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200',
        'secondary-outline': 'bg-white text-secondary-600 border border-secondary-600 hover:bg-secondary-50', 
        'secondary-ghost': 'bg-transparent text-secondary-600 hover:underline',
        
        'grayscale-filled': 'bg-grayscale-600 text-white hover:bg-grayscale-700',
        'grayscale-soft': 'bg-grayscale-100 text-base-black hover:bg-grayscale-200',
        'grayscale-outline': 'bg-white text-base-black border border-grayscale-600 hover:bg-secondary-50',
        'grayscale-ghost': 'bg-transparent text-base-black hover:underline',
        
        'disabled-filled': 'bg-grayscale-300 text-white cursor-not-allowed',
        'disabled-ghost': 'bg-transparent text-grayscale-300 cursor-not-allowed',
      },
      size: {
        large: 'text-title-h4 rounded-lg',
        medium: 'text-title-h5 rounded-lg',
        small: 'text-title-h6 rounded-lg',
      },
      iconType: {
        none: '',
        'icon-text': 'gap-2',
        'icon-only': '',
      },
      rounded: {
        false: '',
        true: 'rounded-full',
      },
    },
    compoundVariants: [
      { size: 'large', iconType: 'none', class: 'px-4 py-3' },
      { size: 'large', iconType: 'icon-text', class: 'px-4 py-3' },
      { size: 'large', iconType: 'icon-only', class: 'p-3' },
      
      { size: 'medium', iconType: 'none', class: 'px-4 py-[11px]' },
      { size: 'medium', iconType: 'icon-text', class: 'px-4 py-[11px]' },
      { size: 'medium', iconType: 'icon-only', class: 'p-3' },
      
      { size: 'small', iconType: 'none', class: 'px-3 py-[8.5px]' },
      { size: 'small', iconType: 'icon-text', class: 'px-3 py-[8.5px]' },
      { size: 'small', iconType: 'icon-only', class: 'p-2' },
    ],
    defaultVariants: {
      variant: 'primary-filled',
      size: 'medium',
      iconType: 'none',
      rounded: false,
    },
  }
);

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
            className="animate-spin"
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
              className="opacity-25"
            />
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 1 10 10h-2a8 8 0 0 0-8-8V2z"
              className="opacity-75"
            />
          </svg>
        )}
        
        {!loading && icon && iconPosition === 'left' && (
          <span className="inline-flex items-center justify-center" style={{ width: iconSize, height: iconSize }}>
            {icon}
          </span>
        )}
        
        {children}
        
        {!loading && icon && iconPosition === 'right' && (
          <span className="inline-flex items-center justify-center" style={{ width: iconSize, height: iconSize }}>
            {icon}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants }; 
