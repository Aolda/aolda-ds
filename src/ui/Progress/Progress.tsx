import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils/cn';

const progressVariants = cva('aolda-progress', {
  variants: {
    variant: {
      primary: '',
      warning: '',
      negative: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});

const progressHeaderVariants = cva('aolda-progress__header');
const progressLabelVariants = cva('aolda-progress__label');
const progressValueVariants = cva('aolda-progress__value');
const progressTrackVariants = cva('aolda-progress__track');
const progressFillVariants = cva('aolda-progress__fill');

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'title'>,
    VariantProps<typeof progressVariants> {
  label: string;
  current: number;
  total: number;
  valueFormatter?: (current: number, total: number) => string;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    { className, label, current, total, valueFormatter, variant = 'primary', style, 'aria-label': ariaLabelOverride },
    ref,
  ) => {
    const labelId = React.useId();

    const normalizedTotal = Number.isFinite(total) ? Math.max(0, total) : 0;
    const normalizedCurrent = Number.isFinite(current) ? current : 0;
    const clampedCurrent =
      normalizedTotal > 0 ? clamp(normalizedCurrent, 0, normalizedTotal) : Math.max(0, normalizedCurrent);
    const progressPercentage = normalizedTotal > 0 ? clamp((clampedCurrent / normalizedTotal) * 100, 0, 100) : 0;
    const displayValue =
      valueFormatter?.(clampedCurrent, normalizedTotal) ??
      (normalizedTotal > 0 ? `${clampedCurrent}/${normalizedTotal}` : `${clampedCurrent}`);
    const ariaLabel = ariaLabelOverride ?? label;
    const ariaMax = normalizedTotal > 0 ? normalizedTotal : 100;

    return (
      <div ref={ref} className={cn(progressVariants({ variant, className }))} data-variant={variant} style={style}>
        <div className={cn(progressHeaderVariants())}>
          <span id={labelId} className={cn(progressLabelVariants())}>
            {label}
          </span>
          <span className={cn(progressValueVariants())}>{displayValue}</span>
        </div>

        <div
          className={cn(progressTrackVariants())}
          role="progressbar"
          aria-labelledby={labelId}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={ariaMax}
          aria-valuenow={clamp(clampedCurrent, 0, ariaMax)}
          aria-valuetext={displayValue}
        >
          <div className={cn(progressFillVariants())} style={{ width: `${progressPercentage}%` }} />
        </div>
      </div>
    );
  },
);

Progress.displayName = 'Progress';

export { Progress, progressVariants };
