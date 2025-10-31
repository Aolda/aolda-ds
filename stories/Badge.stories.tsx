import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Icon } from '../src';

type PlaygroundControls = {
  showIcon: boolean;
  showLabel: boolean;
  showCorner: boolean;
};

type PlaygroundArgs = React.ComponentProps<typeof Badge> & PlaygroundControls;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'primary-soft',
    children: '진행 중',
    cornerLabel: 'NEW',
    showIcon: false,
    showLabel: true,
    showCorner: true,
  } as Story['args'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary-soft', 'primary', 'primary-outline', 'grayscale-outline', 'grayscale-soft'],
    },
    showIcon: {
      control: 'boolean',
    },
    showLabel: {
      control: 'boolean',
    },
    showCorner: {
      control: 'boolean',
    },
  },
  render: (rawArgs) => {
    const { showIcon, showLabel, showCorner, children, cornerLabel, ...badgeProps } = rawArgs as PlaygroundArgs;

    return (
      <Badge
        {...badgeProps}
        icon={showIcon ? <Icon name="home" size={24} /> : undefined}
        cornerLabel={showCorner ? cornerLabel : undefined}
      >
        {showLabel ? children : undefined}
      </Badge>
    );
  },
};
