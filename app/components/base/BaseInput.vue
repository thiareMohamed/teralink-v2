<script setup lang="ts">
type InputType = 'text' | 'email' | 'password' | 'search' | 'number' | 'date'

withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    placeholder?: string
    type?: InputType
    icon?: string
  }>(),
  {
    type: 'text',
    label: undefined,
    placeholder: undefined,
    icon: undefined
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const attrs = useAttrs()
</script>

<template>
  <label class="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
    <span v-if="label">{{ label }}</span>
    <div
      class="group flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 transition-all duration-200 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-900/70 dark:focus-within:border-brand-400 dark:focus-within:ring-brand-400/15"
    >
      <slot name="icon" />
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        v-bind="attrs"
        class="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </div>
  </label>
</template>
