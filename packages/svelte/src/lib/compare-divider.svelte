<script lang="ts">
  import { mergeStyle } from "@compair/core";
  import { useCompareContext } from "./context.js";
  import type { CompareDividerProps } from "./types.js";

  let { children, style, ...rest }: CompareDividerProps = $props();

  const ctx = useCompareContext();
  let dividerAttrs = $derived(ctx.slider.getDividerAttrs(ctx.state));
  let mergedStyle = $derived(mergeStyle(dividerAttrs.style, style));
</script>

<div {...dividerAttrs} {...rest} style={mergedStyle}>
  {@render children?.()}
</div>
