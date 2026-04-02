<script setup lang="ts">
defineProps<{
  title: string
  value: string
  trend: string
}>()
</script>

<template>
  <BaseCard class="h-full">
    <p class="text-sm text-slate-500 dark:text-slate-300">{{ title }}</p>
    <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{{ value }}</p>
    <p class="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300">{{ trend }}</p>
  </BaseCard>
</template>
