import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const breadcrumbVariants = cva('aolda-breadcrumb', {
  variants: {
    variant: {
      bare: '',
      contained: 'aolda-breadcrumb--variant-contained',
      highlight: 'aolda-breadcrumb--variant-highlight',
    },
  },
  defaultVariants: {
    variant: 'bare',
  },
});

const stepVariants = cva('aolda-breadcrumb__step', {
  variants: {
    variant: {
      bare: '',
      contained: '',
      highlight: 'aolda-breadcrumb__step--variant-highlight',
    },
  },
  defaultVariants: {
    variant: 'bare',
  },
});

export interface BreadcrumbItem {
  id: string;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export interface BreadcrumbProps extends VariantProps<typeof breadcrumbVariants> {
  items: BreadcrumbItem[];
  currentId?: string;
  className?: string;
}

type StepContentProps = React.HTMLAttributes<HTMLSpanElement> & {
  'data-current'?: 'true' | 'false';
  'data-icon-only'?: 'true' | 'false';
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, currentId, variant = 'bare', className }) => {
  const renderStepContent = (item: BreadcrumbItem, isCurrent: boolean) => {
    const hasLabel = item.label !== undefined && item.label !== null && item.label !== '';
    const hasIcon = item.icon !== undefined && item.icon !== null;
    const isIconOnly = hasIcon && !hasLabel;

    const contentProps: StepContentProps = {
      className: cn(stepVariants({ variant })),
      'data-current': isCurrent ? 'true' : 'false',
      'data-icon-only': isIconOnly ? 'true' : 'false',
    };

    if (!hasLabel && item.ariaLabel && !item.href && !item.onClick) {
      contentProps['aria-label'] = item.ariaLabel;
    }

    if (!hasLabel && item.ariaLabel && (item.href || item.onClick)) {
      contentProps['aria-hidden'] = 'true';
    }

    const content = (
      <span {...contentProps}>
        {hasIcon && (
          <span className="aolda-breadcrumb__step-icon" aria-hidden={hasLabel ? 'true' : undefined}>
            {item.icon}
          </span>
        )}
        {hasLabel && <span className="aolda-breadcrumb__step-label">{item.label}</span>}
      </span>
    );

    if (isCurrent) {
      return content;
    }

    if (item.href) {
      const interactiveLabel = !hasLabel && item.ariaLabel ? { 'aria-label': item.ariaLabel } : undefined;

      return (
        <a href={item.href} className="aolda-breadcrumb__step-link" {...interactiveLabel}>
          {content}
        </a>
      );
    }

    if (item.onClick) {
      const interactiveLabel = !hasLabel && item.ariaLabel ? { 'aria-label': item.ariaLabel } : undefined;

      return (
        <button onClick={item.onClick} className="aolda-breadcrumb__step-link" type="button" {...interactiveLabel}>
          {content}
        </button>
      );
    }

    return content;
  };

  return (
    <nav aria-label="Breadcrumb" className={cn(breadcrumbVariants({ variant }), className)}>
      <ol className="aolda-breadcrumb__list">
        {items.map((item, index) => {
          const isCurrent = currentId ? item.id === currentId : index === items.length - 1;

          return (
            <li key={item.id} className="aolda-breadcrumb__item">
              {index > 0 && (
                <span className="aolda-breadcrumb__separator" aria-hidden="true">
                  <Icon name="chevron-right" size={20} />
                </span>
              )}

              {renderStepContent(item, isCurrent)}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

Breadcrumb.displayName = 'Breadcrumb';

export { Breadcrumb, breadcrumbVariants };
