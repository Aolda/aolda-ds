import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const paginationVariants = cva(
  'flex items-center gap-2 select-none',
);

const pageButtonVariants = cva(
  'text-content-c4 text-grayscale-600 px-[11.5px] py-1 cursor-pointer hover:text-primary-600',
  {
    variants: {
      variant: {
        'default': 'transition-colors',
        'filled': 'rounded transition-all duration-100',
        'underlined': 'border-b-2 border-transparent transition-all duration-200 ease-in-out',
      },
      active: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        variant: 'default',
        active: true,
        class: 'text-primary-600',
      },
      {
        variant: 'filled',
        active: true,
        class: 'bg-primary-600 text-white shadow-sm transition-delay-75',
      },
      {
        variant: 'filled',
        active: false,
        class: 'bg-transparent hover:bg-grayscale-100 transition-delay-0',
      },
      {
        variant: 'underlined',
        active: true,
        class: 'border-primary-600 text-primary-600',
      },
      {
        variant: 'underlined',
        active: false,
        class: 'border-transparent hover:border-grayscale-300',
      },
    ],
    defaultVariants: {
      variant: 'default',
      active: false,
    },
  }
);

const navButtonVariants = cva(
  'flex items-center gap-3 text-content-c4 text-grayscale-600 py-0.5 cursor-pointer hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50',
);

export interface PaginationProps extends VariantProps<typeof paginationVariants> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'default' | 'filled' | 'underlined';
  showNavigation?: boolean;
  showMoreButton?: boolean;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  variant = 'default',
  showNavigation = true,
  showMoreButton = true,
  className,
}) => {
  const getVisiblePages = () => {
    const boundaryCount = 1;
    const siblingCount = 2;
    
    if (totalPages <= 2 * boundaryCount + 2 * siblingCount + 1) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(2, currentPage - siblingCount);
    let end = Math.min(totalPages - 1, currentPage + siblingCount);
    
    const windowSize = end - start + 1;
    const targetSize = Math.min(2 * siblingCount + 1, totalPages - 2);
    
    if (windowSize < targetSize) {
      const shortage = targetSize - windowSize;
      
      if (start > 2) {
        const leftExtend = Math.min(shortage, start - 2);
        start -= leftExtend;
      }
      if (end < totalPages - 1) {
        const rightExtend = Math.min(shortage - (start === 2 ? shortage : 0), totalPages - 1 - end);
        end += rightExtend;
      }
    }

    const range = [];
    
    range.push(1);
    
    if (start > 2) {
      range.push('more-start');
    }
    
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    
    if (end < totalPages - 1) {
      range.push('more-end');
    }
    
    if (totalPages > 1) {
      range.push(totalPages);
    }

    return range;
  };

  const visiblePages = getVisiblePages();
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <div className={cn(paginationVariants(), className)}>
      {showNavigation && (
        <button
          className={cn(navButtonVariants())}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canGoPrevious}
        >
          <Icon name="chevron-left" size={20} />
          <span>이전</span>
        </button>
      )}

      {showNavigation && <div className="w-9" />}

      <div className="flex items-center gap-2 min-w-0 justify-center">
        {visiblePages.map((page, index) => {
          if (page === 'more-start' || page === 'more-end') {
            return showMoreButton ? (
              <button
                key={`more-${index}`}
                className="text-grayscale-600 px-[11.5px] py-1 hover:text-primary-600 transition-colors"
                onClick={() => {
                  const targetPage = page === 'more-start' 
                    ? Math.max(1, currentPage - 5)
                    : Math.min(totalPages, currentPage + 5);
                  onPageChange(targetPage);
                }}
              >
                <Icon name="more" size={24} />
              </button>
            ) : (
              <span key={`dots-${index}`} className="px-1">
                ...
              </span>
            );
          }

          return (
            <button
              key={page}
              className={cn(
                pageButtonVariants({
                  variant: currentPage === page ? variant : 'default',
                  active: currentPage === page,
                })
              )}
              onClick={() => onPageChange(page as number)}
            >
              {page}
            </button>
          );
        })}
      </div>

      {showNavigation && <div className="w-9" />}

      {showNavigation && (
        <button
          className={cn(navButtonVariants())}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canGoNext}
        >
          <span>다음</span>
          <Icon name="chevron-right" size={20} />
        </button>
      )}
    </div>
  );
};

Pagination.displayName = 'Pagination';

export { Pagination, paginationVariants };
