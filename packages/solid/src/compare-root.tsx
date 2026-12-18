import { mergeStyle } from "@compair/core";
import { createMemo, omit } from "solid-js";
import { CompareContext } from "./context.js";
import { createCompare } from "./create-compare.js";
import type { CompareRootProps } from "./types.js";

/** Headless compare slider root container and context provider. */
export function CompareRoot(props: CompareRootProps) {
  const rest = omit(
    props,
    "orientation",
    "position",
    "defaultPosition",
    "step",
    "disabled",
    "label",
    "touchSlop",
    "dragMode",
    "onPositionChange",
    "onDraggingChange",
    "children",
    "style",
    "ref",
  );

  const ctx = createCompare(() => ({
    orientation: props.orientation,
    position: props.position,
    defaultPosition: props.defaultPosition,
    step: props.step,
    disabled: props.disabled,
    label: props.label,
    touchSlop: props.touchSlop,
    dragMode: props.dragMode,
    onPositionChange: props.onPositionChange,
    onDraggingChange: props.onDraggingChange,
  }));

  const rootAttrs = createMemo(() => ctx.slider.getRootAttrs(ctx.state()));

  const assignRef = (el: HTMLDivElement) => {
    ctx.rootRef(el);
    if (typeof props.ref === "function") {
      props.ref(el);
    }
  };

  return (
    <CompareContext value={ctx}>
      <div
        ref={assignRef}
        {...rootAttrs()}
        {...rest}
        style={mergeStyle(rootAttrs().style, props.style)}
      >
        {typeof props.children === "function"
          ? props.children(ctx.state)
          : props.children}
      </div>
    </CompareContext>
  );
}
