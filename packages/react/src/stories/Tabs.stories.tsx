import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Tabs } from "../components/Tabs/Tabs";
import type { TabItem } from "../components/Tabs/Tabs";

const DocumentIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 1.75h5l3 3V14.25H4zM9 1.75v3h3M6 8h4M6 10.5h4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
  </svg>
);

const SettingsIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M6.7 1.8h2.6l.35 1.55c.35.13.68.32.98.57l1.5-.58 1.3 2.25-1.16 1.08c.04.2.06.42.06.64s-.02.43-.06.64l1.16 1.08-1.3 2.25-1.5-.58c-.3.25-.63.44-.98.57l-.35 1.55H6.7l-.35-1.55a4.2 4.2 0 0 1-.98-.57l-1.5.58-1.3-2.25 1.16-1.08A3.7 3.7 0 0 1 3.67 7.3c0-.22.02-.43.06-.64L2.57 5.58l1.3-2.25 1.5.58c.3-.25.63-.44.98-.57z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.05" />
    <circle cx="8" cy="7.3" r="1.65" fill="none" stroke="currentColor" strokeWidth="1.05" />
  </svg>
);

const tabs: TabItem[] = [
  { id: "overview", title: "Overview", subtitle: "Summary", description: "A quick overview of your workspace.", prefixIcon: <DocumentIcon />, panel: <p>Overview panel content.</p> },
  { id: "activity", title: "Activity", subtitle: "Recent changes", description: "Review recent activity and updates.", panel: <p>Activity panel content.</p> },
  { id: "settings", title: "Settings", subtitle: "Workspace options", description: "Manage workspace preferences.", suffixIcon: <SettingsIcon />, panel: <p>Settings panel content.</p> },
];

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {
    items: { control: false, description: "Tab definitions with rich label content and panels", table: { category: "Content" } },
    value: { control: "text", description: "Controlled selected tab id", table: { category: "State" } },
    defaultValue: { control: "text", description: "Initial selected tab id", table: { category: "State" } },
    orientation: { control: "select", options: ["horizontal", "vertical"], description: "Tab list orientation", table: { category: "Layout", defaultValue: { summary: "horizontal" } } },
    activation: { control: "select", options: ["automatic", "manual"], description: "Keyboard activation behavior", table: { category: "Interaction", defaultValue: { summary: "automatic" } } },
    contentAlign: { control: "select", options: ["start", "center", "end"], description: "Alignment for icon and rich tab content", table: { category: "Layout", defaultValue: { summary: "start" } } },
    prefixIcon: { control: false, description: "Default icon rendered before each tab content when a tab does not provide one", table: { category: "Content" } },
    prefixIconPosition: { control: "select", options: ["top", "center", "bottom"], description: "Default vertical alignment for prefix icons", table: { category: "Content", defaultValue: { summary: "center" } } },
    suffixIcon: { control: false, description: "Default icon rendered after each tab content when a tab does not provide one", table: { category: "Content" } },
    suffixIconPosition: { control: "select", options: ["top", "center", "bottom"], description: "Default vertical alignment for suffix icons", table: { category: "Content", defaultValue: { summary: "center" } } },
    variant: { control: "select", options: ["solid", "outline", "soft", "plain"], description: "Visual tab variant", table: { category: "Appearance", defaultValue: { summary: "plain" } } },
    size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"], description: "Tab size", table: { category: "Appearance", defaultValue: { summary: "md" } } },
    intent: { control: "select", options: ["default", "primary", "secondary", "tertiary", "success", "warning", "danger", "info", "teal", "orange", "rose", "indigo", "mint", "coal", "white", "black"], description: "Color intent", table: { category: "Appearance", defaultValue: { summary: "default" } } },
    fullWidth: { control: "boolean", description: "Stretch tabs across available width", table: { category: "Layout", defaultValue: { summary: "false" } } },
    scrollable: { control: "boolean", description: "Allow horizontal tab scrolling", table: { category: "Layout", defaultValue: { summary: "false" } } },
    responsive: { control: "boolean", description: "Enable responsive overflow behavior", table: { category: "Layout", defaultValue: { summary: "true" } } },
    keepMounted: { control: "boolean", description: "Keep inactive panels mounted but hidden", table: { category: "Behavior", defaultValue: { summary: "false" } } },
    disabled: { control: "boolean", description: "Disable all tabs", table: { category: "State", defaultValue: { summary: "false" } } },
    isGhost: { control: "boolean", description: "Render loading placeholders", table: { category: "State", defaultValue: { summary: "false" } } },
    onValueChange: { action: "tab changed", description: "Called with the selected tab id", table: { category: "Interaction" } },
  },
  args: { items: tabs, defaultValue: "overview", orientation: "horizontal", activation: "automatic", contentAlign: "start", prefixIconPosition: "center", suffixIconPosition: "center", variant: "plain", size: "md", intent: "default", fullWidth: false, scrollable: false, responsive: true, disabled: false, keepMounted: false, isGhost: false },
  parameters: {
    docs: {
      description: {
        component: "Accessible responsive tabs with horizontal or vertical orientation, rich tab labels, controlled or uncontrolled selection, keyboard navigation, scroll behavior, and token-driven variants.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Playground: Story = { name: "⚡ Playground" };

export const IconPositions: Story = {
  name: "Icon Positions and Content Alignment",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <Tabs
        items={tabs.map((item) => ({ ...item, prefixIconPosition: "top" as const, suffixIconPosition: "top" as const }))}
        contentAlign="center"
        defaultValue="overview"
        intent="primary"
        aria-label="Top aligned icons"
      />
      <Tabs
        items={tabs.map((item) => ({ ...item, prefixIconPosition: "bottom" as const, suffixIconPosition: "bottom" as const }))}
        contentAlign="center"
        defaultValue="activity"
        intent="success"
        aria-label="Bottom aligned icons"
      />
      <Tabs
        items={tabs.map((item) => ({ ...item, prefixIconPosition: "center" as const, suffixIconPosition: "center" as const }))}
        contentAlign="end"
        defaultValue="settings"
        intent="danger"
        aria-label="Center aligned icons"
      />
    </>
  ),
};

export const IndependentIconPositions: Story = {
  name: "Independent Prefix and Suffix Icon Positions",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={[
        { id: "top", title: "Prefix top", subtitle: "Before content", prefixIcon: <DocumentIcon />, prefixIconPosition: "top", panel: <p>Prefix icon is top aligned.</p> },
        { id: "center", title: "Both centered", subtitle: "Aligned with content", prefixIcon: <DocumentIcon />, suffixIcon: <SettingsIcon />, prefixIconPosition: "center", suffixIconPosition: "center", panel: <p>Both icons are center aligned.</p> },
        { id: "bottom", title: "Suffix bottom", subtitle: "After content", suffixIcon: <SettingsIcon />, suffixIconPosition: "bottom", panel: <p>Suffix icon is bottom aligned.</p> },
      ]}
      defaultValue="top"
      contentAlign="center"
      intent="primary"
      aria-label="Independent icon positions"
    />
  ),
};

export const IconTabsTitleOnly: Story = {
  name: "Icon Tabs: Title Only",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={[
        { id: "files", title: "Files", prefixIcon: <DocumentIcon />, prefixIconPosition: "center", panel: <p>Files panel.</p> },
        { id: "settings", title: "Settings", suffixIcon: <SettingsIcon />, suffixIconPosition: "center", panel: <p>Settings panel.</p> },
      ]}
      defaultValue="files"
      intent="primary"
      onValueChange={() => {}}
      aria-label="Icon tabs with titles only"
    />
  ),
};

