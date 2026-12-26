import { mergeStyle } from "@compair/core";
import { createMemo, omit } from "solid-js";
import { useCompareContext } from "./context.js";
import type { CompareDividerProps } from "./types.js";

/** Headless decorative split divider aligned to the unclamped `--position`. */
export function CompareDivider(props: CompareDividerProps) {
  const rest = omit(props, "style");
  const ctx = useCompareContext();
  const dividerAttrs = createMemo(() =>
    ctx.slider.getDividerAttrs(ctx.state()),
  );

  return (
    <div
      {...dividerAttrs()}
      {...rest}
      style={mergeStyle(dividerAttrs().style, props.style)}
    />
  );
}
