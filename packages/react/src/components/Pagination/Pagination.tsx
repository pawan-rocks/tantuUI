import React, { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import type { BaseProps, Intent, Size, Variant } from "../../types";
import { cn } from "../../utils/cn";
import { Shimmer } from "../Shimmer/Shimmer";
import "./Pagination.css";

type PaginationItem = number | "start-ellipsis" | "end-ellipsis";

export interface PaginationProps extends BaseProps, Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Total number of pages. */
  totalPages?: number;
  /** Controlled one-based current page. */
  page?: number;
  /** Initial one-based page for uncontrolled pagination. */
  defaultPage?: number;
  /** Total records used with pageSize to derive totalPages. */
  totalItems?: number;
  /** Records per page used with totalItems. */
  pageSize?: number;
  /** Initial records-per-page value for the built-in page-size select. */
  defaultPageSize?: number;
  /** Number of sibling pages shown around the current page. */
  siblingCount?: number;
  /** Number of pages always shown at each boundary. */
  boundaryCount?: number;
  /** Show first and last page controls. */
  showFirstLast?: boolean;
  /** Show previous and next page controls. */
  showPreviousNext?: boolean;
  /** Called with the selected one-based page. */
  onPageChange?: (page: number) => void;
  /** Pagination control size. */
  size?: Size;
  /** Pagination color intent. */
  intent?: Intent;
  /** Pagination visual variant. */
  variant?: Variant;
  /** Stretch the pagination row across its parent. */
  fullWidth?: boolean;
  /** Enable compact behavior on narrow screens. */
  responsive?: boolean;
  /** Layout for the optional leading section, page controls, and trailing section. */
  layout?: "center" | "between" | "split";
  /** Alignment of the pagination sections. */
  align?: "left" | "center" | "right";
  /** Position of the page controls. */
  controlsPosition?: "leading" | "center" | "trailing";
  /** Show the Showing x–y of total summary. */
  showSummary?: boolean;
  /** Position of the record summary. */
  summaryPosition?: "leading" | "center" | "trailing";
  /** Show the per-page select control. */
  showPageSize?: boolean;
  /** Position of the per-page select control. */
  pageSizePosition?: "leading" | "center" | "trailing";
  /** Page-size options rendered by the built-in select. */
  pageSizeOptions?: number[];
  /** Called when the page size changes. */
  onPageSizeChange?: (pageSize: number) => void;
  /** Content rendered before the page controls. */
  leadingContent?: ReactNode;
  /** Content rendered after the page controls. */
  trailingContent?: ReactNode;
  /** Disable every pagination control. */
  disabled?: boolean;
  /** Ghost/skeleton loading state. */
  isGhost?: boolean;
}

function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(Math.round(page) || 1, 1), Math.max(totalPages, 1));
}

function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(end - start + 1, 0) }, (_, index) => start + index);
}

