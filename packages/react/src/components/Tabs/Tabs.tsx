import React, { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import type { BaseProps, Intent, Size, Variant } from "../../types";
import { cn } from "../../utils/cn";
import { Shimmer } from "../Shimmer/Shimmer";
import "./Tabs.css";

export interface TabItem {
  /** Stable tab identifier. */
  id: string;
  /** Main tab title. */
  title?: ReactNode;
  /** Secondary text shown below the title. */
  subtitle?: ReactNode;
  /** Supporting description or custom content shown for the tab trigger. */
  description?: ReactNode;
  /** Fully custom trigger content. Replaces the generated title/subtitle/description block. */
  content?: ReactNode;
  /** Vertical alignment for the prefix icon when it is before the content. */
  prefixIconPosition?: "top" | "center" | "bottom";
  /** Vertical alignment for the suffix icon when it is after the content. */
  suffixIconPosition?: "top" | "center" | "bottom";
  /** Icon or content before the tab text. */
  prefixIcon?: ReactNode;
  /** Icon or content after the tab text. */
  suffixIcon?: ReactNode;
  /** Optional badge or count shown beside the title. */
  badge?: ReactNode;
  /** Panel content rendered when the tab is selected. */
  panel?: ReactNode;
  /** Disable this tab. */
  disabled?: boolean;
}

export interface TabsProps extends BaseProps, Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Tab definitions. */
  items?: TabItem[];
  /** Controlled selected tab id. */
  value?: string;
  /** Initial selected tab id for uncontrolled tabs. */
  defaultValue?: string;
  /** Called with the selected tab id. */
  onValueChange?: (value: string) => void;
  /** Tab list orientation. */
  orientation?: "horizontal" | "vertical";
  /** Automatic activation selects tabs while navigating with arrow keys; manual waits for Enter or Space. */
  activation?: "automatic" | "manual";
  /** Alignment for the icon and generated rich tab content. */
  contentAlign?: "start" | "center" | "end";
  /** Default prefix icon used when a tab does not provide one. */
  prefixIcon?: ReactNode;
  /** Default prefix icon vertical alignment. */
  prefixIconPosition?: "top" | "center" | "bottom";
  /** Default suffix icon used when a tab does not provide one. */
  suffixIcon?: ReactNode;
  /** Default suffix icon vertical alignment. */
  suffixIconPosition?: "top" | "center" | "bottom";
  /** Visual tab variant. */
  variant?: Variant;
  /** Tab size. */
  size?: Size;
  /** Tab color intent. */
  intent?: Intent;
  /** Stretch the tab list across its container. */
  fullWidth?: boolean;
  /** Allow horizontal or vertical scrolling when tabs overflow. */
  scrollable?: boolean;
  /** Enable responsive overflow behavior. */
  responsive?: boolean;
  /** Disable every tab. */
  disabled?: boolean;
  /** Keep inactive panels mounted and hidden. */
  keepMounted?: boolean;
  /** Ghost/skeleton loading state. */
  isGhost?: boolean;
}

