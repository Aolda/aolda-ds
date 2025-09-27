import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from '../src';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    checked: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    size: {
      control: 'inline-radio',
      options: ['small', 'medium'],
    },
    variant: {
      control: 'radio',
      options: ['primary', 'secondary', 'grayscale'],
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: ({ checked = false, 'aria-label': ariaLabel = '알림 설정', ...rest }) => {
    const [value, setValue] = useState(checked);
    return (
      <Toggle
        {...rest}
        checked={value}
        onChange={setValue}
        aria-label={ariaLabel}
      />
    );
  },
  args: {
    checked: false,
    'aria-label': '알림 설정',
  },
};
