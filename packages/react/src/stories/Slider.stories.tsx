import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Slider } from "../components/Slider/Slider";
import type { SliderMark } from "../components/Slider/Slider";

const marks: SliderMark[] = [
  { value: 0, label: "0" },
  { value: 25, label: "25" },
  { value: 50, label: "50" },
  { value: 75, label: "75" },
  { value: 100, label: "100" },
];

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  argTypes: {
    min: { control: "number", description: "Minimum value", table: { category: "Range", defaultValue: { summary: "0" } } },
    max: { control: "number", description: "Maximum value", table: { category: "Range", defaultValue: { summary: "100" } } },
    step: { control: "number", description: "Value increment or `any` for unrestricted values", table: { category: "Range", defaultValue: { summary: "1" } } },
    value: { control: "number", description: "Controlled value", table: { category: "State" } },
    defaultValue: { control: "number", description: "Initial uncontrolled value", table: { category: "State", defaultValue: { summary: "0" } } },
    orientation: { control: "select", options: ["horizontal", "vertical"], description: "Slider orientation", table: { category: "Layout", defaultValue: { summary: "horizontal" } } },
    label: { control: "text", description: "Visible slider label", table: { category: "Content" } },
    showValue: { control: "boolean", description: "Show the current value output", table: { category: "Content", defaultValue: { summary: "false" } } },
    valuePlacement: { control: "select", options: ["top-left", "top-center", "top-right", "left", "right", "bottom-left", "bottom-center", "bottom-right", "header", "end"], description: "Place the formatted value around the slider", table: { category: "Content", defaultValue: { summary: "top-right" } } },
    trackRadius: { control: "text", description: "Track radius as a CSS value or token", table: { category: "Appearance" } },
    thumbShape: { control: "select", options: ["circle", "rounded", "square"], description: "Thumb shape", table: { category: "Appearance", defaultValue: { summary: "circle" } } },
    smooth: { control: "boolean", description: "Animate track and thumb movement", table: { category: "Behavior", defaultValue: { summary: "true" } } },
    marks: { control: "object", description: "Optional numeric marks and labels", table: { category: "Content" } },
    size: { control: "text", description: "Slider size token (xs/sm/md/lg/xl) or custom CSS dimension such as 40px", table: { category: "Appearance", defaultValue: { summary: "md" } } },
    variant: { control: "select", options: ["solid", "outline", "soft", "plain"], description: "Visual variant", table: { category: "Appearance", defaultValue: { summary: "solid" } } },
    intent: { control: "select", options: ["default", "primary", "secondary", "tertiary", "success", "warning", "danger", "info", "teal", "orange", "rose", "indigo", "mint", "coal", "white", "black"], description: "Color intent", table: { category: "Appearance", defaultValue: { summary: "default" } } },
    responsive: { control: "boolean", description: "Enable responsive layout behavior", table: { category: "Layout", defaultValue: { summary: "true" } } },
    disabled: { control: "boolean", description: "Disabled state", table: { category: "State", defaultValue: { summary: "false" } } },
    isGhost: { control: "boolean", description: "Ghost/skeleton mode", table: { category: "State", defaultValue: { summary: "false" } } },
    formatValue: { control: false, description: "Formats the visible output value", table: { category: "Content" } },
    getAriaValueText: { control: false, description: "Formats the accessible value announced by assistive technology", table: { category: "Accessibility" } },
    id: { control: "text", description: "Native input id used by the label", table: { category: "Accessibility" } },
    "aria-label": { control: "text", description: "Accessible name for the native range input", table: { category: "Accessibility" } },
    className: { control: "text", description: "Additional CSS class on the slider wrapper", table: { category: "Customization" } },
    style: { control: "object", description: "Inline style overrides for dynamic customization", table: { category: "Customization" } },
    testId: { control: "text", description: "Maps to the wrapper data-testid attribute", table: { category: "Testing" } },
    children: { control: "text", description: "Optional content rendered below the slider", table: { category: "Content" } },
    onChange: { action: "changed", description: "Called with the numeric value and native input event", table: { category: "Interaction" } },
  },
  args: { min: 0, max: 100, step: 1, defaultValue: 40, orientation: "horizontal", showValue: true, valuePlacement: "top-right", trackRadius: "", thumbShape: "circle", smooth: true, size: "md", variant: "solid", intent: "default", responsive: true, disabled: false, isGhost: false },
  parameters: {
    docs: {
      description: {
        component: "An accessible native range slider with horizontal and vertical layouts, controlled or uncontrolled values, marks, labels, intent/variant styling, and token-driven responsive behavior.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Playground: Story = { name: "⚡ Playground" };
export const AllProps: Story = {
  name: "All Props",
  parameters: { controls: { disable: true } },
  render: () => (
    <Slider
      id="all-props-slider"
      testId="all-props-slider"
      className="all-props-slider"
      style={{ maxInlineSize: "var(--tui-spacing-96)" }}
      min={10}
      max={90}
      step={5}
      defaultValue={45}
      orientation="horizontal"
      label="All props"
      showValue
      valuePlacement="top-center"
      trackRadius="var(--tui-radius-full)"
      thumbShape="rounded"
      smooth
      formatValue={(value) => `${value}%`}
      getAriaValueText={(value) => `${value} percent`}
      marks={[{ value: 10, label: "Min" }, { value: 50, label: "Mid" }, { value: 90, label: "Max" }]}
      size="20px"
      variant="soft"
      intent="primary"
      responsive
      disabled={false}
      isGhost={false}
      onChange={() => undefined}
      aria-label="All props slider"
    >
      Supporting content
    </Slider>
  ),
};

export const Horizontal: Story = {
  name: "Horizontal",
  parameters: { controls: { disable: true } },
  render: () => <Slider label="Volume" showValue defaultValue={65} intent="primary" aria-label="Volume" />,
};

export const ReferenceStyle: Story = {
  name: "Reference Style: Value at End",
  parameters: { controls: { disable: true } },
  render: () => (
    <Slider
      defaultValue={20}
      max={100}
      showValue
      valuePlacement="right"
      size="40px"
      trackRadius="var(--tui-radius-full)"
      smooth
      intent="primary"
      formatValue={(value) => value.toFixed(1)}
      aria-label="Reference slider"
    />
  ),
};

export const Vertical: Story = {
  name: "Vertical",
  parameters: { controls: { disable: true } },
  render: () => <Slider orientation="vertical" label="Brightness" showValue defaultValue={70} intent="warning" aria-label="Brightness" />,
};

export const ValuePlacements: Story = {
  name: "Value Placements",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      {(["top-left", "top-center", "top-right", "left", "right", "bottom-left", "bottom-center", "bottom-right"] as const).map((placement) => (
        <Slider key={placement} defaultValue={50} showValue valuePlacement={placement} label={placement} aria-label={placement} />
      ))}
    </>
  ),
};

export const TrackAndThumbStyles: Story = {
  name: "Track and Thumb Styles",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
        <Slider label="Rounded circle thumb" defaultValue={35} size="40px" trackRadius="var(--tui-radius-full)" thumbShape="circle" intent="primary" aria-label="Rounded circle thumb" />
        <Slider label="Rounded square thumb" defaultValue={65} size="32px" trackRadius="var(--tui-radius-lg)" thumbShape="rounded" intent="success" aria-label="Rounded square thumb" />
    </>
  ),
};

export const Marks: Story = {
  name: "Marks",
  parameters: { controls: { disable: true } },
  render: () => <Slider label="Progress" showValue defaultValue={50} marks={marks} intent="success" aria-label="Progress" />,
};

export const DecimalStep: Story = {
  name: "Decimal Step",
  parameters: { controls: { disable: true } },
  render: () => <Slider label="Opacity" min={0} max={1} step={0.1} defaultValue={0.6} showValue formatValue={(value) => `${Math.round(value * 100)}%`} intent="primary" aria-label="Opacity" />,
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState(30);
    return <Slider label="Controlled value" value={value} onChange={(next) => setValue(next)} showValue intent="primary" aria-label="Controlled value" />;
  },
};

