<script lang="ts">
  import { mergeStyle } from "@compair/core";
  import { untrack } from "svelte";
  import { useCompareContext } from "./context.js";
  import type { CompareBeforeProps } from "./types.js";

  let { children, style, ...rest }: CompareBeforeProps = $props();

  const ctx = useCompareContext();
  let beforeAttrs = $derived.by(() => {
    const orientation = ctx.state.orientation;
    return ctx.slider.getBeforeAttrs({ ...untrack(() => ctx.state), orientation });
  });
  let mergedStyle = $derived(mergeStyle(beforeAttrs.style, style));
</script>

<div {...beforeAttrs} {...rest} style={mergedStyle}>
  {@render children?.()}
</div>
