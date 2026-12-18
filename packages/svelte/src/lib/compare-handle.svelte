<script lang="ts">
  import { mergeStyle } from "@compair/core";
  import { bindDom, useCompareContext } from "./context.js";
  import type { CompareHandleProps } from "./types.js";

  let { children, style, ...rest }: CompareHandleProps = $props();

  const ctx = useCompareContext();
  let handleAttrs = $derived(ctx.slider.getHandleAttrs(ctx.state));
  let mergedStyle = $derived(mergeStyle(handleAttrs.style, style));
</script>

<div
  use:bindDom={ctx.slider.bindHandle}
  {...handleAttrs}
  {...rest}
  style={mergedStyle}
>
  {@render children?.(ctx.state)}
</div>
