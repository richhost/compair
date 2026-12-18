import { mergeStyle } from "@compair/core";
import { createMemo, omit } from "solid-js";
import { useCompareContext } from "./context.js";
import type { CompareHandleProps } from "./types.js";

/** Headless interactive slider handle (ARIA slider + keyboard navigation). */
export function CompareHandle(props: CompareHandleProps) {
  const rest = omit(props, "children", "style", "ref");
  const ctx = useCompareContext();
  const handleAttrs = createMemo(() => ctx.slider.getHandleAttrs(ctx.state()));

  const assignRef = (el: HTMLDivElement) => {
    ctx.handleRef(el);
    if (typeof props.ref === "function") {
      props.ref(el);
    }
  };

  return (
    <div
      ref={assignRef}
      {...handleAttrs()}
      aria-disabled={handleAttrs()["aria-disabled"] ? "true" : "false"}
      {...rest}
      style={mergeStyle(handleAttrs().style, props.style)}
    >
      {typeof props.children === "function"
        ? props.children(ctx.state)
        : props.children}
    </div>
  );
}