export const DefaultIconProps: Story = {
  name: "Default Prefix and Suffix Icon Props",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={[
        { id: "one", title: "First", panel: <p>First panel.</p> },
        { id: "two", title: "Second", panel: <p>Second panel.</p> },
      ]}
      prefixIcon={<DocumentIcon />}
      prefixIconPosition="top"
      suffixIcon={<SettingsIcon />}
      suffixIconPosition="bottom"
      defaultValue="one"
      contentAlign="center"
      intent="primary"
      aria-label="Default icon props tabs"
    />
  ),
};

export const CustomTabContent: Story = {
  name: "Custom Tab Content",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      defaultValue="custom"
      intent="primary"
      items={[
        { id: "custom", content: <strong>Custom trigger content</strong>, panel: <p>Custom panel content.</p> },
        { id: "second", title: "Second", panel: <p>Second panel content.</p> },
      ]}
      aria-label="Custom content tabs"
    />
  ),
};

export const Vertical: Story = {
  name: "Vertical",
  parameters: { controls: { disable: true } },
  render: () => <Tabs items={tabs} orientation="vertical" defaultValue="activity" intent="primary" aria-label="Vertical workspace tabs" />,
};

export const FullWidth: Story = {
  name: "Full Width",
  parameters: { controls: { disable: true } },
  render: () => <Tabs items={tabs} fullWidth defaultValue="overview" variant="soft" intent="primary" aria-label="Full width tabs" />,
};

