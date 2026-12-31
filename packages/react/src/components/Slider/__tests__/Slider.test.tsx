import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Slider, TuiSlider } from "../Slider";

describe("Slider", () => {
  it("renders with no props", () => {
    render(<Slider testId="slider" />);
    expect(screen.getByTestId("slider")).toBeInTheDocument();
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });

  it("applies default and visual classes", () => {
    render(<Slider orientation="vertical" size="lg" variant="outline" intent="primary" testId="slider" />);
    const slider = screen.getByTestId("slider");
    expect(slider).toHaveClass("tui-slider--vertical");
    expect(slider).toHaveClass("tui-slider--lg");
    expect(slider).toHaveClass("tui-slider--outline");
    expect(slider).toHaveClass("tui-slider--primary");
    expect(slider).toHaveClass("tui-slider--responsive");
  });

  it("renders an associated label and output", () => {
    render(<Slider id="volume" label="Volume" showValue defaultValue={40} />);
    expect(screen.getByLabelText("Volume")).toHaveAttribute("id", "volume");
    expect(screen.getByText("40")).toBeInTheDocument();
  });

  it("renders a formatted value output", () => {
    render(<Slider value={0.5} min={0} max={1} step={0.1} showValue formatValue={(value) => `${Math.round(value * 100)}%`} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
  it("supports uncontrolled changes and reports numeric values", () => {
    const onChange = vi.fn();
    render(<Slider defaultValue={20} step={10} onChange={onChange} />);
    const input = screen.getByRole("slider");
    fireEvent.change(input, { target: { value: "40" } });
    expect(onChange).toHaveBeenCalledWith(40, expect.any(Object));
    expect(input).toHaveValue("40");
  });

  it("supports controlled value zero", () => {
    const onChange = vi.fn();
    render(<Slider value={0} min={0} max={100} onChange={onChange} />);
    expect(screen.getByRole("slider")).toHaveValue("0");
  });

  it("exposes slider accessibility values", () => {
    render(<Slider min={10} max={50} step={5} value={25} orientation="vertical" getAriaValueText={(value) => `${value} percent`} aria-label="Progress" />);
    const input = screen.getByRole("slider", { name: "Progress" });
    expect(input).toHaveAttribute("aria-orientation", "vertical");
    expect(input).toHaveAttribute("aria-valuemin", "10");
    expect(input).toHaveAttribute("aria-valuemax", "50");
    expect(input).toHaveAttribute("aria-valuenow", "25");
    expect(input).toHaveAttribute("aria-valuetext", "25 percent");
  });

  it("renders marks and mark labels", () => {
    render(<Slider value={50} marks={[{ value: 0, label: "Low" }, { value: 50, label: "Mid" }, { value: 100, label: "High" }]} />);
    expect(screen.getByText("Low")).toBeInTheDocument();
    expect(screen.getByText("Mid")).toBeInTheDocument();
    expect(screen.getByText("High")).toBeInTheDocument();
    expect(document.querySelectorAll(".tui-slider__mark")).toHaveLength(3);
  });

  it("does not change when disabled", () => {
    const onChange = vi.fn();
    render(<Slider value={50} disabled onChange={onChange} testId="slider" />);
    const input = screen.getByRole("slider");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("tabindex", "-1");
    fireEvent.change(input, { target: { value: "70" } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("renders ghost mode without a native slider", () => {
    render(<Slider isGhost label="Loading" testId="slider" />);
    expect(screen.getByTestId("slider")).toHaveClass("tui-slider--ghost");
    expect(screen.queryByRole("slider")).not.toBeInTheDocument();
    expect(document.querySelectorAll(".tui-shimmer").length).toBeGreaterThan(0);
  });

  it("supports children as a plain wrapper", () => {
    render(<Slider className="custom-slider">Custom slider content</Slider>);
    expect(screen.getByText("Custom slider content")).toBeInTheDocument();
    expect(screen.queryByRole("slider")).not.toBeInTheDocument();
  });
  it("uses custom size values without adding a preset size class", () => {
    render(<Slider size="40px" testId="slider" />);
    const slider = screen.getByTestId("slider");
    expect(slider).toHaveClass("tui-slider--custom");
    expect(slider).not.toHaveClass("tui-slider--40px");
    expect(slider.style.getPropertyValue("--tui-slider-thumb-size")).toBe("40px");
    expect(slider.style.getPropertyValue("--tui-slider-track-size")).toBe("calc(40px / 4)");
    expect(slider.style.getPropertyValue("--tui-slider-hit-size")).toBe("calc(40px + var(--tui-spacing-4))");
  });
  it("applies every value placement and supports the legacy aliases", () => {
    const placements = ["top-left", "top-center", "top-right", "left", "right", "bottom-left", "bottom-center", "bottom-right"] as const;
    const { rerender } = render(<Slider showValue valuePlacement={placements[0]} testId="slider" />);
    const slider = screen.getByTestId("slider");
    for (const placement of placements) {
      rerender(<Slider showValue valuePlacement={placement} testId="slider" />);
      expect(slider).toHaveClass(`tui-slider--value-${placement}`);
    }
    rerender(<Slider showValue valuePlacement="header" testId="slider" />);
    expect(slider).toHaveClass("tui-slider--value-top-right");
    rerender(<Slider showValue valuePlacement="end" testId="slider" />);
    expect(slider).toHaveClass("tui-slider--value-right");
  });
  it("supports track radius, thumb shape, and smooth movement styles", () => {
    render(<Slider trackRadius="var(--tui-radius-lg)" thumbShape="rounded" smooth={false} testId="slider" />);
    const slider = screen.getByTestId("slider");
    expect(slider).toHaveStyle("--tui-slider-track-radius: var(--tui-radius-lg)");
    expect(slider).toHaveClass("tui-slider--thumb-rounded");
    expect(slider).not.toHaveClass("tui-slider--smooth");
  });
  it("keeps the thumb percentage at both range endpoints", () => {
    const { rerender } = render(<Slider min={10} max={50} value={10} testId="slider" />);
    const slider = screen.getByTestId("slider");
    expect(slider.style.getPropertyValue("--tui-slider-percent")).toBe("0%");
    expect(slider.style.getPropertyValue("--tui-slider-percent-number")).toBe("0");
    rerender(<Slider min={10} max={50} value={50} testId="slider" />);
    expect(slider.style.getPropertyValue("--tui-slider-percent")).toBe("100%");
    expect(slider.style.getPropertyValue("--tui-slider-percent-number")).toBe("1");
  });
  it("exports the TuiSlider alias", () => {
    render(<TuiSlider aria-label="Tantu slider" />);
    expect(screen.getByRole("slider", { name: "Tantu slider" })).toBeInTheDocument();
  });
});