export const Sizes: Story = {
  name: "Sizes",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Slider key={size} size={size} label={`Size ${size}`} defaultValue={50} showValue aria-label={`Size ${size}`} />
      ))}
    </>
  ),
};

export const VariantsAndIntents: Story = {
  name: "Variants and Intents",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <Slider variant="solid" intent="primary" label="Solid primary" defaultValue={60} aria-label="Solid primary" />
      <Slider variant="outline" intent="success" label="Outline success" defaultValue={60} aria-label="Outline success" />
      <Slider variant="soft" intent="warning" label="Soft warning" defaultValue={60} aria-label="Soft warning" />
      <Slider variant="plain" intent="danger" label="Plain danger" defaultValue={60} aria-label="Plain danger" />
    </>
  ),
};

export const Disabled: Story = {
  name: "Disabled",
  parameters: { controls: { disable: true } },
  render: () => <Slider label="Disabled slider" defaultValue={40} disabled showValue aria-label="Disabled slider" />,
};

export const Ghost: Story = {
  name: "Ghost",
  parameters: { controls: { disable: true } },
  render: () => <Slider label="Loading slider" isGhost showValue aria-label="Loading slider" />,
};

export const CustomClassOnly: Story = {
  name: "Custom Class Only",
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <style>{`.my-slider { border: var(--tui-border-width-1) solid var(--tui-color-info-200); border-radius: var(--tui-radius-lg); background: var(--tui-color-info-50); padding: var(--tui-spacing-4); }`}</style>
      <Slider className="my-slider">Custom slider content</Slider>
    </>
  ),
};
