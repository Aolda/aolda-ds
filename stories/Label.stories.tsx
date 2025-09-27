import type { Meta, StoryObj } from '@storybook/react';
import { Icon, Label } from '../src';

const meta = {
  title: 'Components/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  args: {
    children: '라벨',
    variant: 'black',
    size: 'large',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'black',
        'grayscale',
        'grayscale-outlined',
        'primary-outlined',
        'positive',
        'warning',
        'negative',
        'positive-dashed',
        'warning-dashed',
        'negative-dashed',
      ],
    },
    size: {
      control: 'inline-radio',
      options: ['large', 'small'],
    },
    iconPosition: {
      control: 'inline-radio',
      options: ['left', 'right'],
    },
    rounded: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithIcon: Story = {
  args: {
    icon: <Icon name="check" size={20} />,
  },
};
