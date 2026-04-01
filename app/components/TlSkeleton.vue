<template>
  <div class="animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800" :style="{ height }" />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    height?: string
  }>(),
  {
    height: '1rem'
  }
)
</script>
