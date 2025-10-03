import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const radioVariants = cva('aolda-radio-control');

const radioDotVariants = cva('aolda-radio-dot');

export interface RadioProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'>,
    VariantProps<typeof radioVariants> {
  label?: string;
  value: string;
}

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, value, id, ...props }, ref) => {
    const radioId = id || `radio-${value}`;
    
    return (
      <div className="aolda-radio-row">
        <div>
          <input
            type="radio"
            id={radioId}
            value={value}
            className="aolda-sr-only"
            ref={ref}
            {...props}
          />
          <label
            htmlFor={radioId}
            className={cn(radioVariants({ className }))}
            data-disabled={props.disabled ? 'true' : 'false'}
          >
            <span
              className={cn(
                radioDotVariants()
              )}
              data-checked={props.checked ? 'true' : 'false'}
            />
          </label>
        </div>
        {label && (
          <label
            htmlFor={radioId}
            className="aolda-radio-label"
            data-disabled={props.disabled ? 'true' : 'false'}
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
    <div className={cn('aolda-radio-group', className)} role="radiogroup">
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
