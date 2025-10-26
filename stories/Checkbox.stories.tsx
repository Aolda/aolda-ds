import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '../src';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: '동의합니다',
    checked: false,
    indeterminate: false,
    disabled: false,
  },
  argTypes: {
    checked: {
      control: 'boolean',
    },
    indeterminate: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    checked: false,
    indeterminate: false,
  },

  render: ({ label = '동의합니다', checked = false, indeterminate = false, disabled = false, ...rest }) => {
    const [value, setValue] = useState(checked);
    return (
      <Checkbox
        {...rest}
        label={label}
        checked={value}
        indeterminate={indeterminate}
        disabled={disabled}
        onChange={() => setValue(!value)}
      />
    );
  },
};
