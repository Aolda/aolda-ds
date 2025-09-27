import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Radio, RadioGroup } from '../src';

const meta = {
  title: 'Components/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: ({ disabled = false }) => {
    const [value, setValue] = useState('a');
    return (
      <RadioGroup name="example" value={value} onChange={setValue} className="gap-4">
        <Radio label="옵션 A" value="a" disabled={disabled} />
        <Radio label="옵션 B" value="b" disabled={disabled} />
      </RadioGroup>
    );
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
  },
};
