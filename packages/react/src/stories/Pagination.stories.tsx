import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Pagination } from "../components/Pagination/Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {
    totalPages: { control: "number", description: "Total number of pages", table: { category: "Pagination", defaultValue: { summary: "1" } } },
    page: { control: "number", description: "Controlled one-based current page", table: { category: "Pagination" } },
    defaultPage: { control: "number", description: "Initial page for uncontrolled pagination", table: { category: "Pagination", defaultValue: { summary: "1" } } },
    totalItems: { control: "number", description: "Total records used to derive totalPages", table: { category: "Pagination" } },
    pageSize: { control: "number", description: "Records per page", table: { category: "Pagination", defaultValue: { summary: "10" } } },
    defaultPageSize: { control: "number", description: "Initial records-per-page value for the built-in select", table: { category: "Pagination", defaultValue: { summary: "10" } } },
    siblingCount: { control: "number", description: "Pages shown on each side of the current page", table: { category: "Pagination", defaultValue: { summary: "1" } } },
    boundaryCount: { control: "number", description: "Pages always shown at each boundary", table: { category: "Pagination", defaultValue: { summary: "1" } } },
    showFirstLast: { control: "boolean", description: "Show first and last page controls", table: { category: "Controls", defaultValue: { summary: "true" } } },
    showPreviousNext: { control: "boolean", description: "Show previous and next page controls", table: { category: "Controls", defaultValue: { summary: "true" } } },
    size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"], description: "Pagination control size", table: { category: "Appearance", defaultValue: { summary: "md" } } },
    intent: { control: "select", options: ["default", "primary", "secondary", "tertiary", "success", "warning", "danger", "info", "teal", "orange", "rose", "indigo", "mint", "coal", "white", "black"], description: "Color intent", table: { category: "Appearance", defaultValue: { summary: "default" } } },
    variant: { control: "select", options: ["solid", "outline", "soft", "plain"], description: "Visual variant", table: { category: "Appearance", defaultValue: { summary: "outline" } } },
    fullWidth: { control: "boolean", description: "Stretch pagination across its parent", table: { category: "Layout", defaultValue: { summary: "false" } } },
    responsive: { control: "boolean", description: "Use responsive compact behavior", table: { category: "Layout", defaultValue: { summary: "true" } } },
    layout: { control: "select", options: ["center", "between", "split"], description: "Section layout for leading content, controls, and trailing content", table: { category: "Layout", defaultValue: { summary: "center" } } },
    align: { control: "select", options: ["left", "center", "right"], description: "Alignment of pagination sections", table: { category: "Layout", defaultValue: { summary: "center" } } },
    controlsPosition: { control: "select", options: ["leading", "center", "trailing"], description: "Position of pagination controls", table: { category: "Layout", defaultValue: { summary: "center" } } },
    showSummary: { control: "boolean", description: "Show the Showing x–y of total summary", table: { category: "Content", defaultValue: { summary: "false" } } },
    summaryPosition: { control: "select", options: ["leading", "center", "trailing"], description: "Position of the record summary", table: { category: "Content", defaultValue: { summary: "leading" } } },
    showPageSize: { control: "boolean", description: "Show the per-page select", table: { category: "Content", defaultValue: { summary: "false" } } },
    pageSizePosition: { control: "select", options: ["leading", "center", "trailing"], description: "Position of the per-page select", table: { category: "Content", defaultValue: { summary: "trailing" } } },
    pageSizeOptions: { control: false, description: "Available page-size options", table: { category: "Content" } },
    leadingContent: { control: false, description: "Optional custom content before the page controls", table: { category: "Content" } },
    trailingContent: { control: false, description: "Optional custom content after the page controls", table: { category: "Content" } },
    disabled: { control: "boolean", description: "Disable all controls", table: { category: "State", defaultValue: { summary: "false" } } },
    isGhost: { control: "boolean", description: "Render loading placeholders", table: { category: "State", defaultValue: { summary: "false" } } },
    onPageChange: { action: "page changed", description: "Called with the selected one-based page", table: { category: "Interaction" } },
    onPageSizeChange: { action: "page size changed", description: "Called with the selected page size", table: { category: "Interaction" } },
  },
  args: { totalPages: 12, defaultPage: 6, size: "md", intent: "default", variant: "outline", responsive: true, layout: "center", align: "center", controlsPosition: "center", showSummary: false, summaryPosition: "leading", showPageSize: false, pageSizePosition: "trailing", pageSizeOptions: [10, 20, 50], disabled: false, isGhost: false },
  parameters: {
    docs: {
      description: {
        component: "Accessible token-driven pagination with bounded page ranges, ellipses, first/last controls, responsive behavior, and controlled or uncontrolled state.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Playground: Story = { name: "⚡ Playground" };

export const SmallCount: Story = {
  name: "Small Count",
  parameters: { controls: { disable: true } },
  render: () => <Pagination totalPages={5} defaultPage={3} intent="primary" aria-label="Small count pagination" onPageChange={() => {}} />,
};

export const LargeCount: Story = {
  name: "Large Count with Ellipses",
  parameters: { controls: { disable: true } },
  render: () => <Pagination totalPages={1000} defaultPage={500} intent="primary" aria-label="Large count pagination" onPageChange={() => {}} />,
};

export const Variants: Story = {
  name: "Variants",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      {(["solid", "outline", "soft", "plain"] as const).map((variant) => (
        <Pagination
          key={variant}
          totalPages={8}
          defaultPage={4}
          variant={variant}
          intent="primary"
          aria-label={`${variant} pagination`}
          onPageChange={() => {}}
        />
      ))}
    </>
  ),
};

export const Sections: Story = {
  name: "Two and Three Sections",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <Pagination
        totalItems={100}
        pageSize={10}
        totalPages={10}
        defaultPage={3}
        layout="between"
        align="left"
        showSummary
        summaryPosition="leading"
        controlsPosition="trailing"
        aria-label="Two section pagination"
        onPageChange={() => {}}
      />
      <Pagination
        totalItems={100}
        pageSize={10}
        totalPages={10}
        defaultPage={3}
        layout="split"
        align="center"
        showSummary
        summaryPosition="leading"
        showPageSize
        pageSizeOptions={[10, 20, 50]}
        pageSizePosition="trailing"
        aria-label="Three section pagination"
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: { controls: { disable: true } },
  render: () => {
    const [page, setPage] = useState(2);
    return <Pagination totalPages={8} page={page} onPageChange={setPage} intent="success" aria-label="Controlled pagination" />;
  },
};

export const Disabled: Story = {
  name: "Disabled",
  parameters: { controls: { disable: true } },
  render: () => <Pagination totalPages={8} page={4} disabled aria-label="Disabled pagination" />,
};

export const Ghost: Story = {
  name: "Ghost",
  parameters: { controls: { disable: true } },
  render: () => <Pagination totalPages={8} page={4} isGhost aria-label="Loading pagination" />,
};

export const DarkMode: Story = {
  name: "Dark Mode",
  parameters: {
    controls: { disable: true },
    docs: { description: { story: "Toggle the Storybook theme toolbar to verify summary, page-size select, controls, borders, and hover contrast in dark mode." } },
  },
  render: () => (
    <Pagination
      totalItems={120}
      totalPages={12}
      pageSize={10}
      page={4}
      showSummary
      showPageSize
      pageSizeOptions={[10, 20, 50]}
      layout="split"
      intent="primary"
      onPageChange={() => {}}
      onPageSizeChange={() => {}}
      aria-label="Dark mode pagination"
    />
  ),
};

export const CustomClassOnly: Story = {
  name: "Custom Class Only",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <style>{`.my-pagination { border: var(--tui-border-width-1) solid var(--tui-color-info-200); border-radius: var(--tui-radius-lg); background: var(--tui-color-info-50); padding: var(--tui-spacing-2); }`}</style>
      <Pagination className="my-pagination">Custom pagination content</Pagination>
    </>
  ),
};
