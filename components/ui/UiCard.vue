<script setup lang="ts">
defineProps<{
  hover?: boolean
  padding?: boolean
}>()
</script>

<template>
  <div
    :class="[
      'rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-700/60 shadow-soft transition-all duration-250',
      hover && 'hover:shadow-soft-lg hover:-translate-y-0.5 hover:border-indigo-200/50 dark:hover:border-indigo-500/30',
      padding !== false && 'p-6 sm:p-8',
    ]"
  >
    <slot />
  </div>
</template>
