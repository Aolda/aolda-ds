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
  const WINDOW_SLOT_COUNT = 5;

  const getLayout = () => {
    type EdgeItem = number | 'more-start' | 'more-end';
    type PageItem = number | 'more-start' | 'more-end';

    if (totalPages <= 0) {
      return {
        mode: 'free' as const,
        leading: [] as EdgeItem[],
        window: [] as number[],
        trailing: [] as EdgeItem[],
        pages: [] as PageItem[],
        slotCount: WINDOW_SLOT_COUNT,
        trackShift: 0,
      };
    }

    const slotCount = Math.min(WINDOW_SLOT_COUNT, totalPages);
    const nearEndThreshold = Math.max(totalPages - WINDOW_SLOT_COUNT + 1, WINDOW_SLOT_COUNT);
    const isNearStart = currentPage < WINDOW_SLOT_COUNT;
    const isNearEnd = currentPage > nearEndThreshold;
    const canUseFixedWindow = totalPages > WINDOW_SLOT_COUNT && !isNearStart && !isNearEnd;

    if (!canUseFixedWindow) {
      const pages: PageItem[] = [];
      let rangeStart: number | undefined;
      let rangeEnd: number | undefined;

      if (totalPages <= WINDOW_SLOT_COUNT) {
        for (let page = 1; page <= totalPages; page += 1) {
          pages.push(page);
        }
        rangeStart = totalPages > 0 ? 1 : undefined;
        rangeEnd = totalPages > 0 ? totalPages : undefined;
      } else if (isNearStart) {
        const endPage = Math.min(WINDOW_SLOT_COUNT, totalPages);

        for (let page = 1; page <= endPage; page += 1) {
          pages.push(page);
        }

        if (endPage < totalPages) {
          if (endPage < totalPages - 1) {
            pages.push('more-end');
          }
          pages.push(totalPages);
        }

        rangeStart = 1;
        rangeEnd = endPage;
      } else {
        const startPage = Math.max(totalPages - WINDOW_SLOT_COUNT + 1, 1);

        if (startPage > 1) {
          pages.push(1);
          if (startPage > 2) {
            pages.push('more-start');
          }
        }

        for (let page = startPage; page <= totalPages; page += 1) {
          pages.push(page);
        }

        rangeStart = startPage;
        rangeEnd = totalPages;
      }

      const windowPages =
        rangeStart !== undefined && rangeEnd !== undefined
          ? Array.from({ length: rangeEnd - rangeStart + 1 }, (_, index) => rangeStart + index)
          : [];

      return {
        mode: 'free' as const,
        leading: [] as EdgeItem[],
        window: windowPages,
        trailing: [] as EdgeItem[],
        pages,
        slotCount: windowPages.length || WINDOW_SLOT_COUNT,
        trackShift: 0,
        rangeStart,
        rangeEnd,
      };
    }

    const halfWindow = Math.floor(WINDOW_SLOT_COUNT / 2);
    let windowStart = currentPage - halfWindow;
    let windowEnd = currentPage + halfWindow;

    if (windowStart < 2) {
      windowEnd += 2 - windowStart;
      windowStart = 2;
    }

    if (windowEnd > totalPages - 1) {
      const offset = windowEnd - (totalPages - 1);
      windowStart = Math.max(2, windowStart - offset);
      windowEnd = totalPages - 1;
    }

    const windowPages: number[] = [];
    for (let page = windowStart; page <= windowEnd; page += 1) {
      if (page > 1 && page < totalPages) {
        windowPages.push(page);
      }
    }

    const leading: EdgeItem[] = [];
    const trailing: EdgeItem[] = [];

    if (windowPages[0] > 2) {
      leading.push(1, 'more-start');
    } else {
      leading.push(1);
    }

    if (windowPages[windowPages.length - 1] < totalPages - 1) {
      trailing.push('more-end', totalPages);
    } else {
      trailing.push(totalPages);
    }

    const activeIndex = windowPages.indexOf(currentPage);
    const centerIndex = Math.floor(WINDOW_SLOT_COUNT / 2);
    const trackShift = centerIndex - (activeIndex === -1 ? centerIndex : activeIndex);

    return {
      mode: 'fixed' as const,
      leading,
      window: windowPages,
      trailing,
      pages: [] as PageItem[],
      slotCount: WINDOW_SLOT_COUNT,
      trackShift,
      rangeStart: windowPages[0],
      rangeEnd: windowPages[windowPages.length - 1],
    };
  };

  const {
    mode,
    leading,
    window: windowPages,
    trailing,
    pages,
    slotCount,
    trackShift,
    rangeStart,
    rangeEnd,
  } = getLayout();
  const firstWindowPage = rangeStart;
  const lastWindowPage = rangeEnd;
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const pageVariant = variant === 'filled' ? 'filled' : variant === 'underlined' ? 'underlined' : 'default';

  const renderEdgeItem = (
    page: number | 'more-start' | 'more-end',
    index: number,
    position: 'leading' | 'trailing' | 'free',
  ) => {
    if (page === 'more-start' || page === 'more-end') {
      if (!showMoreButton) {
        return (
          <span key={`${position}-ellipsis-${index}`} className="aolda-pagination__ellipsis">
            ...
          </span>
        );
      }

      const targetPage =
        page === 'more-start'
          ? Math.max(1, (firstWindowPage ?? currentPage) - WINDOW_SLOT_COUNT)
          : Math.min(totalPages, (lastWindowPage ?? currentPage) + WINDOW_SLOT_COUNT);

      return (
        <button
          key={`${position}-more-${index}`}
          className="aolda-pagination__more-button"
          onClick={() => onPageChange(targetPage)}
        >
          <Icon name="more" size={24} />
        </button>
      );
    }

    const isActive = currentPage === page;

    return (
      <button
        key={`${position}-page-${page}`}
        className={cn(pageButtonVariants())}
        data-variant={pageVariant}
        data-active={isActive ? 'true' : 'false'}
        onClick={() => onPageChange(page)}
      >
        {page}
      </button>
    );
  };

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
        {mode === 'fixed' && leading.length > 0 && (
          <div className="aolda-pagination__side aolda-pagination__side--leading">
            {leading.map((page, index) => renderEdgeItem(page, index, 'leading'))}
          </div>
        )}

        {mode === 'fixed' ? (
          <div
            className="aolda-pagination__window"
            data-variant={pageVariant}
            style={
              {
                '--aolda-pagination-slot-count': String(Math.max(slotCount, 1)),
                '--aolda-pagination-track-shift': String(trackShift),
              } as React.CSSProperties
            }
          >
            <span className="aolda-pagination__highlight" aria-hidden="true" />
            <div className="aolda-pagination__track">
              {windowPages.map((page) => {
                const isActive = currentPage === page;

                return (
                  <button
                    key={`window-page-${page}`}
                    className={cn(pageButtonVariants(), 'aolda-pagination__page-button--window')}
                    data-variant={pageVariant}
                    data-active={isActive ? 'true' : 'false'}
                    onClick={() => onPageChange(page)}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="aolda-pagination__free">
            {pages.map((page, index) => {
              if (page === 'more-start' || page === 'more-end') {
                return renderEdgeItem(page, index, 'free');
              }

              const isActive = currentPage === page;

              return (
                <button
                  key={`free-page-${page}`}
                  className={cn(pageButtonVariants())}
                  data-variant={pageVariant}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={() => onPageChange(page)}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}

        {mode === 'fixed' && trailing.length > 0 && (
          <div className="aolda-pagination__side aolda-pagination__side--trailing">
            {trailing.map((page, index) => renderEdgeItem(page, index, 'trailing'))}
          </div>
        )}
      </div>

      {showNavigation && <div className="aolda-pagination__spacer" />}

      {showNavigation && (
        <button className={cn(navButtonVariants())} onClick={() => onPageChange(currentPage + 1)} disabled={!canGoNext}>
          <span>다음</span>
          <Icon name="chevron-right" size={20} />
        </button>
      )}
    </div>
  );
};

Pagination.displayName = 'Pagination';

export { Pagination, paginationVariants };
