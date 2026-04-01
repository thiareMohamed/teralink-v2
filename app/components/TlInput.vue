<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  type?: string
  label?: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  type: 'text',
  label: ''
})

const emit = defineEmits<Emits>()
</script>

<template>
  <label class="block space-y-1.5">
    <span v-if="label" class="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
      {{ label }}
    </span>
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      class="w-full rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-200/60 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-900/50"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
  </label>
</template>