function getPaginationItems(totalPages: number, currentPage: number, siblingCount: number, boundaryCount: number): PaginationItem[] {
  if (totalPages <= 0) return [];

  const boundaries = Math.max(boundaryCount, 0);
  const siblings = Math.max(siblingCount, 0);
  const startPages = range(1, Math.min(boundaries, totalPages));
  const endPages = range(Math.max(totalPages - boundaries + 1, boundaries + 1), totalPages);
  const siblingsStart = Math.max(
    Math.min(currentPage - siblings, totalPages - boundaries - siblings * 2 - 1),
    boundaries + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(currentPage + siblings, boundaries + siblings * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : totalPages - 1,
  );
  const items: PaginationItem[] = [...startPages];

  if (siblingsStart > boundaries + 2) {
    items.push("start-ellipsis");
  } else if (boundaries + 1 < totalPages) {
    items.push(boundaries + 1);
  }

  items.push(...range(siblingsStart, siblingsEnd));

  if (siblingsEnd < totalPages - boundaries - 1) {
    items.push("end-ellipsis");
  } else if (totalPages - boundaries > boundaries) {
    items.push(totalPages - boundaries);
  }

  items.push(...endPages);
  return items.filter((item, index, allItems) => allItems.indexOf(item) === index);
}

const ArrowIcon = ({ direction }: { direction: "left" | "right" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={direction === "left" ? "m9.5 3.5-4 4 4 4" : "m6.5 3.5 4 4-4 4"}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const DoubleArrowIcon = ({ direction }: { direction: "left" | "right" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={direction === "left" ? "m9.5 3.5-4 4 4 4M13 3.5l-4 4 4 4" : "m6.5 3.5 4 4-4 4M3 3.5l4 4-4 4"}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.35"
    />
  </svg>
);

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      className,
      style,
      children,
      testId,
      totalPages,
      page,
      defaultPage = 1,
      totalItems,
      pageSize,
      defaultPageSize = 10,
      siblingCount = 1,
      boundaryCount = 1,
      showFirstLast = true,
      showPreviousNext = true,
      onPageChange,
      size = "md",
      intent = "default",
      variant = "outline",
      fullWidth = false,
      responsive = true,
      layout = "center",
      align = "center",
      controlsPosition = "center",
      showSummary = false,
      summaryPosition = "leading",
      showPageSize = false,
      pageSizePosition = "trailing",
      pageSizeOptions = [10, 20, 50],
      onPageSizeChange,
      leadingContent,
      trailingContent,
      disabled = false,
      isGhost = false,
      ...rest
    },
    ref,
  ) => {
    const hasPaginationConfig = totalPages !== undefined || totalItems !== undefined || page !== undefined || defaultPage !== 1 || onPageChange !== undefined;
    const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage);
    const [uncontrolledPageSize, setUncontrolledPageSize] = useState(defaultPageSize);
    const resolvedPageSize = pageSize ?? uncontrolledPageSize;
    const resolvedTotalPages = totalPages ?? (totalItems !== undefined ? Math.ceil(Math.max(totalItems, 0) / Math.max(resolvedPageSize, 1)) : 1);
    const currentPage = clampPage(page ?? uncontrolledPage, Math.max(resolvedTotalPages, 0));
    const items = getPaginationItems(Math.max(resolvedTotalPages, 0), currentPage, siblingCount, boundaryCount);

    const goToPage = (nextPage: number) => {
      if (disabled || isGhost || resolvedTotalPages <= 0) return;
      const next = clampPage(nextPage, resolvedTotalPages);
      if (next === currentPage) return;
      if (page === undefined) setUncontrolledPage(next);
      onPageChange?.(next);
    };

    const renderControl = (label: string, action: () => void, icon: ReactNode, controlType: string, isDisabled: boolean) => (
      <button
        type="button"
        className={cn("tui-pagination__control", "tui-focus-ring", `tui-pagination__control--${controlType}`)}
        onClick={action}
        disabled={disabled || isDisabled}
        aria-label={label}
        aria-disabled={disabled || isDisabled || undefined}
        tabIndex={disabled || isDisabled ? -1 : undefined}
      >
        {icon}
      </button>
    );

    const renderControls = () => (
      <ul className="tui-pagination__list">
        {showFirstLast && (
          <li className="tui-pagination__item tui-pagination__item--first">
            {renderControl("Go to first page", () => goToPage(1), <DoubleArrowIcon direction="left" />, "first", currentPage <= 1)}
          </li>
        )}
        {showPreviousNext && (
          <li className="tui-pagination__item tui-pagination__item--previous">
            {renderControl("Go to previous page", () => goToPage(currentPage - 1), <ArrowIcon direction="left" />, "previous", currentPage <= 1)}
          </li>
        )}
        {items.map((item, index) => (
          <li key={typeof item === "number" ? item : `${item}-${index}`} className="tui-pagination__item">
            {typeof item === "number" ? (
              <button
                type="button"
                className={cn("tui-pagination__control", "tui-pagination__page", "tui-focus-ring", item === currentPage && "tui-pagination__page--active")}
                onClick={() => goToPage(item)}
                disabled={disabled}
                aria-current={item === currentPage ? "page" : undefined}
                aria-label={`Go to page ${item}`}
                aria-disabled={disabled || undefined}
                tabIndex={disabled ? -1 : undefined}
              >
                {item}
              </button>
            ) : (
              <span className="tui-pagination__ellipsis" aria-hidden="true">…</span>
            )}
          </li>
        ))}
        {showPreviousNext && (
          <li className="tui-pagination__item tui-pagination__item--next">
            {renderControl("Go to next page", () => goToPage(currentPage + 1), <ArrowIcon direction="right" />, "next", currentPage >= resolvedTotalPages)}
          </li>
        )}
        {showFirstLast && (
          <li className="tui-pagination__item tui-pagination__item--last">
            {renderControl("Go to last page", () => goToPage(resolvedTotalPages), <DoubleArrowIcon direction="right" />, "last", currentPage >= resolvedTotalPages)}
          </li>
        )}
      </ul>
    );

    const summary = showSummary && totalItems !== undefined
      ? `Showing ${totalItems > 0 ? (currentPage - 1) * resolvedPageSize + 1 : 0}–${Math.min(currentPage * resolvedPageSize, totalItems)} of ${totalItems}`
      : null;
    const pageSizeSelect = showPageSize ? (
      <label className="tui-pagination__page-size">
        <span>Per page</span>
        <select
          value={resolvedPageSize}
          onChange={(event) => {
            const nextPageSize = Number(event.target.value);
            if (pageSize === undefined) setUncontrolledPageSize(nextPageSize);
            onPageSizeChange?.(nextPageSize);
            if (page === undefined) setUncontrolledPage(1);
            onPageChange?.(1);
          }}
          disabled={disabled}
          aria-label="Items per page"
        >
          {pageSizeOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
    ) : null;

    const renderSection = (position: "leading" | "center" | "trailing") => {
      const sectionContent = [
        position === "leading" && leadingContent,
        position === summaryPosition && summary && <span className="tui-pagination__summary">{summary}</span>,
        position === pageSizePosition && pageSizeSelect,
        position === controlsPosition && renderControls(),
        position === "trailing" && trailingContent,
      ].filter(Boolean);
      if (sectionContent.length === 0) return null;
      return <div className={cn("tui-pagination__section", `tui-pagination__section--${position}`)}>{sectionContent}</div>;
    };

    if (children != null && !hasPaginationConfig) {
      return (
        <nav ref={ref} className={cn("tui-pagination", className)} style={style} data-testid={testId} {...rest}>
          {children}
        </nav>
      );
    }

    if (isGhost) {
      return (
        <nav
          ref={ref}
          className={cn("tui-pagination", `tui-pagination--${size}`, `tui-pagination--${intent}`, `tui-pagination--${variant}`, `tui-pagination--layout-${layout}`, `tui-pagination--align-${align}`, fullWidth && "tui-pagination--full", responsive && "tui-pagination--responsive", "tui-pagination--ghost", className)}
          style={style}
          data-testid={testId}
          aria-hidden="true"
          {...rest}
        >
          <ul className="tui-pagination__list">
            {Array.from({ length: Math.min(Math.max(resolvedTotalPages, 3), 5) }, (_, index) => (
              <li key={index} className="tui-pagination__item">
                <Shimmer as="span" className="tui-pagination__ghost-control" shape="rounded">
                  <span>{index + 1}</span>
                </Shimmer>
              </li>
            ))}
          </ul>
        </nav>
      );
    }

    return (
      <nav
        ref={ref}
        className={cn("tui-pagination", `tui-pagination--${size}`, `tui-pagination--${intent}`, `tui-pagination--${variant}`, `tui-pagination--layout-${layout}`, `tui-pagination--align-${align}`, fullWidth && "tui-pagination--full", responsive && "tui-pagination--responsive", disabled && "tui-pagination--disabled", className)}
        style={style}
        data-testid={testId}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {renderSection("leading")}
        {renderSection("center")}
        {renderSection("trailing")}
      </nav>
    );
  },
);

Pagination.displayName = "Pagination";
