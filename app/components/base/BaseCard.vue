<script setup lang="ts">
withDefaults(
  defineProps<{
    padded?: boolean
    interactive?: boolean
    glass?: boolean
    class?: string
  }>(),
  {
    padded: true,
    interactive: false,
    glass: false,
    class: ''
  }
)
</script>

<template>
  <div
    :class="[
      'rounded-3xl border transition-all duration-300',
      glass
        ? 'glass'
        : 'border-slate-200/80 bg-white/90 shadow-soft dark:border-slate-800 dark:bg-slate-900/90',
      padded && 'p-5 sm:p-6',
      interactive &&
        'hover:-translate-y-1 hover:shadow-premium hover:border-brand-200/70 dark:hover:border-brand-600/40'
    ]"
  >
    <slot />
  </div>
</template>
