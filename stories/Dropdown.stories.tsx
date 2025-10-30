import type { Meta, StoryObj } from '@storybook/react';
import { useMemo, useState } from 'react';

import { Dropdown, cn } from '../src';

type DropdownStoryArgs = {
  label: string;
  description: string;
  required: boolean;
  placeholder: string;
  disabled: boolean;
  options: { value: string; label: string; disabled?: boolean }[];
  defaultValue: string | null;
  error: string;
  showError: boolean;
};

const DropdownExample = ({
  label,
  description,
  required,
  placeholder,
  disabled,
  options,
  defaultValue,
  error,
  showError,
}: DropdownStoryArgs) => {
  const normalizedOptions = useMemo(() => options.filter((option) => option?.value && option?.label), [options]);
  const [selected, setSelected] = useState<string | null>(defaultValue ?? null);

  const selectedLabel = normalizedOptions.find((option) => option.value === selected)?.label ?? null;
  const shouldShowPlaceholder = !selectedLabel;
  const shouldShowError = !!error && showError && shouldShowPlaceholder;

  return (
    <div className="aolda-dropdown">
      {label && (
        <div className="aolda-dropdown__label-row">
          <span className={cn('aolda-dropdown__label', required && 'aolda-dropdown__label--required')}>{label}</span>
        </div>
      )}

      {description && <p className="aolda-dropdown__description">{description}</p>}

      <Dropdown>
        <Dropdown.Trigger
          disabled={disabled}
          className={cn(shouldShowPlaceholder && showError && 'aolda-dropdown__trigger--error')}
        >
          <span
            className={cn(
              'aolda-dropdown__trigger-text',
              shouldShowPlaceholder && 'aolda-dropdown__trigger-placeholder',
            )}
          >
            {shouldShowPlaceholder ? placeholder : selectedLabel}
          </span>
        </Dropdown.Trigger>

        <Dropdown.Content>
          {normalizedOptions.map((option) => (
            <Dropdown.Item
              key={option.value}
              disabled={option.disabled}
              className={cn(option.value === selected && 'aolda-dropdown__item--selected')}
              onSelect={() => setSelected(option.value)}
            >
              <span>{option.label}</span>
            </Dropdown.Item>
          ))}
        </Dropdown.Content>
      </Dropdown>

      {shouldShowError && (
        <p className="aolda-dropdown__message" data-variant="error">
          {error}
        </p>
      )}
    </div>
  );
};

const meta = {
  title: 'Components/Dropdown',
  component: DropdownExample,
  parameters: {
    layout: 'centered',
  },
  args: {
    label: '옵션 선택',
    description: '필요한 옵션을 선택하세요.',
    required: false,
    placeholder: '값을 선택해 주세요',
    disabled: false,
    options: [
      { value: 'option-1', label: 'Option 1' },
      { value: 'option-2', label: 'Option 2' },
      { value: 'option-3', label: 'Option 3' },
      { value: 'option-4', label: 'Option 4' },
    ],
    defaultValue: 'option-2',
    error: '값을 선택해야 합니다.',
    showError: false,
  },
  argTypes: {
    label: { control: 'text' },
    description: { control: 'text' },
    required: { control: 'boolean' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    options: { control: 'object' },
    defaultValue: { control: 'text' },
    error: { control: 'text' },
    showError: { control: 'boolean' },
  },
} satisfies Meta<typeof DropdownExample>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    required: true,
    showError: false,
  },
};
