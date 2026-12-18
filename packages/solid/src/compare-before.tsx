import { mergeStyle } from "@compair/core";
import { createMemo, omit, untrack } from "solid-js";
import { useCompareContext } from "./context.js";
import type { CompareBeforeProps } from "./types.js";

/** Headless container for the "before" comparison layer. */
export function CompareBefore(props: CompareBeforeProps) {
  const rest = omit(props, "style");
  const ctx = useCompareContext();
  const orientation = createMemo(() => ctx.state().orientation);
  const beforeAttrs = createMemo(() =>
    ctx.slider.getBeforeAttrs({
      ...untrack(ctx.state),
      orientation: orientation(),
    }),
  );

  return (
    <div
      {...beforeAttrs()}
      {...rest}
      style={mergeStyle(beforeAttrs().style, props.style)}
    />
  );
}
