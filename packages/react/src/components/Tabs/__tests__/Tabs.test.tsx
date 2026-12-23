import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tabs } from "../Tabs";

const items = [
  { id: "overview", title: "Overview", subtitle: "Summary", panel: <p>Overview panel</p> },
  { id: "settings", title: "Settings", description: "Workspace settings", panel: <p>Settings panel</p> },
];

describe("Tabs", () => {
  it("renders with no props", () => {
    render(<Tabs testId="tabs" />);
    expect(screen.getByTestId("tabs")).toBeInTheDocument();
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("renders rich tab content and the selected panel", () => {
    render(<Tabs items={items} defaultValue="overview" />);
    expect(screen.getByRole("tab", { name: /Overview/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Summary")).toBeInTheDocument();
    expect(screen.getByText("Overview panel")).toBeVisible();
    expect(screen.queryByText("Settings panel")).not.toBeInTheDocument();
  });

  it("changes selected tabs and calls onValueChange", () => {
    const onValueChange = vi.fn();
    render(<Tabs items={items} defaultValue="overview" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("tab", { name: /Settings/ }));
    expect(onValueChange).toHaveBeenCalledWith("settings");
    expect(screen.getByText("Settings panel")).toBeVisible();
  });

  it("supports independent prefix and suffix icon alignment", () => {
    render(
      <Tabs
        items={[{
          id: "rich",
          title: "Rich tab",
          prefixIcon: <span data-testid="prefix">P</span>,
          suffixIcon: <span data-testid="suffix">S</span>,
          prefixIconPosition: "top",
          suffixIconPosition: "bottom",
        }]}
        defaultValue="rich"
      />,
    );
    expect(screen.getByTestId("prefix").parentElement).toHaveClass("tui-tabs__icon--align-top");
    expect(screen.getByTestId("suffix").parentElement).toHaveClass("tui-tabs__icon--align-bottom");
  });
  it("supports default prefix and suffix icon props", () => {
    render(
      <Tabs
        items={[{ id: "default", title: "Default" }]}
        prefixIcon={<span data-testid="default-prefix">P</span>}
        prefixIconPosition="top"
        suffixIcon={<span data-testid="default-suffix">S</span>}
        suffixIconPosition="bottom"
        defaultValue="default"
      />,
    );
    expect(screen.getByTestId("default-prefix").parentElement).toHaveClass("tui-tabs__icon--align-top");
    expect(screen.getByTestId("default-suffix").parentElement).toHaveClass("tui-tabs__icon--align-bottom");
  });
  it("supports vertical orientation and alignment classes", () => {
    render(<Tabs items={items} orientation="vertical" intent="primary" testId="tabs" />);
    expect(screen.getByTestId("tabs")).toHaveClass("tui-tabs--vertical");
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
  });

  it("skips disabled tabs", () => {
    const onValueChange = vi.fn();
    render(
      <Tabs
        items={[items[0], { ...items[1], disabled: true }]}
        defaultValue="overview"
        onValueChange={onValueChange}
      />,
    );
    const disabledTab = screen.getByRole("tab", { name: /Settings/ });
    expect(disabledTab).toBeDisabled();
    fireEvent.click(disabledTab);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("supports custom content, content alignment, and keepMounted panels", () => {
    render(
      <Tabs
        contentAlign="center"
        keepMounted
        items={[
          { id: "first", content: <strong>Custom first</strong>, panel: <p>First panel</p> },
          { id: "second", title: "Second", panel: <p>Second panel</p> },
        ]}
        defaultValue="first"
        testId="tabs"
      />,
    );
    expect(screen.getByTestId("tabs")).toHaveClass("tui-tabs--align-center");
    expect(screen.getByText("Custom first")).toBeInTheDocument();
    expect(screen.getByText("Second panel")).toBeInTheDocument();
    expect(screen.getByText("Second panel").parentElement).toHaveAttribute("hidden");
  });

  it("supports automatic and manual keyboard activation", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Tabs items={items} defaultValue="overview" onValueChange={onValueChange} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: /Overview/ }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("settings");

    onValueChange.mockClear();
    rerender(<Tabs items={items} defaultValue="overview" activation="manual" onValueChange={onValueChange} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: /Overview/ }), { key: "ArrowRight" });
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("tab", { name: /Overview/ }), { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith("overview");
  });

  it("supports global disabled, ghost, class, style, and custom children", () => {
    const { rerender } = render(<Tabs items={items} disabled testId="tabs" />);
    expect(screen.getByRole("tab", { name: /Overview/ })).toBeDisabled();
    expect(screen.getByTestId("tabs")).toHaveClass("tui-tabs--disabled");

    rerender(<Tabs items={items} isGhost testId="tabs" />);
    expect(screen.getByTestId("tabs")).toHaveClass("tui-tabs--ghost");
    expect(screen.queryAllByRole("tab")).toHaveLength(0);

    rerender(<Tabs className="custom-tabs" style={{ marginTop: "10px" }} testId="custom-tabs">Custom tabs</Tabs>);
    expect(screen.getByText("Custom tabs")).toBeInTheDocument();
    expect(screen.getByTestId("custom-tabs")).toHaveClass("custom-tabs");
    expect(screen.getByTestId("custom-tabs")).toHaveStyle({ marginTop: "10px" });
  });
  it("supports controlled values and visual options", () => {
    render(<Tabs items={items} value="settings" variant="soft" size="lg" fullWidth scrollable responsive testId="tabs" />);
    const tabs = screen.getByTestId("tabs");
    expect(tabs).toHaveClass("tui-tabs--soft");
    expect(tabs).toHaveClass("tui-tabs--lg");
    expect(tabs).toHaveClass("tui-tabs--full");
    expect(tabs).toHaveClass("tui-tabs--scrollable");
    expect(tabs).toHaveClass("tui-tabs--responsive");
    expect(screen.getByRole("tab", { name: /Settings/ })).toHaveAttribute("aria-selected", "true");
  });
});
