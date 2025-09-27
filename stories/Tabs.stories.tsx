import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from '../src';

const items = [
  { id: 'overview', label: 'Overview' },
  { id: 'settings', label: 'Settings' },
  { id: 'activity', label: 'Activity' },
];

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  args: {
    items,
    variant: 'default',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'bottom-border-1',
        'bottom-border-2',
        'top-border-2',
        'filled',
        'filled-rounded',
        'top-border-rounded',
      ],
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

