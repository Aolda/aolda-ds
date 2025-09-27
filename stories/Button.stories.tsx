import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  args: {
    children: 'Primary Button',
    variant: 'primary-filled',
    size: 'medium',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary-filled',
        'primary-soft',
        'primary-outline',
        'primary-ghost',
        'secondary-filled',
        'secondary-soft',
        'secondary-outline',
        'secondary-ghost',
        'grayscale-filled',
        'grayscale-soft',
        'grayscale-outline',
        'grayscale-ghost',
        'disabled-filled',
        'disabled-ghost',
      ],
    },
    size: {
      control: 'inline-radio',
      options: ['large', 'medium', 'small'],
    },
    iconType: {
      control: 'radio',
      options: ['none', 'icon-text', 'icon-only'],
    },
    rounded: {
      control: 'boolean',
    },
    loading: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

