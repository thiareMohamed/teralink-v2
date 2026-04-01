<script setup lang="ts">
defineProps<{
  modelValue: string;
  options: { value: string; label: string }[];
}>();

defineEmits<{
  (event: "update:modelValue", value: string): void;
}>();
</script>

<template>
  <select
    :value="modelValue"
    class="w-full rounded-2xl border border-border/60 bg-surface px-4 py-3 text-sm text-foreground shadow-sm outline-none transition focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>
