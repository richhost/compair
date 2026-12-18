import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  platform: "neutral",
  banner: {
    js: '"use client";',
  },
  deps: {
    neverBundle: ["react", "react-dom", "react/jsx-runtime", "@compair/core"],
  },
});
