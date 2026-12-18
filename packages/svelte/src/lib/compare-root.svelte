<script lang="ts">
  import { createCompareSlider, mergeStyle } from "@compair/core";
  import { untrack } from "svelte";
  import { bindDom, setCompareContext } from "./context.js";
  import type { CompareRootProps } from "./types.js";

  let {
    orientation = "horizontal",
    position = $bindable(),
    defaultPosition = 50,
    step = 5,
    disabled = false,
    label,
    touchSlop,
    dragMode = "auto",
    onPositionChange,
    onDraggingChange,
    children,
    style,
    ...rest
  }: CompareRootProps = $props();

  const handlePositionChange = (value: number) => {
    if (position !== undefined) {
      position = value;
    }
    onPositionChange?.(value);
  };

  const slider = untrack(() =>
    createCompareSlider({
      orientation,
      position,
      defaultPosition,
      step,
      disabled,
      label,
      touchSlop,
      dragMode,
      onPositionChange: handlePositionChange,
      onDraggingChange,
    }),
  );

  let snap = $state.raw(slider.getSnapshot());

  $effect.pre(() => {
    snap = slider.getSnapshot();
    return slider.subscribe(() => {
      snap = slider.getSnapshot();
    });
  });

  $effect.pre(() => {
    slider.setOptions({
      orientation,
      position,
      defaultPosition,
      step,
      disabled,
      label,
      touchSlop,
      dragMode,
      onPositionChange: handlePositionChange,
      onDraggingChange,
    });
  });

  setCompareContext({
    slider,
    get state() {
      return snap;
    },
  });

  let rootAttrs = $derived(slider.getRootAttrs(snap));
  let mergedStyle = $derived(mergeStyle(rootAttrs.style, style));
</script>

<div use:bindDom={slider.bindRoot} {...rootAttrs} {...rest} style={mergedStyle}>
  {@render children?.(snap)}
</div>
