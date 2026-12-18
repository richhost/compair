import { forwardRef } from "react";
import { CompareContext } from "./context.js";
import type { CompareRootProps } from "./types.js";
import { useCompare } from "./use-compare.js";
import { mergeReactStyle, useComposedRef } from "./utils.js";

/** Headless compare slider root container and context provider. */
export const CompareRoot = forwardRef<HTMLDivElement, CompareRootProps>(
  function CompareRoot(
    {
      orientation,
      position,
      defaultPosition,
      step,
      disabled,
      label,
      touchSlop,
      dragMode,
      onPositionChange,
      onDraggingChange,
      children,
      style,
      ...rest
    },
    forwardedRef,
  ) {
    const ctx = useCompare({
      orientation,
      position,
      defaultPosition,
      step,
      disabled,
      label,
      touchSlop,
      dragMode,
      onPositionChange,
      onDraggingChange,
    });

    const { style: baseStyle, ...rootAttrs } = ctx.slider.getRootAttrs(ctx.state);
    const composedRef = useComposedRef(ctx.rootRef, forwardedRef);

    return (
      <CompareContext.Provider value={ctx}>
        <div
          ref={composedRef}
          {...rootAttrs}
          {...rest}
          style={mergeReactStyle(baseStyle, style)}
        >
          {typeof children === "function" ? children(ctx.state) : children}
        </div>
      </CompareContext.Provider>
    );
  },
);
