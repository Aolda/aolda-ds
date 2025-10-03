import React, { useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const tabsVariants = cva('aolda-tabs', {
  variants: {
    variant: {
      default: '',
      'bottom-border-1': '',
      'bottom-border-2': '',
      'top-border-2': '',
      filled: '',
      'filled-rounded': '',
      'top-border-rounded': '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const tabVariants = cva('aolda-tab');

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends VariantProps<typeof tabsVariants> {
  items: TabItem[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

export interface TabProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof tabVariants> {
  icon?: React.ReactNode;
  isFirst?: boolean;
  isLast?: boolean;
  variant?: TabsProps['variant'];
  active?: boolean;
}

const Tab = React.forwardRef<HTMLButtonElement, TabProps>(
  (
    {
      className,
      variant = 'default',
      active = false,
      icon,
      isFirst,
      isLast,
      children,
      disabled,
      ...props
    },
    ref,
  ) => (
    <button
      className={cn(
        tabVariants({ className }),
        isFirst && 'aolda-tab--first',
        isLast && 'aolda-tab--last',
      )}
      data-variant={variant}
      data-active={active ? 'true' : 'false'}
      data-disabled={disabled ? 'true' : 'false'}
      ref={ref}
      role="tab"
      aria-selected={active ? 'true' : 'false'}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="aolda-tab__icon">{icon}</span>}
      {children}
    </button>
  ),
);

Tab.displayName = 'Tab';

const Tabs: React.FC<TabsProps> = ({
  items,
  activeTab,
  onTabChange,
  variant = 'default',
  className,
}) => {
  const [internalActiveTab, setInternalActiveTab] = useState(activeTab || items[0]?.id || '');
  const currentActiveTab = activeTab ?? internalActiveTab;

  const handleTabClick = (tabId: string, disabled?: boolean) => {
    if (disabled) return;

    if (onTabChange) {
      onTabChange(tabId);
    } else {
      setInternalActiveTab(tabId);
    }
  };

  return (
    <div className={cn(tabsVariants({ variant }), className)} role="tablist">
      {items.map((item, index) => (
        <Tab
          key={item.id}
          variant={variant}
          active={currentActiveTab === item.id}
          icon={item.icon}
          isFirst={index === 0}
          isLast={index === items.length - 1}
          disabled={item.disabled}
          onClick={() => handleTabClick(item.id, item.disabled)}
        >
          {item.label}
        </Tab>
      ))}
    </div>
  );
};

Tabs.displayName = 'Tabs';

export { Tabs, Tab, tabsVariants, tabVariants };
