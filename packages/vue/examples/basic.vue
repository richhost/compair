<script setup lang="ts">
import { Compare } from "@compair/vue";
import { ref } from "vue";

const position = ref(50);
</script>

<template>
  <Compare.Root v-model:position="position" drag-mode="auto" label="Before and after">
    <Compare.Before>
      <img src="/before.jpg" alt="Before" draggable="false" />
    </Compare.Before>
    <Compare.After>
      <img src="/after.jpg" alt="After" draggable="false" />
    </Compare.After>
    <Compare.Handle class="handle" />
  </Compare.Root>
</template>
