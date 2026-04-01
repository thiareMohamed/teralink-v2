<script setup lang="ts">
const props = defineProps<{
  modelValue: string;
  items: { value: string; label: string }[];
}>();

const emit = defineEmits<{
  (event: "update:modelValue", value: string): void;
}>();
</script>

<template>
  <div class="inline-flex flex-wrap items-center gap-2 rounded-full border border-border/60 bg-surface/80 p-1 shadow-panel">
    <button
      v-for="item in items"
      :key="item.value"
      class="rounded-full px-4 py-2 text-sm font-semibold transition"
      :class="modelValue === item.value ? 'bg-primary-500 text-white' : 'text-slate-500 hover:bg-surface-strong dark:text-slate-300'"
      @click="emit('update:modelValue', item.value)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
