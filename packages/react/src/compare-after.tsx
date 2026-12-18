import { forwardRef, useMemo } from "react";
import { useCompareContext } from "./context.js";
import type { CompareAfterProps } from "./types.js";
import { mergeReactStyle } from "./utils.js";

/** Headless container for the "after" comparison layer. */
export const CompareAfter = forwardRef<HTMLDivElement, CompareAfterProps>(
  function CompareAfter({ style, ...rest }, forwardedRef) {
    const ctx = useCompareContext();
    const { style: baseStyle, ...afterAttrs } = useMemo(
      () => ctx.slider.getAfterAttrs(ctx.state),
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
        {...afterAttrs}
        {...rest}
        style={mergedStyle}
      />
    );
  },
);
