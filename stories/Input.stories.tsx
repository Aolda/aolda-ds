import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../src';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    description: 'Helper text',
    required: true,
    width: 'default',
    size: 'medium',
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
    },
    width: {
      control: 'inline-radio',
      options: ['auto', 'default', 'full'],
    },
    state: {
      control: 'radio',
      options: ['default', 'error', 'success', 'disabled'],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

