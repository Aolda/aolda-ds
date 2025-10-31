import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '../src';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'padded',
  },
  args: {
    label: '업무 진행도',
    current: 48,
    total: 200,
  },
} satisfies Meta<typeof Progress>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
