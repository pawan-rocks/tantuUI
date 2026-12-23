import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "../Pagination";

describe("Pagination", () => {
  it("renders with no props", () => {
    render(<Pagination testId="pagination" />);
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders bounded pages and marks the current page", () => {
    render(<Pagination totalPages={100} page={50} aria-label="Results pagination" />);
    expect(screen.getByRole("button", { name: "Go to page 50" })).toHaveAttribute("aria-current", "page");
    expect(screen.getAllByText("…").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Go to first page" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to last page" })).toBeInTheDocument();
  });

  it("calls onPageChange with a one-based page", () => {
    const onPageChange = vi.fn();
    render(<Pagination totalPages={5} page={2} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to page 3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("derives total pages from totalItems and pageSize", () => {
    render(<Pagination totalItems={42} pageSize={10} page={5} />);
    expect(screen.getByRole("button", { name: "Go to page 5" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("button", { name: "Go to page 6" })).not.toBeInTheDocument();
  });

  it("does not call the handler when disabled", () => {
    const onPageChange = vi.fn();
    render(<Pagination totalPages={5} page={2} disabled onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to next page" }));
    expect(onPageChange).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Go to next page" })).toBeDisabled();
  });

  it("supports uncontrolled page changes", () => {
    render(<Pagination totalPages={4} defaultPage={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));
    expect(screen.getByRole("button", { name: "Go to page 2" })).toHaveAttribute("aria-current", "page");
  });

  it("hides optional navigation controls", () => {
    render(<Pagination totalPages={5} page={3} showFirstLast={false} showPreviousNext={false} />);
    expect(screen.queryByRole("button", { name: "Go to first page" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Go to previous page" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Go to next page" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Go to last page" })).not.toBeInTheDocument();
  });

  it("renders the summary and page-size selector in configurable sections", () => {
    const onPageSizeChange = vi.fn();
    render(
      <Pagination
        totalItems={100}
        totalPages={10}
        page={3}
        pageSize={10}
        showSummary
        summaryPosition="leading"
        showPageSize
        pageSizePosition="trailing"
        controlsPosition="center"
        align="right"
        onPageSizeChange={onPageSizeChange}
        testId="pagination"
      />,
    );
    expect(screen.getByText("Showing 21–30 of 100")).toBeInTheDocument();
    const select = screen.getByRole("combobox", { name: "Items per page" });
    fireEvent.change(select, { target: { value: "20" } });
    expect(onPageSizeChange).toHaveBeenCalledWith(20);
    expect(screen.getByTestId("pagination")).toHaveClass("tui-pagination--align-right");
  });

  it("supports full width, custom section content, style, and ghost state", () => {
    const { rerender } = render(
      <Pagination
        totalPages={4}
        fullWidth
        leadingContent="Summary"
        trailingContent="Page size"
        testId="pagination"
        style={{ marginTop: "10px" }}
      />,
    );
    expect(screen.getByTestId("pagination")).toHaveClass("tui-pagination--full");
    expect(screen.getByText("Summary")).toBeInTheDocument();
    expect(screen.getByText("Page size")).toBeInTheDocument();
    expect(screen.getByTestId("pagination")).toHaveStyle({ marginTop: "10px" });

    rerender(<Pagination totalPages={4} isGhost testId="pagination" />);
    expect(screen.getByTestId("pagination")).toHaveClass("tui-pagination--ghost");
    expect(screen.getAllByText("1").length).toBeGreaterThan(0);
  });
  it("applies size, intent, variant, responsive, and custom class", () => {
    render(<Pagination size="lg" intent="primary" variant="soft" responsive className="custom-pagination" testId="pagination" />);
    const pagination = screen.getByTestId("pagination");
    expect(pagination).toHaveClass("tui-pagination--lg");
    expect(pagination).toHaveClass("tui-pagination--primary");
    expect(pagination).toHaveClass("tui-pagination--soft");
    expect(pagination).toHaveClass("tui-pagination--responsive");
    expect(pagination).toHaveClass("custom-pagination");
  });
});
