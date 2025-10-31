import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils/cn';

const badgeVariants = cva('aolda-badge', {
  variants: {
    variant: {
      'primary-soft': '',
      primary: '',
      'primary-outline': '',
      'grayscale-outline': '',
      'grayscale-soft': '',
    },
  },
  defaultVariants: {
    variant: 'primary-soft',
  },
});
const badgeLabelVariants = cva('aolda-badge__label');
const badgeIconVariants = cva('aolda-badge__icon');
const badgeCornerVariants = cva('aolda-badge__corner');

const hasRenderableContent = (content: React.ReactNode) =>
  React.Children.toArray(content).some((child) => {
    if (child === null || child === undefined) {
      return false;
    }
    if (typeof child === 'boolean') {
      return false;
    }
    if (typeof child === 'string') {
      return child.trim().length > 0;
    }
    return true;
  });

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
  cornerLabel?: string;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, icon, cornerLabel, variant = 'primary-soft', children, ...rest }, ref) => {
    const hasLabel = hasRenderableContent(children);
    const isIconOnly = Boolean(icon) && !hasLabel;

    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, className }))}
        data-icon-only={isIconOnly ? 'true' : undefined}
        data-has-corner={cornerLabel ? 'true' : undefined}
        data-variant={variant}
        {...rest}
      >
        {hasLabel ? <span className={cn(badgeLabelVariants())}>{children}</span> : null}
        {icon ? (
          <span className={cn(badgeIconVariants())} aria-hidden={hasLabel ? 'true' : undefined}>
            {icon}
          </span>
        ) : null}
        {cornerLabel ? <span className={cn(badgeCornerVariants())}>{cornerLabel}</span> : null}
      </div>
    );
  },
);

Badge.displayName = 'Badge';

export { Badge, badgeVariants };
