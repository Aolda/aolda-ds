import React from 'react';

import { cn } from '../../utils/cn';

export type TableProps = React.TableHTMLAttributes<HTMLTableElement>;

export type TableHeaderProps = React.HTMLAttributes<HTMLTableSectionElement>;

export type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>;

export type TableRowProps = React.HTMLAttributes<HTMLTableRowElement>;

export interface TableHeadCellProps extends Omit<React.ThHTMLAttributes<HTMLTableHeaderCellElement>, 'align'> {
  align?: 'left' | 'center' | 'right';
}

export interface TableCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: 'left' | 'center' | 'right';
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, children, ...props }, ref) => (
  <table ref={ref} className={cn('aolda-table', className)} {...props}>
    {children}
  </table>
));

Table.displayName = 'Table';

const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn('aolda-table__header', className)} {...props} />
));

TableHeader.displayName = 'TableHeader';

const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn('aolda-table__body', className)} {...props} />
));

TableBody.displayName = 'TableBody';

const DEFAULT_HEAD_PADDING = {
  paddingTop: '0.75rem',
  paddingBottom: '0.75rem',
  paddingLeft: '1rem',
  paddingRight: '1rem',
} as const;

const TableHeadCell = React.forwardRef<HTMLTableHeaderCellElement, TableHeadCellProps>(
  ({ className, align, scope = 'col', style, ...props }, ref) => {
    const resolvedAlign = align ?? 'center';
    const resolvedStyle = {
      textAlign: resolvedAlign,
      ...DEFAULT_HEAD_PADDING,
      ...style,
    } satisfies React.CSSProperties;

    return (
      <th
        ref={ref}
        scope={scope}
        className={cn('aolda-table__head-cell', className)}
        data-align={resolvedAlign}
        style={resolvedStyle}
        {...props}
      />
    );
  },
);

TableHeadCell.displayName = 'TableHeadCell';

const DEFAULT_CELL_PADDING = {
  paddingTop: '1rem',
  paddingBottom: '1rem',
  paddingLeft: '1rem',
  paddingRight: '1rem',
} as const;

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align, style, ...props }, ref) => {
    const resolvedAlign = align ?? 'center';
    const resolvedStyle = {
      textAlign: resolvedAlign,
      ...DEFAULT_CELL_PADDING,
      ...style,
    } satisfies React.CSSProperties;

    return (
      <td
        ref={ref}
        className={cn('aolda-table__cell', className)}
        data-align={resolvedAlign}
        style={resolvedStyle}
        {...props}
      />
    );
  },
);

TableCell.displayName = 'TableCell';

const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(({ className, ...props }, ref) => (
  <tr ref={ref} className={cn('aolda-table__row', className)} {...props} />
));

TableRow.displayName = 'TableRow';

const TableNamespace = Object.assign(Table, {
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  HeadCell: TableHeadCell,
  Cell: TableCell,
});

export { TableNamespace as Table, TableHeader, TableBody, TableRow, TableHeadCell, TableCell };
