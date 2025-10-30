import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from '../src';
import { Icon } from '../src/primitives/Icon';

const items = [
  {
    id: 'home',
    icon: <Icon name="home" />,
    ariaLabel: 'Home',
    href: '#',
  },
  {
    id: 'library',
    icon: <Icon name="search" size={20} />,
    label: 'Library',
    href: '#',
  },
  { id: 'data', label: 'Data' },
];

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'centered',
  },
  args: {
    items,
    currentId: 'data',
    variant: 'bare',
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['bare', 'contained', 'highlight'],
    },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const { items: providedItems, ...rest } = args;
    const argItems = (providedItems ?? items).map((item) => ({ ...item }));
    const fallbackId = argItems.length > 0 ? argItems[argItems.length - 1]?.id : undefined;
    const [currentId, setCurrentId] = useState<string | undefined>(args.currentId ?? fallbackId);

    useEffect(() => {
      if (args.currentId !== undefined) {
        setCurrentId(args.currentId);
      }
    }, [args.currentId]);

    const handleSelect = (id: string, callback?: () => void) => {
      setCurrentId(id);
      callback?.();
    };

    return (
      <Breadcrumb {...rest} currentId={currentId}>
        {argItems.map((item) => {
          const handleClick = item.onClick ? () => handleSelect(item.id, item.onClick) : undefined;

          return (
            <Breadcrumb.Item
              key={item.id}
              id={item.id}
              icon={item.icon}
              ariaLabel={item.ariaLabel}
              onClick={handleClick}
            >
              {item.label}
            </Breadcrumb.Item>
          );
        })}
      </Breadcrumb>
    );
  },
};
