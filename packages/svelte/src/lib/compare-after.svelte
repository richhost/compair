<script lang="ts">
  import { mergeStyle } from "@compair/core";
  import { untrack } from "svelte";
  import { useCompareContext } from "./context.js";
  import type { CompareAfterProps } from "./types.js";

  let { children, style, ...rest }: CompareAfterProps = $props();

  const ctx = useCompareContext();
  let afterAttrs = $derived.by(() => {
    const orientation = ctx.state.orientation;
    return ctx.slider.getAfterAttrs({ ...untrack(() => ctx.state), orientation });
  });
  let mergedStyle = $derived(mergeStyle(afterAttrs.style, style));
</script>

<div {...afterAttrs} {...rest} style={mergedStyle}>
  {@render children?.()}
</div>
