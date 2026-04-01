<script setup lang="ts">
defineOptions({
  inheritAttrs: false
});

defineProps<{
  modelValue?: string;
  placeholder?: string;
}>();

defineEmits<{
  (event: "update:modelValue", value: string): void;
}>();
</script>

<template>
  <input
    v-bind="$attrs"
    :value="modelValue"
    :placeholder="placeholder"
    class="w-full rounded-2xl border border-border/60 bg-surface px-4 py-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/10"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
