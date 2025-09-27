import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const breadcrumbVariants = cva(
  'flex items-center gap-3',
  {
    variants: {
      variant: {
        'bare': '',
        'contained': 'px-2 py-3 border border-grayscale-400 rounded-lg',
        'highlight': 'px-2 py-3',
      },
    },
    defaultVariants: {
      variant: 'bare',
    },
  }
);

const stepVariants = cva(
  'inline-flex items-center justify-center min-w-[48px] h-6 text-title-h4 transition-colors',
  {
    variants: {
      variant: {
        'bare': '',
        'contained': '',
        'highlight': '',
      },
      current: {
        true: '',
        false: 'text-grayscale-600',
      },
    },
    compoundVariants: [
      {
        variant: 'bare',
        current: true,
        class: 'text-base-black',
      },
      {
        variant: 'bare',
        current: false,
        class: 'text-grayscale-600',
      },
      {
        variant: 'contained',
        current: true,
        class: 'text-base-black',
      },
      {
        variant: 'contained',
        current: false,
        class: 'text-grayscale-600',
      },
      {
        variant: 'highlight',
        current: true,
        class: 'text-white bg-primary-600 px-4 py-2 rounded-lg min-h-8 h-auto',
      },
      {
        variant: 'highlight',
        current: false,
        class: 'text-grayscale-600',
      },
    ],
    defaultVariants: {
      variant: 'bare',
      current: false,
    },
  }
);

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
      <span className={cn(stepVariants({ variant, current: isCurrent }))}>
        {item.label}
      </span>
    );

    if (isCurrent) {
      return content;
    }

    if (item.href) {
      return (
        <a href={item.href} className="hover:text-primary-600">
          {content}
        </a>
      );
    }

    if (item.onClick) {
      return (
        <button onClick={item.onClick} className="hover:text-primary-600">
          {content}
        </button>
      );
    }

    return content;
  };

  const renderHomeIcon = () => {
    const homeIcon = (
      <Icon 
        name="home"
        size={24} 
        className="text-base-black hover:text-primary-600 transition-colors" 
      />
    );

    if (homeHref) {
      return (
        <a href={homeHref} aria-label="Home" className="inline-flex items-center">
          {homeIcon}
        </a>
      );
    }

    if (onHomeClick) {
      return (
        <button onClick={onHomeClick} aria-label="Home" className="inline-flex items-center">
          {homeIcon}
        </button>
      );
    }

    return homeIcon;
  };

  return (
    <nav aria-label="Breadcrumb" className={cn(breadcrumbVariants({ variant }), className)}>
      <ol className="flex items-center gap-3">
        {showHome && (
          <li className="flex items-center">
            {renderHomeIcon()}
          </li>
        )}

        {items.map((item, index) => {
          const isCurrent = currentId ? item.id === currentId : index === items.length - 1;
          
          return (
            <li key={item.id} className="flex items-center gap-3">
              <Icon 
                name="chevron-right"
                size={20} 
                className="text-grayscale-600" 
              />
              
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
