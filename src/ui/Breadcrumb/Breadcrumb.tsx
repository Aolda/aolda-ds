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

const BREADCRUMB_ITEM_MARKER = '__aoldaBreadcrumbItem';

export interface BreadcrumbItem {
  id: string;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export type BreadcrumbItemProps = Omit<BreadcrumbItem, 'label'> & {
  label?: React.ReactNode;
  children?: React.ReactNode;
  current?: boolean;
};

type BreadcrumbSourceItem = BreadcrumbItem & { current?: boolean };

export interface BreadcrumbProps extends VariantProps<typeof breadcrumbVariants> {
  items?: BreadcrumbItem[];
  currentId?: string;
  className?: string;
  children?: React.ReactNode;
}

type StepContentProps = React.HTMLAttributes<HTMLSpanElement> & {
  'data-current'?: 'true' | 'false';
  'data-icon-only'?: 'true' | 'false';
};

const BreadcrumbItemComponent: React.FC<BreadcrumbItemProps> = () => null;

(BreadcrumbItemComponent as React.FC & { [BREADCRUMB_ITEM_MARKER]?: boolean })[BREADCRUMB_ITEM_MARKER] = true;
BreadcrumbItemComponent.displayName = 'Breadcrumb.Item';

const isBreadcrumbItemElement = (child: React.ReactNode): child is React.ReactElement<BreadcrumbItemProps> =>
  React.isValidElement(child) &&
  Boolean((child.type as { [BREADCRUMB_ITEM_MARKER]?: boolean })[BREADCRUMB_ITEM_MARKER]);

const extractItemsFromChildren = (children: React.ReactNode): BreadcrumbSourceItem[] => {
  const extracted: BreadcrumbSourceItem[] = [];

  React.Children.forEach(children, (child) => {
    if (!isBreadcrumbItemElement(child)) {
      return;
    }

    const { id, icon, href, onClick, ariaLabel, label, children: childLabel, current } = child.props;

    if (!id) return;

    extracted.push({
      id,
      icon,
      href,
      onClick,
      ariaLabel,
      label: childLabel ?? label,
      current,
    });
  });

  return extracted;
};

type NormalizedItem = BreadcrumbItem & { isCurrent: boolean };

const BreadcrumbRoot: React.FC<BreadcrumbProps> = ({ items, currentId, variant = 'bare', className, children }) => {
  const childItems = React.useMemo(() => extractItemsFromChildren(children), [children]);

  const sourceItems: BreadcrumbSourceItem[] =
    childItems.length > 0
      ? childItems
      : (items ?? []).map((item) => ({
          ...item,
        }));

  const fallbackCurrentIndex = sourceItems.length > 0 ? sourceItems.length - 1 : -1;

  const normalizedItems: NormalizedItem[] = sourceItems.map((item, index) => {
    const { current, ...rest } = item;
    const isCurrent =
      typeof current === 'boolean'
        ? current
        : currentId !== undefined
          ? item.id === currentId
          : index === fallbackCurrentIndex;

    return { ...rest, isCurrent };
  });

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
        {normalizedItems.map((item, index) => {
          return (
            <li key={item.id} className="aolda-breadcrumb__item">
              {index > 0 && (
                <span className="aolda-breadcrumb__separator" aria-hidden="true">
                  <Icon name="chevron-right" size={20} />
                </span>
              )}

              {renderStepContent(item, item.isCurrent)}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

BreadcrumbRoot.displayName = 'Breadcrumb';

type BreadcrumbComponent = React.FC<BreadcrumbProps> & {
  Item: React.FC<BreadcrumbItemProps>;
};

const Breadcrumb = BreadcrumbRoot as BreadcrumbComponent;
Breadcrumb.Item = BreadcrumbItemComponent;
Breadcrumb.displayName = 'Breadcrumb';

export { Breadcrumb, breadcrumbVariants };
