import { defineConfig } from "tsdown";
import solid from "unplugin-solid/rolldown";

const neverBundle = ["solid-js", "@solidjs/web", "@compair/core"];

export default defineConfig([
  {
    entry: { index: "src/index.ts" },
    format: ["esm"],
    dts: true,
    clean: true,
    platform: "browser",
    deps: { neverBundle },
    plugins: [solid({ ssr: false })],
  },
  {
    entry: { server: "src/index.ts" },
    format: ["esm"],
    dts: false,
    clean: false,
    platform: "neutral",
    deps: { neverBundle },
    plugins: [solid({ ssr: true })],
  },
]);
