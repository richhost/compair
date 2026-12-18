import { mergeStyle } from "@compair/core";
import { createMemo, omit, untrack } from "solid-js";
import { useCompareContext } from "./context.js";
import type { CompareAfterProps } from "./types.js";

/** Headless container for the "after" comparison layer. */
export function CompareAfter(props: CompareAfterProps) {
  const rest = omit(props, "style");
  const ctx = useCompareContext();
  const orientation = createMemo(() => ctx.state().orientation);
  const afterAttrs = createMemo(() =>
    ctx.slider.getAfterAttrs({
      ...untrack(ctx.state),
      orientation: orientation(),
    }),
  );

  return (
    <div
      {...afterAttrs()}
      {...rest}
      style={mergeStyle(afterAttrs().style, props.style)}
    />
  );
}
