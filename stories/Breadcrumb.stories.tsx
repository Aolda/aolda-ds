import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from '../src';

const items = [
  { id: 'home', label: 'Home', href: '#' },
  { id: 'library', label: 'Library', href: '#' },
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
    showHome: true,
    variant: 'bare',
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['bare', 'contained', 'highlight'],
    },
    showHome: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

