# @tantuui/react

[![npm](https://img.shields.io/npm/v/@tantuui/react?color=blue)](https://www.npmjs.com/package/@tantuui/react)
[![license](https://img.shields.io/npm/l/@tantuui/react)](https://github.com/pawan-rocks/tantuUI/blob/main/LICENSE)

React component library for **TantuUI** — token-driven, accessible, and lightweight.

## Installation

```bash
npm install @tantuui/react @tantuui/tokens
```

## [Changelog](https://tantuui.com/storybook/?path=/docs/documentation-react-lib-change-log--docs)

## Setup

### With Vite (Recommended — Zero Config)

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tantuui from "@tantuui/tokens/vite";

export default defineConfig({
  plugins: [react(), tantuui()],
});
```

Done. No CSS imports needed.

### Without Vite (Next.js, Webpack, CRA)

```tsx
// main.tsx / _app.tsx — import once at app root
import "@tantuui/tokens/css";
import "@tantuui/tokens/css/utilities";
import "@tantuui/tokens/runtime";
import "@tantuui/react/css";
```

### With Tailwind

```tsx
// main.tsx — only token variables + component styles
import "@tantuui/tokens/css";
import "@tantuui/react/css";
```

Use the Tailwind preset in `tailwind.config.js`:
```js
const tantuPreset = require("@tantuui/tokens/tailwind-preset");
module.exports = { presets: [tantuPreset], content: ["./src/**/*.{tsx,ts}"] };
```

## Usage

```tsx
import { Button, Text, Input, Box, LinkText, Switch } from "@tantuui/react";

function App() {
  return (
    <Box display="flex" direction="column" gap="4" p="6">
      <Text as="h1" size="3xl" weight="bold">Hello TantuUI</Text>
      <Button intent="primary" size="md">Click me</Button>
      <Input placeholder="Enter text" variant="outline" />
      <LinkText variant="navy" href="/about">Learn more</LinkText>
      <Switch checked label="Enable notifications" intent="success" />
    </Box>
  );
}
```

## Tree-shakable component imports

For smaller application bundles, import a component and its stylesheet through component subpaths:

```tsx
import { Stepper } from "@tantuui/react/Stepper";
import "@tantuui/react/css/Stepper";
```

Component subpaths are available for every React component. The root import remains supported:

```tsx
import { Button, Stepper } from "@tantuui/react";
import "@tantuui/react/css";
```

Use either the aggregate stylesheet or component CSS subpaths, not both. Token CSS is still required in the application root:

```tsx
import "@tantuui/tokens/css/base";
```

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Clickable actions with variants, sizes, intents, loading |
| `Text` | Typography with size, weight, color, truncation |
| `Box` | Layout container with spacing, flex/grid, rounded, shadow |
| `Input` | Text input with icons, prefix/suffix, clearable |
| `InputOtp` | Multi-cell one-time-password input with configurable length, min/max, paste, and auto-advance |
| `Textarea` | Multi-line input with auto-resize, character count |
| `Checkbox` | With indeterminate, box style, labels |
| `Radio` | With group context, box style |
| `Select` | Native dropdown with variants |
| `Dropdown` | Searchable dropdown with single or multiple selection |
| `Switch` | Toggle with label and intent colors |
| `Label` | Form label with required indicator |
| `ListItem` | Composable item row with selection and state support |
| `ListGroup` | Grouped list items with headers and separators |
| `FormField` | Field wrapper with label, helper, error text |
| `LinkText` | Styled anchor/span with color variants |
| `Tag` | Labeling with filled/outlined, removable |
| `Chip` | Interactive chip with selection, remove |
| `Pill` | Status indicator with solid/subtle/outlined |
| `Shimmer` | Skeleton loading placeholder |
| `Calendar` | Date selection with range, constraints |
| `DatePicker` | Date input with popup, presets, time |
| `TimePicker` | Time input with popup |
| `TimeSelector` | Inline time selector |
| `Popover` | Positioned overlay |
| `Table` | Data table with columns, sorting, selection, expandable, ghost |
| `Modal` | Dialog/drawer with center, left, right, top, bottom, fullscreen |

## Shared Props

All components support:
- `className` — extra CSS classes
- `style` — inline styles
- `testId` — `data-testid` for testing
- `isGhost` — skeleton/shimmer loading state

## React Version Support

- React 17+
- React 18 (recommended)
- React 19 compatible

## VS Code IntelliSense

Get autocomplete, hover previews, and color decorators for TantuUI utility classes:

```bash
# Install from the bundled .vsix (after npm install)
code --install-extension node_modules/@tantuui/react/dist/tantuui-css-intellisense.vsix
```

Or download from [GitHub Releases](https://github.com/pawan-rocks/tantuUI/releases).

## Links

- [Design Tokens](https://www.npmjs.com/package/@tantuui/tokens)
- [GitHub](https://github.com/pawan-rocks/tantuUI)
- [Storybook](https://tantuui.com/storybook/)
- Support: pawanjee.srkg@gmail.com

## License

MIT
