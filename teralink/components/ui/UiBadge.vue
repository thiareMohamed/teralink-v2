<template>
  <span :class="classes">
    <span v-if="dot" class="w-1.5 h-1.5 rounded-full" :class="dotColor" />
    <slot />
  </span>
</template>

<script setup lang="ts">
type Status = 'confirmed' | 'pending' | 'cancelled' | 'info' | 'default'

interface Props {
  status?: Status
  dot?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  status: 'default',
})

const statusClasses: Record<Status, string> = {
  confirmed: 'badge-confirmed',
  pending: 'badge-pending',
  cancelled: 'badge-cancelled',
  info: 'badge-info',
  default: 'badge bg-surface-100 text-surface-700 ring-1 ring-surface-200 dark:bg-surface-800 dark:text-surface-300 dark:ring-surface-700',
}

const dotColors: Record<Status, string> = {
  confirmed: 'bg-green-500',
  pending: 'bg-amber-500',
  cancelled: 'bg-red-500',
  info: 'bg-primary-500',
  default: 'bg-surface-400',
}

const classes = computed(() => statusClasses[props.status])
const dotColor = computed(() => dotColors[props.status])
</script>
