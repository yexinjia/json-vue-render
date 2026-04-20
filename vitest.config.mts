import { defineConfig } from "vitest/config";
import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

function resolvePackageRoot(name: string, searchRoots: string[]): string {
  for (const searchRoot of searchRoots) {
    try {
      const packageJsonPath = require.resolve(`${name}/package.json`, {
        paths: [searchRoot],
      });
      return path.dirname(packageJsonPath);
    } catch {
      // Try the next workspace root.
    }
  }

  throw new Error(
    `Unable to resolve "${name}" from any configured workspace root.`,
  );
}

const vueRoot = resolvePackageRoot("vue", [
  path.resolve(__dirname, "packages/vue"),
  path.resolve(__dirname, "packages/devtools-vue"),
  path.resolve(__dirname, "examples/vue"),
  __dirname,
]);

export default defineConfig({
  resolve: {
    alias: {
      vue: vueRoot,
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx"],
  },
});