export const SolidSelectedHover: Story = {
  name: "Solid Selected Hover",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={tabs}
      defaultValue="overview"
      variant="solid"
      intent="primary"
      onValueChange={() => {}}
      aria-label="Solid selected hover tabs"
    />
  ),
};

export const Scrollable: Story = {
  name: "Scrollable with Many Tabs",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={Array.from({ length: 12 }, (_, index) => ({
        id: `tab-${index + 1}`,
        title: `Section ${index + 1}`,
        panel: <p>Section {index + 1} content.</p>,
      }))}
      scrollable
      defaultValue="tab-1"
      intent="primary"
      aria-label="Scrollable sections"
    />
  ),
};

export const DisabledTab: Story = {
  name: "Disabled Tab",
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabs
      items={[
        ...tabs.slice(0, 2),
        { ...tabs[2], disabled: true },
      ]}
      defaultValue="overview"
      intent="primary"
      aria-label="Tabs with disabled setting"
    />
  ),
};

export const ManualActivation: Story = {
  name: "Manual Keyboard Activation",
  parameters: { controls: { disable: true } },
  render: () => <Tabs items={tabs} activation="manual" defaultValue="overview" intent="success" aria-label="Manual activation tabs" />,
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState("overview");
    return <Tabs items={tabs} value={value} onValueChange={setValue} intent="primary" aria-label="Controlled tabs" />;
  },
};

export const Ghost: Story = {
  name: "Ghost",
  parameters: { controls: { disable: true } },
  render: () => <Tabs items={tabs} isGhost aria-label="Loading tabs" />,
};

export const DarkMode: Story = {
  name: "Dark Mode",
  parameters: {
    controls: { disable: true },
    docs: { description: { story: "Toggle the Storybook theme toolbar to verify icon, title, subtitle, description, selected, hover, and panel contrast in dark mode." } },
  },
  render: () => (
    <Tabs
      items={tabs.map((item) => ({ ...item, prefixIconPosition: "top" as const, suffixIconPosition: "bottom" as const }))}
      contentAlign="center"
      defaultValue="overview"
      variant="solid"
      intent="primary"
      onValueChange={() => {}}
      aria-label="Dark mode tabs"
    />
  ),
};

export const CustomClassOnly: Story = {
  name: "Custom Class Only",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <style>{`.my-tabs { border: var(--tui-border-width-1) solid var(--tui-color-info-200); border-radius: var(--tui-radius-lg); background: var(--tui-color-info-50); padding: var(--tui-spacing-2); }`}</style>
      <Tabs className="my-tabs">Custom tabs content</Tabs>
    </>
  ),
};
