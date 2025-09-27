import React, { useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const tabsVariants = cva('inline-flex', {
  variants: {
    variant: {
      'default': '',
      'bottom-border-1': '',
      'bottom-border-2': '',
      'top-border-2': '',
      'filled': '',
      'filled-rounded': '',
      'top-border-rounded': '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const tabVariants = cva(
  'px-5 py-2 transition-all cursor-pointer focus:outline-none flex items-center',
  {
    variants: {
      variant: {
        'default': '',
        'bottom-border-1': 'border-b border-grayscale-300',
        'bottom-border-2': 'border-b-2 border-transparent',
        'top-border-2': 'border-t-2 border-transparent',
        'filled': '',
        'filled-rounded': '',
        'top-border-rounded': 'border-t-2 border-transparent',
      },
      active: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        variant: 'default',
        active: true,
        class: 'text-title-h4 text-primary-600',
      },
      {
        variant: 'default',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'bottom-border-1',
        active: true,
        class: 'text-title-h4 text-primary-600 border-b border-primary-600',
      },
      {
        variant: 'bottom-border-1',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'bottom-border-2',
        active: true,
        class: 'text-title-h4 text-primary-600 border-b-primary-600',
      },
      {
        variant: 'bottom-border-2',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'top-border-2',
        active: true,
        class: 'text-title-h4 text-primary-600 border-t-primary-600',
      },
      {
        variant: 'top-border-2',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'filled',
        active: true,
        class: 'text-title-h4 text-white bg-primary-600',
      },
      {
        variant: 'filled',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'filled-rounded',
        active: true,
        class: 'text-title-h4 text-white bg-primary-600',
      },
      {
        variant: 'filled-rounded',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
      {
        variant: 'top-border-rounded',
        active: true,
        class: 'text-title-h4 text-primary-600 border-t-primary-600',
      },
      {
        variant: 'top-border-rounded',
        active: false,
        class: 'text-content-c4 text-grayscale-500',
      },
    ],
    defaultVariants: {
      variant: 'default',
      active: false,
    },
  }
);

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
}

const Tab = React.forwardRef<HTMLButtonElement, TabProps>(
  ({ 
    className, 
    variant, 
    active, 
    icon,
    isFirst,
    isLast,
    children, 
    ...props 
  }, ref) => {
    const getAdditionalClasses = () => {
      let classes = '';
      
      if (variant === 'filled-rounded') {
        if (isFirst) classes += ' rounded-l-full';
        if (isLast) classes += ' rounded-r-full';
      }
      
      if (variant === 'top-border-rounded' && isLast) {
        classes += ' rounded-tr-full';
      }
      
      return classes;
    };
    
    return (
      <button
        className={cn(
          tabVariants({ variant, active, className }),
          getAdditionalClasses()
        )}
        ref={ref}
        role="tab"
        aria-selected={active ? 'true' : 'false'}
        {...props}
      >
        {icon && (
          <span className="mr-3 flex items-center" style={{ width: 24, height: 24 }}>
            {icon}
          </span>
        )}
        {children}
      </button>
    );
  }
);

Tab.displayName = 'Tab';

const Tabs: React.FC<TabsProps> = ({ 
  items, 
  activeTab, 
  onTabChange, 
  variant = 'default',
  className 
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
