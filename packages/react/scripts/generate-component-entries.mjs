import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const packageDir = dirname(scriptDir);
const componentsDir = join(packageDir, "src", "components");
const entriesDir = join(packageDir, "src", "entries");
const cssDir = join(packageDir, "src", "component-css");

const componentNames = (await readdir(componentsDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && entry.name !== "__tests__")
  .map((entry) => entry.name)
  .sort();

await mkdir(entriesDir, { recursive: true });
await mkdir(cssDir, { recursive: true });

for (const componentName of componentNames) {
  await writeFile(
    join(entriesDir, `${componentName}.ts`),
    `export * from "../components/${componentName}";\n`,
  );

  const shimmerImport = componentName === "Shimmer"
    ? ""
    : "@import \"../components/Shimmer/Shimmer.css\";\n";

  await writeFile(
    join(cssDir, `${componentName}.css`),
    [
      "/* Generated component stylesheet entry. Do not edit directly. */",
      '@import "../styles/utilities.css";',
      shimmerImport.trimEnd(),
      `@import "../components/${componentName}/${componentName}.css";`,
      '@import "../styles/dark-mode.css";',
      "",
    ].filter(Boolean).join("\n"),
  );
}

console.log(`Generated ${componentNames.length} component JS and CSS entries.`);
