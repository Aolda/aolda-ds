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
    const fallbackId = args.items.length > 0 ? args.items[args.items.length - 1]?.id : undefined;
    const [currentId, setCurrentId] = useState<string | undefined>(args.currentId ?? fallbackId);

    useEffect(() => {
      if (args.currentId !== undefined) {
        setCurrentId(args.currentId);
      }
    }, [args.currentId]);

    const itemsWithOnClick = args.items.map((item) => ({
      ...item,
      href: undefined,
      onClick: () => {
        setCurrentId(item.id);
        item.onClick?.();
      },
    }));

    return <Breadcrumb {...args} currentId={currentId} items={itemsWithOnClick} />;
  },
};
