import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '../src';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: 'Label',
    placeholder: 'Write something…',
    description: 'Helper text',
    required: false,
    size: 'medium',
    width: 'default',
    state: 'default',
    reserveMessageSpace: true,
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
    },
    width: {
      control: 'inline-radio',
      options: ['default', 'full'],
    },
    state: {
      control: 'radio',
      options: ['default', 'error', 'success', 'disabled'],
    },
    reserveMessageSpace: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    label: 'Textarea Title',
    size: 'large',
    description: 'Textarea description',
    placeholder: '내용을 입력해주세요.',
    width: 'default',
    required: true,
    state: 'default',
  },
};
