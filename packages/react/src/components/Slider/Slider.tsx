import React, { forwardRef, useId, useState } from "react";
import type { CSSProperties, ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import type { BaseProps, Intent, Size, Variant } from "../../types";
import { cn } from "../../utils/cn";
import { Shimmer } from "../Shimmer/Shimmer";
import "./Slider.css";

export type SliderSize = Size | (string & {});

const presetSizes = ["xs", "sm", "md", "lg", "xl"] as const;

export interface SliderMark {
  /** Numeric mark position. */
  value: number;
  /** Optional visible mark label. */
  label?: ReactNode;
}

export interface SliderProps extends BaseProps, Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "type" | "size" | "value" | "defaultValue" | "min" | "max" | "step" | "onChange" | "disabled"> {
  /** Slider orientation. */
  orientation?: "horizontal" | "vertical";
  /** Minimum value. */
  min?: number;
  /** Maximum value. */
  max?: number;
  /** Value increment. */
  step?: number | "any";
  /** Controlled numeric value. */
  value?: number;
  /** Initial uncontrolled numeric value. */
  defaultValue?: number;
  /** Called with the numeric value and native input event. */
  onChange?: (value: number, event: ChangeEvent<HTMLInputElement>) => void;
  /** Visible label associated with the native range input. */
  label?: ReactNode;
  /** Show the current value in an output element. */
  showValue?: boolean;
  /** Place the value around the slider. `header` and `end` are backward-compatible aliases. */
  valuePlacement?: "top-left" | "top-center" | "top-right" | "left" | "right" | "bottom-left" | "bottom-center" | "bottom-right" | "header" | "end";
  /** Track border radius as a CSS value or token. */
  trackRadius?: string;
  /** Thumb shape. */
  thumbShape?: "circle" | "rounded" | "square";
  /** Animate track and thumb movement. */
  smooth?: boolean;
  /** Format the visible output value. */
  formatValue?: (value: number) => ReactNode;
  /** Format the accessible value announced by assistive technology. */
  getAriaValueText?: (value: number) => string;
  /** Numeric marks shown along the track. */
  marks?: SliderMark[];
  /** Slider size token (xs/sm/md/lg/xl) or custom CSS dimension. */
  size?: SliderSize;
  /** Slider visual variant. */
  variant?: Variant;
  /** Slider intent, including custom intent class strings. */
  intent?: Intent | (string & {});
  /** Enable responsive layout behavior. */
  responsive?: boolean;
  /** Disabled state. */
  disabled?: boolean;
  /** Ghost/skeleton loading state. */
  isGhost?: boolean;
  /** Native input id used to associate the label. */
  id?: string;
  /** Accessible label forwarded to the native range input. */
  "aria-label"?: string;
}

function decimalPlaces(value: number): number {
  const text = String(value);
  return text.includes(".") ? text.split(".")[1].length : 0;
}

function normalizeValue(value: number | undefined, min: number, max: number, step: number | "any"): number {
  const safeValue = Number.isFinite(value) ? value as number : min;
  const clamped = Math.min(Math.max(safeValue, min), max);
  if (step === "any" || step <= 0) return clamped;
  const precision = Math.max(decimalPlaces(min), decimalPlaces(step));
  const snapped = min + Math.round((clamped - min) / step) * step;
  return Number(Math.min(Math.max(snapped, min), max).toFixed(precision));
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      className,
      style,
      children,
      testId,
      orientation = "horizontal",
      min = 0,
      max = 100,
      step = 1,
      value,
      defaultValue,
      onChange,
      label,
      showValue = false,
      valuePlacement = "top-right",
      trackRadius,
      thumbShape = "circle",
      smooth = true,
      formatValue,
      getAriaValueText,
      marks = [],
      size = "md",
      variant = "solid",
      intent = "default",
      responsive = true,
      disabled = false,
      isGhost = false,
      id,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? `tui-slider-${generatedId}`;
    const resolvedMin = Number.isFinite(min) ? min : 0;
    const resolvedMax = Number.isFinite(max) && max > resolvedMin ? max : resolvedMin + 1;
    const resolvedStep = step === "any" || (Number.isFinite(step) && step > 0) ? step : 1;
    const resolvedValuePlacement = valuePlacement === "header" ? "top-right" : valuePlacement === "end" ? "right" : valuePlacement;
    const isPresetSize = presetSizes.includes(size as (typeof presetSizes)[number]);
    const sizeClass = isPresetSize ? `tui-slider--${size}` : "tui-slider--custom";
    const [internalValue, setInternalValue] = useState(() => normalizeValue(defaultValue ?? resolvedMin, resolvedMin, resolvedMax, resolvedStep));
    const currentValue = normalizeValue(value ?? internalValue, resolvedMin, resolvedMax, resolvedStep);
    const percent = ((currentValue - resolvedMin) / (resolvedMax - resolvedMin)) * 100;
    const hasSliderConfig = label != null || showValue || marks.length > 0 || value !== undefined || defaultValue !== undefined || onChange !== undefined;

    if (children != null && !hasSliderConfig) {
      return (
        <div ref={undefined} className={cn("tui-slider", className)} style={style} data-testid={testId}>
          {children}
        </div>
      );
    }

    const sliderStyle = {
      ...style,
      ...(isPresetSize ? {} : {
        "--tui-slider-thumb-size": size,
        "--tui-slider-track-size": `calc(${size} / 4)`,
        "--tui-slider-hit-size": `calc(${size} + var(--tui-spacing-4))`,
      }),
      ...(trackRadius ? { "--tui-slider-track-radius": trackRadius } : {}),
      "--tui-slider-percent": `${percent}%`,
      "--tui-slider-percent-number": percent / 100,
    } as CSSProperties;

    if (isGhost) {
      return (
        <div
          className={cn("tui-slider", `tui-slider--${orientation}`, sizeClass, `tui-slider--${variant}`, `tui-slider--${intent}`, `tui-slider--value-${resolvedValuePlacement}`, `tui-slider--thumb-${thumbShape}`, smooth && "tui-slider--smooth", responsive && "tui-slider--responsive", "tui-slider--ghost", className)}
          style={sliderStyle}
          data-testid={testId}
          aria-hidden="true"
          tabIndex={-1}
        >
          {label != null && <Shimmer className="tui-slider__ghost-label" shape="rounded"><span>{label}</span></Shimmer>}
          <Shimmer className="tui-slider__ghost-track" shape="rounded"><span>slider</span></Shimmer>
        </div>
      );
    }

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const nextValue = normalizeValue(event.currentTarget.valueAsNumber, resolvedMin, resolvedMax, resolvedStep);
      if (value === undefined) setInternalValue(nextValue);
      onChange?.(nextValue, event);
    };

    return (
      <div
        className={cn("tui-slider", `tui-slider--${orientation}`, sizeClass, `tui-slider--${variant}`, `tui-slider--${intent}`, `tui-slider--value-${resolvedValuePlacement}`, `tui-slider--thumb-${thumbShape}`, smooth && "tui-slider--smooth", responsive && "tui-slider--responsive", disabled && "tui-slider--disabled", className)}
        style={sliderStyle}
        data-testid={testId}
      >
        {(label != null || (showValue && resolvedValuePlacement.startsWith("top"))) && (
          <div className="tui-slider__header">
            {label != null && <label className="tui-slider__label" htmlFor={inputId}>{label}</label>}
            {showValue && resolvedValuePlacement.startsWith("top") && <output className="tui-slider__value" htmlFor={inputId}>{formatValue?.(currentValue) ?? currentValue}</output>}
          </div>
        )}
        <div className="tui-slider__control">
          <input
            {...rest}
            ref={ref}
            id={inputId}
            type="range"
            className={cn("tui-slider__input", "tui-focus-ring", `tui-ring--${intent}`)}
            min={resolvedMin}
            max={resolvedMax}
            step={resolvedStep}
            value={currentValue}
            disabled={disabled}
            aria-disabled={disabled || undefined}
            aria-orientation={orientation}
            aria-valuemin={resolvedMin}
            aria-valuemax={resolvedMax}
            aria-valuenow={currentValue}
            aria-valuetext={getAriaValueText?.(currentValue)}
            tabIndex={disabled ? -1 : undefined}
            onChange={handleChange}
          />
          <span className="tui-slider__track" aria-hidden="true">
            <span className="tui-slider__fill" />
            <span className="tui-slider__thumb" />
          </span>
          {marks.map((mark) => {
            const markPercent = ((mark.value - resolvedMin) / (resolvedMax - resolvedMin)) * 100;
            const markStyle = { "--tui-slider-mark-position": `${Math.min(Math.max(markPercent, 0), 100)}%` } as CSSProperties;
            return (
              <span className={cn("tui-slider__mark", mark.value <= currentValue && "tui-slider__mark--active")} key={mark.value} style={markStyle} aria-hidden="true">
                <span className="tui-slider__mark-tick" />
                {mark.label != null && <span className="tui-slider__mark-label">{mark.label}</span>}
              </span>
            );
          })}
        </div>
        {showValue && !resolvedValuePlacement.startsWith("top") && <output className="tui-slider__value tui-slider__value--end" htmlFor={inputId}>{formatValue?.(currentValue) ?? currentValue}</output>}
        {children != null && <div className="tui-slider__children">{children}</div>}
      </div>
    );
  },
);

export const TuiSlider = forwardRef<HTMLInputElement, SliderProps>((props, ref) => (
  <Slider {...props} ref={ref} />
));

Slider.displayName = "Slider";
TuiSlider.displayName = "TuiSlider";
