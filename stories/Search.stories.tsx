import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Search } from '../src';

const meta = {
  title: 'Components/Search',
  component: Search,
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: '검색어를 입력하세요',
    variant: 'simple',
    options: [
      { value: 'all', label: '전체' },
      { value: 'documents', label: '문서' },
      { value: 'people', label: '사람' },
    ],
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['simple', 'icon-only', 'with-dropdown'],
    },
  },
} satisfies Meta<typeof Search>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    const [option, setOption] = useState('all');

    return (
      <Search
        {...args}
        value={value}
        selectedOption={option}
        onChange={setValue}
        onOptionChange={setOption}
      />
    );
  },
};

