<script setup lang="ts">
import type { BadgeVariant } from '~/types/teralink'

const props = withDefaults(
  defineProps<{
    variant: BadgeVariant
  }>(),
  {
    variant: 'pending'
  }
)

const tone = computed(() => {
  const map: Record<BadgeVariant, string> = {
    confirmed: 'bg-emerald-500/15 text-emerald-600 ring-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/20',
    pending: 'bg-amber-500/15 text-amber-600 ring-amber-500/20 dark:text-amber-300 dark:ring-amber-400/20',
    cancelled: 'bg-rose-500/15 text-rose-600 ring-rose-500/20 dark:text-rose-300 dark:ring-rose-400/20'
  }

  return map[props.variant]
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ring-1 ring-inset"
    :class="tone"
  >
    <slot />
  </span>
</template>
