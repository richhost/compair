import { svelte } from "@sveltejs/vite-plugin-svelte";
import solid from "unplugin-solid/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "core",
          environment: "happy-dom",
          include: ["packages/core/src/**/*.test.ts"],
        },
      },
      {
        plugins: [svelte({ configFile: false })],
        resolve: {
          conditions: ["browser"],
        },
        test: {
          name: "svelte",
          environment: "happy-dom",
          include: ["packages/svelte/tests/**/*.test.ts"],
        },
      },
      {
        plugins: [solid({ dev: false, refresh: { disabled: true } })],
        resolve: {
          conditions: ["browser", "development"],
        },
        test: {
          name: "solid",
          environment: "happy-dom",
          include: ["packages/solid/src/**/*.test.tsx"],
        },
      },
      {
        oxc: {
          jsx: {
            runtime: "automatic",
            importSource: "react",
          },
        },
        test: {
          name: "react",
          environment: "happy-dom",
          include: ["packages/react/src/**/*.test.tsx"],
        },
      },
      {
        test: {
          name: "vue",
          environment: "happy-dom",
          include: ["packages/vue/src/**/*.test.ts"],
        },
      },
    ],
  },
});
