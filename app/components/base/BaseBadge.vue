<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    tone?: 'confirmed' | 'pending' | 'cancelled' | 'neutral'
  }>(),
  { tone: 'neutral' }
)

const toneClass = computed(() => {
  if (props.tone === 'confirmed') {
    return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
  }
  if (props.tone === 'pending') {
    return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
  }
  if (props.tone === 'cancelled') {
    return 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
  }
  return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
    :class="toneClass"
  >
    <slot />
  </span>
</template>
