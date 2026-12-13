import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { readdirSync } from "fs";

const componentsDir = resolve(__dirname, "src/components");
const componentNames = readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "__tests__")
  .map((entry) => entry.name)
  .sort();

const libraryEntries = Object.fromEntries([
  ["index", resolve(__dirname, "src/index.ts")],
  ...componentNames.map((componentName) => [
    componentName,
    resolve(__dirname, `src/entries/${componentName}.ts`),
  ]),
]);

export default defineConfig({
  plugins: [react()],

  build: {
    lib: {
      entry:    libraryEntries,
      name:     "TantuReact",
      formats:  ["es", "cjs"],
      fileName: (format, entryName) => `${entryName}.${format === "es" ? "js" : "cjs"}`,
    },

    cssCodeSplit: false,

    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        globals: {
          react:               "React",
          "react-dom":         "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
        },
        // Vite emits the bundled CSS as "style.css" — renamed to "index.css" post-build
        assetFileNames: "index.css",
      },
    },

    sourcemap: true,
    emptyOutDir: true,
  },
});
