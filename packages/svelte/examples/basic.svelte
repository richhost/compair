<script lang="ts">
  import { Compare } from "@compair/svelte";
  let position = $state(50);
</script>

<Compare.Root bind:position dragMode="auto" label="Before and after">
  <Compare.Before>
    <img src="/before.jpg" alt="Before" draggable="false" />
  </Compare.Before>
  <Compare.After>
    <img src="/after.jpg" alt="After" draggable="false" />
  </Compare.After>
  <Compare.Handle class="handle" />
</Compare.Root>