function getInitialValue(items: TabItem[], value?: string): string | undefined {
  if (value && items.some((item) => item.id === value && !item.disabled)) return value;
  return items.find((item) => !item.disabled)?.id;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      className,
      style,
      children,
      testId,
      items = [],
      value,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      activation = "automatic",
      contentAlign = "start",
      prefixIcon,
      prefixIconPosition = "center",
      suffixIcon,
      suffixIconPosition = "center",
      variant = "plain",
      size = "md",
      intent = "default",
      fullWidth = false,
      scrollable = false,
      responsive = true,
      disabled = false,
      keepMounted = false,
      isGhost = false,
      ...rest
    },
    ref,
  ) => {
    const baseId = useId().replace(/:/g, "");
    const tabListRef = useRef<HTMLDivElement>(null);
    const initialValue = getInitialValue(items, defaultValue);
    const [uncontrolledValue, setUncontrolledValue] = useState<string | undefined>(initialValue);
    const selectedValue = getInitialValue(items, value ?? uncontrolledValue);
    const selectedItem = items.find((item) => item.id === selectedValue);

    const selectValue = (nextValue: string) => {
      if (disabled || isGhost) return;
      const item = items.find((candidate) => candidate.id === nextValue);
      if (!item || item.disabled) return;
      if (value === undefined) setUncontrolledValue(nextValue);
      onValueChange?.(nextValue);
    };

    const moveFocus = (currentId: string, direction: "next" | "previous" | "first" | "last") => {
      const enabledItems = items.filter((item) => !item.disabled);
      if (enabledItems.length === 0) return;
      const currentIndex = Math.max(enabledItems.findIndex((item) => item.id === currentId), 0);
      const nextIndex = direction === "first"
        ? 0
        : direction === "last"
          ? enabledItems.length - 1
          : (currentIndex + (direction === "next" ? 1 : -1) + enabledItems.length) % enabledItems.length;
      const nextItem = enabledItems[nextIndex];
      const nextButton = tabListRef.current?.querySelector<HTMLButtonElement>(`[data-tab-id="${CSS.escape(nextItem.id)}"]`);
      nextButton?.focus();
      if (activation === "automatic") selectValue(nextItem.id);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, item: TabItem) => {
      if (disabled || item.disabled) return;
      const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
      const previousKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
      if (event.key === nextKey) {
        event.preventDefault();
        moveFocus(item.id, "next");
      } else if (event.key === previousKey) {
        event.preventDefault();
        moveFocus(item.id, "previous");
      } else if (event.key === "Home") {
        event.preventDefault();
        moveFocus(item.id, "first");
      } else if (event.key === "End") {
        event.preventDefault();
        moveFocus(item.id, "last");
      } else if (activation === "manual" && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        selectValue(item.id);
      }
    };

    if (children != null && items.length === 0) {
      return (
        <div ref={ref} className={cn("tui-tabs", className)} style={style} data-testid={testId} {...rest}>
          {children}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("tui-tabs", `tui-tabs--${orientation}`, `tui-tabs--${variant}`, `tui-tabs--${size}`, `tui-tabs--${intent}`, `tui-tabs--align-${contentAlign}`, fullWidth && "tui-tabs--full", scrollable && "tui-tabs--scrollable", responsive && "tui-tabs--responsive", disabled && "tui-tabs--disabled", isGhost && "tui-tabs--ghost", className)}
        style={style}
        data-testid={testId}
        {...rest}
      >
        <div
          ref={tabListRef}
          className="tui-tabs__list"
          role="tablist"
          aria-orientation={orientation}
          aria-label={rest["aria-label"] ?? "Tabs"}
        >
          {items.map((item) => {
            const isSelected = item.id === selectedValue;
            const isDisabled = disabled || Boolean(item.disabled);
            const tabId = `${baseId}-tab-${item.id}`;
            const panelId = `${baseId}-panel-${item.id}`;
            const resolvedPrefixIcon = item.prefixIcon ?? prefixIcon;
            const resolvedSuffixIcon = item.suffixIcon ?? suffixIcon;
            const resolvedPrefixIconPosition = item.prefixIconPosition ?? prefixIconPosition;
            const resolvedSuffixIconPosition = item.suffixIconPosition ?? suffixIconPosition;
            if (isGhost) {
              return (
                <Shimmer key={item.id} as="span" className="tui-tabs__ghost-tab" shape="rounded">
                  <span>{item.title ?? "Tab"}</span>
                </Shimmer>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                id={tabId}
                data-tab-id={item.id}
                role="tab"
                className={cn("tui-tabs__tab", "tui-focus-ring", `tui-ring--${intent}`, isSelected && "tui-tabs__tab--selected", isDisabled && "tui-tabs__tab--disabled")}
                aria-selected={isSelected}
                aria-controls={panelId}
                aria-disabled={isDisabled || undefined}
                tabIndex={isSelected && !isDisabled ? 0 : -1}
                disabled={isDisabled}
                onClick={() => selectValue(item.id)}
                onKeyDown={(event) => handleKeyDown(event, item)}
              >
                {resolvedPrefixIcon && <span className={cn("tui-tabs__icon", "tui-tabs__icon--prefix", `tui-tabs__icon--align-${resolvedPrefixIconPosition}`)} aria-hidden="true">{resolvedPrefixIcon}</span>}
                {item.content ?? (
                  <span className="tui-tabs__text">
                    <span className="tui-tabs__title-row">
                      <span className="tui-tabs__title">{item.title ?? item.id}</span>
                      {item.badge != null && <span className="tui-tabs__badge">{item.badge}</span>}
                    </span>
                    {item.subtitle != null && <span className="tui-tabs__subtitle">{item.subtitle}</span>}
                    {item.description != null && <span className="tui-tabs__description">{item.description}</span>}
                  </span>
                )}
                {resolvedSuffixIcon && <span className={cn("tui-tabs__icon", "tui-tabs__icon--suffix", `tui-tabs__icon--align-${resolvedSuffixIconPosition}`)} aria-hidden="true">{resolvedSuffixIcon}</span>}
              </button>
            );
          })}
        </div>
        <div className="tui-tabs__panels">
          {items.map((item) => {
            if (item.panel == null || (item.id !== selectedValue && !keepMounted)) return null;
            const tabId = `${baseId}-tab-${item.id}`;
            const panelId = `${baseId}-panel-${item.id}`;
            return (
              <div
                key={item.id}
                id={panelId}
                role="tabpanel"
                className="tui-tabs__panel"
                aria-labelledby={tabId}
                hidden={item.id !== selectedValue}
                tabIndex={0}
              >
                {item.panel}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

Tabs.displayName = "Tabs";
