<script lang="ts">
  import { Compare, createCompare } from "../src/lib/index.js";

  let { defaultPosition = 30 }: { defaultPosition?: number } = $props();

  const primitive = createCompare(() => ({ defaultPosition: 45 }));

  function bindPrimitiveRoot(node: HTMLElement) {
    return { destroy: primitive.bindRoot(node) };
  }
</script>

<Compare.Root {defaultPosition} style="border-radius: 12px;">
  <Compare.Before style="opacity: 0.9;">Before</Compare.Before>
  <Compare.After style="opacity: 0.8;">After</Compare.After>
  <Compare.Handle style="width: 4px;">
    {#snippet children(state)}
      <span data-uncontrolled-pos="">{Math.round(state.position)}</span>
    {/snippet}
  </Compare.Handle>
</Compare.Root>

<div
  data-primitive-root=""
  use:bindPrimitiveRoot
  {...primitive.rootAttrs}
>
  <span data-primitive-pos="">{Math.round(primitive.state.position)}</span>
</div>
