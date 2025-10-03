import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';
import { Icon } from '../../primitives/Icon';

const paginationVariants = cva('aolda-pagination');
const pageButtonVariants = cva('aolda-pagination__page-button');
const navButtonVariants = cva('aolda-pagination__nav-button');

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
        const rightExtend = Math.min(
          shortage - (start === 2 ? shortage : 0),
          totalPages - 1 - end,
        );
        end += rightExtend;
      }
    }

    const range: Array<number | 'more-start' | 'more-end'> = [];
    range.push(1);

    if (start > 2) {
      range.push('more-start');
    }

    for (let i = start; i <= end; i += 1) {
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

  const pageVariant = variant === 'filled' ? 'filled' : variant === 'underlined' ? 'underlined' : 'default';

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

      {showNavigation && <div className="aolda-pagination__spacer" />}

      <div className="aolda-pagination__pages">
        {visiblePages.map((page, index) => {
          if (page === 'more-start' || page === 'more-end') {
            return showMoreButton ? (
              <button
                key={`more-${index}`}
                className="aolda-pagination__more-button"
                onClick={() => {
                  const targetPage =
                    page === 'more-start'
                      ? Math.max(1, currentPage - 5)
                      : Math.min(totalPages, currentPage + 5);
                  onPageChange(targetPage);
                }}
              >
                <Icon name="more" size={24} />
              </button>
            ) : (
              <span key={`dots-${index}`} className="aolda-pagination__ellipsis">
                ...
              </span>
            );
          }

          const isActive = currentPage === page;

          return (
            <button
              key={page}
              className={cn(pageButtonVariants())}
              data-variant={pageVariant}
              data-active={isActive ? 'true' : 'false'}
              onClick={() => onPageChange(page as number)}
            >
              {page}
            </button>
          );
        })}
      </div>

      {showNavigation && <div className="aolda-pagination__spacer" />}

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
