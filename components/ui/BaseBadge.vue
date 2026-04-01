<script setup lang="ts">
const props = defineProps<{
  tone?: "confirmed" | "pending" | "cancelled" | "neutral";
}>();

const toneClasses = computed(() => ({
  confirmed: "bg-green-500/12 text-green-700 ring-green-500/20 dark:text-green-300",
  pending: "bg-amber-500/12 text-amber-700 ring-amber-500/20 dark:text-amber-300",
  cancelled: "bg-red-500/12 text-red-700 ring-red-500/20 dark:text-red-300",
  neutral: "bg-primary-500/12 text-primary-700 ring-primary-500/20 dark:text-primary-300"
}[props.tone ?? 'neutral']));
</script>

<template>
  <span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset" :class="toneClasses">
    <slot />
  </span>
</template>
