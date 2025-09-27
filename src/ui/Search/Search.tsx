import React, { useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';
import { Button } from '../Button/Button';

const searchVariants = cva(
  'flex items-center bg-white border border-grayscale-300 rounded-lg transition-colors focus-within:border-primary-600',
);

const searchInputVariants = cva(
  'flex-1 text-content-c4 text-grayscale-600 bg-transparent border-0 outline-none placeholder:text-grayscale-600',
  {
    variants: {
      variant: {
        'simple': 'px-4 py-3',
        'icon-only': '',
        'with-dropdown': 'px-4 py-3',
      },
    },
    defaultVariants: {
      variant: 'simple',
    },
  }
);

const dropdownVariants = cva(
  'text-content-c4 text-grayscale-600 px-4 py-3 border-r border-primary-600 flex items-center gap-2 cursor-pointer bg-transparent hover:bg-grayscale-50',
);

interface SearchOption {
  value: string;
  label: string;
}

interface SearchProps extends VariantProps<typeof searchVariants> {
  variant?: 'simple' | 'icon-only' | 'with-dropdown';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string, category?: string) => void;
  options?: SearchOption[];
  selectedOption?: string;
  onOptionChange?: (option: string) => void;
  className?: string;
}

const Search: React.FC<SearchProps> = ({
  variant = 'simple',
  placeholder = 'Search',
  value,
  onChange,
  onSearch,
  options = [],
  selectedOption,
  onOptionChange,
  className,
}) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [internalSelectedOption, setInternalSelectedOption] = useState(selectedOption || options[0]?.value || '');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentValue = value ?? internalValue;
  const currentSelectedOption = selectedOption ?? internalSelectedOption;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    onChange?.(newValue);
  };

  const handleSearch = () => {
    onSearch?.(currentValue, variant === 'with-dropdown' ? currentSelectedOption : undefined);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleOptionSelect = (optionValue: string) => {
    setInternalSelectedOption(optionValue);
    onOptionChange?.(optionValue);
    setIsDropdownOpen(false);
  };

  const selectedOptionLabel = options.find(opt => opt.value === currentSelectedOption)?.label || currentSelectedOption;

  if (variant === 'icon-only') {
    return (
      <Button
        variant="grayscale-outline"
        icon={<Icon name="search" size={24} />}
        iconType="icon-only"
        onClick={() => onSearch?.(currentValue)}
        className={cn('p-3 rounded-lg', className)}
        aria-label="Search"
      />
    );
  }

  return (
    <div className={cn(searchVariants(), className)}>
      {variant === 'with-dropdown' && options.length > 0 && (
        <div className="relative">
          <button
            className={cn(dropdownVariants())}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span>{selectedOptionLabel}</span>
            <Icon name="chevron-down" size={16} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-grayscale-300 rounded-lg shadow-lg z-10 min-w-32">
              {options.map((option) => (
                <button
                  key={option.value}
                  className="w-full text-left px-4 py-2 text-content-c4 hover:bg-grayscale-50 first:rounded-t-lg last:rounded-b-lg"
                  onClick={() => handleOptionSelect(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <input
        type="text"
        value={currentValue}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className={cn(searchInputVariants({ variant }))}
      />

      <button
        onClick={handleSearch}
        className="flex items-center justify-center px-4 py-3 text-grayscale-600 hover:text-primary-600 transition-colors"
        aria-label="Search"
      >
        <Icon name="search" size={24} />
      </button>
    </div>
  );
};

Search.displayName = 'Search';

export { Search, searchVariants };
export type { SearchOption, SearchProps };
