<script lang="ts">
  import { Compare } from "../src/lib/index.js";

  let {
    position = $bindable(40),
    step = 10,
    onPositionChange,
  }: {
    position?: number;
    step?: number;
    onPositionChange?: (v: number) => void;
  } = $props();
</script>

<Compare.Root class="my-root" bind:position {step} {onPositionChange}>
  <Compare.Before class="my-before">
    <span>Before</span>
  </Compare.Before>
  <Compare.After class="my-after">
    <span>After</span>
  </Compare.After>
  <Compare.Divider class="my-divider" />
  <Compare.Handle class="my-handle">
    {#snippet children(state)}
      <span data-custom-handle="">{Math.round(state.position)}</span>
    {/snippet}
  </Compare.Handle>
</Compare.Root>
