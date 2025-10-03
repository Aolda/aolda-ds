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
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps extends VariantProps<typeof breadcrumbVariants> {
  items: BreadcrumbItem[];
  currentId?: string;
  showHome?: boolean;
  onHomeClick?: () => void;
  homeHref?: string;
  className?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  currentId,
  variant = 'bare',
  showHome = true,
  onHomeClick,
  homeHref,
  className,
}) => {
  const renderStepContent = (item: BreadcrumbItem, isCurrent: boolean) => {
    const content = (
      <span
        className={cn(stepVariants({ variant }))}
        data-current={isCurrent ? 'true' : 'false'}
      >
        {item.label}
      </span>
    );

    if (isCurrent) {
      return content;
    }

    if (item.href) {
      return (
        <a href={item.href} className="aolda-breadcrumb__step-link">
          {content}
        </a>
      );
    }

    if (item.onClick) {
      return (
        <button onClick={item.onClick} className="aolda-breadcrumb__step-link">
          {content}
        </button>
      );
    }

    return content;
  };

  const renderHomeIcon = () => {
    const icon = <Icon name="home" size={24} />;

    if (homeHref) {
      return (
        <a href={homeHref} aria-label="Home" className="aolda-breadcrumb__home-button">
          {icon}
        </a>
      );
    }

    if (onHomeClick) {
      return (
        <button onClick={onHomeClick} aria-label="Home" className="aolda-breadcrumb__home-button">
          {icon}
        </button>
      );
    }

    return (
      <span className="aolda-breadcrumb__home-button" aria-hidden="true">
        {icon}
      </span>
    );
  };

  return (
    <nav aria-label="Breadcrumb" className={cn(breadcrumbVariants({ variant }), className)}>
      <ol className="aolda-breadcrumb__list">
        {showHome && (
          <li className="aolda-breadcrumb__item">
            {renderHomeIcon()}
          </li>
        )}

        {items.map((item, index) => {
          const isCurrent = currentId ? item.id === currentId : index === items.length - 1;
          
          return (
            <li key={item.id} className="aolda-breadcrumb__item">
              <span className="aolda-breadcrumb__separator" aria-hidden="true">
                <Icon name="chevron-right" size={20} />
              </span>
              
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
