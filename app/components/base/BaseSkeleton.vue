<template>
  <div
    :class="['animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/80', className]"
    :style="{ width, height }"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    width?: string
    height?: string
    className?: string
  }>(),
  {
    width: '100%',
    height: '1rem',
    className: ''
  }
)
</script>
