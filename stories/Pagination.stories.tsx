import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from '../src';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  args: {
    totalPages: 10,
    variant: 'default',
    showNavigation: true,
    showMoreButton: true,
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['default', 'filled', 'underlined'],
    },
    showNavigation: {
      control: 'boolean',
    },
    showMoreButton: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [page, setPage] = useState(1);
    return <Pagination {...args} currentPage={page} onPageChange={setPage} />;
  },
};

