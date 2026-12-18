import { forwardRef, useMemo } from "react";
import { useCompareContext } from "./context.js";
import type { CompareBeforeProps } from "./types.js";
import { mergeReactStyle } from "./utils.js";

/** Headless container for the "before" comparison layer. */
export const CompareBefore = forwardRef<HTMLDivElement, CompareBeforeProps>(
  function CompareBefore({ style, ...rest }, forwardedRef) {
    const ctx = useCompareContext();
    const { style: baseStyle, ...beforeAttrs } = useMemo(
      () => ctx.slider.getBeforeAttrs(ctx.state),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [ctx.slider, ctx.state.orientation],
    );
    const mergedStyle = useMemo(
      () => mergeReactStyle(baseStyle, style),
      [baseStyle, style],
    );

    return (
      <div
        ref={forwardedRef}
        {...beforeAttrs}
        {...rest}
        style={mergedStyle}
      />
    );
  },
);
