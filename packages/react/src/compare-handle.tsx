import { forwardRef } from "react";
import { useCompareContext } from "./context.js";
import type { CompareHandleProps } from "./types.js";
import { mergeReactStyle, useComposedRef } from "./utils.js";

/** Headless interactive slider handle (ARIA slider + keyboard navigation). */
export const CompareHandle = forwardRef<HTMLDivElement, CompareHandleProps>(
  function CompareHandle({ children, style, ...rest }, forwardedRef) {
    const ctx = useCompareContext();
    const {
      tabindex,
      style: baseStyle,
      ...handleAttrs
    } = ctx.slider.getHandleAttrs(ctx.state);
    const composedRef = useComposedRef(ctx.handleRef, forwardedRef);

    return (
      <div
        ref={composedRef}
        {...handleAttrs}
        tabIndex={tabindex}
        {...rest}
        style={mergeReactStyle(baseStyle, style)}
      >
        {typeof children === "function" ? children(ctx.state) : children}
      </div>
    );
  },
);
