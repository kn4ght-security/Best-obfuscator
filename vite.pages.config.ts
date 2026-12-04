import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

/** Static build for GitHub Pages. Publish the `docs/` folder. */
export default defineConfig({
  root: resolve("pages"),
  base: "./",
  publicDir: false,
  build: {
    outDir: resolve("docs"),
    emptyOutDir: true,
    assetsDir: "assets",
  },
  resolve: {
    alias: { "@": resolve("src") },
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    {
      name: "github-pages-nojekyll",
      apply: "build",
      closeBundle() {
        writeFileSync(resolve("docs/.nojekyll"), "");
      },
    },
  ],
});
