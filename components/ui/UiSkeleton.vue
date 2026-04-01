<script setup lang="ts">
defineProps<{
  customClass?: string
}>()
</script>

<template>
  <div
    :class="[
      'animate-pulse rounded-2xl bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 bg-[length:200%_100%]',
      customClass,
    ]"
  />
</template>
