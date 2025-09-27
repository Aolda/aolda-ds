import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const radioVariants = cva(
  'relative inline-flex items-center rounded-full border-2 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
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

const radioDotVariants = cva(
  'absolute inset-1 rounded-full bg-grayscale-600 transition-opacity',
  {
    variants: {
      checked: {
        true: 'opacity-100',
        false: 'opacity-0',
      },
    },
    defaultVariants: {
      checked: false,
    },
  }
);

export interface RadioProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'>,
    VariantProps<typeof radioVariants> {
  label?: string;
  value: string;
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, size, label, value, id, ...props }, ref) => {
    const radioId = id || `radio-${value}`;
    
    return (
      <div className="flex items-start gap-2">
        <div className="relative">
          <input
            type="radio"
            id={radioId}
            value={value}
            className="sr-only"
            ref={ref}
            {...props}
          />
          <label
            htmlFor={radioId}
            className={cn(
              radioVariants({ size, className }),
              'border-grayscale-600'
            )}
          >
            <span
              className={cn(
                radioDotVariants({ checked: props.checked || false })
              )}
            />
          </label>
        </div>
        {label && (
          <label
            htmlFor={radioId}
            className="text-title-h4 text-base-black cursor-pointer select-none"
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';

export interface RadioGroupProps {
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  children: React.ReactNode;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  value,
  onChange,
  name,
  children,
  className,
}) => {
  return (
    <div className={cn('flex flex-col gap-4', className)} role="radiogroup">
      {React.Children.map(children, (child) => {
        if (React.isValidElement<RadioProps>(child) && child.type === Radio) {
          return React.cloneElement(child, {
            name,
            checked: value === child.props.value,
            onChange: onChange ? () => onChange(child.props.value) : undefined,
          });
        }
        return child;
      })}
    </div>
  );
};

export { Radio, radioVariants };
