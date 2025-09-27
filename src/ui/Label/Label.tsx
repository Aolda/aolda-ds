import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const labelVariants = cva(
  'inline-flex items-center justify-center transition-colors cursor-pointer select-none leading-none',
  {
    variants: {
      variant: {
        'black': 'bg-base-black text-white hover:bg-grayscale-400',
        'grayscale': 'bg-grayscale-600 text-white hover:bg-grayscale-700',
        'grayscale-outlined': 'bg-grayscale-200 text-grayscale-600 border border-grayscale-600 hover:bg-grayscale-300',
        'primary-outlined': 'bg-primary-50 text-primary-600 border border-primary-600 hover:bg-primary-100',
        
        'positive': 'bg-[#F1FDF1] text-status-positive border border-status-positive hover:bg-[#DBF6DB]',
        'warning': 'bg-[#FDF7F1] text-status-warning border border-status-warning hover:bg-[#FEF0E0]',
        'negative': 'bg-[#FDF6F1] text-status-negative border border-status-negative hover:bg-[#F9DDDD]',
        
        'positive-dashed': 'bg-[#F1FDF1] text-status-positive border border-dashed border-status-positive hover:bg-[#DBF6DB]',
        'warning-dashed': 'bg-[#FDF7F1] text-status-warning border border-dashed border-status-warning hover:bg-[#FEF0E0]',
        'negative-dashed': 'bg-[#FDF6F1] text-status-negative border border-dashed border-status-negative hover:bg-[#F9DDDD]',
      },
      size: {
        large: 'text-title-h4 rounded-lg gap-2',
        small: 'text-title-h5 rounded-lg gap-2', 
      },
      iconPosition: {
        left: 'flex-row',
        right: 'flex-row-reverse',
      },
      rounded: {
        false: '',
        true: 'rounded-full',
      },
    },
    compoundVariants: [
      { size: 'large', class: 'px-4 py-3' },
      { size: 'small', class: 'px-4 py-[7px]' },
    ],
    defaultVariants: {
      variant: 'black',
      size: 'large',
      iconPosition: 'left',
      rounded: false,
    },
  }
);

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
            className="flex items-center justify-center"
            style={{ 
              width: iconSize, 
              height: iconSize,
              lineHeight: 1
            }}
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
