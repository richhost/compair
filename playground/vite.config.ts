import { svelte } from "@sveltejs/vite-plugin-svelte";
import solid from "unplugin-solid/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    svelte({ configFile: false }),
    solid({
      include: ["**/solid-demo.tsx"],
      dev: false,
      refresh: { disabled: true },
    }),
  ],
  oxc: {
    jsx: {
      runtime: "automatic",
      importSource: "react",
    },
  },
});
