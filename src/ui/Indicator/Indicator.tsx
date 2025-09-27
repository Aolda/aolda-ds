import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const indicatorVariants = cva(
  'flex items-center'
);

const stepCircleVariants = cva(
  'w-9 h-9 rounded-full flex items-center justify-start transition-colors flex-shrink-0',
  {
    variants: {
      status: {
        'completed': 'bg-secondary-600',
        'current': 'bg-white border-2 border-primary-600',
        'pending': 'bg-grayscale-400',
      },
    },
    defaultVariants: {
      status: 'pending',
    },
  }
);

const stepConnectorVariants = cva(
  'transition-colors',
  {
    variants: {
      status: {
        'completed': 'bg-secondary-600',
        'active': 'bg-secondary-600',
        'pending': 'bg-grayscale-400',
      },
    },
    defaultVariants: {
      status: 'pending',
    },
  }
);

const stepDescriptionVariants = cva(
  'text-content-c4 text-grayscale-600 whitespace-nowrap'
);

const stepTitleVariants = cva(
  'text-title-h3 text-base-black mt-1 whitespace-nowrap'
);

export interface IndicatorStep {
  id: string;
  description: string;
  title: string;
  status: 'completed' | 'current' | 'pending';
}

export interface IndicatorProps extends VariantProps<typeof indicatorVariants> {
  steps: IndicatorStep[];
  className?: string;
}

const Indicator: React.FC<IndicatorProps> = ({
  steps,
}) => {
  const getConnectorStatus = (currentIndex: number) => {
    const currentStep = steps[currentIndex];
    const nextStep = steps[currentIndex + 1];
    
    if (!nextStep) return 'pending';
    
    if (currentStep.status === 'completed') {
      return 'completed';
    }
    
    return 'pending';
  };

  return (
    <div className="flex items-start">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const connectorStatus = getConnectorStatus(index);
        
        return (
          <div key={step.id} className="flex flex-col items-start">
            <div className="flex items-center">
              <div className={cn(stepCircleVariants({ status: step.status }))}>
                <div className="w-full flex items-center justify-center">
                  {step.status === 'completed' ? (
                    <Icon name="check" size={24} className="text-white" />
                  ) : step.status === 'current' ? (
                    <Icon name="loading-spinner" size={24} className="text-primary-600 animate-spin origin-center [animation-duration:2s]" />
                  ) : null}
                </div>
              </div>
              
              {!isLast && (
                <div 
                  className={cn(stepConnectorVariants({ status: connectorStatus }))}
                  style={{ width: '212.5px', height: '2px' }}
                />
              )}
            </div>
            
            <div className="mt-4" style={{ width: isLast ? '36px' : '248.5px' }}>
              <div className={cn(stepDescriptionVariants())}>
                {step.description}
              </div>
              <div className={cn(stepTitleVariants())}>
                {step.title}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

Indicator.displayName = 'Indicator';

export { Indicator, indicatorVariants };
