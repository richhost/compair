import { forwardRef, useMemo } from "react";
import { useCompareContext } from "./context.js";
import type { CompareDividerProps } from "./types.js";
import { mergeReactStyle } from "./utils.js";

/** Headless decorative split divider aligned to the unclamped `--position`. */
export const CompareDivider = forwardRef<HTMLDivElement, CompareDividerProps>(
  function CompareDivider({ style, ...rest }, forwardedRef) {
    const ctx = useCompareContext();
    const { style: baseStyle, ...dividerAttrs } = useMemo(
      () => ctx.slider.getDividerAttrs(ctx.state),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [ctx.slider, ctx.state.orientation, ctx.state.dragging, ctx.state.disabled],
    );
    const mergedStyle = useMemo(
      () => mergeReactStyle(baseStyle, style),
      [baseStyle, style],
    );

    return (
      <div
        ref={forwardedRef}
        {...dividerAttrs}
        {...rest}
        style={mergedStyle}
      />
    );
  },
);
