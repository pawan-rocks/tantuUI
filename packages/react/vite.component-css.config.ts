import { defineConfig } from "vite";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const componentCssDir = resolve(__dirname, "src/component-css");
const componentNames = readdirSync(componentCssDir)
  .filter((fileName) => fileName.endsWith(".css"))
  .map((fileName) => fileName.replace(/\.css$/, ""));

const entries = Object.fromEntries(
  componentNames.map((componentName) => [
    componentName,
    resolve(componentCssDir, `${componentName}.css`),
  ]),
);

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false,
    cssCodeSplit: true,
    rollupOptions: {
      input: entries,
      output: {
        assetFileNames: "component-css/[name][extname]",
      },
    },
  },
});
