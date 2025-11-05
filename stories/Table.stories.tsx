import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Table, Checkbox } from '../src';

const SAMPLE_COLUMNS = [
  { key: 'order', label: '주문번호' },
  { key: 'status', label: '상태' },
  { key: 'date', label: '주문일' },
  { key: 'total', label: '합계', align: 'right' as const },
];

const SAMPLE_ROWS = [
  { id: 'o-1001', order: '#1001', status: '결제 완료', date: '2024-10-01', total: 39000 },
  { id: 'o-1002', order: '#1002', status: '배송 중', date: '2024-10-03', total: 125000 },
  { id: 'o-1003', order: '#1003', status: '배송 완료', date: '2024-10-04', total: 78000 },
  { id: 'o-1004', order: '#1004', status: '환불 처리', date: '2024-10-05', total: 39000 },
];

const meta = {
  title: 'Components/Table',
  component: Table,
  parameters: {
    layout: 'padded',
  },
  args: {},
  argTypes: {},
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => {
    const [selected, setSelected] = React.useState<Set<string>>(new Set());
    const allIds = SAMPLE_ROWS.map((r) => r.id);
    const allSelected = selected.size === allIds.length && allIds.length > 0;
    const indeterminate = selected.size > 0 && selected.size < allIds.length;

    const toggleAll = () => {
      if (allSelected) {
        setSelected(new Set());
      } else {
        setSelected(new Set(allIds));
      }
    };

    const toggleOne = (id: string) => {
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    };

    return (
      <Table>
        <Table.Header>
          <Table.Row>
            <Table.HeadCell align="center" style={{ width: 48, minWidth: 48 }}>
              <Checkbox
                aria-label="전체 선택"
                checked={allSelected}
                indeterminate={indeterminate}
                onChange={toggleAll}
                tone="primary"
              />
            </Table.HeadCell>
            {SAMPLE_COLUMNS.map((column) => (
              <Table.HeadCell key={column.key} align={column.align}>
                {column.label}
              </Table.HeadCell>
            ))}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {SAMPLE_ROWS.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell align="center" style={{ width: 48, minWidth: 48 }}>
                <Checkbox
                  aria-label={`${row.order} 선택`}
                  checked={selected.has(row.id)}
                  onChange={() => toggleOne(row.id)}
                  tone="primary"
                />
              </Table.Cell>
              <Table.Cell>{row.order}</Table.Cell>
              <Table.Cell>{row.status}</Table.Cell>
              <Table.Cell>{row.date}</Table.Cell>
              <Table.Cell align="right">{row.total.toLocaleString()}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
};
