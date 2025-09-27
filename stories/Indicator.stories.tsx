import type { Meta, StoryObj } from '@storybook/react';
import { Indicator } from '../src';

const steps = [
  { id: 'collect', title: '정보 수집', description: '필수 정보 입력', status: 'completed' as const },
  { id: 'review', title: '검토 중', description: '담당자가 확인합니다', status: 'current' as const },
  { id: 'done', title: '완료', description: '결과 안내 예정', status: 'pending' as const },
];

const meta = {
  title: 'Components/Indicator',
  component: Indicator,
  parameters: {
    layout: 'padded',
  },
  args: {
    steps,
  },
} satisfies Meta<typeof Indicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

