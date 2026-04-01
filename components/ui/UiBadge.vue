<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    status: 'confirmed' | 'pending' | 'cancelled'
  }>(),
  {},
)

const { t } = useI18n()

const styles: Record<string, string> = {
  confirmed:
    'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500/25',
  pending:
    'bg-amber-500/15 text-amber-800 dark:text-amber-300 ring-1 ring-amber-500/25',
  cancelled:
    'bg-red-500/10 text-red-700 dark:text-red-400 ring-1 ring-red-500/20',
}

const label = computed(() => t(`badges.${props.status}`))
</script>

<template>
  <span
    :class="[
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide',
      styles[status],
    ]"
  >
    {{ label }}
  </span>
</template>
