<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  id?: string
  type?: string
  label?: string
  placeholder?: string
  error?: string
  disabled?: boolean
  readonly?: boolean
}>()
</script>

<template>
  <div class="w-full">
    <label
      v-if="label"
      :for="id"
      class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
    >
      {{ label }}
    </label>
    <input
      :id="id"
      v-model="model"
      :type="type ?? 'text'"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      class="w-full rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/50 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-all duration-250 focus-ring focus:border-indigo-400 focus:shadow-glow dark:focus:border-indigo-500 disabled:opacity-50 read-only:bg-slate-50/80 dark:read-only:bg-slate-800/40"
    />
    <p v-if="error" class="mt-1.5 text-sm text-red-600 dark:text-red-400">
      {{ error }}
    </p>
  </div>
</template>
