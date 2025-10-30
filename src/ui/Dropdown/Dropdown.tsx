import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import React from 'react';

import { Icon } from '../../primitives/Icon';
import { cn } from '../../utils/cn';
type DropdownProps = DropdownMenuPrimitive.DropdownMenuProps;

type DropdownTriggerProps = DropdownMenuPrimitive.DropdownMenuTriggerProps & {
  icon?: React.ReactNode;
};

type DropdownContentProps = DropdownMenuPrimitive.DropdownMenuContentProps & {
  portalled?: boolean;
};

type DropdownItemProps = DropdownMenuPrimitive.DropdownMenuItemProps;

const Dropdown = (props: DropdownProps) => <DropdownMenuPrimitive.Root {...props} />;

const DropdownTrigger = React.forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ className, icon, children, disabled, style, ...props }, ref) => {
    if (props.asChild) {
      return <DropdownMenuPrimitive.Trigger ref={ref} className={cn(className)} disabled={disabled} {...props} />;
    }

    const resolvedIcon = icon ?? <Icon name="chevron-down" size={16} aria-hidden="true" focusable="false" />;

    return (
      <DropdownMenuPrimitive.Trigger
        ref={ref}
        type="button"
        disabled={disabled}
        aria-disabled={disabled ? true : undefined}
        className={cn('aolda-dropdown__trigger', className)}
        style={style}
        {...props}
      >
        <span className="aolda-dropdown__trigger-text">{children}</span>
        <span className="aolda-dropdown__trigger-icon">{resolvedIcon}</span>
      </DropdownMenuPrimitive.Trigger>
    );
  },
);
DropdownTrigger.displayName = DropdownMenuPrimitive.Trigger.displayName;

const DropdownContent = React.forwardRef<HTMLDivElement, DropdownContentProps>(
  ({ className, sideOffset = 8, portalled = true, ...props }, ref) => {
    const content = (
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn('aolda-dropdown__content', className)}
        {...props}
      />
    );

    if (!portalled) {
      return content;
    }

    return <DropdownMenuPrimitive.Portal>{content}</DropdownMenuPrimitive.Portal>;
  },
);
DropdownContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownItem = React.forwardRef<HTMLDivElement, DropdownItemProps>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Item ref={ref} className={cn('aolda-dropdown__item', className)} {...props} />
));
DropdownItem.displayName = DropdownMenuPrimitive.Item.displayName;

export const DropdownNamespace = Object.assign(Dropdown, {
  Trigger: DropdownTrigger,
  Content: DropdownContent,
  Item: DropdownItem,
});

export { DropdownNamespace as Dropdown, DropdownContent, DropdownItem, DropdownTrigger };

export type { DropdownProps, DropdownTriggerProps, DropdownContentProps, DropdownItemProps };
