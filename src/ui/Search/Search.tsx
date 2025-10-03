import React, { useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';
import { Button } from '../Button/Button';

const searchVariants = cva('aolda-search');

const searchInputVariants = cva('aolda-search__input', {
  variants: {
    variant: {
      simple: '',
      'icon-only': '',
      'with-dropdown': '',
    },
  },
  defaultVariants: {
    variant: 'simple',
  },
});

const dropdownVariants = cva('aolda-search__dropdown-trigger');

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
        className={cn('aolda-search__icon-trigger', className)}
        aria-label="Search"
      />
    );
  }

  return (
    <div className={cn(searchVariants(), className)}>
      {variant === 'with-dropdown' && options.length > 0 && (
        <div className="aolda-search__dropdown-wrapper">
          <button
            className={cn(dropdownVariants())}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span>{selectedOptionLabel}</span>
            <Icon name="chevron-down" size={16} />
          </button>
          
          {isDropdownOpen && (
            <div className="aolda-search__dropdown">
              {options.map((option) => (
                <button
                  key={option.value}
                  className="aolda-search__dropdown-item"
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
        className="aolda-search__action"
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
